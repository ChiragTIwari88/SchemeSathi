import { Scheme, SchemeMatchExplanation, MatchStatus, SchemeMatchCriterionCheck } from '../types/scheme';
import { UserProfile } from '../types/userProfile';

export function evaluateSchemeEligibility(scheme: Scheme, profile: UserProfile): SchemeMatchExplanation {
  const checks: SchemeMatchCriterionCheck[] = [];
  let score = 0;
  const maxPossibleScore = 100;

  // 1. Beneficiary Category Check
  const isCategoryEligible = scheme.eligibility.eligibleCategories.includes(profile.category) ||
    (profile.gender === 'Female' && scheme.eligibility.genderEligibility === 'Women Only') ||
    (profile.category === 'Traditional Artisan' && scheme.id === 'scheme_pm_vishwakarma');

  if (isCategoryEligible) {
    score += 30;
    checks.push({
      criterion: 'Beneficiary Category',
      userValue: profile.category + (profile.gender === 'Female' ? ' (Women)' : ''),
      schemeLimit: scheme.eligibility.eligibleCategories.join(', '),
      isSatisfied: true,
      explanation: `Target group matched: Directly eligible under ${scheme.verification.nodalAgency} guidelines.`
    });
  } else {
    checks.push({
      criterion: 'Beneficiary Category',
      userValue: profile.category,
      schemeLimit: scheme.eligibility.eligibleCategories.join(', '),
      isSatisfied: false,
      explanation: `This scheme is exclusively allocated for ${scheme.eligibility.eligibleCategories.join(', ')} beneficiaries.`
    });
  }

  // 2. Annual Family Income Check
  const maxIncomeAllowed = scheme.eligibility.maxIncome ?? Infinity;
  const isIncomeEligible = profile.annualFamilyIncome <= maxIncomeAllowed;

  if (isIncomeEligible) {
    score += 25;
    const formattedUserIncome = `₹${(profile.annualFamilyIncome / 100000).toFixed(1)} Lakh`;
    const formattedLimit = maxIncomeAllowed === Infinity ? 'No ceiling' : `Up to ₹${(maxIncomeAllowed / 100000).toFixed(1)} Lakh`;
    checks.push({
      criterion: 'Annual Family Income',
      userValue: formattedUserIncome,
      schemeLimit: formattedLimit,
      isSatisfied: true,
      explanation: 'Within current statutory income ceiling for concessional subsidy and interest rebate.'
    });
  } else {
    const formattedUserIncome = `₹${(profile.annualFamilyIncome / 100000).toFixed(1)} Lakh`;
    const formattedLimit = `Up to ₹${(maxIncomeAllowed / 100000).toFixed(1)} Lakh`;
    checks.push({
      criterion: 'Annual Family Income',
      userValue: formattedUserIncome,
      schemeLimit: formattedLimit,
      isSatisfied: false,
      explanation: `Reported family income (${formattedUserIncome}) exceeds the maximum scheme ceiling of ${formattedLimit}.`
    });
  }

  // 3. Project Cost & Funding Amount Check
  const minCost = scheme.eligibility.minProjectCost || 0;
  const maxCost = scheme.eligibility.maxProjectCost || Infinity;
  const isProjectCostEligible = profile.fundingNeeded >= minCost && profile.fundingNeeded <= maxCost;

  if (isProjectCostEligible) {
    score += 25;
    checks.push({
      criterion: 'Project Funding Requirement',
      userValue: `₹${(profile.fundingNeeded / 100000).toFixed(2)} Lakh`,
      schemeLimit: `₹${(minCost / 100000).toFixed(2)}L - ₹${(maxCost / 100000).toFixed(2)}L`,
      isSatisfied: true,
      explanation: `Requested amount fits comfortably within the scheme's sanctioned loan bracket.`
    });
  } else if (profile.fundingNeeded < minCost) {
    checks.push({
      criterion: 'Project Funding Requirement',
      userValue: `₹${(profile.fundingNeeded / 100000).toFixed(2)} Lakh`,
      schemeLimit: `Min ₹${(minCost / 100000).toFixed(2)} Lakh`,
      isSatisfied: false,
      explanation: `Minimum project outlay for this scheme is ₹${(minCost / 100000).toFixed(2)} Lakh.`
    });
  } else {
    checks.push({
      criterion: 'Project Funding Requirement',
      userValue: `₹${(profile.fundingNeeded / 100000).toFixed(2)} Lakh`,
      schemeLimit: `Max ₹${(maxCost / 100000).toFixed(2)} Lakh`,
      isSatisfied: false,
      explanation: `Requested funding exceeds maximum permissible project cost of ₹${(maxCost / 100000).toFixed(2)} Lakh.`
    });
  }

  // 4. Purpose Match Check
  const isPurposeMatch = scheme.eligibility.allowedPurposes.includes(profile.purpose);
  if (isPurposeMatch) {
    score += 20;
    checks.push({
      criterion: 'Assistance Purpose',
      userValue: formatPurpose(profile.purpose),
      schemeLimit: scheme.eligibility.allowedPurposes.map(formatPurpose).join(', '),
      isSatisfied: true,
      explanation: 'Business activity and assistance purpose aligns with the scheme objectives.'
    });
  } else {
    checks.push({
      criterion: 'Assistance Purpose',
      userValue: formatPurpose(profile.purpose),
      schemeLimit: scheme.eligibility.allowedPurposes.map(formatPurpose).join(', '),
      isSatisfied: false,
      explanation: 'Scheme does not cater to this specific purpose of funding.'
    });
  }

  // Determine Match Status
  let matchStatus: MatchStatus = 'Not Currently Suitable';
  if (score >= 90) {
    matchStatus = 'Strong Match';
  } else if (score >= 70) {
    matchStatus = 'Good Match';
  } else if (score >= 50) {
    matchStatus = 'Potential Match';
  } else {
    matchStatus = 'Not Currently Suitable';
  }

  // Calculate Subsidy or special benefits
  let recommendedSubsidyOrBenefit = 'Concessional interest rate';
  if (scheme.financials.subsidyPercentage) {
    const calculatedSubsidy = Math.min(
      (profile.fundingNeeded * scheme.financials.subsidyPercentage) / 100,
      scheme.financials.maxSubsidyAmount || Infinity
    );
    recommendedSubsidyOrBenefit = `${scheme.financials.subsidyPercentage}% Capital Subsidy (Up to ₹${calculatedSubsidy.toLocaleString('en-IN')})`;
  } else if (scheme.id === 'scheme_pm_vishwakarma') {
    recommendedSubsidyOrBenefit = '₹15,000 Toolkit Incentive + 5% Subsidized Loan';
  }

  return {
    matchStatus,
    summary: getMatchSummary(matchStatus, scheme.name, profile.name),
    checks,
    promoterMarginRequired: scheme.financials.promoterContribution,
    recommendedSubsidyOrBenefit,
    actionableAdvice: getActionableAdvice(matchStatus, scheme)
  };
}

function formatPurpose(purpose: string): string {
  switch (purpose) {
    case 'start_business': return 'Start a New Business';
    case 'expand_business': return 'Expand Existing Business';
    case 'education': return 'Higher Education & Skills';
    case 'buy_equipment': return 'Procure Equipment & Tools';
    case 'working_capital': return 'Working Capital / Stock';
    default: return 'General Financial Assistance';
  }
}

function getMatchSummary(status: MatchStatus, schemeName: string, userName: string): string {
  switch (status) {
    case 'Strong Match':
      return `Outstanding match for ${userName}! Meets statutory category reservation, income limits, and funding range.`;
    case 'Good Match':
      return `Favorable match. Meets essential social and financial criteria with minor adjustments in documentation or margin money.`;
    case 'Potential Match':
      return `Alternative option. Meets general parameters but may have specific requirements or lower priority benefits.`;
    default:
      return `Currently not suitable due to income threshold, enterprise scale, or purpose restrictions.`;
  }
}

function getActionableAdvice(status: MatchStatus, scheme: Scheme): string {
  if (status === 'Strong Match') {
    return `Immediate next step: Generate your Detailed Project Report (DPR) and submit the application to ${scheme.channelPartners[0] || 'designated SCA office'}.`;
  } else if (status === 'Good Match') {
    return 'Verify that you have all prerequisite certificates (Income and Caste certificate with current financial year validity).';
  } else {
    return 'Consider alternative non-concessional MSME options like PM MUDRA Kishor or Stand-Up India.';
  }
}
