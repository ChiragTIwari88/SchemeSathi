import React from 'react';
import { MatchStatus } from '../../types/scheme';
import { CheckCircle2, AlertTriangle, HelpCircle, XCircle } from 'lucide-react';

interface MatchBadgeProps {
  status: MatchStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const MatchBadge: React.FC<MatchBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2 font-semibold',
  };

  switch (status) {
    case 'Strong Match':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-emerald-50 text-emerald-700 border border-emerald-300 shadow-sm ${sizeClasses[size]}`}>
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Strong Match</span>
        </span>
      );
    case 'Good Match':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-blue-50 text-blue-700 border border-blue-300 shadow-sm ${sizeClasses[size]}`}>
          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span>Good Match</span>
        </span>
      );
    case 'Potential Match':
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-amber-50 text-amber-800 border border-amber-300 shadow-sm ${sizeClasses[size]}`}>
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>Potential Match</span>
        </span>
      );
    case 'Not Currently Suitable':
    default:
      return (
        <span className={`inline-flex items-center gap-1.5 rounded-full font-medium bg-slate-100 text-slate-600 border border-slate-300 ${sizeClasses[size]}`}>
          <XCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span>Not Currently Suitable</span>
        </span>
      );
  }
};

export const CategoryTag: React.FC<{ label: string }> = ({ label }) => {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-navy-50 text-navy-800 border border-navy-200">
      {label}
    </span>
  );
};
