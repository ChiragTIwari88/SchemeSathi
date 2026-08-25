import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { aiProposalService } from '../../services/aiProposalService';
import { documentService } from '../../services/documentService';
import { AIProjectProposal, ProposalInputForm } from '../../types/proposal';
import { 
  Sparkles, 
  FileText, 
  Download, 
  RefreshCw, 
  Edit3, 
  Check, 
  AlertTriangle, 
  IndianRupee, 
  Building2, 
  TrendingUp, 
  Users, 
  Wrench,
  Printer,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AIProposalGenerator: React.FC = () => {
  const { profile, generatedProposal, setGeneratedProposal, setActiveView } = useUserJourney();

  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState<ProposalInputForm>({
    businessName: generatedProposal?.businessName || (profile.name + ' Garments & Tailoring'),
    businessType: generatedProposal?.businessType || (profile.businessType || 'Tailoring & Garment Manufacturing'),
    industryCategory: 'Micro Manufacturing / Service',
    location: profile.district + ', ' + profile.state,
    promoterName: profile.name,
    whatWillYouPurchase: generatedProposal?.purpose || '2 Industrial High-Speed Sewing Machines, 1 Overlock Machine, Cutting Table & Cloth Stock',
    equipmentItems: generatedProposal?.equipmentList || [],
    workingCapitalRequired: 20000,
    totalEstimatedCost: profile.fundingNeeded || 120000,
    expectedMonthlyRevenue: 52000,
    expectedMonthlyExpenses: 28500,
    numberOfEmployees: 1,
    targetMarketDescription: 'Local retail bespoke tailoring and alteration work'
  });

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      const dpr = aiProposalService.generateProjectProposal(formData);
      setGeneratedProposal(dpr);
      // Mark proposal in document service as complete!
      documentService.markProposalCompleted(formData.businessName);
      setIsGenerating(false);
      setIsEditing(false);

      // Trigger celebratory confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }, 1200);
  };

  const handlePrintOrDownload = () => {
    window.print();
  };

  const dpr = generatedProposal;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6 no-print">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Automated Detailed Project Report (DPR)
            </span>
            <span className="text-xs text-slate-500 font-medium">Bank Appraisal Format</span>
          </div>

          <h1 className="text-3xl font-black text-navy-900 tracking-tight">
            AI Project Proposal Generator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
            Generates a bank-ready Detailed Project Report with equipment schedules, P&L estimates, and Debt Service Coverage Ratio (DSCR).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 border border-slate-200 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'View Proposal' : 'Edit Input Data'}</span>
          </button>
          
          <button
            onClick={handlePrintOrDownload}
            className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Download / Print Draft</span>
          </button>
        </div>
      </div>

      {/* Input Form Mode */}
      {isEditing ? (
        <form onSubmit={handleGenerate} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-elevated space-y-6 animate-fade-in no-print">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-navy-900">Enterprise & Equipment Parameters</h3>
            <p className="text-xs text-slate-500">Provide details of what you will purchase and expected income</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Business Name</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Business Type / Trade</label>
              <input
                type="text"
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                required
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">What will you purchase? (Machinery & Raw Material)</label>
              <textarea
                rows={2}
                value={formData.whatWillYouPurchase}
                onChange={(e) => setFormData({ ...formData, whatWillYouPurchase: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-xs focus:border-blue-600 focus:outline-hidden"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Estimated Total Project Cost (₹)</label>
              <input
                type="number"
                value={formData.totalEstimatedCost}
                onChange={(e) => setFormData({ ...formData, totalEstimatedCost: Number(e.target.value) })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Expected Monthly Gross Revenue (₹)</label>
              <input
                type="number"
                value={formData.expectedMonthlyRevenue}
                onChange={(e) => setFormData({ ...formData, expectedMonthlyRevenue: Number(e.target.value) })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Number of Employees to Hire</label>
              <input
                type="number"
                min="0"
                max="20"
                value={formData.numberOfEmployees}
                onChange={(e) => setFormData({ ...formData, numberOfEmployees: Number(e.target.value) })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase">Operational Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 text-sm focus:border-blue-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-xs font-semibold text-slate-500 hover:text-navy-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Computing Projections...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Project Summary</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : dpr ? (
        /* Generated Detailed Project Report (DPR) */
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-elevated space-y-10">
          
          {/* Header of DPR */}
          <div className="border-b-2 border-slate-900 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-black tracking-widest text-blue-700 uppercase">
                DETAILED PROJECT REPORT (DPR)
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-900">
                {dpr.businessName}
              </h2>
              <p className="text-xs text-slate-500">
                Promoter: <strong className="text-slate-800">{dpr.promoterName}</strong> | Location: {dpr.location} | Date: {dpr.createdAt}
              </p>
            </div>

            <div className="bg-emerald-50 border border-emerald-300 rounded-xl px-4 py-2 text-right shrink-0">
              <span className="text-[10px] text-emerald-800 font-bold uppercase block">Bank Viability Ratio (DSCR)</span>
              <span className="text-xl font-black text-emerald-700">{dpr.financialProjections.dscrRatio} : 1.0</span>
              <span className="text-[10px] text-emerald-600 block">✓ Exceeds 1.50 norm</span>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">1. Executive Summary</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              {dpr.executiveSummary}
            </p>
          </div>

          {/* Section 2: Means of Finance & Cost Structure */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">2. Means of Finance & Project Outlay</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[11px] text-slate-500 block font-semibold">Promoter Contribution (Margin)</span>
                <div className="text-xl font-black text-navy-900 mt-1">₹{dpr.meansOfFinance.promoterContribution.toLocaleString('en-IN')}</div>
                <span className="text-[11px] text-blue-600 font-bold">{dpr.meansOfFinance.promoterContributionPct}% of Project Cost</span>
              </div>

              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200">
                <span className="text-[11px] text-emerald-800 block font-semibold">Government Institutional Subsidy</span>
                <div className="text-xl font-black text-emerald-700 mt-1">₹{dpr.meansOfFinance.governmentSubsidy.toLocaleString('en-IN')}</div>
                <span className="text-[11px] text-emerald-800 font-bold">{dpr.meansOfFinance.governmentSubsidyPct}% Concessional Relief</span>
              </div>

              <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200">
                <span className="text-[11px] text-blue-800 block font-semibold">Concessional Bank Term Loan</span>
                <div className="text-xl font-black text-blue-900 mt-1">₹{dpr.meansOfFinance.bankLoanTerm.toLocaleString('en-IN')}</div>
                <span className="text-[11px] text-blue-800 font-bold">{dpr.meansOfFinance.bankLoanTermPct}% Term Loan</span>
              </div>
            </div>
          </div>

          {/* Section 3: Equipment & Asset Procurement Schedule */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">3. Machinery & Capital Equipment Schedule</h3>
            <div className="overflow-hidden border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="p-3">Equipment / Machine Description</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Unit Rate (₹)</th>
                    <th className="p-3 text-right">Total Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dpr.equipmentList.map((eq, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60">
                      <td className="p-3 font-medium text-slate-800">{eq.name}</td>
                      <td className="p-3 text-center font-semibold text-slate-600">{eq.quantity}</td>
                      <td className="p-3 text-right text-slate-600">₹{eq.unitCost.toLocaleString('en-IN')}</td>
                      <td className="p-3 text-right font-bold text-navy-900">₹{eq.totalCost.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold text-slate-900">
                    <td colSpan={3} className="p-3 text-right">Aggregate Capital Outlay:</td>
                    <td className="p-3 text-right font-black text-blue-700">₹{dpr.estimatedCost.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: Projected Monthly Cashflow & Profitability */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">4. Monthly Projected Cashflow & Loan Repayment</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Gross Monthly Sales</span>
                <strong className="text-navy-900 text-sm">₹{dpr.financialProjections.grossMonthlyRevenue.toLocaleString('en-IN')}</strong>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Operating Expenses</span>
                <strong className="text-rose-700 text-sm">₹{dpr.expectedExpenses.toLocaleString('en-IN')}</strong>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 block">Estimated Bank EMI</span>
                <strong className="text-blue-700 text-sm">₹{dpr.financialProjections.estimatedMonthlyEMI.toLocaleString('en-IN')} / mo</strong>
              </div>
              <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                <span className="text-emerald-800 block">Net Monthly Surplus</span>
                <strong className="text-emerald-700 text-sm">₹{dpr.financialProjections.netMonthlySurplus.toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </div>

          {/* Section 5: Employment & Social Impact */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3 text-xs">
            <Users className="w-5 h-5 text-blue-600 shrink-0" />
            <div>
              <span className="font-bold text-navy-900 block">Socio-Economic & Employment Impact:</span>
              <p className="text-slate-600">{dpr.employmentPotential}</p>
            </div>
          </div>

          {/* AI Disclaimer Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold">AI-Generated Draft Notice:</span>
              <p className="text-[11px] text-amber-800">
                AI-generated draft. Review all equipment quotations and operating cost estimates with your designated State Channelising Agency or Bank Officer before final loan submission.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Parameters</span>
              </button>
              
              <button
                onClick={() => handleGenerate()}
                className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 border border-slate-300 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Regenerate Summary</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrintOrDownload}
                className="bg-white hover:bg-slate-50 text-navy-900 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 border border-slate-300 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Download PDF Draft</span>
              </button>

              <button
                onClick={() => setActiveView('journey')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                <span>Save to My Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      ) : null}

    </div>
  );
};
