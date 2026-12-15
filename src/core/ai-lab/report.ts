/** Comparaison de deux rapports (tentatives) : écarts de note, d'état et de bloquants. */
import type { CriterionState, Report } from './types';

export interface CriterionDelta {
  criterionId: string;
  before: CriterionState;
  after: CriterionState;
  deltaCenti: number;
}

export interface Comparison {
  scoreDeltaCenti: number;
  statusBefore: Report['status'];
  statusAfter: Report['status'];
  criteria: CriterionDelta[];
  blockersResolved: string[];
  blockersAppeared: string[];
  violationsResolved: string[];
  violationsAppeared: string[];
}

export function compareReports(before: Report, after: Report): Comparison {
  const b = new Map(before.criteria.map((c) => [c.criterionId, c]));
  const criteria = after.criteria.map((c) => {
    const p = b.get(c.criterionId);
    return { criterionId: c.criterionId, before: p?.state ?? 'absent', after: c.state, deltaCenti: c.pointsCenti - (p?.pointsCenti ?? 0) } as CriterionDelta;
  });
  const bv = new Set(before.violations.map((v) => v.ruleId));
  const av = new Set(after.violations.map((v) => v.ruleId));
  return {
    scoreDeltaCenti: after.scoreCenti - before.scoreCenti,
    statusBefore: before.status,
    statusAfter: after.status,
    criteria,
    blockersResolved: before.blockers.filter((x) => !after.blockers.includes(x)),
    blockersAppeared: after.blockers.filter((x) => !before.blockers.includes(x)),
    violationsResolved: [...bv].filter((x) => !av.has(x)),
    violationsAppeared: [...av].filter((x) => !bv.has(x)),
  };
}

/** Points avec une décimale, sans flottant parasite (1 250 centièmes → « 12,5 »). */
export function formatPoints(centi: number, locale = 'fr-FR'): string {
  return (Math.round(centi / 10) / 10).toLocaleString(locale, { minimumFractionDigits: 0, maximumFractionDigits: 1 });
}
