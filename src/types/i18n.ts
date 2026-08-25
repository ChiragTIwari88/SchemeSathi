export type Language = 'en' | 'hi' | 'mr';

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    howItWorks: string;
    schemes: string;
    findScheme: string;
    compare: string;
    readiness: string;
    partners: string;
    myJourney: string;
    admin: string;
    login: string;
    demoProfiles: string;
  };
  hero: {
    title: string;
    subtitle: string;
    findButton: string;
    howButton: string;
    aiInputPlaceholder: string;
    aiInputExample: string;
    micTooltip: string;
    listening: string;
    categoryHelpTitle: string;
  };
  categories: {
    startBusiness: string;
    expandBusiness: string;
    education: string;
    equipment: string;
    financialAssistance: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  results: {
    title: string;
    subtitle: string;
    strongMatch: string;
    goodMatch: string;
    potentialMatch: string;
    notSuitable: string;
    whyThisMatch: string;
    viewDetails: string;
    compare: string;
    addToJourney: string;
    disclaimer: string;
  };
  documents: {
    title: string;
    readinessLabel: string;
    completeMissing: string;
    whatIsThis: string;
    generateDPR: string;
  };
  journey: {
    title: string;
    subtitle: string;
    nextStepTitle: string;
    continueButton: string;
    recommendedScheme: string;
  };
  admin: {
    title: string;
    activeSchemes: string;
    verifiedSchemes: string;
    needsReview: string;
    authorizedPartners: string;
  };
}
