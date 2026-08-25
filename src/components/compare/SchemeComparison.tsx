import React from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { schemeService } from '../../services/schemeService';
import { MatchBadge } from '../common/Badge';
import { VerificationBadge } from '../common/VerificationBadge';
import { 
  Layers, 
  Check, 
  X, 
  ArrowLeft, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  FileCheck2,
  Trash2
} from 'lucide-react';

export const SchemeComparison: React.FC = () => {
  const { comparedSchemeIds, toggleCompareScheme, profile, setActiveView, setSelectedSchemeId } = useUserJourney();
  const allSchemes = schemeService.getAllSchemes();

  // If no schemes selected, default to 3 interesting ones
  const activeCompareIds = comparedSchemeIds.length > 0
    ? comparedSchemeIds
    : ['scheme_nsfdc_term', 'scheme_pm_mudra_kishor', 'scheme_pmegp'];

  const schemes = schemeService.getSchemesForComparison(activeCompareIds);

  const handleSelectScheme = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    setActiveView('journey');
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Comparative Analysis
            </span>
            <span className="text-xs text-slate-500 font-medium">Comparing {schemes.length} Programs</span>
          </div>
          <h1 className="text-3xl font-black text-navy-900 tracking-tight">
            Compare Government Assistance Schemes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
            Evaluate loan terms, interest rates, capital subsidies, and suitability side-by-side to choose the right fit for your enterprise.
          </p>
        </div>

        <button
          onClick={() => setActiveView('results')}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors border border-slate-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Matches</span>
        </button>
      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200">
                <th className="p-5 font-bold text-slate-500 uppercase tracking-wider w-1/4">
                  Scheme Parameters
                </th>
                {schemes.map((s) => {
                  const match = schemeService.getMatchExplanation(s.id, profile);
                  const isRecommended = match?.matchStatus === 'Strong Match';

                  return (
                    <th key={s.id} className={`p-5 w-1/4 align-top relative ${
                      isRecommended ? 'bg-blue-50/50 border-x-2 border-t-2 border-blue-600' : ''
                    }`}>
                      {isRecommended && (
                        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>AI Recommended for You</span>
                        </div>
                      )}

                      <div className="space-y-3 mt-1">
                        <div className="flex items-start justify-between gap-1">
                          <h3 className="font-bold text-navy-900 text-base">{s.name}</h3>
                          <button
                            onClick={() => toggleCompareScheme(s.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-slate-100"
                            title="Remove from comparison"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {match && <MatchBadge status={match.matchStatus} size="sm" />}

                        <button
                          onClick={() => handleSelectScheme(s.id)}
                          className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-all ${
                            isRecommended
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                              : 'bg-navy-900 hover:bg-navy-800 text-white'
                          }`}
                        >
                          <span>Select Scheme</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              
              {/* Row 1: Primary Purpose */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Primary Purpose</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 text-slate-800 font-medium">
                    {s.category} ({s.eligibility.allowedPurposes.join(', ')})
                  </td>
                ))}
              </tr>

              {/* Row 2: Maximum Loan Amount */}
              <tr className="bg-slate-50/30">
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Maximum Loan Amount</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 font-black text-navy-900 text-sm">
                    ₹{(s.financials.maxLoanAmount / 100000).toFixed(1)} Lakh
                  </td>
                ))}
              </tr>

              {/* Row 3: Concessional Interest Rate */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Interest Rate</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 font-bold text-emerald-700 text-xs">
                    {s.financials.interestRate}
                  </td>
                ))}
              </tr>

              {/* Row 4: Capital Subsidy / Benefit */}
              <tr className="bg-slate-50/30">
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Capital Subsidy / Margin Benefit</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 text-slate-800 font-semibold">
                    {s.financials.subsidyPercentage ? `${s.financials.subsidyPercentage}% Capital Subsidy` : 'Interest Subvention / 0% Margin'}
                  </td>
                ))}
              </tr>

              {/* Row 5: Promoter Contribution */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Promoter Margin Required</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 font-medium text-slate-800">
                    {s.financials.promoterContribution}
                  </td>
                ))}
              </tr>

              {/* Row 6: Repayment & Moratorium */}
              <tr className="bg-slate-50/30">
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Repayment & Moratorium</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 text-slate-800">
                    <div>{s.financials.repaymentPeriod}</div>
                    <span className="text-[11px] text-slate-500 block">Moratorium: {s.financials.moratoriumPeriod}</span>
                  </td>
                ))}
              </tr>

              {/* Row 7: Statutory Income Ceiling */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Statutory Income Ceiling</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 font-medium text-slate-800">
                    {s.eligibility.maxIncome ? `Up to ₹${(s.eligibility.maxIncome / 100000).toFixed(1)} Lakh p.a.` : 'No statutory income ceiling'}
                  </td>
                ))}
              </tr>

              {/* Row 8: Target Beneficiary Group */}
              <tr className="bg-slate-50/30">
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Target Demographic Group</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 text-slate-800">
                    <span className="font-semibold text-navy-900">{s.eligibility.eligibleCategories.join(', ')}</span>
                  </td>
                ))}
              </tr>

              {/* Row 9: Regulatory Source & Last Verified */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Regulatory Source & Audit</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-4 text-slate-600 text-[11px]">
                    <div className="font-semibold text-navy-900">{s.verification.nodalAgency}</div>
                    <div>Verified: {s.verification.lastVerified}</div>
                    <span className="text-emerald-700 font-bold">✓ {s.verification.status}</span>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
