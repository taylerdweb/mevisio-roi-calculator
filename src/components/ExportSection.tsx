import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, Printer } from "lucide-react";
import { ROIInputs, ROIResults, UseCase } from "@/types/roi";
import { generatePDF } from "@/utils/pdfExport";
import { Rates } from "@/utils/fx";

interface ExportSectionProps {
  inputs: ROIInputs;
  results: ROIResults;
  useCases: UseCase[];
  rates: Rates;
}

export const ExportSection = ({ inputs, results, useCases, rates }: ExportSectionProps) => {
  const handlePrintExport = () => {
    window.print();
  };

  const handlePDFExport = async () => {
    await generatePDF(inputs, results, useCases, rates);
  };

  return (
    <Card className="print:hidden">
      <CardHeader>
        <CardTitle>Export Options</CardTitle>
        <CardDescription>
          Download your ROI calculations for presentations and proposals
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-4">
        <Button onClick={handlePDFExport} className="gap-2">
          <Download className="h-4 w-4" />
          Export as PDF
        </Button>
        <Button onClick={handlePrintExport} variant="outline" className="gap-2">
          <Printer className="h-4 w-4" />
          Print Report
        </Button>
        {/* <Button variant="outline" className="gap-2" asChild>
          <a href="#calculations" className="no-underline">
            <FileText className="h-4 w-4" />
            View Detailed Calculations
          </a>
        </Button> */}
      </CardContent>
    </Card>
  );
};
