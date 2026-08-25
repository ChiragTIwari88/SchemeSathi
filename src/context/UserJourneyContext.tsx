import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserProfile } from '../types/userProfile';
import { AIProjectProposal } from '../types/proposal';
import { mockScenarios } from '../data/mockScenarios';
import { documentService } from '../services/documentService';
import { aiProposalService } from '../services/aiProposalService';

export type AppView = 
  | 'home' 
  | 'howItWorks' 
  | 'finder' 
  | 'results' 
  | 'details' 
  | 'compare' 
  | 'readiness' 
  | 'proposal' 
  | 'partners' 
  | 'journey' 
  | 'admin';

interface UserJourneyContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  activeScenarioId: string;
  loadScenario: (scenarioId: string) => void;
  selectedSchemeId: string;
  setSelectedSchemeId: (id: string) => void;
  generatedProposal: AIProjectProposal | null;
  setGeneratedProposal: (proposal: AIProjectProposal | null) => void;
  selectedPartnerId: string;
  setSelectedPartnerId: (id: string) => void;
  comparedSchemeIds: string[];
  toggleCompareScheme: (id: string) => void;
  activeView: AppView;
  setActiveView: (view: AppView, param?: string) => void;
  viewParam?: string;
  isAnalyzing: boolean;
  setIsAnalyzing: (val: boolean) => void;
  triggerAIAnalysisAndNavigate: () => void;
  resetAllJourneyData: () => void;
}

const UserJourneyContext = createContext<UserJourneyContextType | undefined>(undefined);

export const UserJourneyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const defaultScenario = mockScenarios[0]; // Rahul Wagh (Primary Demo)
  const [profile, setProfile] = useState<UserProfile>(defaultScenario.profile);
  const [activeScenarioId, setActiveScenarioId] = useState<string>(defaultScenario.id);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('scheme_nsfdc_term');
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('partner_mpbcdc_nashik');
  const [comparedSchemeIds, setComparedSchemeIds] = useState<string[]>(['scheme_nsfdc_term', 'scheme_pm_mudra_kishor', 'scheme_pmegp']);
  const [activeView, setActiveViewInternal] = useState<AppView>('home');
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Initialize a realistic draft proposal for Rahul
  const [generatedProposal, setGeneratedProposal] = useState<AIProjectProposal | null>(() => {
    return aiProposalService.generateProjectProposal({
      businessName: 'Shree Ganesh Tailoring & Garments',
      businessType: 'Tailoring & Garment Manufacturing',
      industryCategory: 'Textiles & Apparel',
      location: 'CBS, Nashik, Maharashtra',
      promoterName: 'Rahul Wagh',
      whatWillYouPurchase: '2 Industrial Single-Needle Sewing Machines, 1 Overlock Machine, Cutting Table, and Fabric Stock',
      equipmentItems: [],
      workingCapitalRequired: 20000,
      totalEstimatedCost: 120000,
      expectedMonthlyRevenue: 52000,
      expectedMonthlyExpenses: 28500,
      numberOfEmployees: 1,
      targetMarketDescription: 'Local retail custom stitching and uniform supply'
    });
  });

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const loadScenario = (scenarioId: string) => {
    const found = mockScenarios.find(s => s.id === scenarioId);
    if (found) {
      setActiveScenarioId(found.id);
      setProfile(found.profile);
      setSelectedSchemeId(found.expectedMatchSchemeId);
      
      // Update proposal with scenario specific data
      const newDpr = aiProposalService.generateProjectProposal({
        businessName: found.name + ' Enterprise',
        businessType: found.profile.businessType || 'Small Enterprise',
        industryCategory: found.profile.purpose,
        location: found.location,
        promoterName: found.name,
        whatWillYouPurchase: found.profile.purposeDescription || 'Equipment and working capital',
        equipmentItems: [],
        workingCapitalRequired: Math.round(found.profile.fundingNeeded * 0.2),
        totalEstimatedCost: found.profile.fundingNeeded,
        expectedMonthlyRevenue: Math.round(found.profile.fundingNeeded * 0.4),
        expectedMonthlyExpenses: Math.round(found.profile.fundingNeeded * 0.25),
        numberOfEmployees: 1
      });
      setGeneratedProposal(newDpr);
    }
  };

  const toggleCompareScheme = (id: string) => {
    setComparedSchemeIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        if (prev.length >= 3) {
          return [...prev.slice(1), id]; // Keep maximum 3 for side-by-side comparison
        }
        return [...prev, id];
      }
    });
  };

  const setActiveView = (view: AppView, param?: string) => {
    setActiveViewInternal(view);
    setViewParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerAIAnalysisAndNavigate = () => {
    setIsAnalyzing(true);
    setActiveViewInternal('finder');
    setTimeout(() => {
      setIsAnalyzing(false);
      setActiveViewInternal('results');
    }, 2400);
  };

  const resetAllJourneyData = () => {
    documentService.resetDocuments();
    loadScenario('scenario_rahul_primary');
    setActiveViewInternal('home');
  };

  return (
    <UserJourneyContext.Provider
      value={{
        profile,
        updateProfile,
        activeScenarioId,
        loadScenario,
        selectedSchemeId,
        setSelectedSchemeId,
        generatedProposal,
        setGeneratedProposal,
        selectedPartnerId,
        setSelectedPartnerId,
        comparedSchemeIds,
        toggleCompareScheme,
        activeView,
        setActiveView,
        viewParam,
        isAnalyzing,
        setIsAnalyzing,
        triggerAIAnalysisAndNavigate,
        resetAllJourneyData
      }}
    >
      {children}
    </UserJourneyContext.Provider>
  );
};

export const useUserJourney = (): UserJourneyContextType => {
  const context = useContext(UserJourneyContext);
  if (!context) {
    throw new Error('useUserJourney must be used within a UserJourneyProvider');
  }
  return context;
};
