export interface UseCase {
  id: string;
  name: string;
  package: string;
  description: string;
  timeSavedPerDay: string;
  shareOfUsers: string;
  selected: boolean;
}

import type { CompanySize } from "@/utils/pricingTiers";

export type { CompanySize } from "@/utils/pricingTiers";

export interface ROIInputs {
  currency: string;
  companySize: CompanySize;
  numberOfUsers: string;
  adoptionRate: string;
  hourlyRate: string;
  workingDaysPerYear: string;
  annualLicenseCostBaseSEK: string;
  trainingCostPerUser: string;
  implementationCost: string;
  discountRate: string;
}

export interface UseCaseSavings {
  useCase: string;
  selected: boolean;
  usersAffected: number;
  minutesSavedPerDay: number;
  hoursSavedPerYear: number;
  annualValue: number;
}

export interface ROIResults {
  totalAnnualSavings: number;
  totalAnnualCosts: number;
  firstYearCosts: number;
  netBenefitYear1: number;
  netBenefitOngoing: number;
  paybackMonths: number;
  roiYear1: number;
  roiYear3: number;
}
