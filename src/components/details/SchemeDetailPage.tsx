import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { schemeService } from '../../services/schemeService';
import { documentService } from '../../services/documentService';
import { VerificationBadge } from '../common/VerificationBadge';
import { MatchBadge, CategoryTag } from '../common/Badge';
import { 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  IndianRupee, 
  FileText, 
  Layers, 
  MapPin, 
  HelpCircle, 
  Calendar,
  Sparkles,
  ArrowRight,
  Download,
  AlertCircle
} from 'lucide-react';

export const SchemeDetailPage: React.FC = () => {
  const { 
    selectedSchemeId, 
    viewParam, 
    setActiveView, 
    profile, 
    toggleCompareScheme, 
    comparedSchemeIds 
  } = useUserJourney();
  
  const activeId = viewParam || selectedSchemeId || 'scheme_nsfdc_term';
  const scheme = schemeService.getSchemeById(activeId) || schemeService.getAllSchemes()[0];
  const match = schemeService.getMatchExplanation(scheme.id, profile);
  const isCompared = comparedSchemeIds.includes(scheme.id);

  const [activeTab, setActiveTab] = useState<'overview' | 'financial' | 'eligibility' | 'documents' | 'steps' | 'partners'>('overview');

  const requiredDocs = documentService.getAllDocuments().filter(d => scheme.requiredDocumentIds.includes(d.id));

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Back Button */}
      <button
        onClick={() => setActiveView('results')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-navy-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs hover:bg-slate-50 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Matches</span>
      </button>

      {/* Hero Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <CategoryTag label={scheme.category} />
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                {scheme.verification.nodalAgency}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
              {scheme.name}
            </h1>
            <p className="text-sm text-slate-500 font-medium italic">
              "{scheme.tagline}"
            </p>
          </div>

          {match && (
            <div className="text-right space-y-1">
              <span className="text-[11px] text-slate-400 font-semibold block">Evaluated for You:</span>
              <MatchBadge status={match.matchStatus} size="lg" />
            </div>
          )}
        </div>

        {/* Financial Highlights Pill Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
          <div>
            <span className="text-slate-500 text-xs block font-semibold">Maximum Loan</span>
            <span className="text-2xl font-black text-navy-900">₹{(scheme.financials.maxLoanAmount / 100000).toFixed(1)} Lakh</span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block font-semibold">Interest Rate</span>
            <span className="text-2xl font-black text-emerald-600">{scheme.financials.interestRate}</span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block font-semibold">Promoter Margin</span>
            <span className="text-2xl font-black text-blue-600">{scheme.financials.promoterContribution}</span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block font-semibold">Repayment Period</span>
            <span className="text-xl font-bold text-slate-800">{scheme.financials.repaymentPeriod.split(' ')[0]} {scheme.financials.repaymentPeriod.split(' ')[1]}</span>
          </div>
        </div>

        {/* Verification Strip */}
        <VerificationBadge verification={scheme.verification} layout="expanded" />

        {/* CTA Bar */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setActiveView('journey')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-all active:scale-95 text-sm"
          >
            <span>Start Application Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => toggleCompareScheme(scheme.id)}
            className={`font-semibold px-4 py-3 rounded-xl text-sm flex items-center gap-2 transition-colors border ${
              isCompared
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isCompared ? 'Added to Comparison' : 'Compare Scheme'}</span>
          </button>

          <button
            onClick={() => setActiveView('partners')}
            className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-4 py-3 rounded-xl text-sm flex items-center gap-2 border border-slate-300 transition-colors"
          >
            <MapPin className="w-4 h-4 text-slate-500" />
            <span>Find Application Partner</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 text-sm font-semibold">
        {[
          { id: 'overview', label: 'Overview & Objectives' },
          { id: 'eligibility', label: 'Who Can Apply & Eligibility' },
          { id: 'financial', label: 'Financials & Subsidies' },
          { id: 'documents', label: `Required Documents (${requiredDocs.length})` },
          { id: 'steps', label: 'How to Apply' },
          { id: 'partners', label: 'Authorized Partners' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 px-4 transition-colors whitespace-nowrap border-b-2 font-bold ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-navy-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-navy-900">Comprehensive Scheme Overview</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {scheme.fullOverview}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Important Statutory Notes</h4>
            <div className="space-y-2">
              {scheme.importantNotes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Who Can Apply & Eligibility */}
      {activeTab === 'eligibility' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-navy-900">Who Can Apply?</h3>
            <div className="space-y-2">
              {scheme.whoCanApply.map((criteria, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-blue-50/40 p-3.5 rounded-xl border border-blue-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{criteria}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Eligible Categories</span>
              <strong className="text-navy-900 text-sm">{scheme.eligibility.eligibleCategories.join(', ')}</strong>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Annual Income Ceiling</span>
              <strong className="text-navy-900 text-sm">
                {scheme.eligibility.maxIncome ? `Up to ₹${(scheme.eligibility.maxIncome / 100000).toFixed(1)} Lakh` : 'No Ceiling'}
              </strong>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Permissible Project Size</span>
              <strong className="text-navy-900 text-sm">
                ₹{(scheme.eligibility.minProjectCost || 0)/100000}L - ₹{(scheme.eligibility.maxProjectCost)/100000}L
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Financials & Subsidies */}
      {activeTab === 'financial' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <h3 className="text-xl font-bold text-navy-900">Financial Assistance & Concessional Structure</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Credit Assistance</span>
              <div className="text-2xl font-black text-navy-900">₹{(scheme.financials.maxLoanAmount / 100000).toFixed(1)} Lakh Maximum</div>
              <p className="text-xs text-slate-500">Covers term loan for machinery procurement and working capital.</p>
            </div>

            <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 space-y-2">
              <span className="text-xs font-bold text-emerald-800 uppercase">Capital Subsidy / Margin Relief</span>
              <div className="text-2xl font-black text-emerald-700">
                {scheme.financials.subsidyPercentage ? `${scheme.financials.subsidyPercentage}% Capital Subsidy` : 'Interest Subvention Benefit'}
              </div>
              <p className="text-xs text-emerald-800">
                {scheme.financials.maxSubsidyAmount ? `Capped at ₹${scheme.financials.maxSubsidyAmount.toLocaleString('en-IN')}` : 'Subsidized loan terms directly credited.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Interest Rate:</span>
              <strong className="text-navy-900 text-sm">{scheme.financials.interestRate}</strong>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Moratorium Period:</span>
              <strong className="text-navy-900 text-sm">{scheme.financials.moratoriumPeriod}</strong>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Repayment Schedule:</span>
              <strong className="text-navy-900 text-sm">{scheme.financials.repaymentPeriod}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Required Documents */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-navy-900">Mandatory Documents Checklist</h3>
            <button
              onClick={() => setActiveView('readiness')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Check My Document Readiness (80%) →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {requiredDocs.map((doc) => (
              <div key={doc.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 font-bold text-navy-900 text-sm">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>{doc.name}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {doc.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{doc.description}</p>
                <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-200/60">
                  Authority: <strong className="text-slate-600">{doc.issuingAuthority}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Steps to Apply */}
      {activeTab === 'steps' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <h3 className="text-xl font-bold text-navy-900">Step-by-Step Application Process</h3>
          <div className="space-y-3">
            {scheme.applicationSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm">
                <span className="w-7 h-7 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  {idx + 1}
                </span>
                <p className="text-slate-800 mt-1 font-medium leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Authorized Channel Partners */}
      {activeTab === 'partners' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-navy-900">Authorized Channel Partners</h3>
            <button
              onClick={() => setActiveView('partners')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Open Interactive Partner Finder Map →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scheme.channelPartners.map((cp, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-navy-900 text-sm">{cp}</h4>
                  <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">
                    ✓ Verified Official Channel
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
