export type MatchStatus = 'Strong Match' | 'Good Match' | 'Potential Match' | 'Not Currently Suitable';

export type BeneficiaryCategory = 
  | 'SC' 
  | 'ST' 
  | 'OBC' 
  | 'Minority' 
  | 'General/EWS' 
  | 'Women' 
  | 'Divyangjan' 
  | 'Traditional Artisan' 
  | 'Safai Karamchari';

export type SchemePurpose = 
  | 'start_business' 
  | 'expand_business' 
  | 'education' 
  | 'buy_equipment' 
  | 'working_capital'
  | 'other';

export interface EligibilityCriteria {
  minIncome?: number;
  maxIncome?: number; // e.g. 300000 (₹3 Lakh)
  eligibleCategories: BeneficiaryCategory[];
  minProjectCost?: number;
  maxProjectCost: number; // e.g. 500000 (₹5 Lakh)
  minAge?: number;
  maxAge?: number;
  genderEligibility?: 'All' | 'Women Only' | 'Transgender/Special';
  allowedPurposes: SchemePurpose[];
  educationalRequirement?: string;
  statesAllowed?: string[]; // Empty means all India
}

export interface SchemeVerificationInfo {
  source: string; // e.g. 'Ministry of Social Justice and Empowerment, Govt. of India'
  sourceUrl?: string;
  lastVerified: string; // e.g. 'August 2026'
  effectiveFrom: string; // e.g. 'April 2024 (Revised)'
  status: 'Current' | 'Needs Review' | 'Archived';
  ministryOrAgency: string;
  nodalAgency: string; // e.g. 'NSFDC', 'KVIC', 'NBCFDC', 'SIDBI'
}

export interface SchemeFinancials {
  maxLoanAmount: number; // in INR
  subsidyPercentage?: number; // e.g. 35%
  maxSubsidyAmount?: number; // e.g. 175000
  interestRate: string; // e.g. '4% - 6% p.a.'
  promoterContribution: string; // e.g. '5% to 10%'
  repaymentPeriod: string; // e.g. '5 to 7 Years'
  moratoriumPeriod: string; // e.g. '6 Months'
}

export interface SchemeMatchCriterionCheck {
  criterion: string; // e.g. 'Annual Family Income'
  userValue: string; // e.g. '₹2.8 Lakh'
  schemeLimit: string; // e.g. 'Up to ₹3.0 Lakh'
  isSatisfied: boolean;
  explanation: string; // e.g. 'Within current scheme limit'
}

export interface SchemeMatchExplanation {
  matchStatus: MatchStatus;
  summary: string;
  checks: SchemeMatchCriterionCheck[];
  promoterMarginRequired: string;
  recommendedSubsidyOrBenefit: string;
  actionableAdvice: string;
}

export interface Scheme {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: 'Micro Finance' | 'Term Loan' | 'Education' | 'Skill & Toolkit' | 'Women Empowerment';
  shortDescription: string;
  fullOverview: string;
  whoCanApply: string[];
  eligibility: EligibilityCriteria;
  financials: SchemeFinancials;
  requiredDocumentIds: string[];
  applicationSteps: string[];
  channelPartners: string[];
  verification: SchemeVerificationInfo;
  importantNotes: string[];
  featured?: boolean;
}
