export type DocumentStatus = 'Verified' | 'Action Needed' | 'Uploaded' | 'Optional' | 'Not Required';

export interface DocumentItem {
  id: string;
  name: string;
  category: 'Identity' | 'Income' | 'Social' | 'Business' | 'Banking' | 'Education';
  description: string;
  whyNeeded: string;
  issuingAuthority: string;
  formatAccepted: string;
  status: DocumentStatus;
  sampleTips: string[];
  fileUploadedName?: string;
  uploadedAt?: string;
  isMandatory: boolean;
}

export interface DocumentReadinessScore {
  totalMandatory: number;
  completedCount: number;
  percentage: number;
  missingItems: DocumentItem[];
  readyItems: DocumentItem[];
  statusSummary: 'Ready to Apply' | 'Near Completion (Action Needed)' | 'Needs Document Preparation';
}
