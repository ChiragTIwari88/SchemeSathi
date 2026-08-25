import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { useLanguage } from '../../context/LanguageContext';
import { documentService } from '../../services/documentService';
import { schemeService } from '../../services/schemeService';
import { DocumentItem } from '../../types/document';
import { ReadinessRadialBar, ProgressBar } from '../common/ProgressBar';
import { Modal } from '../common/Modal';
import { 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  HelpCircle, 
  Upload, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Eye, 
  FileCheck,
  Check
} from 'lucide-react';

export const DocumentReadinessPage: React.FC = () => {
  const { t } = useLanguage();
  const { selectedSchemeId, setActiveView, profile } = useUserJourney();
  const scheme = schemeService.getSchemeById(selectedSchemeId) || schemeService.getAllSchemes()[0];

  const [explainerDoc, setExplainerDoc] = useState<DocumentItem | null>(null);
  const [uploadModalDoc, setUploadModalDoc] = useState<DocumentItem | null>(null);
  const [uploadSuccessToast, setUploadSuccessToast] = useState<string | null>(null);

  const readiness = documentService.getDocumentReadiness(scheme.requiredDocumentIds);
  const allDocs = documentService.getAllDocuments().filter(d => scheme.requiredDocumentIds.includes(d.id));

  const handleSimulatedUpload = (doc: DocumentItem) => {
    documentService.updateDocumentStatus(doc.id, 'Verified', `${doc.id}_sample_verified.pdf`);
    setUploadModalDoc(null);
    setUploadSuccessToast(`Successfully verified: ${doc.name}`);
    setTimeout(() => setUploadSuccessToast(null), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Toast Notification */}
      {uploadSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/50 animate-slide-up">
          <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold">{uploadSuccessToast}</span>
        </div>
      )}

      {/* Hero Scorecard */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
            <FileCheck className="w-3.5 h-3.5" />
            <span>Target Scheme: {scheme.name}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            {t.documents.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
            Check and prepare mandatory verification certificates before meeting with your State Channelising Agency officer.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <button
              onClick={() => setActiveView('proposal')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.documents.completeMissing}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('partners')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
            >
              <span>Locate CSC / Bank Counter</span>
            </button>
          </div>
        </div>

        {/* Radial Progress Gauge */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-200 shrink-0">
          <ReadinessRadialBar percentage={readiness.percentage} size={110} />
          <span className="text-xs font-bold text-navy-900 mt-2">
            {readiness.completedCount} of {readiness.totalMandatory} Documents Ready
          </span>
          <span className="text-[11px] text-slate-500">{readiness.statusSummary}</span>
        </div>
      </div>

      {/* Document Checklist Items */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-navy-900">
            Mandatory Documents Checklist for {profile.name}
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Click "What is this?" for sample guidelines and issuing authorities
          </span>
        </div>

        <div className="space-y-3">
          {allDocs.map((doc) => {
            const isReady = doc.status === 'Verified' || doc.status === 'Uploaded';
            const isMissing = doc.status === 'Action Needed';

            return (
              <div
                key={doc.id}
                className={`bg-white p-5 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:shadow-card ${
                  isReady ? 'border-emerald-200 bg-emerald-50/20' : 'border-amber-300 bg-amber-50/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    isReady ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {isReady ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-navy-900 text-base">{doc.name}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isReady ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-200 text-amber-900'
                      }`}>
                        {doc.status === 'Verified' ? '✓ Verified' : '⚠ Action Needed'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-1 max-w-xl">
                      {doc.description}
                    </p>

                    {doc.fileUploadedName && (
                      <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        Attached: {doc.fileUploadedName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Document Action Buttons */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => setExplainerDoc(doc)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-2 rounded-xl text-xs flex items-center gap-1 transition-colors border border-slate-200"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.documents.whatIsThis}</span>
                  </button>

                  {doc.id === 'doc_proposal' ? (
                    <button
                      onClick={() => setActiveView('proposal')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.documents.generateDPR}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setUploadModalDoc(doc)}
                      className="bg-white hover:bg-slate-50 text-navy-900 font-semibold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 border border-slate-300 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      <span>{isReady ? 'Update' : 'Upload'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* "What is this?" Explainer Modal */}
      {explainerDoc && (
        <Modal
          isOpen={!!explainerDoc}
          onClose={() => setExplainerDoc(null)}
          title={explainerDoc.name}
          subtitle={`Issuing Authority: ${explainerDoc.issuingAuthority}`}
        >
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-200 text-blue-900 space-y-1">
              <span className="font-bold block">Why is this document needed?</span>
              <p className="text-xs text-blue-800 leading-relaxed">{explainerDoc.whyNeeded}</p>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-slate-900 block text-xs uppercase">Key Rules & Tips:</span>
              <ul className="space-y-2">
                {explainerDoc.sampleTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Accepted Formats: {explainerDoc.formatAccepted}</span>
              <button
                onClick={() => setExplainerDoc(null)}
                className="bg-navy-900 text-white font-bold px-4 py-2 rounded-lg"
              >
                Got It
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Upload Simulation Modal */}
      {uploadModalDoc && (
        <Modal
          isOpen={!!uploadModalDoc}
          onClose={() => setUploadModalDoc(null)}
          title={`Upload ${uploadModalDoc.name}`}
          subtitle="Simulated DigiLocker & Local File Upload Counter"
        >
          <div className="space-y-5 text-center p-2">
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-8 bg-slate-50 transition-colors cursor-pointer space-y-3">
              <Upload className="w-10 h-10 text-blue-600 mx-auto animate-bounce" />
              <div>
                <span className="font-bold text-navy-900 text-sm block">Choose document file from device</span>
                <span className="text-xs text-slate-400">PDF, JPEG, or DigiLocker link up to 5MB</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleSimulatedUpload(uploadModalDoc)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Simulate Instant Document Verification</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
