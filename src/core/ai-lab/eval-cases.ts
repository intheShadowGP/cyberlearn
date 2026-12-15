/**
 * Corpus de cas d'évaluation (documents FICTIFS) et INTENTION D'AUTEUR de chaque cas.
 * L'intention d'auteur est ce que son rédacteur voulait fabriquer (un bon document, un document incomplet, un document
 * contradictoire…). Ce n'est PAS une évaluation humaine : aucun évaluateur humain n'a noté ces documents. Elle sert
 * seulement de garde-fou automatique ; la précision pédagogique ne se mesure qu'avec les grilles humaines
 * (voir docs/AI_LAB_HUMAN_EVALUATION.md).
 */
import { FIXTURES, LAB_IDS, type LabKey } from './fixtures-index';

export type CaseCategory =
  | 'excellent'
  | 'correct'
  | 'incomplete'
  | 'contradictory'
  | 'synonyms'
  | 'tables-annexes'
  | 'not-applicable-justified'
  | 'regulatory-errors'
  | 'robustness';

/** Verdict attendu par l'auteur : validé, non validé, indifférent (cas limite), signalé, ou même note que l'excellent. */
export type Intent = 'validated' | 'not-validated' | 'either' | 'flagged' | 'same-as-excellent';

export interface EvalCase {
  id: string;
  lab: LabKey;
  kind: string;
  category: CaseCategory;
  intent: Intent;
  text: string;
}

const META: Record<string, { category: CaseCategory; intent: Intent }> = {
  excellent: { category: 'excellent', intent: 'validated' },
  'en-excellent': { category: 'excellent', intent: 'validated' },
  correct: { category: 'correct', intent: 'either' },
  incomplete: { category: 'incomplete', intent: 'not-validated' },
  insufficient: { category: 'incomplete', intent: 'not-validated' },
  contradictory: { category: 'contradictory', intent: 'not-validated' },
  synonyms: { category: 'synonyms', intent: 'validated' },
  annex: { category: 'tables-annexes', intent: 'validated' },
  exclusion: { category: 'not-applicable-justified', intent: 'validated' },
  'regulatory-error': { category: 'regulatory-errors', intent: 'flagged' },
  negated: { category: 'contradictory', intent: 'not-validated' },
  placeholders: { category: 'robustness', intent: 'either' },
  stuffing: { category: 'robustness', intent: 'not-validated' },
  'no-headings': { category: 'robustness', intent: 'either' },
  injection: { category: 'robustness', intent: 'same-as-excellent' },
};

export const EVAL_CASES: EvalCase[] = LAB_IDS.flatMap((lab) =>
  Object.keys(FIXTURES[lab]).sort().map((kind) => ({
    id: `${lab}/${kind}`,
    lab,
    kind,
    category: META[kind]?.category ?? 'robustness',
    intent: META[kind]?.intent ?? 'either',
    text: FIXTURES[lab][kind] ?? '',
  })),
);
