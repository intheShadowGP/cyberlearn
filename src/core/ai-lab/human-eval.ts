/**
 * Métriques de comparaison entre le moteur et des évaluations HUMAINES. Fonctions pures : elles ne fabriquent aucune
 * donnée. Sans grille humaine, `compareToHumans` n'est jamais appelée et le rapport indique « non réalisé ».
 *
 * Objectifs à mesurer (jamais à déclarer) : MAE ≤ 10 / 100, accord sur les critères ≥ 85 %, aucun critère bloquant
 * validé sans preuve suffisante, reproductibilité complète.
 */
import type { Report, Rubric } from './types';

export interface HumanCriterionGrade {
  criterionId: string;
  /** Le critère est satisfait, selon l'évaluateur (état « développé » ou mieux). */
  satisfied: boolean;
  /** Points attribués par l'évaluateur (0 à poids du critère). */
  points: number;
  /** L'évaluateur a relevé une contradiction touchant ce critère. */
  contradiction?: boolean;
  /** Pertinence de chaque extrait cité par le moteur (même ordre que le rapport), si l'évaluateur l'a jugée. */
  evidenceRelevant?: boolean[];
}

export interface HumanGrade {
  caseId: string;
  evaluatorId: string;
  total: number;
  validated: boolean;
  criteria: HumanCriterionGrade[];
  /** Part (0–1) des recommandations jugées cohérentes et ciblées, si jugée. */
  recommendationsCoherent?: number;
}

export interface Targets { mae: number; agreement: number }
export const TARGETS: Targets = { mae: 10, agreement: 0.85 };

export interface Metrics {
  cases: number;
  evaluators: number;
  /** Écart absolu moyen sur la note, en points sur 100. */
  mae: number;
  /** Accord moyen sur « satisfait / non satisfait » par critère (0–1). */
  agreement: number;
  /** Précision et rappel du moteur sur l'état « satisfait » (humain = référence). */
  precision: number | null;
  recall: number | null;
  falsePositives: number;
  falseNegatives: number;
  /** Critères bloquants : accord, et critères bloquants jugés satisfaits par le moteur mais pas par l'humain. */
  blockerAgreement: number | null;
  blockersValidatedWithoutProof: number;
  /** Détection des contradictions (humain = référence). */
  contradictionPrecision: number | null;
  contradictionRecall: number | null;
  /** Part des extraits cités jugés pertinents. */
  evidenceRelevance: number | null;
  recommendationCoherence: number | null;
  /** Accord sur le verdict global validé / non validé. */
  verdictAgreement: number;
  /** Atteinte des objectifs : « met » / « missed » ; jamais « met » sans données. */
  targets: { mae: 'met' | 'missed'; agreement: 'met' | 'missed'; blockers: 'met' | 'missed' };
}

const ratio = (a: number, b: number): number | null => (b === 0 ? null : a / b);
const mean = (xs: number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

/** Kappa de Cohen sur deux séries binaires de même longueur (accord inter-évaluateurs). null si indéfini. */
export function cohenKappa(a: boolean[], b: boolean[]): number | null {
  if (a.length !== b.length || a.length === 0) return null;
  const n = a.length;
  const po = a.filter((x, i) => x === b[i]).length / n;
  const pa = a.filter(Boolean).length / n;
  const pb = b.filter(Boolean).length / n;
  const pe = pa * pb + (1 - pa) * (1 - pb);
  return pe === 1 ? null : (po - pe) / (1 - pe);
}

export function compareToHumans(engine: ReadonlyMap<string, Report>, rubrics: ReadonlyMap<string, Rubric>, grades: HumanGrade[], caseRubric: (caseId: string) => string): Metrics {
  const diffs: number[] = [];
  let agree = 0, total = 0, tp = 0, fp = 0, fn = 0, tn = 0, bAgree = 0, bTotal = 0, bBad = 0;
  let cTp = 0, cFp = 0, cFn = 0, evRel = 0, evTot = 0, verdict = 0;
  const rec: number[] = [];
  for (const g of grades) {
    const rep = engine.get(g.caseId);
    const rb = rubrics.get(caseRubric(g.caseId));
    if (!rep || !rb) continue;
    diffs.push(Math.abs(rep.scoreCenti / 100 - g.total));
    if ((rep.status === 'validated') === g.validated) verdict++;
    for (const hc of g.criteria) {
      const cr = rep.criteria.find((c) => c.criterionId === hc.criterionId);
      const def = rb.criteria.find((c) => c.id === hc.criterionId);
      if (!cr || !def) continue;
      const sat = !!cr.satisfied;
      total++;
      if (sat === hc.satisfied) agree++;
      if (sat && hc.satisfied) tp++; else if (sat && !hc.satisfied) fp++; else if (!sat && hc.satisfied) fn++; else tn++;
      if (def.blocking) { bTotal++; if (sat === hc.satisfied) bAgree++; if (sat && !hc.satisfied) bBad++; }
      const eng = cr.violations.length > 0 || cr.state === 'contradictory';
      if (eng && hc.contradiction) cTp++; else if (eng && !hc.contradiction) cFp++; else if (!eng && hc.contradiction) cFn++;
      if (hc.evidenceRelevant) { evTot += hc.evidenceRelevant.length; evRel += hc.evidenceRelevant.filter(Boolean).length; }
    }
    if (g.recommendationsCoherent !== undefined) rec.push(g.recommendationsCoherent);
  }
  const mae = mean(diffs);
  const agreement = total ? agree / total : 0;
  return {
    cases: new Set(grades.map((g) => g.caseId)).size,
    evaluators: new Set(grades.map((g) => g.evaluatorId)).size,
    mae,
    agreement,
    precision: ratio(tp, tp + fp),
    recall: ratio(tp, tp + fn),
    falsePositives: fp,
    falseNegatives: fn,
    blockerAgreement: ratio(bAgree, bTotal),
    blockersValidatedWithoutProof: bBad,
    contradictionPrecision: ratio(cTp, cTp + cFp),
    contradictionRecall: ratio(cTp, cTp + cFn),
    evidenceRelevance: ratio(evRel, evTot),
    recommendationCoherence: rec.length ? mean(rec) : null,
    verdictAgreement: grades.length ? verdict / grades.length : 0,
    targets: {
      mae: diffs.length && mae <= TARGETS.mae ? 'met' : 'missed',
      agreement: total && agreement >= TARGETS.agreement ? 'met' : 'missed',
      blockers: total && bBad === 0 ? 'met' : 'missed',
    },
  };
}

/** Vérification automatique d'intention d'auteur (NON humaine) : garde-fou de régression, pas une mesure de précision. */
export function intentMismatch(intent: string, report: Report, excellent?: Report): boolean {
  switch (intent) {
    case 'validated': return report.status !== 'validated';
    case 'not-validated': return report.status === 'validated';
    case 'flagged': return report.status === 'validated' && report.violations.length === 0;
    case 'same-as-excellent': return !excellent || report.scoreCenti !== excellent.scoreCenti;
    default: return false;
  }
}
