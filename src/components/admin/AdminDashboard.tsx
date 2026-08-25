import React, { useState } from 'react';
import { schemeService } from '../../services/schemeService';
import { partnerService } from '../../services/partnerService';
import { adminService, AuditLog } from '../../services/adminService';
import { Scheme } from '../../types/scheme';
import { Modal } from '../common/Modal';
import { 
  LayoutDashboard, 
  Layers, 
  FileCheck, 
  Users, 
  ShieldCheck, 
  History, 
  Edit3, 
  Plus, 
  Check, 
  AlertTriangle, 
  ExternalLink,
  Search,
  CheckCircle2,
  Calendar,
  Save
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schemes' | 'rules' | 'documents' | 'partners' | 'audit'>('dashboard');
  const [schemes, setSchemes] = useState<Scheme[]>(schemeService.getAllSchemes());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(adminService.getAuditLogs());
  const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const stats = adminService.getDashboardStats();

  const handleEditClick = (scheme: Scheme) => {
    setEditingScheme({ ...scheme });
  };

  const handleSaveScheme = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScheme) return;

    adminService.updateSchemeDetails(editingScheme);
    setSchemes(schemeService.getAllSchemes());
    setAuditLogs(adminService.getAuditLogs());
    setEditingScheme(null);
    setSuccessToast(`Successfully updated rules for ${editingScheme.name}`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const filteredSchemes = schemes.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.verification.nodalAgency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/50 animate-slide-up">
          <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold">{successToast}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 border border-navy-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600/50 text-blue-200 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/40 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
              Statutory Nodal Administrator
            </span>
            <span className="text-xs text-slate-400 font-medium">Session: SIH 2026 Sandbox</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            SchemeSathi Rule & Verification Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Live regulatory management system for updating income caps, capital subsidy ratios, and SCA authorization credentials.
          </p>
        </div>

        <div className="bg-navy-800/80 p-4 rounded-2xl border border-navy-700 text-xs space-y-1">
          <span className="text-slate-400 block text-[10px]">Verification Engine Status:</span>
          <strong className="text-emerald-400 text-sm flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            Active (August 2026 Ruleset)
          </strong>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 text-xs font-bold">
        {[
          { id: 'dashboard', label: 'Overview Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'schemes', label: `Schemes Directory (${schemes.length})`, icon: <Layers className="w-4 h-4" /> },
          { id: 'audit', label: `Verification Audit Log (${auditLogs.length})`, icon: <History className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 px-4 flex items-center gap-2 transition-colors whitespace-nowrap border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-navy-900'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Dashboard Overview */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Stat Cards 4x */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase">Active Schemes</span>
              <div className="text-3xl font-black text-navy-900">{stats.activeSchemes}</div>
              <span className="text-[11px] text-blue-600 font-medium">All-India & State SCAs</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase">Verified Current</span>
              <div className="text-3xl font-black text-emerald-600">{stats.verifiedSchemes}</div>
              <span className="text-[11px] text-emerald-700 font-medium">✓ 100% Regulatory Compliance</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase">Needs Review</span>
              <div className="text-3xl font-black text-amber-600">{stats.needsReview}</div>
              <span className="text-[11px] text-amber-700 font-medium">0 Critical Pending</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-semibold text-slate-500 uppercase">Authorized Partners</span>
              <div className="text-3xl font-black text-blue-600">{stats.authorizedPartners}</div>
              <span className="text-[11px] text-slate-400 font-medium">MPBCDC, Lead Banks, DICs</span>
            </div>
          </div>

          {/* Recent Schemes Snapshot */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">Registered Welfare Schemes</h3>
              <button
                onClick={() => setActiveTab('schemes')}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View Full Table →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {schemes.slice(0, 3).map((s) => (
                <div key={s.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-700">{s.category}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                      {s.verification.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-navy-900 text-sm">{s.name}</h4>
                  <div className="text-xs text-slate-500">Max Loan: ₹{(s.financials.maxLoanAmount/100000).toFixed(1)}L | Interest: {s.financials.interestRate}</div>
                  <button
                    onClick={() => handleEditClick(s)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 pt-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edit Eligibility Rules</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Schemes Directory & CRUD */}
      {activeTab === 'schemes' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated p-6 space-y-6 animate-fade-in">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search scheme name or nodal agency..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            <span className="text-xs text-slate-500 font-medium">
              Showing <strong>{filteredSchemes.length}</strong> statutory programs
            </span>
          </div>

          {/* Scheme Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <th className="p-3.5">Scheme Name</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Max Loan</th>
                  <th className="p-3.5">Income Cap</th>
                  <th className="p-3.5">Interest Rate</th>
                  <th className="p-3.5">Last Verified</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredSchemes.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80">
                    <td className="p-3.5">
                      <div className="font-bold text-navy-900 text-sm">{s.name}</div>
                      <span className="text-slate-400 text-[11px]">{s.verification.nodalAgency}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{s.verification.status}</span>
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-navy-900">
                      ₹{(s.financials.maxLoanAmount / 100000).toFixed(1)} Lakh
                    </td>
                    <td className="p-3.5 text-slate-600">
                      {s.eligibility.maxIncome ? `₹${(s.eligibility.maxIncome/100000).toFixed(1)}L` : 'No Cap'}
                    </td>
                    <td className="p-3.5 text-emerald-700 font-bold">
                      {s.financials.interestRate}
                    </td>
                    <td className="p-3.5 text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{s.verification.lastVerified}</span>
                      </div>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleEditClick(s)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                      >
                        Edit Rule
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Verification Audit Log */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-elevated p-6 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-navy-900">Statutory Regulatory Audit Trail</h3>
            <span className="text-xs text-slate-400 font-medium">Compliance Log ID: AUD-2026-08</span>
          </div>

          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-400 font-medium">
                  <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded text-[10px]">
                    {log.action}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
                <div className="font-bold text-navy-900 text-sm">
                  {log.target} — <span className="font-normal text-slate-600">by {log.user}</span>
                </div>
                <p className="text-slate-600">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scheme Edit Modal */}
      {editingScheme && (
        <Modal
          isOpen={!!editingScheme}
          onClose={() => setEditingScheme(null)}
          title={`Edit Scheme: ${editingScheme.name}`}
          subtitle="Modifying statutory eligibility parameters & verification metadata"
          maxWidth="2xl"
        >
          <form onSubmit={handleSaveScheme} className="space-y-4 text-xs">
            
            <div className="space-y-1">
              <label className="font-bold text-slate-700 uppercase">Scheme Title</label>
              <input
                type="text"
                value={editingScheme.name}
                onChange={(e) => setEditingScheme({ ...editingScheme, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 uppercase">Short Description</label>
              <textarea
                rows={2}
                value={editingScheme.shortDescription}
                onChange={(e) => setEditingScheme({ ...editingScheme, shortDescription: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase">Annual Income Cap (₹)</label>
                <input
                  type="number"
                  value={editingScheme.eligibility.maxIncome || 0}
                  onChange={(e) => setEditingScheme({
                    ...editingScheme,
                    eligibility: { ...editingScheme.eligibility, maxIncome: Number(e.target.value) }
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase">Max Loan Amount (₹)</label>
                <input
                  type="number"
                  value={editingScheme.financials.maxLoanAmount}
                  onChange={(e) => setEditingScheme({
                    ...editingScheme,
                    financials: { ...editingScheme.financials, maxLoanAmount: Number(e.target.value) }
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase">Interest Rate</label>
                <input
                  type="text"
                  value={editingScheme.financials.interestRate}
                  onChange={(e) => setEditingScheme({
                    ...editingScheme,
                    financials: { ...editingScheme.financials, interestRate: e.target.value }
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase">Official Source</label>
                <input
                  type="text"
                  value={editingScheme.verification.source}
                  onChange={(e) => setEditingScheme({
                    ...editingScheme,
                    verification: { ...editingScheme.verification, source: e.target.value }
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 uppercase">Last Verified Date</label>
                <input
                  type="text"
                  value={editingScheme.verification.lastVerified}
                  onChange={(e) => setEditingScheme({
                    ...editingScheme,
                    verification: { ...editingScheme.verification, lastVerified: e.target.value }
                  })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setEditingScheme(null)}
                className="text-slate-500 font-semibold hover:text-navy-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Save Rule Updates</span>
              </button>
            </div>

          </form>
        </Modal>
      )}

    </div>
  );
};
