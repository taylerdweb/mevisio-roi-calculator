import { ROIInputs } from "@/types/roi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Rates } from "@/utils/fx";
import { convertFromSEK, convertToSEK, Currency } from "@/utils/fx";
import { sanitizeIntInput, toNumber } from "@/utils/inputHelpers";

interface InputsSectionProps {
  inputs: ROIInputs;
  onInputChange: (field: keyof ROIInputs, value: string) => void;
  rates: Rates;
}

export const InputsSection = ({ inputs, onInputChange, rates }: InputsSectionProps) => {
  const currency = inputs.currency as Currency;
  
  // Money fields that need currency conversion
  const moneyFields: Array<keyof ROIInputs> = [
    "hourlyRate",
    "licenseCostPerUserPerMonth",
    "trainingCostPerUser",
    "implementationCost",
  ];

  // Get display value for money fields (convert from SEK to selected currency)
  const getDisplayValue = (field: keyof ROIInputs): string => {
    const sekValueStr = inputs[field];
    
    // If empty, return empty string (user cleared the field)
    if (sekValueStr === "") {
      return "";
    }
    
    // Non-money fields return as-is
    if (!moneyFields.includes(field)) {
      return sekValueStr;
    }
    
    // For money fields, if SEK currency, return as-is
    if (currency === "SEK") {
      return sekValueStr;
    }
    
    // Convert from SEK to selected currency
    const sekValue = toNumber(sekValueStr);
    const converted = convertFromSEK(sekValue, currency, rates);
    return converted.toString();
  };

  // Handle input change for money fields (convert from selected currency to SEK)
  const handleMoneyInputChange = (field: keyof ROIInputs, rawValue: string) => {
    const sanitized = sanitizeIntInput(rawValue);
    
    if (!moneyFields.includes(field)) {
      onInputChange(field, sanitized);
      return;
    }
    
    // If empty, store empty string
    if (sanitized === "") {
      onInputChange(field, "");
      return;
    }
    
    // Convert from selected currency to SEK before storing
    const numValue = toNumber(sanitized);
    const sekValue = convertToSEK(numValue, currency, rates);
    onInputChange(field, sekValue.toString());
  };

  // Handle regular numeric input change
  const handleNumericInputChange = (field: keyof ROIInputs, rawValue: string) => {
    const sanitized = sanitizeIntInput(rawValue);
    onInputChange(field, sanitized);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">General Assumptions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select
              value={inputs.currency}
              onValueChange={(value) => onInputChange("currency", value)}
            >
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="SEK">SEK (kr)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="numberOfUsers">Number of Employees</Label>
            <Input
              id="numberOfUsers"
              type="text"
              inputMode="numeric"
              value={inputs.numberOfUsers}
              onChange={(e) => handleNumericInputChange("numberOfUsers", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="adoptionRate">Adoption Rate (%)</Label>
            <Input
              id="adoptionRate"
              type="text"
              inputMode="numeric"
              value={inputs.adoptionRate}
              onChange={(e) => handleNumericInputChange("adoptionRate", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hourlyRate">Avg. Fully Loaded Hourly Cost</Label>
            <Input
              id="hourlyRate"
              type="text"
              inputMode="numeric"
              value={getDisplayValue("hourlyRate")}
              onChange={(e) => handleMoneyInputChange("hourlyRate", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="workingDaysPerYear">Working Days per Year</Label>
            <Input
              id="workingDaysPerYear"
              type="text"
              inputMode="numeric"
              value={inputs.workingDaysPerYear}
              onChange={(e) => handleNumericInputChange("workingDaysPerYear", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="licenseCostPerUserPerMonth">License Cost per User / Month</Label>
            <Input
              id="licenseCostPerUserPerMonth"
              type="text"
              inputMode="numeric"
              value={getDisplayValue("licenseCostPerUserPerMonth")}
              onChange={(e) => handleMoneyInputChange("licenseCostPerUserPerMonth", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="trainingCostPerUser">Training Cost per User (one-time)</Label>
            <Input
              id="trainingCostPerUser"
              type="text"
              inputMode="numeric"
              value={getDisplayValue("trainingCostPerUser")}
              onChange={(e) => handleMoneyInputChange("trainingCostPerUser", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="implementationCost">Implementation Cost (one-time)</Label>
            <Input
              id="implementationCost"
              type="text"
              inputMode="numeric"
              value={getDisplayValue("implementationCost")}
              onChange={(e) => handleMoneyInputChange("implementationCost", e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
