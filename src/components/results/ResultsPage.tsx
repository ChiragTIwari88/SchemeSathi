import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { useLanguage } from '../../context/LanguageContext';
import { schemeService } from '../../services/schemeService';
import { SchemeCard } from './SchemeCard';
import { 
  Filter, 
  Sparkles, 
  Layers, 
  Info, 
  CheckCircle2, 
  RefreshCw, 
  ArrowRight,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

export const ResultsPage: React.FC = () => {
  const { t } = useLanguage();
  const { profile, setActiveView, comparedSchemeIds } = useUserJourney();
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Strong' | 'Good' | 'Potential'>('All');

  const evaluatedResults = schemeService.matchSchemesForProfile(profile);

  const filteredResults = evaluatedResults.filter(item => {
    if (selectedFilter === 'Strong') return item.match.matchStatus === 'Strong Match';
    if (selectedFilter === 'Good') return item.match.matchStatus === 'Good Match';
    if (selectedFilter === 'Potential') return item.match.matchStatus === 'Potential Match';
    return true;
  });

  const strongMatchesCount = evaluatedResults.filter(r => r.match.matchStatus === 'Strong Match').length;

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Banner with Profile Context */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300">
              AI Evaluation Completed
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Profile: <strong>{profile.name}</strong> ({profile.category} · {profile.district})
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            {t.results.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
            {t.results.subtitle} Evaluated for <strong className="text-navy-900">₹{(profile.fundingNeeded/100000).toFixed(2)} Lakh</strong> funding in <strong className="text-navy-900">{profile.district}</strong>.
          </p>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {comparedSchemeIds.length > 0 && (
            <button
              onClick={() => setActiveView('compare')}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-indigo-200 transition-colors shadow-2xs"
            >
              <Layers className="w-4 h-4 text-indigo-600" />
              <span>Compare ({comparedSchemeIds.length})</span>
            </button>
          )}

          <button
            onClick={() => setActiveView('finder')}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Modify Profile</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          {[
            { id: 'All', label: `All Schemes (${evaluatedResults.length})` },
            { id: 'Strong', label: `Strong Matches (${strongMatchesCount})` },
            { id: 'Good', label: 'Good Matches' },
            { id: 'Potential', label: 'Potential Matches' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                selectedFilter === tab.id
                  ? 'bg-white text-navy-900 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Showing <strong className="text-navy-900">{filteredResults.length}</strong> matching programs
        </div>
      </div>

      {/* Results Scheme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.map((item) => (
          <SchemeCard
            key={item.scheme.id}
            scheme={item.scheme}
            match={item.match}
            profile={profile}
          />
        ))}
      </div>

      {/* Statutory Disclaimer Banner */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs text-blue-900">
        <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold">Official Statutory Advisory</h4>
          <p className="text-blue-800/90 leading-relaxed text-[11px] sm:text-xs">
            {t.results.disclaimer} All interest subventions and capital margin subsidies are governed by respective Ministry guidelines (August 2026).
          </p>
        </div>
      </div>

    </div>
  );
};
