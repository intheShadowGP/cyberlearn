/**
 * Moteur de référentiel : catalogue, exigences, relations plusieurs-à-plusieurs, filtrage par contexte,
 * traçabilité des 72 critères. Ces tests vérifient la cohérence des données, pas leur exactitude juridique :
 * l'exactitude se mesure par la relecture à la source (voir docs/AI_LAB_REFERENCE_CATALOG.md).
 */
import { describe, expect, it } from 'vitest';
import { REFERENCES } from '../../../data/ai-lab/references';
import { CRITERION_LINKS } from '../../../data/ai-lab/references/links';
import { RUBRICS } from '../../../data/ai-lab/rubrics';
import { REQUIREMENTS, REQUIREMENT_BY_ID, filterByContext, groundingOf, isApplicable, requirementsFor, traceabilityMatrix, USABLE_STATUS } from './index';

const ALL = Object.values(RUBRICS);
const criteria = ALL.flatMap((r) => r.criteria.map((c) => ({ r, c })));

describe('exigences du catalogue', () => {
  it('chaque exigence a un identifiant unique « référence#n », une catégorie, une autorité et un statut', () => {
    expect(new Set(REQUIREMENTS.map((q) => q.id)).size).toBe(REQUIREMENTS.length);
    expect(REQUIREMENTS.length).toBe(REFERENCES.reduce((n, r) => n + r.requirements.length, 0));
    for (const q of REQUIREMENTS) {
      expect(q.id).toMatch(/^[a-z0-9-]+#\d+$/);
      expect(q.text.fr && q.text.en && q.locator.fr && q.locator.en, q.id).toBeTruthy();
      expect([1, 2, 3, 4]).toContain(q.authority);
    }
  });

  it('la catégorie suit la nature de la source : une recommandation n’est jamais une obligation', () => {
    for (const q of REQUIREMENTS) {
      const ref = REFERENCES.find((r) => r.id === q.referenceId)!;
      if (ref.nature === 'official-recommendation') expect(q.category).toBe('official-recommendation');
      if (ref.nature === 'good-practice') expect(q.category).toBe('good-practice');
      if (q.category === 'legal-obligation') expect(ref.nature).toBe('legal-obligation');
      if (q.category === 'legal-obligation' || q.category === 'normative-requirement') expect(q.authority).toBeLessThanOrEqual(2);
      else expect(q.authority).toBeGreaterThanOrEqual(3);
    }
  });

  it('une source non vérifiée, remplacée ou obsolète, ou une fiche de métadonnées, ne produit aucune règle de notation', () => {
    for (const q of REQUIREMENTS) {
      if (!USABLE_STATUS.includes(q.verification) || !q.exploitable) expect(q.rule, q.id).toBe('none');
      else expect(q.rule, q.id).not.toBe('none');
    }
    const iso = REQUIREMENTS.filter((q) => q.referenceId.startsWith('iso-'));
    expect(iso.length).toBe(4);
    expect(iso.every((q) => q.rule === 'none' && !q.exploitable)).toBe(true);
  });

  it('obligations légales et normes : règle dépendante du contexte ; recommandations : indicative', () => {
    for (const q of REQUIREMENTS.filter((x) => x.rule !== 'none')) {
      expect(q.rule).toBe(q.category === 'legal-obligation' || q.category === 'normative-requirement' ? 'context-dependent' : 'indicative');
    }
  });
});

describe('relations références ↔ critères (plusieurs-à-plusieurs, sans forcer)', () => {
  it('72 critères, 6 barèmes de 100 points', () => {
    expect(criteria.length).toBe(72);
    expect(ALL.length).toBe(6);
    for (const r of ALL) expect(r.criteria.reduce((n, c) => n + c.weight, 0), r.id).toBe(100);
  });

  it('chaque lien désigne un critère et une exigence existants ; chaque critère a au moins un lien', () => {
    const keys = new Set(criteria.map(({ r, c }) => `${r.id}/${c.id}`));
    for (const [k, ids] of Object.entries(CRITERION_LINKS)) {
      expect(keys.has(k), k).toBe(true);
      for (const i of ids) expect(REQUIREMENT_BY_ID.has(i), `${k} → ${i}`).toBe(true);
    }
    for (const k of keys) expect(CRITERION_LINKS[k]?.length ?? 0, k).toBeGreaterThanOrEqual(1);
  });

  it('les références liées à un critère sont exactement ses sources déclarées', () => {
    for (const { r, c } of criteria) {
      const linked = new Set(requirementsFor(r.id, c.id).map((q) => q.referenceId));
      expect([...linked].sort(), `${r.id}/${c.id}`).toEqual([...c.sources].sort());
    }
  });

  it('un laboratoire n’est lié qu’à des références qui le déclarent', () => {
    for (const { r, c } of criteria) for (const q of requirementsFor(r.id, c.id)) {
      expect(REFERENCES.find((x) => x.id === q.referenceId)?.labs, `${r.id}/${c.id}/${q.id}`).toContain(r.labId);
    }
  });

  it('plusieurs-à-plusieurs : une référence sert plusieurs critères, aucune n’est forcée dans les six labs', () => {
    const labsOf = new Map<string, Set<string>>();
    const crOf = new Map<string, number>();
    for (const q of REQUIREMENTS) {
      for (const k of q.criteria) {
        const lab = k.split('/')[0] ?? '';
        labsOf.set(q.referenceId, (labsOf.get(q.referenceId) ?? new Set()).add(lab));
        crOf.set(q.referenceId, (crOf.get(q.referenceId) ?? 0) + 1);
      }
    }
    expect([...crOf.values()].some((n) => n >= 5)).toBe(true);
    for (const [ref, labs] of labsOf) expect(labs.size, ref).toBeLessThan(6);
    for (const r of REFERENCES) expect(labsOf.has(r.id), `référence orpheline : ${r.id}`).toBe(true);
  });
});

describe('fondement des critères et pénalités', () => {
  it('le fondement est vérifié, partiel ou pédagogique, jamais inventé', () => {
    for (const { r, c } of criteria) {
      const g = groundingOf(r.id, c.id);
      const usable = requirementsFor(r.id, c.id).filter((q) => q.exploitable && USABLE_STATUS.includes(q.verification));
      if (g === 'pedagogical') expect(usable.length).toBe(0);
      else expect(usable.length).toBeGreaterThan(0);
    }
  });

  it('les 12 critères de l’audit ISO 27001 sont pédagogiques : aucune clause ISO n’est lue (limite à connaître)', () => {
    const iso = RUBRICS.iso.criteria.map((c) => groundingOf(RUBRICS.iso.id, c.id));
    expect(iso.every((g) => g === 'pedagogical')).toBe(true);
  });

  it('tous les autres barèmes ont un fondement vérifié ou partiel pour chacun de leurs critères', () => {
    for (const r of ALL.filter((x) => x.id !== RUBRICS.iso.id)) for (const c of r.criteria) expect(groundingOf(r.id, c.id), `${r.id}/${c.id}`).not.toBe('pedagogical');
  });
});

describe('aucun bloquant sans fondement exploitable vérifié', () => {
  it('un critère bloquant a toujours un fondement vérifié ou partiel', () => {
    for (const { r, c } of criteria.filter((x) => x.c.blocking)) expect(groundingOf(r.id, c.id), `${r.id}/${c.id}`).not.toBe('pedagogical');
  });
});

describe('contexte et matrice de traçabilité', () => {
  it('DORA et l’ABE ne s’appliquent qu’aux entités financières, NIS 2 aux entités NIS 2', () => {
    const dora = REQUIREMENT_BY_ID.get('dora#1')!;
    expect(isApplicable(dora, { financial: false, nis2: false })).toBe(false);
    expect(isApplicable(dora, { financial: true, nis2: false })).toBe(true);
    expect(isApplicable(REQUIREMENT_BY_ID.get('nis2#2')!, { financial: false, nis2: true })).toBe(true);
    expect(isApplicable(REQUIREMENT_BY_ID.get('anssi-hygiene-2017#1')!, undefined)).toBe(true);
    const f = filterByContext(RUBRICS.pra.id, 'backup', { financial: false, nis2: false });
    expect(f.excluded.map((q) => q.id)).toContain('dora#1');
    expect(f.applicable.map((q) => q.id)).toContain('anssi-sauvegarde#1');
  });

  it('la matrice relie chaque critère à sa preuve attendue et à sa règle de notation', () => {
    const m = traceabilityMatrix(ALL);
    expect(new Set(m.map((x) => x.criterionKey)).size).toBe(72);
    for (const row of m) {
      expect(row.expectedEvidence.length, row.criterionKey).toBeGreaterThan(0);
      expect(row.scoring.minElements).toBeGreaterThan(0);
      expect(row.weight).toBeGreaterThan(0);
    }
  });
});
