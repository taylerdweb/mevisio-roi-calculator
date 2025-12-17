export type Currency = "SEK" | "EUR" | "USD";

export type Rates = Record<Currency, number>; // rates relative to SEK base (SEK=1)

/**
 * Convert an amount from SEK to another currency
 * @param amountSEK Amount in SEK (base currency)
 * @param to Target currency
 * @param rates Exchange rates where rates[currency] = amount of currency per 1 SEK (e.g., EUR: 0.085 means 1 SEK = 0.085 EUR)
 * @returns Converted amount rounded to integer
 */
export const convertFromSEK = (amountSEK: number, to: Currency, rates: Rates): number => {
  if (to === "SEK") {
    return Math.round(amountSEK);
  }
  const rate = rates[to];
  if (!rate || rate === 0) {
    return Math.round(amountSEK);
  }
  // If 1 SEK = rate EUR, then amountSEK SEK = amountSEK * rate EUR
  return Math.round(amountSEK * rate);
};

/**
 * Convert an amount from a currency to SEK
 * @param amount Amount in the source currency
 * @param from Source currency
 * @param rates Exchange rates where rates[currency] = amount of currency per 1 SEK (e.g., EUR: 0.085 means 1 SEK = 0.085 EUR)
 * @returns Converted amount in SEK rounded to integer
 */
export const convertToSEK = (amount: number, from: Currency, rates: Rates): number => {
  if (from === "SEK") {
    return Math.round(amount);
  }
  const rate = rates[from];
  if (!rate || rate === 0) {
    return Math.round(amount);
  }
  // If 1 SEK = rate EUR, then amount EUR = amount / rate SEK
  return Math.round(amount / rate);
};

