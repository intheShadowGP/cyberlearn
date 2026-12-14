/**
 * Moteur du laboratoire « Piloter une crise cyber » (scénario FICTIF).
 * Cinq injects chronologiques à décisions, trois jauges, un message de crise évalué par un barème
 * de critères vérifiables, puis un retour d'expérience (RETEX).
 */
export type Gauge = 'continuity' | 'trust' | 'compliance';
export const GAUGES: Gauge[] = ['continuity', 'trust', 'compliance'];
export interface Option { id: string; points: 0 | 1 | 2; effects: Record<Gauge, number> }
export interface Inject { id: string; options: Option[] }

export const INJECTS: Inject[] = [
  { id: 'detect', options: [
    { id: 'isolate', points: 2, effects: { continuity: -10, trust: 0, compliance: 5 } },
    { id: 'wipe', points: 0, effects: { continuity: 5, trust: -5, compliance: -15 } },
    { id: 'wait', points: 0, effects: { continuity: -20, trust: -10, compliance: -5 } },
  ] },
  { id: 'cell', options: [
    { id: 'roles', points: 2, effects: { continuity: 5, trust: 5, compliance: 5 } },
    { id: 'it-alone', points: 0, effects: { continuity: -5, trust: -10, compliance: -10 } },
    { id: 'everyone', points: 1, effects: { continuity: -5, trust: 0, compliance: 0 } },
  ] },
  { id: 'data', options: [
    { id: 'assess', points: 2, effects: { continuity: 0, trust: 5, compliance: 15 } },
    { id: 'wait-certainty', points: 0, effects: { continuity: 0, trust: -5, compliance: -20 } },
    { id: 'deny', points: 0, effects: { continuity: 0, trust: -25, compliance: -20 } },
  ] },
  { id: 'ransom', options: [
    { id: 'cell-decision', points: 2, effects: { continuity: 0, trust: 5, compliance: 10 } },
    { id: 'pay-now', points: 0, effects: { continuity: 10, trust: -10, compliance: -15 } },
    { id: 'it-negotiates', points: 0, effects: { continuity: 0, trust: -5, compliance: -15 } },
  ] },
  { id: 'restart', options: [
    { id: 'prioritized', points: 2, effects: { continuity: 15, trust: 10, compliance: 5 } },
    { id: 'all-at-once', points: 1, effects: { continuity: 5, trust: -5, compliance: 0 } },
    { id: 'no-check', points: 0, effects: { continuity: -15, trust: -15, compliance: -5 } },
  ] },
];

export const START_GAUGE = 50;

export function gauges(choices: Record<string, string>): Record<Gauge, number> {
  const g: Record<Gauge, number> = { continuity: START_GAUGE, trust: START_GAUGE, compliance: START_GAUGE };
  for (const inj of INJECTS) {
    const o = inj.options.find((x) => x.id === choices[inj.id]);
    if (!o) continue;
    for (const k of GAUGES) g[k] = Math.max(0, Math.min(100, g[k] + o.effects[k]));
  }
  return g;
}

export function decisionPoints(choices: Record<string, string>): number {
  return INJECTS.reduce((n, inj) => n + (inj.options.find((x) => x.id === choices[inj.id])?.points ?? 0), 0);
}

/** Critères du message de crise : chacun se vérifie dans le texte, en français ou en anglais. */
export interface MessageCriterion { id: string; test: (t: string) => boolean }
export const MESSAGE_CRITERIA: MessageCriterion[] = [
  { id: 'facts', test: (t) => /(incident|attaque|rançongiciel|ransomware|attack|cyber)/i.test(t) && /\b(détect|constat|observ|detected|identified|noticed)/i.test(t) },
  { id: 'unknown', test: (t) => /(en cours d.{0,3}analyse|investigation|à ce stade|at this stage|not yet|pas encore|nous ne savons pas|unknown|inconnu)/i.test(t) },
  { id: 'actions', test: (t) => /(isol|coup[ée]|contain|mesures|measures|cellule de crise|crisis (cell|team)|autorités|authorities|ANSSI|CNIL)/i.test(t) },
  { id: 'consignes', test: (t) => /(ne (pas )?(pas )?(ouvr|cliqu|brancher|rallumer)|veuillez|merci de|please|do not|don.t|évitez|avoid|changez|reset)/i.test(t) },
  { id: 'next', test: (t) => /(prochain point|prochaine communication|next update|nouvelle information|contact|joignable|\b\d{1,2}\s?h\b|dans \d+|within \d+|heures|hours)/i.test(t) },
];
/** Une promesse absolue non vérifiée retire le point « honnêteté ». */
export const OVERPROMISE = /(aucune donn[ée]e? (n.a|n’a) (été|ete) (vol|compromis|expos)|no data (was|has been) (stolen|compromised|exposed)|tout est (sous contr[ôo]le|r[ée]solu)|everything is (under control|resolved)|sans risque|no risk)/i;

export function scoreMessage(text: string): { got: number; max: number; passed: Record<string, boolean>; honest: boolean } {
  const passed: Record<string, boolean> = {};
  for (const c of MESSAGE_CRITERIA) passed[c.id] = c.test(text);
  const honest = text.trim().length >= 40 && !OVERPROMISE.test(text);
  const got = MESSAGE_CRITERIA.filter((c) => passed[c.id]).length + (honest ? 1 : 0);
  return { got, max: MESSAGE_CRITERIA.length + 1, passed, honest };
}

export interface Retex { worked: string; failed: string; actions: string }
const DEADLINE = /(\d|jour|semaine|mois|trimestre|day|week|month|quarter|J\+)/i;
export function scoreRetex(r: Retex): { got: number; max: number } {
  const ok = (s: string) => s.trim().length >= 20;
  const got = (ok(r.worked) ? 1 : 0) + (ok(r.failed) ? 1 : 0) + (ok(r.actions) && DEADLINE.test(r.actions) ? 1 : 0);
  return { got, max: 3 };
}

export function totalScore(choices: Record<string, string>, message: string, retex: Retex): { got: number; max: number } {
  const m = scoreMessage(message);
  const r = scoreRetex(retex);
  return { got: decisionPoints(choices) + m.got + r.got, max: INJECTS.length * 2 + m.max + r.max };
}
