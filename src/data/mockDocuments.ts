import { DocumentItem } from '../types/document';

export const mockDocuments: DocumentItem[] = [
  {
    id: 'doc_aadhaar',
    name: 'Aadhaar Card (Identity & Address Proof)',
    category: 'Identity',
    description: 'Government issued unique 12-digit biometric identity card with current address and mobile linkage.',
    whyNeeded: 'Mandated for direct benefit transfer (DBT) subsidy credit and KYC compliance under RBI guidelines.',
    issuingAuthority: 'Unique Identification Authority of India (UIDAI)',
    formatAccepted: 'PDF, JPG (Max 2MB) or DigiLocker XML verification',
    status: 'Verified',
    sampleTips: [
      'Ensure phone number is linked for OTP verification',
      'Name must match exactly with bank account name',
      'Address should match the operational district'
    ],
    fileUploadedName: 'aadhaar_rahul_verified.pdf',
    uploadedAt: '2026-08-20T10:30:00Z',
    isMandatory: true,
  },
  {
    id: 'doc_income',
    name: 'Annual Income Certificate',
    category: 'Income',
    description: 'Official revenue document certifying total family income from all sources for the financial year.',
    whyNeeded: 'Verifies beneficiary eligibility within concessional income thresholds (e.g., family income up to ₹3,00,000 p.a.).',
    issuingAuthority: 'Tehsildar / Sub-Divisional Magistrate (SDM) / Revenue Officer',
    formatAccepted: 'Signed Certificate with QR code / Barcode (PDF)',
    status: 'Verified',
    sampleTips: [
      'Must be issued within the last 12 months (valid for current FY)',
      'Should mention total household income, not just individual income'
    ],
    fileUploadedName: 'income_cert_tehsildar_nashik.pdf',
    uploadedAt: '2026-08-21T14:15:00Z',
    isMandatory: true,
  },
  {
    id: 'doc_caste',
    name: 'Caste / Community Certificate',
    category: 'Social',
    description: 'Official proof of belonging to Scheduled Caste (SC), ST, OBC, or recognized marginalized community.',
    whyNeeded: 'Required for special development corporation schemes (NSFDC, NSTFDC, NBCFDC) and priority subsidies.',
    issuingAuthority: 'Competent District Revenue Authority / Caste Scrutiny Committee',
    formatAccepted: 'Certified PDF or MahaOnline / e-District Verification number',
    status: 'Verified',
    sampleTips: [
      'Must have official government seal and registration number',
      'Verification barcode ensures fast-track approval without physical verification delay'
    ],
    fileUploadedName: 'sc_caste_certificate_nashik.pdf',
    uploadedAt: '2026-08-21T14:20:00Z',
    isMandatory: true,
  },
  {
    id: 'doc_bank',
    name: 'Bank Passbook & 6-Month Statement',
    category: 'Banking',
    description: 'Bank passbook front page with IFSC code and recent 6-month transaction history.',
    whyNeeded: 'Verifies active banking relationship, financial discipline, and account details for subsidy disbursement.',
    issuingAuthority: 'Scheduled Commercial Bank / Public Sector Bank / Regional Rural Bank',
    formatAccepted: 'Bank Passbook Photo or e-Statement PDF',
    status: 'Verified',
    sampleTips: [
      'Account must be Aadhaar-seeded for DBT benefits',
      'Clear legible IFSC code and account number is required'
    ],
    fileUploadedName: 'bank_of_maharashtra_passbook.pdf',
    uploadedAt: '2026-08-22T09:00:00Z',
    isMandatory: true,
  },
  {
    id: 'doc_proposal',
    name: 'Detailed Project Report (DPR) & Cost Summary',
    category: 'Business',
    description: 'Detailed proposal specifying business objectives, machinery quotation, operational costs, revenue projections, and employment potential.',
    whyNeeded: 'Bank credit officers and loan sanctioning committees evaluate project financial viability and repayment capacity based on this document.',
    issuingAuthority: 'Generated via SchemeSathi AI or certified Chartered Accountant / DIC Consultant',
    formatAccepted: 'PDF Document with Cost Sheet and Means of Finance',
    status: 'Action Needed',
    sampleTips: [
      'Include realistic machinery prices with GST quotations',
      'Show positive Debt Service Coverage Ratio (DSCR > 1.5)',
      'Highlight self-promoter margin contribution (5% to 10%)'
    ],
    isMandatory: true,
  },
  {
    id: 'doc_quotation',
    name: 'Machinery / Equipment Vendor Quotation',
    category: 'Business',
    description: 'Proforma invoice or official quotation from authorized dealers for machines, raw materials, or tools to be purchased.',
    whyNeeded: 'Prevents diversion of loan funds and ensures direct disbursement to certified equipment vendors.',
    issuingAuthority: 'GST-Registered Machinery Dealer / Equipment Manufacturer',
    formatAccepted: 'Formal Quoting Letter / GST Invoice on Vendor Letterhead',
    status: 'Optional',
    sampleTips: [
      'Quotation must clearly state GSTIN and bank details of vendor',
      'Must be valid for at least 60 days from date of submission'
    ],
    isMandatory: false,
  },
  {
    id: 'doc_domicile',
    name: 'Domicile / Residence Certificate',
    category: 'Identity',
    description: 'Proof of residing in the state/district for minimum required period.',
    whyNeeded: 'Verifies territorial jurisdiction for state channelising agency grants.',
    issuingAuthority: 'District Magistrate / Tehsildar',
    formatAccepted: 'PDF / Verified Document',
    status: 'Verified',
    sampleTips: [
      'Electricity bill or Voter ID can act as supplementary address proof'
    ],
    isMandatory: false,
  }
];
