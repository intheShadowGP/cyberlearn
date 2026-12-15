/**
 * Tests ARITHMÉTIQUES des métriques de comparaison humaine, sur des données SYNTHÉTIQUES construites ici.
 * Ils vérifient que les formules sont justes ; ils ne mesurent rien sur le moteur et ne tiennent pas lieu
 * d'évaluation humaine (aucune n'a été réalisée).
 */
import { describe, expect, it } from 'vitest';
import { cohenKappa, compareToHumans, intentMismatch, TARGETS, type HumanGrade } from './human-eval';
import type { Report, Rubric } from './types';
import { RUBRICS } from '../../data/ai-lab/rubrics';

const rubric: Rubric = RUBRICS.pca;
const mkReport = (score: number, sat: Record<string, boolean>, status: Report['status'] = 'validated'): Report => ({
  scoreCenti: score * 100, status, violations: [], criteria: rubric.criteria.map((c) => ({ criterionId: c.id, satisfied: !!sat[c.id], violations: [], state: sat[c.id] ? 'developed' : 'absent' })),
} as unknown as Report);
const grade = (caseId: string, total: number, sat: Record<string, boolean>, validated = true): HumanGrade => ({ caseId, evaluatorId: 'h1', total, validated, criteria: rubric.criteria.map((c) => ({ criterionId: c.id, satisfied: !!sat[c.id], points: 0 })) });
const rubrics = new Map([[rubric.id, rubric]]);

describe('métriques de comparaison humaine (données synthétiques)', () => {
  it('écart absolu moyen, accord, précision, rappel, faux positifs et négatifs', () => {
    const all = Object.fromEntries(rubric.criteria.map((c) => [c.id, true]));
    const engine = new Map([['pca/a', mkReport(80, all)], ['pca/b', mkReport(50, { ...all, rto: false })]]);
    const humans = [grade('pca/a', 70, all), grade('pca/b', 60, { ...all, rto: true, bia: false })];
    const m = compareToHumans(engine, rubrics, humans, () => rubric.id);
    expect(m.mae).toBe(10);
    expect(m.falsePositives).toBe(1); // bia : moteur satisfait, humain non
    expect(m.falseNegatives).toBe(1); // rto : moteur non, humain oui
    expect(m.agreement).toBeCloseTo(22 / 24, 5);
    expect(m.precision).toBeCloseTo(22 / 23, 5);
    expect(m.cases).toBe(2);
  });
  it('un bloquant satisfait par le moteur mais pas par l’humain est compté et fait échouer l’objectif', () => {
    const sat = Object.fromEntries(rubric.criteria.map((c) => [c.id, true]));
    const m = compareToHumans(new Map([['pca/a', mkReport(90, sat)]]), rubrics, [grade('pca/a', 90, { ...sat, rto: false })], () => rubric.id);
    expect(m.blockersValidatedWithoutProof).toBe(1);
    expect(m.targets.blockers).toBe('missed');
  });
  it('sans donnée, aucun objectif n’est déclaré atteint', () => {
    const m = compareToHumans(new Map(), rubrics, [], () => rubric.id);
    expect(m.targets).toEqual({ mae: 'missed', agreement: 'missed', blockers: 'missed' });
    expect(m.cases).toBe(0);
    expect(TARGETS).toEqual({ mae: 10, agreement: 0.85 });
  });
  it('kappa de Cohen : accord parfait, désaccord, indéfini', () => {
    expect(cohenKappa([true, false, true, false], [true, false, true, false])).toBe(1);
    expect(cohenKappa([true, false, true, false], [false, true, false, true])).toBe(-1);
    expect(cohenKappa([true, true], [true, true])).toBeNull();
    expect(cohenKappa([], [])).toBeNull();
  });
  it('intention d’auteur : validé / non validé / signalé / indifférent', () => {
    const ok = mkReport(90, {});
    const ko = mkReport(10, {}, 'not-validated');
    expect(intentMismatch('validated', ko)).toBe(true);
    expect(intentMismatch('not-validated', ok)).toBe(true);
    expect(intentMismatch('either', ok)).toBe(false);
    expect(intentMismatch('flagged', ok)).toBe(true);
  });
});
