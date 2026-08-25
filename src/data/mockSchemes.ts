import { Scheme } from '../types/scheme';

export const mockSchemes: Scheme[] = [
  {
    id: 'scheme_nsfdc_term',
    name: 'NSFDC Term Loan & Micro Credit Scheme',
    shortName: 'NSFDC Term Loan',
    tagline: 'Concessional credit for income-generating self-employment projects for Scheduled Caste entrepreneurs.',
    category: 'Term Loan',
    shortDescription: 'Provides financial assistance up to ₹5.0 Lakh for viable commercial enterprises, tailoring, small manufacturing, and retail trade at a highly concessional interest rate of 5%-6% p.a.',
    fullOverview: 'The National Scheduled Castes Finance and Development Corporation (NSFDC) provides Term Loan financial assistance to target group beneficiaries having annual family income up to ₹3.00 Lakh. Under this scheme, financial assistance is extended for setting up small enterprises, acquiring capital machinery, and meeting working capital needs. The loan is disbursed through State Channelising Agencies (SCAs) such as MPBCDC in Maharashtra.',
    whoCanApply: [
      'Individuals belonging to the Scheduled Caste (SC) community.',
      'Annual family income should not exceed ₹3,00,000/- per annum.',
      'Age between 18 and 50 years with basic experience or aptitude in the chosen trade.',
      'Must possess a valid caste and annual income certificate issued by a competent revenue authority.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 300000,
      eligibleCategories: ['SC'],
      minProjectCost: 20000,
      maxProjectCost: 500000,
      minAge: 18,
      maxAge: 55,
      genderEligibility: 'All',
      allowedPurposes: ['start_business', 'expand_business', 'buy_equipment', 'working_capital'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 500000,
      subsidyPercentage: 20,
      maxSubsidyAmount: 50000,
      interestRate: '5.0% - 6.0% p.a.',
      promoterContribution: '5% of project cost',
      repaymentPeriod: '5 to 7 Years (Monthly/Quarterly)',
      moratoriumPeriod: '6 Months initial gestation'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank', 'doc_proposal'],
    applicationSteps: [
      'Fill profile and verify eligibility criteria on SchemeSathi.',
      'Generate and download the AI Detailed Project Report (DPR).',
      'Submit the application packet to the District Office of State Channelising Agency (e.g., MPBCDC Nashik) or partner Public Sector Bank.',
      'Physical/Digital verification of trade premises and documents by field officer.',
      'Sanction letter issuance and direct loan disbursal to vendor/borrower bank account.'
    ],
    channelPartners: ['MPBCDC District Office', 'Bank of Maharashtra Lead Bank', 'District Industries Centre (DIC)'],
    verification: {
      source: 'Ministry of Social Justice & Empowerment, Govt. of India',
      sourceUrl: 'https://nsfdc.nic.in',
      lastVerified: 'August 2026',
      effectiveFrom: 'April 2024 (Operational)',
      status: 'Current',
      ministryOrAgency: 'Ministry of Social Justice & Empowerment',
      nodalAgency: 'NSFDC / State Channelising Agencies'
    },
    importantNotes: [
      'Promoter needs to arrange only 5% margin money for projects up to ₹2.0 Lakh.',
      'Subsidies are credited upfront to reduce total interest liability.',
      'Zero processing fee for loans below ₹2 Lakh for individual artisans and micro-enterprises.'
    ],
    featured: true
  },
  {
    id: 'scheme_pm_mudra_kishor',
    name: 'Pradhan Mantri MUDRA Yojana (Kishor Category)',
    shortName: 'PM MUDRA (Kishor)',
    tagline: 'Collateral-free business credit from ₹50,000 up to ₹5 Lakh for expanding and establishing micro-enterprises.',
    category: 'Micro Finance',
    shortDescription: 'Offers collateral-free business loans between ₹50,000 and ₹5,00,000 for non-corporate, non-farm small/micro enterprises with competitive commercial bank interest rates.',
    fullOverview: 'PMMY Kishor caters to budding entrepreneurs who have already initiated their business or need structured capital to procure equipment, stock, and setup expenses. It requires no collateral security and provides a MUDRA Debit Card for flexible working capital withdrawal.',
    whoCanApply: [
      'Any Indian citizen running or planning a non-farm income-generating activity.',
      'Artisans, small manufacturers, service providers, shopkeepers, and repair units.',
      'No specific caste income ceiling, making it a viable alternative for applicants above targeted scheme limits.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 1500000,
      eligibleCategories: ['SC', 'ST', 'OBC', 'Minority', 'General/EWS', 'Women', 'Divyangjan', 'Traditional Artisan', 'Safai Karamchari'],
      minProjectCost: 50000,
      maxProjectCost: 500000,
      minAge: 18,
      maxAge: 65,
      genderEligibility: 'All',
      allowedPurposes: ['start_business', 'expand_business', 'buy_equipment', 'working_capital'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 500000,
      interestRate: '8.5% - 10.5% p.a. (Bank linked)',
      promoterContribution: '10% to 15%',
      repaymentPeriod: '3 to 5 Years',
      moratoriumPeriod: 'Up to 6 Months'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_bank', 'doc_proposal'],
    applicationSteps: [
      'Prepare project summary and equipment quotations.',
      'Apply online through Udyamimitra portal or visit nearest commercial bank/RRB branch.',
      'Submit KYC, Udyam Registration, and business address proof.',
      'Credit evaluation and loan sanction under Credit Guarantee Fund for Micro Units (CGFMU).'
    ],
    channelPartners: ['Bank of Maharashtra Lead Bank', 'State Bank of India', 'Canara Bank', 'Union Bank of India'],
    verification: {
      source: 'Department of Financial Services, Ministry of Finance, Govt. of India',
      sourceUrl: 'https://mudra.org.in',
      lastVerified: 'August 2026',
      effectiveFrom: 'Current Financial Year',
      status: 'Current',
      ministryOrAgency: 'Ministry of Finance',
      nodalAgency: 'MUDRA Ltd / Commercial Banks'
    },
    importantNotes: [
      'Zero collateral security required under CGFMU guarantee coverage.',
      'MUDRA Card issued for hassle-free working capital cash withdrawals.'
    ],
    featured: true
  },
  {
    id: 'scheme_pmegp',
    name: "Prime Minister's Employment Generation Programme (PMEGP)",
    shortName: 'PMEGP Scheme',
    tagline: 'Credit-linked capital subsidy up to 35% for setting up micro-enterprises and service units.',
    category: 'Term Loan',
    shortDescription: 'Provides credit-linked capital subsidy up to 35% for special category beneficiaries (SC/ST/OBC/Women/Minorities/Rural) for projects up to ₹50 Lakh (Manufacturing) and ₹20 Lakh (Service).',
    fullOverview: 'PMEGP is a flagship central sector scheme administered by KVIC and DICs. It empowers first-generation entrepreneurs by providing high capital subsidies. For special category beneficiaries in rural areas, the government contributes 35% of the project cost as margin money subsidy.',
    whoCanApply: [
      'Any individual above 18 years of age.',
      'At least 8th standard pass for projects costing above ₹10 Lakh in manufacturing and ₹5 Lakh in service sector.',
      'Special category status gives enhanced 35% rural and 25% urban subsidy with only 5% promoter contribution.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 2000000,
      eligibleCategories: ['SC', 'ST', 'OBC', 'Minority', 'Women', 'Divyangjan', 'General/EWS'],
      minProjectCost: 100000,
      maxProjectCost: 5000000,
      minAge: 18,
      maxAge: 60,
      genderEligibility: 'All',
      allowedPurposes: ['start_business', 'expand_business', 'buy_equipment'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 5000000,
      subsidyPercentage: 35,
      maxSubsidyAmount: 1750000,
      interestRate: '9.0% - 11.0% p.a. (Subsidy adjusted)',
      promoterContribution: '5% for Special Category / 10% General',
      repaymentPeriod: '3 to 7 Years after lock-in',
      moratoriumPeriod: 'Up to 12 Months'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank', 'doc_proposal'],
    applicationSteps: [
      'Prepare comprehensive Detailed Project Report (DPR).',
      'Submit online application on KVIC e-portal specifying DIC / KVIB agency.',
      'District Level Task Force Committee (DLTFC) reviews and forwards to designated bank branch.',
      'EDP training completion (Physical or e-Portal).',
      'Disbursal and lock-in of margin money subsidy in TDR account for 3 years.'
    ],
    channelPartners: ['District Industries Centre (DIC)', 'Khadi & Village Industries Board (KVIB)', 'Lead District Public Sector Bank'],
    verification: {
      source: 'Ministry of Micro, Small and Medium Enterprises (MSME)',
      sourceUrl: 'https://kviconline.gov.in/pmegpeportal',
      lastVerified: 'August 2026',
      effectiveFrom: 'Revised 2024 Guidelines',
      status: 'Current',
      ministryOrAgency: 'Ministry of MSME',
      nodalAgency: 'KVIC / DIC / State KVIB'
    },
    importantNotes: [
      'Subsidy kept in interest-free Term Deposit Receipt (TDR) for 3 years, then credited to loan account.',
      'Mandatory Entrepreneurship Development Programme (EDP) training provided free of cost.'
    ],
    featured: true
  },
  {
    id: 'scheme_mahila_samriddhi',
    name: 'Mahila Samriddhi Yojana (NSFDC / NBCFDC)',
    shortName: 'Mahila Samriddhi',
    tagline: 'Micro-credit assistance exclusively for marginalized women entrepreneurs at just 4% interest.',
    category: 'Women Empowerment',
    shortDescription: 'Dedicated financial scheme offering micro-credit up to ₹1,40,000 for women belonging to SC/OBC categories to start petty trade, tailoring, dairy, or food processing at an ultra-low 4% p.a. interest rate.',
    fullOverview: 'Mahila Samriddhi Yojana is targeted at empowering rural and urban marginalized women. It enables self-reliance by financing small business activities directly or through Self Help Groups (SHGs) with zero processing fees and relaxed collateral norms.',
    whoCanApply: [
      'Women belonging to Scheduled Castes (SC) or Backward Classes (OBC).',
      'Annual household income within ₹3,00,000/-.',
      'Age between 18 and 55 years.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 300000,
      eligibleCategories: ['SC', 'OBC', 'Women'],
      minProjectCost: 20000,
      maxProjectCost: 140000,
      minAge: 18,
      maxAge: 55,
      genderEligibility: 'Women Only',
      allowedPurposes: ['start_business', 'expand_business', 'buy_equipment', 'working_capital'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 140000,
      subsidyPercentage: 25,
      maxSubsidyAmount: 35000,
      interestRate: '4.0% p.a. fixed',
      promoterContribution: 'Nil to 5%',
      repaymentPeriod: '3 to 4 Years (Quarterly)',
      moratoriumPeriod: '3 Months'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank'],
    applicationSteps: [
      'Submit application through State Channelising Agency or recognized SHG.',
      'Verification of identity and family income certificate.',
      'Direct credit sanction to beneficiary savings account.'
    ],
    channelPartners: ['MPBCDC District Office', 'Mahila Arthik Vikas Mahamandal (MAVIM)', 'Lead District Public Sector Bank'],
    verification: {
      source: 'National Scheduled Castes Finance & Development Corporation (NSFDC)',
      sourceUrl: 'https://nsfdc.nic.in/en/mahila-samriddhi-yojana',
      lastVerified: 'August 2026',
      effectiveFrom: 'April 2024',
      status: 'Current',
      ministryOrAgency: 'Ministry of Social Justice & Empowerment',
      nodalAgency: 'NSFDC / State Women Development Corporations'
    },
    importantNotes: [
      'Lowest interest rate (4% p.a.) in the microfinance segment.',
      'Ideal for home-based tailoring, pickle making, and small dairy businesses.'
    ]
  },
  {
    id: 'scheme_pm_vishwakarma',
    name: 'PM Vishwakarma Scheme',
    shortName: 'PM Vishwakarma',
    tagline: 'End-to-end holistic support for traditional artisans, tailors, carpenters, and craftsmen.',
    category: 'Skill & Toolkit',
    shortDescription: 'Offers collateral-free enterprise credit up to ₹3 Lakh (₹1L in Tranche 1 + ₹2L in Tranche 2) at a subsidized 5% interest rate, plus ₹15,000 modern toolkit incentive and skill stipend.',
    fullOverview: 'PM Vishwakarma provides comprehensive institutional credit, advanced skill training, modern digital toolkits, and market linkage for 18 traditional trades including Tailors (Darzi), Blacksmiths, Potters, Carpenters, and Cobblers.',
    whoCanApply: [
      'An artisan or craftsperson working with hands and tools in one of the 18 family-based traditional trades (e.g. Darzi / Tailor, Carpenter, Mason, etc.).',
      'Minimum age 18 years on date of registration.',
      'Not availed similar central/state credit scheme loans in past 5 years.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 500000,
      eligibleCategories: ['Traditional Artisan', 'SC', 'ST', 'OBC', 'Minority', 'General/EWS', 'Women'],
      minProjectCost: 15000,
      maxProjectCost: 300000,
      minAge: 18,
      maxAge: 65,
      genderEligibility: 'All',
      allowedPurposes: ['start_business', 'buy_equipment', 'working_capital'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 300000,
      subsidyPercentage: 0,
      interestRate: '5.0% p.a. (Govt provides 8% interest subvention)',
      promoterContribution: '0% (Nil)',
      repaymentPeriod: '18 Months (Tranche 1), 30 Months (Tranche 2)',
      moratoriumPeriod: '3 Months'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_bank'],
    applicationSteps: [
      'Biometric e-KYC registration at nearest Common Service Centre (CSC).',
      'Gram Panchayat / Urban Local Body (ULB) verification.',
      '5-7 days basic skill training with ₹500/day daily stipend.',
      '₹15,000 e-Voucher for modern toolkit procurement.',
      'First tranche collateral-free loan sanction of up to ₹1,00,000.'
    ],
    channelPartners: ['Common Service Centre (CSC) Seva Kendra', 'Lead District Public Sector Bank', 'District Industries Centre (DIC)'],
    verification: {
      source: 'Ministry of MSME & Ministry of Skill Development, Govt. of India',
      sourceUrl: 'https://pmvishwakarma.gov.in',
      lastVerified: 'August 2026',
      effectiveFrom: 'Active Central Sector Scheme',
      status: 'Current',
      ministryOrAgency: 'Ministry of MSME',
      nodalAgency: 'MSME / SIDBI / Scheduled Banks'
    },
    importantNotes: [
      'Includes ₹15,000 instant grant for acquiring modern electric machinery / toolkits.',
      'No income certificate or caste certificate strictly required if verified by Local Body / Trade Guild.'
    ],
    featured: true
  },
  {
    id: 'scheme_standup_india',
    name: 'Stand-Up India Scheme',
    shortName: 'Stand-Up India',
    tagline: 'Bank loans between ₹10 Lakh and ₹1 Crore for Greenfield SC/ST & Women Enterprises.',
    category: 'Term Loan',
    shortDescription: 'Facilitates composite bank loans from ₹10 Lakh to ₹1 Crore to at least one SC or ST borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise.',
    fullOverview: 'Stand-Up India anchors commercial manufacturing, services, agri-allied, and trading ventures. It bridges the funding gap for scaling enterprises led by marginalized communities and women entrepreneurs.',
    whoCanApply: [
      'SC/ST and/or Women entrepreneurs above 18 years of age.',
      'Loan applicable for Greenfield (first-time venture) in manufacturing, services, trading, or agri-allied sector.',
      'In case of non-individual enterprises, at least 51% shareholding should be held by SC/ST/Women.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 5000000,
      eligibleCategories: ['SC', 'ST', 'Women'],
      minProjectCost: 1000000,
      maxProjectCost: 10000000,
      minAge: 18,
      maxAge: 65,
      genderEligibility: 'All',
      allowedPurposes: ['start_business', 'expand_business', 'buy_equipment'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 10000000,
      interestRate: 'Lowest applicable rate (MCLR + 3% + Tenor Premium)',
      promoterContribution: '15% margin money (Can converge with state subsidies to reduce to 10%)',
      repaymentPeriod: '7 Years',
      moratoriumPeriod: 'Up to 18 Months'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank', 'doc_proposal'],
    applicationSteps: [
      'Draft formal Detailed Project Report (DPR) with financial cashflows.',
      'Apply online via Stand-Up India portal or visit designated Lead Bank branch.',
      'Credit committee appraisal and sanction under Credit Guarantee Scheme for Stand Up India (NCGTC).'
    ],
    channelPartners: ['Bank of Maharashtra Lead Bank', 'State Bank of India', 'SIDBI Stand-Up Connect Centre'],
    verification: {
      source: 'Department of Financial Services, Ministry of Finance',
      sourceUrl: 'https://standupmitra.in',
      lastVerified: 'August 2026',
      effectiveFrom: 'Active Scheme',
      status: 'Current',
      ministryOrAgency: 'Ministry of Finance',
      nodalAgency: 'SIDBI / Scheduled Commercial Banks'
    },
    importantNotes: [
      'Covers composite loan (Term loan + working capital component).',
      'Dedicated handholding support provided by SIDBI and DIC offices.'
    ]
  },
  {
    id: 'scheme_nbcfdc_education',
    name: 'NBCFDC / NSFDC Higher Education Loan Scheme',
    shortName: 'Higher Education Loan',
    tagline: 'Concessional education loan up to ₹15 Lakh for technical and professional degree programs.',
    category: 'Education',
    shortDescription: 'Provides concessional education loans up to ₹15.0 Lakh (in India) and ₹20.0 Lakh (Abroad) at 3.5% - 4% p.a. for students belonging to Backward Classes and SC categories with family income up to ₹3.0 Lakh.',
    fullOverview: 'Designed to ensure that marginalized youth can pursue higher professional courses (Engineering, Medical, MBA, MCA, ITI Diploma) without financial constraints. Features full interest subsidy during course period.',
    whoCanApply: [
      'Students belonging to SC or OBC categories.',
      'Annual family income below ₹3,00,000/- p.a.',
      'Secured admission in approved technical or professional degree/diploma courses.'
    ],
    eligibility: {
      minIncome: 0,
      maxIncome: 300000,
      eligibleCategories: ['SC', 'OBC', 'ST', 'Minority'],
      minProjectCost: 50000,
      maxProjectCost: 1500000,
      minAge: 16,
      maxAge: 35,
      genderEligibility: 'All',
      allowedPurposes: ['education'],
      statesAllowed: []
    },
    financials: {
      maxLoanAmount: 1500000,
      interestRate: '3.5% p.a. (Women) / 4.0% p.a. (Men)',
      promoterContribution: 'Nil (100% funded for eligible expenditure)',
      repaymentPeriod: 'Up to 10 Years after course completion',
      moratoriumPeriod: 'Course duration + 1 Year'
    },
    requiredDocumentIds: ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank'],
    applicationSteps: [
      'Submit admission proof and fee structure from recognized institution.',
      'Apply through State Channelising Agency or e-portal.',
      'Direct disbursement of semester tuition fees to educational institution.'
    ],
    channelPartners: ['State Backward Class Development Corporation', 'Lead District Bank'],
    verification: {
      source: 'National Backward Classes Finance & Development Corporation (NBCFDC)',
      sourceUrl: 'https://nbcfdc.gov.in',
      lastVerified: 'August 2026',
      effectiveFrom: 'April 2024',
      status: 'Current',
      ministryOrAgency: 'Ministry of Social Justice & Empowerment',
      nodalAgency: 'NBCFDC / NSFDC'
    },
    importantNotes: [
      'Full interest holiday / moratorium during the entire course duration plus 1 year grace period.',
      'Special 0.5% interest rebate for female students.'
    ]
  }
];
