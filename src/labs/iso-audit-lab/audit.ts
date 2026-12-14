/**
 * Moteur du laboratoire « Mener un audit interne » (société FICTIVE, procédures internes fictives).
 * L'apprenant sélectionne des preuves, classe le constat et rédige un constat structuré ;
 * un barème explicite attribue des points aux contrôles objectifs. La qualité rédactionnelle,
 * qu'un programme ne peut pas juger, reste à l'auto-évaluation face à un constat modèle.
 */
export type Classification = 'conform' | 'observation' | 'minor' | 'major';
export const CLASSIFICATIONS: Classification[] = ['conform', 'observation', 'minor', 'major'];

export interface FindingText { criterion: string; evidence: string; gap: string; risk: string; cause: string; action: string }
export const EMPTY_TEXT: FindingText = { criterion: '', evidence: '', gap: '', risk: '', cause: '', action: '' };
export interface AreaAnswer { evidence: string[]; classification?: Classification; text: FindingText }

export interface Area {
  id: 'access' | 'backup' | 'review';
  /** Preuves pertinentes pour cette zone. */
  relevant: string[];
  expected: Classification;
  /** Éléments factuels que l'apprenant doit ancrer dans son constat. */
  anchor: RegExp;
}

export const EVIDENCE_IDS = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10'];

export const AREAS: Area[] = [
  { id: 'access', relevant: ['E1', 'E2', 'E3'], expected: 'minor', anchor: /\bE[1-3]\b|\b(9|11|14|15|24)\b/ },
  { id: 'backup', relevant: ['E4', 'E5', 'E6'], expected: 'major', anchor: /\bE[4-6]\b|\b(18|six|6|semestr)/i },
  { id: 'review', relevant: ['E7', 'E8'], expected: 'conform', anchor: /\bE[78]\b/ },
];

export interface RubricItem { id: string; got: number; max: number }

const MIN_FIELD = 20;
const filled = (s: string) => s.trim().length >= MIN_FIELD;

export function scoreEvidence(area: Area, selected: string[]): number {
  const tp = selected.filter((e) => area.relevant.includes(e)).length;
  const fp = selected.length - tp;
  return Math.round(Math.max(0, (tp - fp) / area.relevant.length) * 4 * 10) / 10;
}

export function scoreClassification(area: Area, c: Classification | undefined): number {
  if (!c) return 0;
  const d = Math.abs(CLASSIFICATIONS.indexOf(c) - CLASSIFICATIONS.indexOf(area.expected));
  return d === 0 ? 3 : d === 1 && c !== 'conform' && area.expected !== 'conform' ? 1 : 0;
}

/** Barème d'une zone. Une zone conforme ne demande aucun constat : en inventer un est une faute. */
export function scoreArea(area: Area, a: AreaAnswer): RubricItem[] {
  const items: RubricItem[] = [
    { id: 'evidence', got: scoreEvidence(area, a.evidence), max: 4 },
    { id: 'classification', got: scoreClassification(area, a.classification), max: 3 },
  ];
  const t = a.text;
  if (area.expected === 'conform') {
    const empty = Object.values(t).every((v) => v.trim() === '');
    items.push({ id: 'no-invention', got: empty && a.classification ? 2 : 0, max: 2 });
    return items;
  }
  items.push({ id: 'complete', got: [t.criterion, t.evidence, t.gap, t.risk].every(filled) ? 2 : 0, max: 2 });
  items.push({ id: 'anchored', got: area.anchor.test(`${t.evidence} ${t.gap}`) ? 2 : 0, max: 2 });
  items.push({ id: 'action', got: filled(t.cause) && filled(t.action) ? 2 : 0, max: 2 });
  return items;
}

export function totals(answers: Record<string, AreaAnswer>): { got: number; max: number; byArea: Record<string, RubricItem[]> } {
  const byArea: Record<string, RubricItem[]> = {};
  let got = 0;
  let max = 0;
  for (const area of AREAS) {
    const items = scoreArea(area, answers[area.id] ?? { evidence: [], text: EMPTY_TEXT });
    byArea[area.id] = items;
    got += items.reduce((n, i) => n + i.got, 0);
    max += items.reduce((n, i) => n + i.max, 0);
  }
  return { got, max, byArea };
}
