import { ROIResults } from "@/types/roi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/utils/roiCalculations";
import { TrendingUp, DollarSign, Calendar, Percent } from "lucide-react";
import { Rates } from "@/utils/fx";
import { convertFromSEK, Currency } from "@/utils/fx";

interface ResultsSectionProps {
  results: ROIResults;
  currency: string;
  rates: Rates;
}

export const ResultsSection = ({ results, currency, rates }: ResultsSectionProps) => {
  const currencyType = currency as Currency;
  
  // Convert money values from SEK to selected currency for display
  const convertMoney = (amountSEK: number): number => {
    return convertFromSEK(amountSEK, currencyType, rates);
  };

  const formatNumber = (value: number) => {
    return Math.round(value).toLocaleString();
  };

  const StatCard = ({
    title,
    value,
    icon: Icon,
    variant = "default",
  }: {
    title: string;
    value: string;
    icon: any;
    variant?: "default" | "success" | "primary";
  }) => {
    const colorClasses = {
      default: "text-foreground",
      success: "text-success",
      primary: "text-primary",
    };

    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className={`text-2xl font-bold ${colorClasses[variant]}`}>{value}</p>
            </div>
            <Icon className={`h-8 w-8 ${colorClasses[variant]} opacity-70`} />
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="text-2xl">ROI Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Annual Savings"
              value={formatCurrency(convertMoney(results.totalAnnualSavings), currency)}
              icon={TrendingUp}
              variant="success"
            />
            <StatCard
              title="Year 1 Net Benefit"
              value={formatCurrency(convertMoney(results.netBenefitYear1), currency)}
              icon={DollarSign}
              variant="primary"
            />
            <StatCard
              title="Payback Period"
              value={`${formatNumber(results.paybackMonths)} months`}
              icon={Calendar}
              variant="default"
            />
            <StatCard
              title="3-Year ROI"
              value={`${formatNumber(results.roiYear3)}%`}
              icon={Percent}
              variant="success"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-muted-foreground">First Year Costs</span>
              <span className="font-semibold">
                {formatCurrency(convertMoney(results.firstYearCosts), currency)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-muted-foreground">Annual License Costs</span>
              <span className="font-semibold">
                {formatCurrency(convertMoney(results.totalAnnualCosts), currency)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-muted-foreground">Ongoing Net Benefit (per year)</span>
              <span className="font-semibold text-success">
                {formatCurrency(convertMoney(results.netBenefitOngoing), currency)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">ROI Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-muted-foreground">Year 1 ROI</span>
              <span className="font-semibold">
                {formatNumber(results.roiYear1)}%
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-muted-foreground">3-Year ROI</span>
              <span className="font-semibold text-success">
                {formatNumber(results.roiYear3)}%
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-muted-foreground">Break-even Point</span>
              <span className="font-semibold text-primary">
                {results.paybackMonths < 12 
                  ? `${formatNumber(results.paybackMonths)} months`
                  : `${(results.paybackMonths / 12).toFixed(1)} years`
                }
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
