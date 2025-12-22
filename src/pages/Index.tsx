import { useState } from "react";
import { ROIInputs, UseCase, CompanySize } from "@/types/roi";
import { defaultUseCases } from "@/data/useCases";
import { calculateROI } from "@/utils/roiCalculations";
import { InputsSection } from "@/components/InputsSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { ResultsSection } from "@/components/ResultsSection";
import { CalculationsBreakdown } from "@/components/CalculationsBreakdown";
import { ExportSection } from "@/components/ExportSection";
import { useFxRates } from "@/hooks/useFxRates";
import { getTierConfig } from "@/utils/pricingTiers";
import mevisioLogo from "@/assets/mevisio-logo.png";

const Index = () => {
  const { rates, loading: ratesLoading } = useFxRates();
  
  const defaultCompanySize: CompanySize = "DEP_LINE_LT_50";
  const defaultTier = getTierConfig(defaultCompanySize);
  
  const [inputs, setInputs] = useState<ROIInputs>({
    currency: "SEK",
    companySize: defaultCompanySize,
    numberOfUsers: defaultTier.employeesDefault.toString(),
    adoptionRate: "70",
    hourlyRate: "600",
    workingDaysPerYear: "220",
    annualLicenseCostBaseSEK: defaultTier.annualLicenseCostSEK.toString(),
    trainingCostPerUser: "1200",
    implementationCost: "0",
    discountRate: "8",
  });

  const [useCases, setUseCases] = useState<UseCase[]>(defaultUseCases);

  const handleInputChange = (field: keyof ROIInputs, value: string) => {
    setInputs((prev) => {
      // When company size changes, update tier-based values
      if (field === "companySize") {
        const tier = getTierConfig(value as CompanySize);
        return {
          ...prev,
          companySize: value as CompanySize,
          numberOfUsers: tier.employeesDefault.toString(),
          annualLicenseCostBaseSEK: tier.annualLicenseCostSEK.toString(),
        };
      }

      return {
        ...prev,
        [field]: value,
      };
    });
  };

  const handleUseCaseChange = (
    id: string,
    field: keyof UseCase,
    value: boolean | string
  ) => {
    setUseCases((prev) =>
      prev.map((uc) =>
        uc.id === id
          ? {
              ...uc,
              [field]: value,
            }
          : uc
      )
    );
  };

  const results = calculateROI(useCases, inputs);

  return (
    <div className="min-h-screen bg-background">
      {/* <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <img src={mevisioLogo} alt="Mevisio Logo" className="h-12 w-12" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Mevisio ROI Calculator
              </h1>
              <p className="text-muted-foreground">
                Calculate your return on investment based on employee count
              </p>
            </div>
          </div>
        </div>
      </header> */}

      <main className="container mx-auto px-4 py-8 space-y-8">
        <InputsSection inputs={inputs} onInputChange={handleInputChange} rates={rates} />
        <UseCasesSection
          useCases={useCases}
          onUseCaseChange={handleUseCaseChange}
        />
        <ResultsSection results={results} currency={inputs.currency} rates={rates} />
        <ExportSection inputs={inputs} results={results} useCases={useCases} rates={rates} />
        {/* <div id="calculations">
          <CalculationsBreakdown 
            inputs={inputs} 
            results={results} 
            useCases={useCases}
            rates={rates}
          />
        </div> */}
      </main>

      <footer className="border-t mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Adjust your inputs and select use cases to calculate your ROI.
            All calculations are performed in real-time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
