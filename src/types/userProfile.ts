import { BeneficiaryCategory, SchemePurpose } from './scheme';

export interface UserProfile {
  name: string;
  phone?: string;
  purpose: SchemePurpose;
  purposeDescription?: string; // Natural language e.g. "I need ₹1.2 lakh to start a tailoring business"
  fundingNeeded: number; // in INR e.g. 120000
  annualFamilyIncome: number; // in INR e.g. 280000
  category: BeneficiaryCategory;
  state: string; // e.g. 'Maharashtra'
  district: string; // e.g. 'Nashik'
  gender: 'Male' | 'Female' | 'Other';
  age: number; // e.g. 29
  educationLevel: 'Below 8th' | '10th Pass' | '12th Pass' | 'Graduate/Diploma' | 'Post Graduate';
  businessType?: string; // e.g. 'Tailoring & Garment Manufacturing'
  hasPriorExperience?: boolean;
  hasCasteCertificate?: boolean;
  hasIncomeCertificate?: boolean;
  hasAadhaarLinkedBank?: boolean;
  isDifferentlyAbled?: boolean;
}

export interface DemoScenario {
  id: string;
  badge: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  description: string;
  profile: UserProfile;
  expectedMatchSchemeId: string;
  keyHighlight: string;
}
