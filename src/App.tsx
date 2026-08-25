import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { UserJourneyProvider, useUserJourney } from './context/UserJourneyContext';
import { Navbar } from './components/layout/Navbar';
import { ScenarioBar } from './components/layout/ScenarioBar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { HowItWorksSection } from './components/home/HowItWorksSection';
import { TrustSection } from './components/home/TrustSection';
import { StepWizard } from './components/finder/StepWizard';
import { ResultsPage } from './components/results/ResultsPage';
import { SchemeDetailPage } from './components/details/SchemeDetailPage';
import { SchemeComparison } from './components/compare/SchemeComparison';
import { DocumentReadinessPage } from './components/documents/DocumentReadinessPage';
import { AIProposalGenerator } from './components/proposal/AIProposalGenerator';
import { PartnerFinderPage } from './components/partners/PartnerFinderPage';
import { MyJourneyDashboard } from './components/journey/MyJourneyDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { activeView } = useUserJourney();

  return (
    <main className="min-h-screen">
      {activeView === 'home' && (
        <>
          <HeroSection />
          <HowItWorksSection />
          <TrustSection />
        </>
      )}

      {activeView === 'howItWorks' && (
        <div className="py-8">
          <HowItWorksSection />
          <TrustSection />
        </div>
      )}

      {activeView === 'finder' && <StepWizard />}

      {activeView === 'results' && <ResultsPage />}

      {activeView === 'details' && <SchemeDetailPage />}

      {activeView === 'compare' && <SchemeComparison />}

      {activeView === 'readiness' && <DocumentReadinessPage />}

      {activeView === 'proposal' && <AIProposalGenerator />}

      {activeView === 'partners' && <PartnerFinderPage />}

      {activeView === 'journey' && <MyJourneyDashboard />}

      {activeView === 'admin' && <AdminDashboard />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <UserJourneyProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
          <ScenarioBar />
          <Navbar />
          <div className="flex-1">
            <MainContent />
          </div>
          <Footer />
        </div>
      </UserJourneyProvider>
    </LanguageProvider>
  );
};

export default App;
