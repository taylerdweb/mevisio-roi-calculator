import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROIInputs, ROIResults, UseCase } from "@/types/roi";
import { calculateUseCaseSavings, formatCurrency } from "@/utils/roiCalculations";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface CalculationsBreakdownProps {
  inputs: ROIInputs;
  results: ROIResults;
  useCases: UseCase[];
}

export const CalculationsBreakdown = ({
  inputs,
  results,
  useCases,
}: CalculationsBreakdownProps) => {
  const selectedUseCases = useCases.filter(uc => uc.selected);
  const useCaseSavings = selectedUseCases.map(uc => calculateUseCaseSavings(uc, inputs));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>General Assumptions</CardTitle>
          <CardDescription>Input parameters used for calculations</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Number of Users (Employees)</TableCell>
                <TableCell className="text-right">{inputs.numberOfUsers}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Adoption Rate</TableCell>
                <TableCell className="text-right">{inputs.adoptionRate}%</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Hourly Rate</TableCell>
                <TableCell className="text-right">{formatCurrency(inputs.hourlyRate, inputs.currency)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Working Days per Year</TableCell>
                <TableCell className="text-right">{inputs.workingDaysPerYear}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">License Cost per User per Month</TableCell>
                <TableCell className="text-right">{formatCurrency(inputs.licenseCostPerUserPerMonth, inputs.currency)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Training Cost per User</TableCell>
                <TableCell className="text-right">{formatCurrency(inputs.trainingCostPerUser, inputs.currency)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Implementation Cost</TableCell>
                <TableCell className="text-right">{formatCurrency(inputs.implementationCost, inputs.currency)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Use Case Savings Breakdown</CardTitle>
          <CardDescription>Detailed calculations for each selected use case</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Use Case</TableHead>
                <TableHead className="text-right">Users Affected</TableHead>
                <TableHead className="text-right">Minutes Saved/Day</TableHead>
                <TableHead className="text-right">Hours Saved/Year</TableHead>
                <TableHead className="text-right">Annual Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {useCaseSavings.map((saving) => (
                <TableRow key={saving.useCase}>
                  <TableCell className="font-medium">{saving.useCase}</TableCell>
                  <TableCell className="text-right">{Math.round(saving.usersAffected)}</TableCell>
                  <TableCell className="text-right">{saving.minutesSavedPerDay}</TableCell>
                  <TableCell className="text-right">{Math.round(saving.hoursSavedPerYear)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(saving.annualValue, inputs.currency)}</TableCell>
                </TableRow>
              ))}
              <TableRow className="font-bold bg-muted/50">
                <TableCell colSpan={4}>Total Annual Savings</TableCell>
                <TableCell className="text-right">{formatCurrency(results.totalAnnualSavings, inputs.currency)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cost Breakdown</CardTitle>
          <CardDescription>Annual and one-time implementation costs</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Annual License Costs</TableCell>
                <TableCell className="text-right">
                  {inputs.numberOfUsers} users × {formatCurrency(inputs.licenseCostPerUserPerMonth, inputs.currency)} × 12 months
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(results.totalAnnualCosts, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Training Costs (One-time)</TableCell>
                <TableCell className="text-right">
                  {inputs.numberOfUsers} users × {formatCurrency(inputs.trainingCostPerUser, inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(inputs.numberOfUsers * inputs.trainingCostPerUser, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Implementation Cost (One-time)</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(inputs.implementationCost, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow className="font-bold bg-muted/50">
                <TableCell>First Year Total Costs</TableCell>
                <TableCell className="text-right">Annual + One-time Costs</TableCell>
                <TableCell className="text-right">{formatCurrency(results.firstYearCosts, inputs.currency)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ROI Calculations</CardTitle>
          <CardDescription>Return on investment metrics and formulas</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Year 1 Net Benefit</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(results.totalAnnualSavings, inputs.currency)} - {formatCurrency(results.firstYearCosts, inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(results.netBenefitYear1, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Ongoing Annual Net Benefit</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(results.totalAnnualSavings, inputs.currency)} - {formatCurrency(results.totalAnnualCosts, inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(results.netBenefitOngoing, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Payback Period</TableCell>
                <TableCell className="text-right">
                  ({formatCurrency(results.firstYearCosts, inputs.currency)} / {formatCurrency(results.totalAnnualSavings, inputs.currency)}) × 12
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {results.paybackMonths.toFixed(1)} months
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Year 1 ROI</TableCell>
                <TableCell className="text-right">
                  ({formatCurrency(results.netBenefitYear1, inputs.currency)} / {formatCurrency(results.firstYearCosts, inputs.currency)}) × 100
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {results.roiYear1.toFixed(1)}%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">3-Year Total Savings</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(results.totalAnnualSavings, inputs.currency)} × 3 years
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(results.totalAnnualSavings * 3, inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">3-Year Total Costs</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(results.firstYearCosts, inputs.currency)} + ({formatCurrency(results.totalAnnualCosts, inputs.currency)} × 2)
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(results.firstYearCosts + (results.totalAnnualCosts * 2), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow className="font-bold bg-muted/50">
                <TableCell>3-Year ROI</TableCell>
                <TableCell className="text-right">
                  (Total Savings - Total Costs) / Total Costs × 100
                </TableCell>
                <TableCell className="text-right">
                  {results.roiYear3.toFixed(1)}%
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
