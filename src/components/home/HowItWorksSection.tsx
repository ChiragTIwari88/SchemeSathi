import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useUserJourney } from '../../context/UserJourneyContext';
import { UserCheck, Cpu, FileCheck2, MapPin, ArrowRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const { t } = useLanguage();
  const { setActiveView } = useUserJourney();

  const steps = [
    {
      step: '01',
      icon: <UserCheck className="w-6 h-6 text-blue-600" />,
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
      tag: 'No Jargon Required',
      color: 'border-blue-500',
    },
    {
      step: '02',
      icon: <Cpu className="w-6 h-6 text-indigo-600" />,
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
      tag: 'Transparent Logic',
      color: 'border-indigo-500',
    },
    {
      step: '03',
      icon: <FileCheck2 className="w-6 h-6 text-emerald-600" />,
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
      tag: 'Instant DPR Generator',
      color: 'border-emerald-500',
    },
    {
      step: '04',
      icon: <MapPin className="w-6 h-6 text-amber-600" />,
      title: t.howItWorks.step4Title,
      description: t.howItWorks.step4Desc,
      tag: 'Direct SCA / Bank Offices',
      color: 'border-amber-500',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Transparent Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-base text-slate-500">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 4-Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-slate-50/80 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-card transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-black text-slate-300">
                    {item.step}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-blue-600 tracking-wide uppercase">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-bold text-navy-900 mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Progress Indicator line */}
              <div className={`mt-6 pt-4 border-t-2 ${item.color} flex items-center justify-between text-xs font-semibold text-slate-500`}>
                <span>Phase {item.step}</span>
                <span>Ready</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-navy-900 text-white rounded-2xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold">Ready to discover your government entitlement?</h3>
            <p className="text-slate-300 text-xs sm:text-sm">
              Takes less than 2 minutes. Free, official, and direct with zero middlemen.
            </p>
          </div>
          <button
            onClick={() => setActiveView('finder')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-transform active:scale-95 shrink-0"
          >
            <span>Start Scheme Matcher</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
