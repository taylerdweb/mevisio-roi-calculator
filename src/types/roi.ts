export interface UseCase {
  id: string;
  name: string;
  package: string;
  description: string;
  timeSavedPerDay: number;
  shareOfUsers: number;
  selected: boolean;
}

export interface ROIInputs {
  currency: string;
  numberOfUsers: number;
  adoptionRate: number;
  hourlyRate: number;
  workingDaysPerYear: number;
  licenseCostPerUserPerMonth: number;
  trainingCostPerUser: number;
  implementationCost: number;
  discountRate: number;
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
