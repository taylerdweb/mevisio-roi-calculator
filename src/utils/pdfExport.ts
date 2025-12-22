import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { ROIInputs, ROIResults, UseCase } from "@/types/roi";
import { calculateUseCaseSavings, formatCurrency } from "./roiCalculations";
import { Rates } from "./fx";
import { convertFromSEK, Currency } from "./fx";
import { toNumber } from "./inputHelpers";
import { getCompanySizeLabel } from "./pricingTiers";

export const generatePDF = async (
  inputs: ROIInputs,
  results: ROIResults,
  useCases: UseCase[],
  rates: Rates
) => {
  const currency = inputs.currency as Currency;
  
  // Convert money values from SEK to selected currency for display
  const convertMoney = (amountSEK: number): number => {
    return convertFromSEK(amountSEK, currency, rates);
  };
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // Title
  pdf.setFontSize(24);
  pdf.setTextColor(30, 66, 159); // Primary color
  pdf.text("Mevisio ROI Calculator", margin, yPosition);
  yPosition += 15;

  // Subtitle
  pdf.setFontSize(12);
  pdf.setTextColor(100, 100, 100);
  pdf.text("Return on Investment Analysis", margin, yPosition);
  yPosition += 15;

  // Summary Section
  pdf.setFontSize(16);
  pdf.setTextColor(0, 0, 0);
  pdf.text("Executive Summary", margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  const summaryData = [
    ["Total Annual Savings", formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency)],
    ["First Year Net Benefit", formatCurrency(convertMoney(results.netBenefitYear1), inputs.currency)],
    ["Payback Period", `${results.paybackMonths.toFixed(1)} months`],
    ["Year 1 ROI", `${results.roiYear1.toFixed(1)}%`],
    ["3-Year ROI", `${results.roiYear3.toFixed(1)}%`],
  ];

  summaryData.forEach(([label, value]) => {
    pdf.setFont("helvetica", "bold");
    pdf.text(label, margin, yPosition);
    pdf.setFont("helvetica", "normal");
    pdf.text(value, margin + 80, yPosition);
    yPosition += 7;
  });

  yPosition += 10;

  // General Assumptions
  if (yPosition > pageHeight - 60) {
    pdf.addPage();
    yPosition = margin;
  }

  pdf.setFontSize(16);
  pdf.setTextColor(0, 0, 0);
  pdf.text("General Assumptions", margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  const assumptions = [
    ["Company Size", getCompanySizeLabel(inputs.companySize)],
    ["Number of Employees", inputs.numberOfUsers],
    ["Adoption Rate", `${inputs.adoptionRate}%`],
    ["Hourly Rate", formatCurrency(convertMoney(toNumber(inputs.hourlyRate)), inputs.currency)],
    ["Working Days per Year", inputs.workingDaysPerYear],
    [`License Cost (${inputs.currency}/year)`, formatCurrency(convertMoney(toNumber(inputs.annualLicenseCostBaseSEK)), inputs.currency)],
    ["Training Cost per User", formatCurrency(convertMoney(toNumber(inputs.trainingCostPerUser)), inputs.currency)],
    ["Implementation Cost", formatCurrency(convertMoney(toNumber(inputs.implementationCost)), inputs.currency)],
  ];

  assumptions.forEach(([label, value]) => {
    pdf.text(label, margin, yPosition);
    pdf.text(value, margin + 80, yPosition);
    yPosition += 7;
  });

  yPosition += 10;

  // Use Case Breakdown
  pdf.addPage();
  yPosition = margin;

  pdf.setFontSize(16);
  pdf.text("Use Case Savings Breakdown", margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(9);
  const selectedUseCases = useCases.filter(uc => uc.selected);
  const useCaseSavings = selectedUseCases.map(uc => calculateUseCaseSavings(uc, inputs));

  // Table headers
  pdf.setFont("helvetica", "bold");
  pdf.text("Use Case", margin, yPosition);
  pdf.text("Users", margin + 70, yPosition);
  pdf.text("Min/Day", margin + 95, yPosition);
  pdf.text("Hours/Year", margin + 120, yPosition);
  pdf.text("Annual Value", margin + 150, yPosition);
  yPosition += 7;

  pdf.setFont("helvetica", "normal");
  useCaseSavings.forEach((saving) => {
    if (yPosition > pageHeight - 20) {
      pdf.addPage();
      yPosition = margin;
    }

    const useCaseName = saving.useCase.length > 30 
      ? saving.useCase.substring(0, 27) + "..." 
      : saving.useCase;

    pdf.text(useCaseName, margin, yPosition);
    pdf.text(Math.round(saving.usersAffected).toString(), margin + 70, yPosition);
    pdf.text(saving.minutesSavedPerDay.toString(), margin + 95, yPosition);
    pdf.text(Math.round(saving.hoursSavedPerYear).toString(), margin + 120, yPosition);
    pdf.text(formatCurrency(convertMoney(saving.annualValue), inputs.currency), margin + 150, yPosition);
    yPosition += 7;
  });

  yPosition += 5;
  pdf.setFont("helvetica", "bold");
  pdf.text("Total Annual Savings", margin, yPosition);
  pdf.text(formatCurrency(convertMoney(results.totalAnnualSavings), inputs.currency), margin + 150, yPosition);

  // Cost Breakdown
  yPosition += 15;
  if (yPosition > pageHeight - 60) {
    pdf.addPage();
    yPosition = margin;
  }

  pdf.setFontSize(16);
  pdf.text("Cost Breakdown", margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  const costs = [
    ["Annual License Costs", formatCurrency(convertMoney(results.totalAnnualCosts), inputs.currency)],
    ["Training Costs (One-time)", formatCurrency(convertMoney(toNumber(inputs.numberOfUsers) * toNumber(inputs.trainingCostPerUser)), inputs.currency)],
    ["Implementation Cost (One-time)", formatCurrency(convertMoney(toNumber(inputs.implementationCost)), inputs.currency)],
    ["First Year Total Costs", formatCurrency(convertMoney(results.firstYearCosts), inputs.currency)],
  ];

  costs.forEach(([label, value]) => {
    pdf.text(label, margin, yPosition);
    pdf.text(value, margin + 80, yPosition);
    yPosition += 7;
  });

  // Save PDF
  pdf.save(`Mevisio-ROI-Calculator-${new Date().toISOString().split('T')[0]}.pdf`);
};
