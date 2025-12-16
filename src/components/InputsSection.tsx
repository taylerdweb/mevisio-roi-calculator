import { ROIInputs } from "@/types/roi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface InputsSectionProps {
  inputs: ROIInputs;
  onInputChange: (field: keyof ROIInputs, value: number | string) => void;
}

export const InputsSection = ({ inputs, onInputChange }: InputsSectionProps) => {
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
              type="number"
              min="1"
              value={inputs.numberOfUsers}
              onChange={(e) => onInputChange("numberOfUsers", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="adoptionRate">Adoption Rate (%)</Label>
            <Input
              id="adoptionRate"
              type="number"
              min="0"
              max="100"
              value={inputs.adoptionRate}
              onChange={(e) => onInputChange("adoptionRate", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hourlyRate">Avg. Fully Loaded Hourly Cost</Label>
            <Input
              id="hourlyRate"
              type="number"
              min="0"
              value={inputs.hourlyRate}
              onChange={(e) => onInputChange("hourlyRate", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="workingDaysPerYear">Working Days per Year</Label>
            <Input
              id="workingDaysPerYear"
              type="number"
              min="0"
              value={inputs.workingDaysPerYear}
              onChange={(e) => onInputChange("workingDaysPerYear", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="licenseCostPerUserPerMonth">License Cost per User / Month</Label>
            <Input
              id="licenseCostPerUserPerMonth"
              type="number"
              min="0"
              value={inputs.licenseCostPerUserPerMonth}
              onChange={(e) => onInputChange("licenseCostPerUserPerMonth", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="trainingCostPerUser">Training Cost per User (one-time)</Label>
            <Input
              id="trainingCostPerUser"
              type="number"
              min="0"
              value={inputs.trainingCostPerUser}
              onChange={(e) => onInputChange("trainingCostPerUser", parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="implementationCost">Implementation Cost (one-time)</Label>
            <Input
              id="implementationCost"
              type="number"
              min="0"
              value={inputs.implementationCost}
              onChange={(e) => onInputChange("implementationCost", parseInt(e.target.value) || 0)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
