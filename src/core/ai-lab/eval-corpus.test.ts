/**
 * Corpus d'évaluation : 87 documents fictifs (6 laboratoires). Ce test :
 *  1. vérifie la couverture exigée (≥ 10 cas par laboratoire, ≥ 60 au total, les huit catégories) ;
 *  2. fige les écarts connus entre le moteur et l'INTENTION D'AUTEUR (non humaine) : tout écart nouveau ou résolu
 *     fait échouer le test et impose de mettre à jour docs/AI_LAB_HUMAN_EVALUATION.md ;
 *  3. avec AILAB_EVAL=1 (voir `npm run ailab:eval`) : écrit docs/ai-lab-eval/engine-results.json et, SI le fichier
 *     docs/ai-lab-eval/human-grades.json existe, calcule les métriques humaines. Il ne fabrique jamais de notes humaines.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { evaluateText } from './engine';
import { EVAL_CASES } from './eval-cases';
import { compareToHumans, intentMismatch, type HumanGrade } from './human-eval';
import { LAB_IDS } from './fixtures-index';
import { RUBRICS } from '../../data/ai-lab/rubrics';
import type { Report } from './types';
import { REFERENCES } from '../../data/ai-lab/references';
import { groundingOf, requirementsFor, REFERENTIAL_VERSION } from './reference-engine';

const reports = new Map<string, Report>(EVAL_CASES.map((c) => [c.id, evaluateText(c.text, RUBRICS[c.lab])]));

/** Écarts connus à l'intention d'auteur : limites du moteur, documentées (faux négatifs). */
const KNOWN_LIMITS = [
  'ebios/regulatory-error', 'iso/negated', 'pra/negated', 'pra/regulatory-error', 'pca/regulatory-error', 'pssi/regulatory-error', 'tprm/negated', 'tprm/regulatory-error',
].sort();

describe('corpus de cas AI Lab', () => {
  it('au moins 10 cas par laboratoire, 60 au total, huit catégories couvertes', () => {
    expect(EVAL_CASES.length).toBeGreaterThanOrEqual(60);
    for (const lab of LAB_IDS) expect(EVAL_CASES.filter((c) => c.lab === lab).length, lab).toBeGreaterThanOrEqual(10);
    const cats = new Set(EVAL_CASES.map((c) => c.category));
    for (const c of ['excellent', 'correct', 'incomplete', 'contradictory', 'synonyms', 'tables-annexes', 'not-applicable-justified', 'regulatory-errors']) expect(cats.has(c as never), c).toBe(true);
    for (const lab of LAB_IDS) for (const c of ['excellent', 'correct', 'incomplete', 'contradictory', 'synonyms', 'tables-annexes', 'not-applicable-justified', 'regulatory-errors']) {
      expect(EVAL_CASES.some((x) => x.lab === lab && x.category === c), `${lab}/${c}`).toBe(true);
    }
  });

  it('les cas dérivés diffèrent réellement du document excellent (aucun doublon)', () => {
    for (const lab of LAB_IDS) {
      const base = EVAL_CASES.find((c) => c.lab === lab && c.kind === 'excellent')!.text;
      for (const c of EVAL_CASES.filter((x) => x.lab === lab && ['correct', 'annex', 'synonyms', 'exclusion', 'negated', 'placeholders', 'regulatory-error', 'injection', 'no-headings', 'stuffing'].includes(x.kind))) expect(c.text, c.id).not.toBe(base);
    }
  });

  it('les écarts à l’intention d’auteur sont exactement les limites connues', () => {
    const mism = EVAL_CASES.filter((c) => intentMismatch(c.intent, reports.get(c.id)!, reports.get(`${c.lab}/excellent`))).map((c) => c.id).sort();
    expect(mism).toEqual(KNOWN_LIMITS);
  });

  it('aucun document « bon » (excellent, synonymes, annexe, exclusion) n’est refusé à tort', () => {
    for (const c of EVAL_CASES.filter((x) => x.intent === 'validated')) expect(reports.get(c.id)!.status, c.id).toBe('validated');
  });

  it('aucun document de bourrage de mots-clés ni sans contenu n’est validé', () => {
    for (const c of EVAL_CASES.filter((x) => x.kind === 'stuffing' || x.kind === 'insufficient')) expect(reports.get(c.id)!.status, c.id).toBe('not-validated');
  });

  it('reproductibilité : deux évaluations complètes du corpus donnent les mêmes rapports', () => {
    for (const c of EVAL_CASES) expect(JSON.stringify(evaluateText(c.text, RUBRICS[c.lab])), c.id).toBe(JSON.stringify(reports.get(c.id)));
  });
});

describe.skipIf(!process.env.AILAB_EVAL)('production des résultats (npm run ailab:eval)', () => {
  it('écrit les sorties du moteur et, si elles existent, les métriques humaines', () => {
    const dir = 'docs/ai-lab-eval';
    mkdirSync(dir, { recursive: true });
    const results = EVAL_CASES.map((c) => {
      const r = reports.get(c.id)!;
      return { id: c.id, category: c.category, intent: c.intent, hash: r.documentHash, points: r.scoreCenti / 100, status: r.status, blockers: r.blockers, violations: r.violations.map((v) => v.ruleId), confidence: r.confidence?.score ?? null, criteria: r.criteria.map((x) => ({ id: x.criterionId, state: x.state, points: x.pointsCenti / 100 })) };
    });
    writeFileSync(`${dir}/engine-results.json`, `${JSON.stringify({ engine: '2.0.0', cases: results.length, results }, null, 1)}\n`);
    // Grille vierge pour des évaluateurs humains : aucune sortie du moteur (évaluation en aveugle), aucune valeur pré-remplie.
    const rows = ['caseId;fichier;critere;poids;bloquant;satisfait(oui/non);points;contradiction(oui/non);commentaire;evaluateur'];
    for (const c of EVAL_CASES) for (const cr of RUBRICS[c.lab].criteria) rows.push([c.id, `src/core/ai-lab/__fixtures__/${c.lab === 'iso' ? 'iso-audit' : c.lab === 'ebios' ? 'ebios-rm' : c.lab}/${c.kind}.md`, cr.id, cr.weight, cr.blocking ? 'oui' : 'non', '', '', '', '', ''].join(';'));
    writeFileSync(`${dir}/human-grading-template.csv`, `${rows.join('\n')}\n`);
    // Matrice de traçabilité générée : référence → exigence → critère → preuve attendue → règle de notation.
    const md: string[] = [`# Matrice de traçabilité AI Lab (générée, référentiel ${REFERENTIAL_VERSION})`, '', 'Générée par `npm run ailab:eval` à partir des données du dépôt. Ne pas modifier à la main.', '', '| Barème | Critère | Poids | Bloquant | Fondement | Exigences liées (statut, règle) | Preuve attendue (éléments) | Règle de notation |', '| --- | --- | --- | --- | --- | --- | --- | --- |'];
    for (const rb of Object.values(RUBRICS)) for (const c of rb.criteria) {
      const rq = requirementsFor(rb.id, c.id).map((q) => `${q.id} (${q.verification}, ${q.rule})`).join(', ');
      md.push(`| ${rb.id} | ${c.id} | ${c.weight} | ${c.blocking ? 'oui' : 'non'} | ${groundingOf(rb.id, c.id)} | ${rq} | ${c.elements.map((e) => e.label.fr).join(' ; ')} | ≥ ${c.minElements} éléments, ≥ ${c.minQuality} indicateurs, ≥ ${c.minWords} mots${c.naAllowed ? ', N/A justifiable' : ''} |`);
    }
    md.push('', '## Références sans exigence exploitable', '');
    for (const r of REFERENCES.filter((x) => x.status !== 'verified' && x.status !== 'partial')) md.push(`- ${r.id} : ${r.status}`);
    writeFileSync(`${dir}/traceability-matrix.md`, `${md.join('\n')}\n`);
    const file = `${dir}/human-grades.json`;
    if (!existsSync(file)) { console.log('Évaluation humaine : NON RÉALISÉE (aucun human-grades.json).'); return; }
    const grades = JSON.parse(readFileSync(file, 'utf8')) as HumanGrade[];
    const rubrics = new Map(Object.values(RUBRICS).map((r) => [r.id, r]));
    const lab = (id: string) => RUBRICS[(id.split('/')[0] ?? '') as keyof typeof RUBRICS].id;
    writeFileSync(`${dir}/human-metrics.json`, `${JSON.stringify(compareToHumans(reports, rubrics, grades, lab), null, 1)}\n`);
  });
});
