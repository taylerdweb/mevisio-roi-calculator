export type CompanySize =
  | "DEP_LINE_LT_50"
  | "SMALL_LT_200"
  | "MEDIUM_LT_500"
  | "LARGE_500_PLUS";

export interface TierConfig {
  employeesDefault: number;
  annualLicenseCostSEK: number;
}

const TIER_CONFIGS: Record<CompanySize, TierConfig> = {
  DEP_LINE_LT_50: {
    employeesDefault: 50,
    annualLicenseCostSEK: 47000,
  },
  SMALL_LT_200: {
    employeesDefault: 200,
    annualLicenseCostSEK: 148000,
  },
  MEDIUM_LT_500: {
    employeesDefault: 500,
    annualLicenseCostSEK: 398000,
  },
  LARGE_500_PLUS: {
    employeesDefault: 500,
    annualLicenseCostSEK: 550000,
  },
};

export const getTierConfig = (companySize: CompanySize): TierConfig => {
  return TIER_CONFIGS[companySize];
};

export const getCompanySizeLabel = (companySize: CompanySize): string => {
  const labels: Record<CompanySize, string> = {
    DEP_LINE_LT_50: "Dep./line (< 50 employees)",
    SMALL_LT_200: "Small (< 200 employees)",
    MEDIUM_LT_500: "Medium (< 500 employees)",
    LARGE_500_PLUS: "Large (500+ employees)",
  };
  return labels[companySize];
};

