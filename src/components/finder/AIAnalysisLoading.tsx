import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Sparkles, ShieldCheck } from 'lucide-react';

export const AIAnalysisLoading: React.FC = () => {
  const steps = [
    { label: 'Understanding your purpose & sector requirement', time: 300 },
    { label: 'Checking statutory eligibility & category criteria', time: 750 },
    { label: 'Cross-referencing NSFDC, NBCFDC, PMEGP & MUDRA guidelines', time: 1250 },
    { label: 'Evaluating margin money, interest subventions & capital subsidies', time: 1750 },
    { label: 'Finding and ranking the most suitable government schemes', time: 2200 },
  ];

  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const timers = steps.map((step, idx) => {
      return setTimeout(() => {
        setActiveStepIndex(idx + 1);
      }, step.time);
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="min-h-[550px] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-elevated text-center space-y-8 animate-fade-in">
        
        {/* Animated Processing Glow */}
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-blue-400 blur-xl opacity-30 animate-pulse"></div>
          <div className="w-20 h-20 rounded-2xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center text-blue-600 shadow-inner relative z-10">
            <Sparkles className="w-10 h-10 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-black text-navy-900">
            Analyzing your requirements...
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            SchemeSathi AI Rule Engine is evaluating central & state welfare guidelines against your profile.
          </p>
        </div>

        {/* Sequential Verification Steps */}
        <div className="space-y-3 text-left max-w-md mx-auto pt-2">
          {steps.map((step, idx) => {
            const isCompleted = activeStepIndex > idx;
            const isCurrent = activeStepIndex === idx;

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                  isCompleted
                    ? 'bg-emerald-50/80 border border-emerald-200 text-emerald-900 font-medium'
                    : isCurrent
                    ? 'bg-blue-50/80 border border-blue-200 text-blue-900 font-semibold shadow-xs'
                    : 'text-slate-400 opacity-60'
                }`}
              >
                <div className="shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                  )}
                </div>
                <span className="text-xs sm:text-sm">{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Small trust note */}
        <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Statutory Rules Engine v2.4 (August 2026 Regulations)</span>
        </div>

      </div>
    </div>
  );
};
