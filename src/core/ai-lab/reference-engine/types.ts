import type { L10n } from '../types';

/** Catégorie d'une exigence : jamais confondues (une recommandation n'est pas une obligation). */
export type RequirementCategory =
  | 'legal-obligation'
  | 'normative-requirement'
  | 'official-recommendation'
  | 'good-practice'
  | 'educational-optional';

/**
 * Règle d'évaluation d'une exigence :
 *  - context-dependent : obligation ou norme, applicable seulement si le contexte le justifie ; le moteur vérifie que le
 *    sujet est traité, il ne juge jamais la conformité juridique ;
 *  - indicative : recommandation ou bonne pratique : elle éclaire le critère et la recommandation pédagogique ;
 *  - none : exigence non exploitable (métadonnées seulement, source non lue ou remplacée) : aucune pénalité n'en découle.
 */
export type EvaluationRule = 'context-dependent' | 'indicative' | 'none';

export type Applicability = 'always' | 'financial' | 'nis2';

export interface Requirement {
  /** « idRéférence#n » */
  id: string;
  referenceId: string;
  /** Formulation originale (synthèse de la fiche), jamais un texte protégé reproduit. */
  text: L10n;
  /** Localisation précise dans la source (article, mesure, section). */
  locator: L10n;
  category: RequirementCategory;
  authority: 1 | 2 | 3 | 4;
  /** Périmètre : laboratoires et juridiction de la source, condition d'application. */
  scope: { labs: string[]; jurisdiction: string; applicability: Applicability };
  verification: 'verified' | 'partial' | 'unverified' | 'obsolete' | 'superseded' | 'not-applicable';
  /** Critères concernés (« barème/critère »). */
  criteria: string[];
  rule: EvaluationRule;
  /** Faux si la fiche ne porte que des métadonnées. */
  exploitable: boolean;
}

export type Grounding = 'verified' | 'partial' | 'pedagogical';

export interface TraceRow {
  referenceId: string;
  requirementId: string;
  category: RequirementCategory;
  verification: Requirement['verification'];
  rule: EvaluationRule;
  applicability: Applicability;
  criterionKey: string;
  rubricId: string;
  criterionId: string;
  weight: number;
  blocking: boolean;
  /** Preuve attendue : libellés des éléments attendus du critère. */
  expectedEvidence: L10n[];
  /** Règle de notation : éléments minimaux, indicateurs de qualité minimaux, mots minimaux. */
  scoring: { minElements: number; minQuality: number; minWords: number };
}
