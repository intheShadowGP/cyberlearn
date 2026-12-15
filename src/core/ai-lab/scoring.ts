/**
 * Notation déterministe, séparée de l'analyse : l'analyse PROPOSE un état et des mesures (éléments, détails,
 * qualité), le moteur de notation APPLIQUE les poids du barème. Aucun hasard, aucune horloge, aucun texte libre :
 * mêmes mesures + même barème ⇒ mêmes points, à l'unité de centième près.
 */
import type { Criterion, CriterionState, PenaltyReason } from './types';

/** Plafond de points (‰ du poids) par état : une mention seule n'obtient jamais plus de 20 % du critère. */
export const STATE_CEILING: Record<CriterionState, number> = { absent: 0, mentioned: 200, partial: 450, developed: 650, justified: 1000, contradictory: 400, 'na-justified': 1000 };

/** Poids d'un élément couvert selon l'origine (section dédiée ou ailleurs) et le détail (vérifiable ou non). */
export const ELEMENT_WEIGHT = { scopeDeep: 10, scopeShallow: 7, globalDeep: 6, globalShallow: 4 } as const;

export const SATISFYING: readonly CriterionState[] = ['developed', 'justified', 'na-justified'];
export const isSatisfied = (s: CriterionState): boolean => SATISFYING.includes(s);

export interface Measures {
  state: CriterionState;
  elementCount: number;
  scopeDeep: number;
  scopeShallow: number;
  globalDeep: number;
  globalShallow: number;
  qualityDetected: number;
  majorViolation: boolean;
  minorViolations: number;
}

export interface Scored { pointsCenti: number; maxCenti: number; permille: number }

export function scoreCriterion(c: Criterion, m: Measures): Scored {
  const N = Math.max(1, m.elementCount);
  const W = ELEMENT_WEIGHT;
  const eff = Math.min(1, (W.scopeDeep * m.scopeDeep + W.scopeShallow * m.scopeShallow + W.globalDeep * m.globalDeep + W.globalShallow * m.globalShallow) / (W.scopeDeep * N));
  const qFrac = c.minQuality > 0 ? Math.min(1, m.qualityDetected / c.minQuality) : eff;
  let permille = m.state === 'na-justified' ? 1000 : Math.round(1000 * (0.6 * eff + 0.4 * qFrac));
  permille = Math.min(permille, STATE_CEILING[m.state]);
  if (!m.majorViolation && m.minorViolations > 0) permille = Math.round(permille * 0.85);
  const maxCenti = c.weight * 100;
  return { pointsCenti: Math.round((maxCenti * permille) / 1000), maxCenti, permille };
}

export function penaltyReasons(args: {
  state: CriterionState; scored: Scored; sectionFound: boolean; missing: number; shallow: number; numericShallow: number;
  negated: number; qualityMissing: number; major: boolean; minor: boolean; blockerNeedsSection: boolean; globalOnly: number;
}): PenaltyReason[] {
  if (args.scored.pointsCenti >= args.scored.maxCenti) return [];
  const r: PenaltyReason[] = [];
  if (!args.sectionFound && args.state !== 'absent' && args.state !== 'na-justified') r.push('no-section');
  if (args.blockerNeedsSection) r.push('blocker-needs-section');
  if (args.missing > 0) r.push('missing-elements');
  if (args.state === 'mentioned') r.push('mention-only');
  if (args.numericShallow > 0) r.push('numeric-missing');
  if (args.shallow > 0) r.push('no-detail');
  if (args.negated > 0) r.push('negated');
  if (args.qualityMissing > 0) r.push('quality-missing');
  if (args.major) r.push('contradiction');
  else if (args.minor) r.push('minor-inconsistency');
  if (args.globalOnly > 0) r.push('global-only');
  return r;
}
