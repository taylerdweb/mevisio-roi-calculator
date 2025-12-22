import { ROIInputs, UseCase, UseCaseSavings, ROIResults } from "@/types/roi";
import { toNumber } from "./inputHelpers";

export const calculateUseCaseSavings = (
  useCase: UseCase,
  inputs: ROIInputs
): UseCaseSavings => {
  if (!useCase.selected) {
    return {
      useCase: useCase.name,
      selected: false,
      usersAffected: 0,
      minutesSavedPerDay: 0,
      hoursSavedPerYear: 0,
      annualValue: 0,
    };
  }

  const numberOfUsers = toNumber(inputs.numberOfUsers);
  const adoptionRate = toNumber(inputs.adoptionRate);
  const workingDaysPerYear = toNumber(inputs.workingDaysPerYear);
  const hourlyRate = toNumber(inputs.hourlyRate);
  const timeSavedPerDay = toNumber(useCase.timeSavedPerDay);
  const shareOfUsers = toNumber(useCase.shareOfUsers);

  const usersAffected = numberOfUsers * (shareOfUsers / 100) * (adoptionRate / 100);
  const minutesSavedPerDay = timeSavedPerDay;
  const hoursSavedPerYear = (usersAffected * minutesSavedPerDay * workingDaysPerYear) / 60;
  const annualValue = hoursSavedPerYear * hourlyRate;

  return {
    useCase: useCase.name,
    selected: true,
    usersAffected,
    minutesSavedPerDay,
    hoursSavedPerYear,
    annualValue,
  };
};

export const calculateROI = (
  useCases: UseCase[],
  inputs: ROIInputs
): ROIResults => {
  const allSavings = useCases.map((uc) => calculateUseCaseSavings(uc, inputs));
  
  const totalAnnualSavings = allSavings.reduce(
    (sum, s) => sum + s.annualValue,
    0
  );

  const numberOfUsers = toNumber(inputs.numberOfUsers);
  const annualLicenseCostBaseSEK = toNumber(inputs.annualLicenseCostBaseSEK);
  const trainingCostPerUser = toNumber(inputs.trainingCostPerUser);
  const implementationCost = toNumber(inputs.implementationCost);

  // License cost is company-level annual cost (stored in SEK base)
  const annualLicenseCosts = annualLicenseCostBaseSEK;
  const totalAnnualCosts = annualLicenseCosts;

  const oneTimeCosts = 
    numberOfUsers * trainingCostPerUser + 
    implementationCost;

  const firstYearCosts = totalAnnualCosts + oneTimeCosts;
  const netBenefitYear1 = totalAnnualSavings - firstYearCosts;
  const netBenefitOngoing = totalAnnualSavings - totalAnnualCosts;

  const paybackMonths = firstYearCosts > 0 
    ? (firstYearCosts / totalAnnualSavings) * 12 
    : 0;

  const roiYear1 = firstYearCosts > 0 
    ? (netBenefitYear1 / firstYearCosts) * 100 
    : 0;

  const totalCosts3Years = firstYearCosts + (totalAnnualCosts * 2);
  const totalSavings3Years = totalAnnualSavings * 3;
  const roiYear3 = totalCosts3Years > 0 
    ? ((totalSavings3Years - totalCosts3Years) / totalCosts3Years) * 100 
    : 0;

  return {
    totalAnnualSavings,
    totalAnnualCosts,
    firstYearCosts,
    netBenefitYear1,
    netBenefitOngoing,
    paybackMonths,
    roiYear1,
    roiYear3,
  };
};

export const formatCurrency = (value: number, currency: string): string => {
  const symbols: Record<string, string> = {
    EUR: "€",
    USD: "$",
    SEK: "kr",
  };

  const symbol = symbols[currency] || currency;
  const formatted = Math.round(value).toLocaleString();

  return currency === "SEK" ? `${formatted} ${symbol}` : `${symbol}${formatted}`;
};
