import type { CompanySize } from "@/types/roi";

export interface TierConfig {
  employees: number;
  annualLicenseCost: number;
}

const TIER_CONFIGS: Record<CompanySize, TierConfig> = {
  DEP_LINE_LT_50: {
    employees: 50,
    annualLicenseCost: 47000,
  },
  SMALL_LT_200: {
    employees: 200,
    annualLicenseCost: 148000,
  },
  MEDIUM_LT_500: {
    employees: 500,
    annualLicenseCost: 398000,
  },
  LARGE_500_PLUS: {
    employees: 500,
    annualLicenseCost: 550000,
  },
};

export const getTierConfig = (companySize: CompanySize): TierConfig => {
  return TIER_CONFIGS[companySize];
};


