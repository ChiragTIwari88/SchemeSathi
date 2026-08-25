import React from 'react';
import { SchemeVerificationInfo } from '../../types/scheme';
import { ShieldCheck, Calendar, Check, AlertCircle, ExternalLink } from 'lucide-react';

interface VerificationBadgeProps {
  verification: SchemeVerificationInfo;
  layout?: 'compact' | 'expanded';
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({ verification, layout = 'compact' }) => {
  if (layout === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
        <div className="flex items-center gap-1 font-medium text-slate-700">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span className="truncate max-w-[200px]" title={verification.source}>
            {verification.nodalAgency || 'Official Govt Source'}
          </span>
        </div>
        <span className="text-slate-300">|</span>
        <div className="flex items-center gap-1 text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>Verified: <strong className="text-slate-700 font-semibold">{verification.lastVerified}</strong></span>
        </div>
        <span className="text-slate-300">|</span>
        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium bg-emerald-50 px-1.5 py-0.5 rounded text-[11px] border border-emerald-200">
          <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
          <span>{verification.status}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 text-xs text-slate-700 space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-navy-900 text-sm">
          <ShieldCheck className="w-4 h-4 text-blue-700" />
          <span>Government Regulatory Verification</span>
        </div>
        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full text-xs">
          <Check className="w-3 h-3 stroke-[3]" />
          <span>{verification.status} Guidelines</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 border-t border-blue-200/60">
        <div>
          <span className="text-slate-500 block text-[11px]">Official Source:</span>
          <span className="font-medium text-slate-900 flex items-center gap-1">
            {verification.source}
            {verification.sourceUrl && (
              <a 
                href={verification.sourceUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-blue-600 hover:text-blue-800 inline-flex items-center"
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[11px]">Last Verified:</span>
          <span className="font-semibold text-slate-900">{verification.lastVerified}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[11px]">Effective From:</span>
          <span className="font-medium text-slate-800">{verification.effectiveFrom}</span>
        </div>
      </div>
    </div>
  );
};
