import React from 'react';
import { ShieldCheck, CheckCircle, Ban, Clock, Award, Landmark } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      icon: <Ban className="w-5 h-5 text-rose-600" />,
      title: '100% Direct & Zero Middlemen',
      desc: 'Connects directly with official State Channelising Agencies (SCAs), Lead Bank branches, and DIC desks. No agent fees.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      title: 'Explainable AI Eligibility',
      desc: 'Every recommendation transparently details statutory income limits, caste mandates, and subsidy criteria without black-box logic.'
    },
    {
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      title: 'Verified August 2026 Guidelines',
      desc: 'All interest rates, income thresholds, and capital subsidy formulas are verified against updated Gazette notifications.'
    },
    {
      icon: <Landmark className="w-5 h-5 text-indigo-600" />,
      title: 'DBT & Institutional Subsidies',
      desc: 'Direct Benefit Transfer (DBT) margin money credited straight to borrower loan accounts under central & state corporations.'
    }
  ];

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 sm:p-12 space-y-10 shadow-xs">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/70 px-3 py-0.5 rounded-full">
              Trust & Transparency Mandate
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-navy-900">
              Why Marginalized Entrepreneurs Trust SchemeSathi
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3.5 py-2 rounded-xl border border-emerald-200">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Government Verified Regulatory Data</span>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((tp, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2.5">
              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                {tp.icon}
              </div>
              <h4 className="font-bold text-navy-900 text-sm">{tp.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{tp.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust Stat Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200 text-center">
          <div>
            <span className="text-2xl sm:text-3xl font-black text-navy-900">9+</span>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Central & State Schemes</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-blue-600">₹50k - ₹1Cr</span>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Assistance Range</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-emerald-600">35%</span>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Max Capital Subsidy</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-navy-900">100%</span>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Free for Beneficiaries</p>
          </div>
        </div>

      </div>
    </section>
  );
};
