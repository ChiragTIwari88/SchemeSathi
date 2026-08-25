import React from 'react';
import { Scheme, SchemeMatchExplanation } from '../../types/scheme';
import { UserProfile } from '../../types/userProfile';
import { Drawer } from '../common/Drawer';
import { MatchBadge } from '../common/Badge';
import { VerificationBadge } from '../common/VerificationBadge';
import { 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Info, 
  IndianRupee, 
  Calendar, 
  Building2, 
  ArrowRight,
  FileCheck
} from 'lucide-react';
import { useUserJourney } from '../../context/UserJourneyContext';

interface WhyThisMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  scheme: Scheme;
  match: SchemeMatchExplanation;
  profile: UserProfile;
}

export const WhyThisMatchModal: React.FC<WhyThisMatchModalProps> = ({
  isOpen,
  onClose,
  scheme,
  match,
  profile
}) => {
  const { setActiveView, setSelectedSchemeId } = useUserJourney();

  const handleProceedToDPR = () => {
    setSelectedSchemeId(scheme.id);
    onClose();
    setActiveView('proposal');
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Why we recommended this scheme"
      subtitle={`Explainable AI Rule Breakdown for ${profile.name}`}
    >
      <div className="space-y-6 text-sm">
        
        {/* Scheme Header Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {scheme.category}
              </span>
              <h3 className="font-bold text-navy-900 text-lg">{scheme.name}</h3>
            </div>
            <MatchBadge status={match.matchStatus} size="sm" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {match.summary}
          </p>
        </div>

        {/* 4 Core Statutory Criteria Audit Checklist */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-navy-900 text-xs uppercase tracking-wider">
              Statutory Eligibility Audit
            </h4>
            <span className="text-[11px] text-slate-400 font-medium">4 of 4 checks evaluated</span>
          </div>

          <div className="space-y-2.5">
            {match.checks.map((check, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  check.isSatisfied
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/60 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {check.isSatisfied ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      {check.criterion}
                    </span>
                  </div>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                    check.isSatisfied ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {check.isSatisfied ? '✓ Satisfied' : '✕ Not Matched'}
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2 text-xs bg-white/80 p-2.5 rounded-lg border border-slate-200/60">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Your Profile:</span>
                    <span className="font-semibold text-slate-800">{check.userValue}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Scheme Rule:</span>
                    <span className="font-semibold text-slate-800">{check.schemeLimit}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2 italic">
                  {check.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Promoter Margin & Benefits */}
        <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 space-y-3 text-xs">
          <h4 className="font-bold text-navy-900 flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4 text-blue-600" />
            Financial Entitlement & Subsidy
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-slate-500 block">Promoter Margin:</span>
              <strong className="text-navy-900">{match.promoterMarginRequired}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Estimated Benefit:</span>
              <strong className="text-emerald-700">{match.recommendedSubsidyOrBenefit}</strong>
            </div>
          </div>
          <div className="pt-2 border-t border-blue-200/80">
            <span className="text-slate-500 block text-[11px]">Recommended Next Step:</span>
            <p className="font-medium text-slate-800 mt-0.5">{match.actionableAdvice}</p>
          </div>
        </div>

        {/* Regulatory Verification Metadata */}
        <VerificationBadge verification={scheme.verification} layout="expanded" />

        {/* Statutory Legal Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Statutory Notice:</strong> SchemeSathi provides preliminary rule-based matching. Final eligibility verification and loan sanction are strictly determined by the authorized government agency ({scheme.channelPartners[0] || 'SCA / Bank'}).
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex gap-3">
          <button
            onClick={handleProceedToDPR}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
          >
            <FileCheck className="w-4 h-4" />
            <span>Generate DPR for this Scheme</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </Drawer>
  );
};
