import React, { useState } from 'react';
import { Scheme, SchemeMatchExplanation } from '../../types/scheme';
import { UserProfile } from '../../types/userProfile';
import { MatchBadge, CategoryTag } from '../common/Badge';
import { VerificationBadge } from '../common/VerificationBadge';
import { WhyThisMatchModal } from './WhyThisMatchModal';
import { useUserJourney } from '../../context/UserJourneyContext';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Eye, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Layers,
  IndianRupee,
  Clock,
  Percent
} from 'lucide-react';

interface SchemeCardProps {
  scheme: Scheme;
  match: SchemeMatchExplanation;
  profile: UserProfile;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  scheme,
  match,
  profile
}) => {
  const { 
    setSelectedSchemeId, 
    setActiveView, 
    comparedSchemeIds, 
    toggleCompareScheme 
  } = useUserJourney();
  const [whyMatchOpen, setWhyMatchOpen] = useState(false);

  const isCompared = comparedSchemeIds.includes(scheme.id);

  const handleViewDetails = () => {
    setSelectedSchemeId(scheme.id);
    setActiveView('details', scheme.id);
  };

  const handleApplyJourney = () => {
    setSelectedSchemeId(scheme.id);
    setActiveView('journey');
  };

  return (
    <>
      <div className={`bg-white rounded-2xl border-2 transition-all duration-200 shadow-card hover:shadow-card-hover p-6 flex flex-col justify-between relative ${
        match.matchStatus === 'Strong Match'
          ? 'border-emerald-500/80 ring-2 ring-emerald-500/10'
          : match.matchStatus === 'Good Match'
          ? 'border-blue-500/60'
          : 'border-slate-200'
      }`}>
        
        {/* Top Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <CategoryTag label={scheme.category} />
              <span className="text-[11px] font-semibold text-slate-400">
                {scheme.verification.nodalAgency}
              </span>
            </div>
            <MatchBadge status={match.matchStatus} size="sm" />
          </div>

          <div>
            <h3 className="text-xl font-black text-navy-900 group-hover:text-blue-600 transition-colors">
              {scheme.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium italic">
              "{scheme.tagline}"
            </p>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {scheme.shortDescription}
          </p>

          {/* 4 Eligibility Checks Grid */}
          <div className="bg-slate-50/90 rounded-xl p-3.5 border border-slate-200/80 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Eligibility Verification:
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {match.checks.map((check, idx) => (
                <div key={idx} className="flex items-center gap-1.5 font-medium">
                  {check.isSatisfied ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  )}
                  <span className={check.isSatisfied ? 'text-slate-800' : 'text-rose-700'}>
                    {check.criterion}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Important Scheme Financial Specs */}
          <div className="grid grid-cols-3 gap-2 text-xs bg-blue-50/50 p-3 rounded-xl border border-blue-100">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Max Loan</span>
              <span className="font-black text-navy-900 text-sm">
                ₹{(scheme.financials.maxLoanAmount / 100000).toFixed(1)}L
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Interest Rate</span>
              <span className="font-bold text-emerald-700 text-xs">
                {scheme.financials.interestRate}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Repayment</span>
              <span className="font-semibold text-slate-800 text-xs">
                {scheme.financials.repaymentPeriod.split(' ')[0]} {scheme.financials.repaymentPeriod.split(' ')[1]}
              </span>
            </div>
          </div>

          {/* Verification Badge */}
          <VerificationBadge verification={scheme.verification} layout="compact" />
        </div>

        {/* Card Action Buttons */}
        <div className="pt-5 mt-5 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2">
            {/* "Why this match?" button */}
            <button
              onClick={() => setWhyMatchOpen(true)}
              className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-blue-200"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>Why this match?</span>
            </button>

            {/* "Compare" button */}
            <button
              onClick={() => toggleCompareScheme(scheme.id)}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors border ${
                isCompared
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title="Add to comparison table"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isCompared ? 'Compared' : 'Compare'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* "View Details" */}
            <button
              onClick={handleViewDetails}
              className="flex-1 bg-white hover:bg-slate-50 text-navy-900 font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-slate-300 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>View Details</span>
            </button>

            {/* "Select / Add to Journey" */}
            <button
              onClick={handleApplyJourney}
              className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95"
            >
              <span>Apply Scheme</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Why This Match Drawer */}
      <WhyThisMatchModal
        isOpen={whyMatchOpen}
        onClose={() => setWhyMatchOpen(false)}
        scheme={scheme}
        match={match}
        profile={profile}
      />
    </>
  );
};
