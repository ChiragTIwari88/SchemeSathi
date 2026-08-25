import { Scheme, SchemeMatchExplanation, MatchStatus } from '../types/scheme';
import { UserProfile } from '../types/userProfile';
import { mockSchemes } from '../data/mockSchemes';
import { evaluateSchemeEligibility } from './ruleEngine';

export interface EvaluatedSchemeResult {
  scheme: Scheme;
  match: SchemeMatchExplanation;
  matchScore: number;
}

// In-memory scheme store to allow admin updates during demo
let dynamicSchemes: Scheme[] = [...mockSchemes];

export const schemeService = {
  getAllSchemes: (): Scheme[] => {
    return [...dynamicSchemes];
  },

  getSchemeById: (id: string): Scheme | undefined => {
    return dynamicSchemes.find(s => s.id === id);
  },

  matchSchemesForProfile: (profile: UserProfile): EvaluatedSchemeResult[] => {
    const results: EvaluatedSchemeResult[] = dynamicSchemes.map(scheme => {
      const match = evaluateSchemeEligibility(scheme, profile);
      let matchScore = 0;
      if (match.matchStatus === 'Strong Match') matchScore = 95;
      else if (match.matchStatus === 'Good Match') matchScore = 75;
      else if (match.matchStatus === 'Potential Match') matchScore = 55;
      else matchScore = 20;

      // Bonus for exact category direct welfare alignment
      if (scheme.eligibility.eligibleCategories.includes(profile.category) && scheme.eligibility.eligibleCategories.length <= 3) {
        matchScore += 3;
      }

      return {
        scheme,
        match,
        matchScore
      };
    });

    // Sort descending by match score
    return results.sort((a, b) => b.matchScore - a.matchScore);
  },

  getMatchExplanation: (schemeId: string, profile: UserProfile): SchemeMatchExplanation | null => {
    const scheme = dynamicSchemes.find(s => s.id === schemeId);
    if (!scheme) return null;
    return evaluateSchemeEligibility(scheme, profile);
  },

  getSchemesForComparison: (schemeIds: string[]): Scheme[] => {
    return dynamicSchemes.filter(s => schemeIds.includes(s.id));
  },

  updateScheme: (updatedScheme: Scheme): void => {
    const index = dynamicSchemes.findIndex(s => s.id === updatedScheme.id);
    if (index !== -1) {
      dynamicSchemes[index] = updatedScheme;
    } else {
      dynamicSchemes.push(updatedScheme);
    }
  },

  resetSchemesToDefault: (): void => {
    dynamicSchemes = [...mockSchemes];
  }
};
