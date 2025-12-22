import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROIInputs, ROIResults, UseCase } from "@/types/roi";
import { calculateUseCaseSavings, formatCurrency } from "@/utils/roiCalculations";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Rates } from "@/utils/fx";
import { convertFromSEK, Currency } from "@/utils/fx";
import { toNumber } from "@/utils/inputHelpers";
import { getCompanySizeLabel } from "@/utils/pricingTiers";

interface CalculationsBreakdownProps {
  inputs: ROIInputs;
  results: ROIResults;
  useCases: UseCase[];
  rates: Rates;
}

export const CalculationsBreakdown = ({
  inputs,
  results,
  useCases,
  rates,
}: CalculationsBreakdownProps) => {
  const currency = inputs.currency as Currency;
  
  // Convert money values from SEK to selected currency for display
  const convertMoney = (amountSEK: number): number => {
    return convertFromSEK(amountSEK, currency, rates);
  };

  // Convert money string from SEK to selected currency for display
  const convertMoneyString = (amountSEKStr: string): number => {
    if (amountSEKStr === "") {
      return 0;
    }
    const amountSEK = toNumber(amountSEKStr);
    return convertMoney(amountSEK);
  };
  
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
                <TableCell className="font-medium">Company Size</TableCell>
                <TableCell className="text-right">{getCompanySizeLabel(inputs.companySize)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Number of Employees</TableCell>
                <TableCell className="text-right">{inputs.numberOfUsers}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Adoption Rate</TableCell>
                <TableCell className="text-right">{inputs.adoptionRate}%</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Hourly Rate</TableCell>
                <TableCell className="text-right">{formatCurrency(convertMoneyString(inputs.hourlyRate), inputs.currency)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Working Days per Year</TableCell>
                <TableCell className="text-right">{inputs.workingDaysPerYear}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">License Cost ({inputs.currency}/year)</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(convertMoney(toNumber(inputs.annualLicenseCostBaseSEK)), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Training Cost per User</TableCell>
                <TableCell className="text-right">{formatCurrency(convertMoneyString(inputs.trainingCostPerUser), inputs.currency)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Implementation Cost</TableCell>
                <TableCell className="text-right">{formatCurrency(convertMoneyString(inputs.implementationCost), inputs.currency)}</TableCell>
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
                  <TableCell className="text-right">{formatCurrency(convertMoney(saving.annualValue), inputs.currency)}</TableCell>
                </TableRow>
              ))}
              <TableRow className="font-bold bg-muted/50">
                <TableCell colSpan={4}>Total Annual Savings</TableCell>
                <TableCell className="text-right">{formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)}</TableCell>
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
                  Package license cost (company annual)
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(results.totalAnnualCosts), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Training Costs (One-time)</TableCell>
                <TableCell className="text-right">
                  {inputs.numberOfUsers} users × {formatCurrency(convertMoneyString(inputs.trainingCostPerUser), inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(toNumber(inputs.numberOfUsers) * toNumber(inputs.trainingCostPerUser)), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Implementation Cost (One-time)</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoneyString(inputs.implementationCost), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow className="font-bold bg-muted/50">
                <TableCell>First Year Total Costs</TableCell>
                <TableCell className="text-right">Annual + One-time Costs</TableCell>
                <TableCell className="text-right">{formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)}</TableCell>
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
                  {formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)} - {formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(results.netBenefitYear1), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Ongoing Annual Net Benefit</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)} - {formatCurrency(convertMoney(results.totalAnnualCosts), inputs.currency)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(results.netBenefitOngoing), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Payback Period</TableCell>
                <TableCell className="text-right">
                  ({formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)} / {formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)}) × 12
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {results.paybackMonths.toFixed(1)} months
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Year 1 ROI</TableCell>
                <TableCell className="text-right">
                  ({formatCurrency(convertMoney(results.netBenefitYear1), inputs.currency)} / {formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)}) × 100
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {results.roiYear1.toFixed(1)}%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">3-Year Total Savings</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)} × 3 years
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(results.totalAnnualSavings * 3), inputs.currency)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">3-Year Total Costs</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)} + ({formatCurrency(convertMoney(results.totalAnnualCosts), inputs.currency)} × 2)
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(convertMoney(results.firstYearCosts + (results.totalAnnualCosts * 2)), inputs.currency)}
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
