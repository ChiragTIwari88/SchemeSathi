import { Scheme } from '../types/scheme';
import { schemeService } from './schemeService';
import { partnerService } from './partnerService';

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  details: string;
}

let auditLogs: AuditLog[] = [
  {
    id: 'log_1',
    timestamp: '2026-08-25 10:15 AM',
    user: 'Nodal Verification Officer (MoSJE)',
    action: 'Rule Verification',
    target: 'NSFDC Term Loan Scheme',
    details: 'Verified statutory income ceiling of ₹3.00 Lakh against Gazette Notification 2024-26.'
  },
  {
    id: 'log_2',
    timestamp: '2026-08-24 04:30 PM',
    user: 'Lead District Manager (Nashik)',
    action: 'Partner Authorization',
    target: 'MPBCDC District Office Nashik',
    details: 'Renewed SCA authorization certificate MH-SCA-NSFDC-NSK-042.'
  },
  {
    id: 'log_3',
    timestamp: '2026-08-20 11:00 AM',
    user: 'System Admin',
    action: 'Interest Rate Revision',
    target: 'PM Vishwakarma Scheme',
    details: 'Updated 5% interest subvention norms as per Ministry of MSME circular.'
  }
];

export const adminService = {
  getDashboardStats: () => {
    const allSchemes = schemeService.getAllSchemes();
    const activeSchemes = allSchemes.length;
    const verifiedSchemes = allSchemes.filter(s => s.verification.status === 'Current').length;
    const needsReview = allSchemes.filter(s => s.verification.status === 'Needs Review').length;
    const authorizedPartners = partnerService.getAuthorizedCount();

    return {
      activeSchemes,
      verifiedSchemes,
      needsReview,
      authorizedPartners,
      totalQueriesProcessed: '14,820',
      dprsGenerated: '3,410'
    };
  },

  getAuditLogs: (): AuditLog[] => {
    return [...auditLogs];
  },

  logAction: (action: string, target: string, details: string): void => {
    const newLog: AuditLog = {
      id: 'log_' + Date.now(),
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      user: 'Admin (SIH Demo Evaluator)',
      action,
      target,
      details
    };
    auditLogs = [newLog, ...auditLogs];
  },

  updateSchemeDetails: (scheme: Scheme): void => {
    schemeService.updateScheme(scheme);
    adminService.logAction(
      'Scheme Update',
      scheme.name,
      `Updated income ceiling: ₹${(scheme.eligibility.maxIncome || 0)/100000}L, Max loan: ₹${scheme.financials.maxLoanAmount/100000}L`
    );
  }
};
