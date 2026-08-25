import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useUserJourney } from '../../context/UserJourneyContext';
import { AIInputBox } from './AIInputBox';
import { CategoryCards } from './CategoryCards';
import { ShieldCheck, ArrowRight, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const { setActiveView } = useUserJourney();

  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-50/80 to-transparent pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Top Trust Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-800 text-xs font-semibold px-4 py-1.5 rounded-full border border-blue-200/80 shadow-2xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            <span>AI-Powered Concessional Finance for Marginalized Entrepreneurs</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy-900 tracking-tight leading-[1.15]">
            {t.hero.title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto">
            {t.hero.subtitle}
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveView('finder')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 active:scale-95 text-base"
            >
              <span>{t.hero.findButton}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveView('howItWorks')}
              className="bg-white hover:bg-slate-50 text-navy-900 font-semibold px-6 py-3.5 rounded-xl border border-slate-300 shadow-xs hover:border-slate-400 transition-all flex items-center gap-2 text-base"
            >
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>{t.hero.howButton}</span>
            </button>
          </div>
        </div>

        {/* AI Natural Language Search Box */}
        <div className="pt-2">
          <AIInputBox />
        </div>

        {/* Category Cards ("What do you need help with?") */}
        <div className="pt-6">
          <CategoryCards />
        </div>
      </div>
    </section>
  );
};
