import { useState, useEffect } from "react";
import { Currency, Rates } from "@/utils/fx";

const CACHE_KEY = "fx_rates_cache";
const CACHE_TTL = 12 * 60 * 60 * 1000; // 12 hours in milliseconds

interface CacheEntry {
  rates: Rates;
  timestamp: number;
}

const fallbackRates: Rates = {
  SEK: 1,
  EUR: 1,
  USD: 1,
};

const loadCachedRates = (): Rates | null => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const entry: CacheEntry = JSON.parse(cached);
    const now = Date.now();

    if (now - entry.timestamp < CACHE_TTL) {
      return entry.rates;
    }
  } catch (error) {
    console.warn("Failed to load cached FX rates:", error);
  }
  return null;
};

const saveCachedRates = (rates: Rates): void => {
  try {
    const entry: CacheEntry = {
      rates,
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch (error) {
    console.warn("Failed to cache FX rates:", error);
  }
};

const fetchRates = async (): Promise<Rates> => {
  try {
    // Fetch rates from Frankfurter API (SEK-based)
    const response = await fetch("https://api.frankfurter.app/latest?from=SEK&to=EUR,USD");
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Frankfurter returns rates as: { rates: { EUR: 0.085, USD: 0.095 } }
    // We need to normalize to our Rates format where SEK=1
    const rates: Rates = {
      SEK: 1,
      EUR: data.rates?.EUR || 1,
      USD: data.rates?.USD || 1,
    };

    // Validate rates
    if (rates.EUR <= 0 || rates.USD <= 0) {
      throw new Error("Invalid rates received");
    }

    return rates;
  } catch (error) {
    console.error("Failed to fetch FX rates:", error);
    throw error;
  }
};

export const useFxRates = () => {
  const [rates, setRates] = useState<Rates>(fallbackRates);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRates = async () => {
      setLoading(true);
      setError(null);

      // Try to load from cache first
      const cachedRates = loadCachedRates();
      if (cachedRates) {
        setRates(cachedRates);
        setLoading(false);
        return;
      }

      // Fetch fresh rates
      try {
        const freshRates = await fetchRates();
        setRates(freshRates);
        saveCachedRates(freshRates);
      } catch (err) {
        console.warn("Using fallback rates due to fetch error:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch rates");
        setRates(fallbackRates);
      } finally {
        setLoading(false);
      }
    };

    loadRates();
  }, []);

  return { rates, loading, error };
};

