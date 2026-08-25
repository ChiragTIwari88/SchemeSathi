import React from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { mockScenarios } from '../../data/mockScenarios';
import { Sparkles, User, Check, RefreshCw } from 'lucide-react';

export const ScenarioBar: React.FC = () => {
  const { activeScenarioId, loadScenario, profile, resetAllJourneyData } = useUserJourney();

  return (
    <div className="bg-navy-900 text-white text-xs border-b border-navy-800 px-4 py-2">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 font-semibold px-2 py-0.5 rounded border border-amber-500/30 text-[11px]">
            <Sparkles className="w-3 h-3" />
            SIH 2026 Demo Evaluator
          </span>
          <span className="text-slate-400 hidden sm:inline">Active Scenario:</span>
        </div>

        {/* Quick Scenario Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 max-w-full">
          {mockScenarios.map((sc) => {
            const isSelected = activeScenarioId === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => loadScenario(sc.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all whitespace-nowrap text-xs ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-xs ring-1 ring-blue-400'
                    : 'bg-navy-800/80 text-slate-300 hover:bg-navy-700 hover:text-white'
                }`}
                title={sc.description}
              >
                <span>{sc.avatar}</span>
                <span>{sc.name.split(' ')[0]} ({sc.profile.category} · ₹{(sc.profile.fundingNeeded / 100000).toFixed(1)}L)</span>
                {isSelected && <Check className="w-3 h-3 text-white" />}
              </button>
            );
          })}
        </div>

        <button
          onClick={resetAllJourneyData}
          className="flex items-center gap-1 text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-navy-800 transition-colors ml-auto sm:ml-0"
          title="Reset flow to default Rahul scenario"
        >
          <RefreshCw className="w-3 h-3" />
          <span className="hidden md:inline">Reset Demo</span>
        </button>
      </div>
    </div>
  );
};
