import React from 'react';
import { useUserJourney, AppView } from '../../context/UserJourneyContext';
import { ShieldCheck, Award, ExternalLink, Heart, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useUserJourney();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & SIH Badge */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center p-1.5 shadow-md">
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <path d="M14 12C14 10.8954 14.8954 10 16 10H28L36 18V36C36 37.1046 35.1046 38 34 38H16C14.8954 38 14 37.1046 14 36V12Z" fill="#1E3A8A" opacity="0.4"/>
                  <path d="M17 15H25" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M17 19H31" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M17 23H28" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="34" cy="14" r="4" fill="#10B981"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">SchemeSathi</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI-powered government financial scheme matching platform designed to empower marginalized entrepreneurs with transparent eligibility, document readiness, and verified application channels.
            </p>
            <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-800/80 px-3 py-1.5 rounded-lg text-xs text-blue-300">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Smart India Hackathon 2026 Prototype</span>
            </div>
          </div>

          {/* Col 2: Quick Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Platform Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-white transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => setActiveView('finder')} className="hover:text-white transition-colors">Find My Scheme (7-Step Wizard)</button>
              </li>
              <li>
                <button onClick={() => setActiveView('results')} className="hover:text-white transition-colors">All Government Schemes</button>
              </li>
              <li>
                <button onClick={() => setActiveView('compare')} className="hover:text-white transition-colors">Scheme Comparison Matrix</button>
              </li>
              <li>
                <button onClick={() => setActiveView('readiness')} className="hover:text-white transition-colors">Document Readiness (80%)</button>
              </li>
              <li>
                <button onClick={() => setActiveView('proposal')} className="hover:text-white transition-colors">AI Project Proposal (DPR) Generator</button>
              </li>
              <li>
                <button onClick={() => setActiveView('partners')} className="hover:text-white transition-colors">Authorized Channel Partners</button>
              </li>
              <li>
                <button onClick={() => setActiveView('journey')} className="hover:text-white transition-colors">My Finance Journey</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Verification & Ministries */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Nodal Corporations & Sources</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>NSFDC (Ministry of Social Justice)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>NBCFDC (Backward Classes Finance)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>KVIC & DIC (Ministry of MSME)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Department of Financial Services (PMMY MUDRA)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>SIDBI (Stand-Up India Scheme)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Anti-Corruption & Disclaimer */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Zero Middlemen Guarantee</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              SchemeSathi connects applicants exclusively with statutory State Channelising Agencies (SCAs), Lead District Banks, and authorized Common Service Centres. Never pay bribes or unofficial agent commissions.
            </p>
            <div className="bg-navy-900 border border-navy-800 p-3 rounded-lg text-xs space-y-1">
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Statutory Regulatory Status
              </span>
              <p className="text-[11px] text-slate-400">
                Data rules audited & updated as of <strong className="text-white">August 2026</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer Banner */}
        <div className="mt-10 pt-6 border-t border-navy-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 SchemeSathi. Built for Smart India Hackathon. Conforms to Digital India & DBT transparency guidelines.
          </p>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveView('admin')} className="hover:text-blue-400 transition-colors">
              Admin & Rule Verification Portal
            </button>
            <span>•</span>
            <span>Nashik & All-India Nodal Coverage</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
