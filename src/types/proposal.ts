export interface EquipmentItem {
  name: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

export interface ProposalInputForm {
  businessName: string;
  businessType: string;
  industryCategory: string;
  location: string;
  promoterName: string;
  whatWillYouPurchase: string;
  equipmentItems: EquipmentItem[];
  workingCapitalRequired: number;
  totalEstimatedCost: number;
  expectedMonthlyRevenue: number;
  expectedMonthlyExpenses: number;
  numberOfEmployees: number;
  targetMarketDescription?: string;
}

export interface MeansOfFinance {
  promoterContribution: number; // 5% - 10%
  promoterContributionPct: number;
  governmentSubsidy: number; // 15% - 35%
  governmentSubsidyPct: number;
  bankLoanTerm: number;
  bankLoanTermPct: number;
  totalProjectCost: number;
}

export interface FinancialProjections {
  grossMonthlyRevenue: number;
  rawMaterialAndOperatingCosts: number;
  utilitiesAndRent: number;
  wagesPaid: number;
  netMonthlyOperatingIncome: number;
  estimatedMonthlyEMI: number;
  netMonthlySurplus: number;
  annualSurplus: number;
  dscrRatio: number; // Debt Service Coverage Ratio e.g. 1.85
  breakEvenMonths: number;
}

export interface AIProjectProposal {
  id: string;
  businessName: string;
  promoterName: string;
  businessType: string;
  purpose: string;
  location: string;
  createdAt: string;
  estimatedCost: number;
  equipmentSummary: string;
  equipmentList: EquipmentItem[];
  meansOfFinance: MeansOfFinance;
  expectedExpenses: number;
  expectedIncome: number;
  employmentPotential: string;
  financialProjections: FinancialProjections;
  executiveSummary: string;
  swotAnalysis: {
    strengths: string[];
    opportunities: string[];
  };
  isAIGenerated: boolean;
  status: 'Draft' | 'Finalized';
}
