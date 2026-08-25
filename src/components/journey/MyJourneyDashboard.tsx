import React from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { useLanguage } from '../../context/LanguageContext';
import { schemeService } from '../../services/schemeService';
import { documentService } from '../../services/documentService';
import { partnerService } from '../../services/partnerService';
import { MatchBadge } from '../common/Badge';
import { VerificationBadge } from '../common/VerificationBadge';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  FileText, 
  Calendar, 
  Download, 
  Award,
  Phone,
  Layers,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const MyJourneyDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { 
    profile, 
    selectedSchemeId, 
    selectedPartnerId, 
    generatedProposal, 
    setActiveView 
  } = useUserJourney();

  const scheme = schemeService.getSchemeById(selectedSchemeId) || schemeService.getAllSchemes()[0];
  const partner = partnerService.getPartnerById(selectedPartnerId) || partnerService.getAllPartners()[0];
  const readiness = documentService.getDocumentReadiness(scheme.requiredDocumentIds);
  const match = schemeService.getMatchExplanation(scheme.id, profile);

  const isDPRReady = !!generatedProposal;

  const journeySteps = [
    { id: 1, title: 'Profile Completed', subtitle: `${profile.name} (${profile.category}, Nashik)`, isCompleted: true },
    { id: 2, title: 'Scheme Identified', subtitle: scheme.name, isCompleted: true },
    { id: 3, title: 'Eligibility Checked', subtitle: match?.matchStatus || 'Strong Match', isCompleted: true },
    { id: 4, title: 'Documents Checked', subtitle: `${readiness.completedCount}/${readiness.totalMandatory} Verified`, isCompleted: readiness.percentage >= 80 },
    { id: 5, title: 'AI Project Proposal (DPR)', subtitle: isDPRReady ? 'Draft DPR Generated' : 'Action Needed', isCompleted: isDPRReady, isWarning: !isDPRReady },
    { id: 6, title: 'Authorized Partner Assigned', subtitle: partner.name.split('(')[0], isCompleted: !!partner },
  ];

  const handleDownloadBundle = () => {
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Welcome Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300">
              Live Application Progress
            </span>
            <span className="text-xs text-slate-500 font-medium">Tracking ID: SS-2026-NSK-8910</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            {t.journey.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
            {t.journey.subtitle}
          </p>
        </div>

        {/* Milestone Bundle CTA */}
        <button
          onClick={handleDownloadBundle}
          className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-5 py-3 rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all active:scale-95 shrink-0"
        >
          <Download className="w-4 h-4 text-blue-400" />
          <span>Download Complete Application Kit</span>
        </button>
      </div>

      {/* 6-Stage Visual Timeline */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Application Milestone Progress
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {journeySteps.map((step) => (
            <div
              key={step.id}
              className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                step.isCompleted
                  ? 'bg-emerald-50/60 border-emerald-300 shadow-2xs'
                  : step.isWarning
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400">0{step.id}</span>
                  {step.isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 text-xs">{step.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{step.subtitle}</p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-200/60 text-[10px] font-semibold text-slate-400">
                {step.isCompleted ? '✓ Completed' : '⚠ Action'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Step Action Card */}
      <div className="bg-gradient-to-r from-blue-900 to-navy-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/30 text-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-blue-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Next Recommended Action</span>
          </div>

          <h3 className="text-2xl font-black">
            {!isDPRReady ? 'Complete Project Proposal (DPR)' : `Visit ${partner.name.split('(')[0]}`}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {!isDPRReady
              ? 'Your profile qualifies for 20% capital margin relief. Generate your Detailed Project Report to complete your application packet.'
              : `Your application kit is ready with 100% document compliance. Visit ${partner.address} for fast-track loan sanction.`}
          </p>
        </div>

        <button
          onClick={() => (!isDPRReady ? setActiveView('proposal') : setActiveView('partners'))}
          className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-7 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95 shrink-0"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Selected Scheme Card & Partner Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Recommended Scheme Card */}
        <div className="bg-white rounded-3xl p-6 border-2 border-emerald-500/70 shadow-card space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">
                {t.journey.recommendedScheme}
              </span>
              {match && <MatchBadge status={match.matchStatus} size="sm" />}
            </div>

            <div>
              <h3 className="text-xl font-black text-navy-900">{scheme.name}</h3>
              <p className="text-xs text-slate-500 italic mt-0.5 font-medium">"{scheme.tagline}"</p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Max Loan:</span>
                <strong className="text-navy-900">₹{(scheme.financials.maxLoanAmount/100000).toFixed(1)}L</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Interest:</span>
                <strong className="text-emerald-700">{scheme.financials.interestRate}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Margin:</span>
                <strong className="text-slate-800">{scheme.financials.promoterContribution}</strong>
              </div>
            </div>

            <VerificationBadge verification={scheme.verification} layout="compact" />
          </div>

          <button
            onClick={() => setActiveView('details', scheme.id)}
            className="w-full bg-slate-100 hover:bg-slate-200 text-navy-900 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors border border-slate-200"
          >
            <span>View Full Guidelines</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Assigned Channel Partner Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">
                Designated Application Counter
              </span>
              <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                ✓ Authorized Partner
              </span>
            </div>

            <div>
              <h3 className="text-xl font-black text-navy-900">{partner.name}</h3>
              <p className="text-xs text-blue-600 font-semibold mt-0.5">{partner.partnerType}</p>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{partner.address}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 pt-1">
                <span>Nodal Officer: <strong className="text-slate-800">{partner.contactPerson}</strong></span>
                <span>{partner.distanceKm} km away</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${partner.phone}`}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{partner.phone}</span>
            </a>

            <button
              onClick={() => setActiveView('partners')}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs"
            >
              <span>Change Partner</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
