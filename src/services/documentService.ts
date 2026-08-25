import { DocumentItem, DocumentReadinessScore } from '../types/document';
import { mockDocuments } from '../data/mockDocuments';

let dynamicDocuments: DocumentItem[] = [...mockDocuments];

export const documentService = {
  getAllDocuments: (): DocumentItem[] => {
    return [...dynamicDocuments];
  },

  getDocumentById: (id: string): DocumentItem | undefined => {
    return dynamicDocuments.find(d => d.id === id);
  },

  getDocumentReadiness: (targetSchemeDocIds?: string[]): DocumentReadinessScore => {
    const requiredIds = targetSchemeDocIds || ['doc_aadhaar', 'doc_income', 'doc_caste', 'doc_bank', 'doc_proposal'];
    const activeDocs = dynamicDocuments.filter(d => requiredIds.includes(d.id));
    
    const mandatoryDocs = activeDocs.filter(d => d.isMandatory);
    const readyItems = mandatoryDocs.filter(d => d.status === 'Verified' || d.status === 'Uploaded');
    const missingItems = mandatoryDocs.filter(d => d.status === 'Action Needed');

    const totalMandatory = mandatoryDocs.length;
    const completedCount = readyItems.length;
    const percentage = totalMandatory > 0 ? Math.round((completedCount / totalMandatory) * 100) : 100;

    let statusSummary: DocumentReadinessScore['statusSummary'] = 'Needs Document Preparation';
    if (percentage === 100) {
      statusSummary = 'Ready to Apply';
    } else if (percentage >= 60) {
      statusSummary = 'Near Completion (Action Needed)';
    }

    return {
      totalMandatory,
      completedCount,
      percentage,
      missingItems,
      readyItems,
      statusSummary
    };
  },

  updateDocumentStatus: (id: string, status: DocumentItem['status'], fileName?: string): void => {
    const doc = dynamicDocuments.find(d => d.id === id);
    if (doc) {
      doc.status = status;
      if (fileName) {
        doc.fileUploadedName = fileName;
        doc.uploadedAt = new Date().toISOString();
      }
    }
  },

  markProposalCompleted: (proposalName: string): void => {
    const doc = dynamicDocuments.find(d => d.id === 'doc_proposal');
    if (doc) {
      doc.status = 'Verified';
      doc.fileUploadedName = `${proposalName.replace(/\s+/g, '_')}_DPR_AI_Approved.pdf`;
      doc.uploadedAt = new Date().toISOString();
    }
  },

  resetDocuments: (): void => {
    dynamicDocuments = [...mockDocuments];
  }
};
