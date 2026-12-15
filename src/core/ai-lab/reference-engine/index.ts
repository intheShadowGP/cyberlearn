/**
 * Moteur de référentiel : indépendant de l'interface. Charge les 20 références du catalogue, en tire des exigences
 * typées, les relie aux critères des barèmes, filtre selon le contexte et explique l'origine de chaque attente.
 * Aucune exigence n'est inventée : les exigences viennent des fiches (synthèses originales relues à la source),
 * les liens viennent de links.ts. Une exigence non exploitable ou non vérifiée ne produit AUCUNE pénalité.
 */
import { REFERENCES, REFERENCE_BY_ID } from '../../../data/ai-lab/references';
import type { Reference } from '../../../data/ai-lab/references';
import { CRITERION_LINKS, REFERENTIAL_VERSION, REQUIREMENT_OVERRIDES } from '../../../data/ai-lab/references/links';
import type { Criterion, DocContext, Rubric } from '../types';
import type { Applicability, EvaluationRule, Grounding, Requirement, RequirementCategory, TraceRow } from './types';

export * from './types';
export { REFERENTIAL_VERSION };

const CATEGORY_OF: Record<Reference['nature'], RequirementCategory> = {
  'legal-obligation': 'legal-obligation',
  'normative-requirement': 'normative-requirement',
  'official-recommendation': 'official-recommendation',
  'good-practice': 'good-practice',
  'methodological-example': 'educational-optional',
};

/** Statuts qui permettent de fonder une attente précise. */
export const USABLE_STATUS: readonly Requirement['verification'][] = ['verified', 'partial'];

function ruleOf(category: RequirementCategory, usable: boolean, exploitable: boolean): EvaluationRule {
  if (!usable || !exploitable) return 'none';
  return category === 'legal-obligation' || category === 'normative-requirement' ? 'context-dependent' : 'indicative';
}

/** Critères reliés à une exigence, déduits de links.ts (clé « barème/critère »). */
function criteriaOfRequirement(id: string): string[] {
  return Object.entries(CRITERION_LINKS).filter(([, reqs]) => reqs.includes(id)).map(([k]) => k);
}

function build(): Requirement[] {
  const out: Requirement[] = [];
  for (const ref of REFERENCES) {
    ref.requirements.forEach((rq, i) => {
      const id = `${ref.id}#${i + 1}`;
      const ov = REQUIREMENT_OVERRIDES[id] ?? {};
      const category = CATEGORY_OF[ref.nature];
      const usable = USABLE_STATUS.includes(ref.status);
      const exploitable = ov.exploitable ?? true;
      out.push({
        id,
        referenceId: ref.id,
        text: { fr: rq.fr, en: rq.en },
        locator: rq.loc,
        category,
        authority: ref.authority,
        scope: { labs: [...ref.labs], jurisdiction: ref.jurisdiction, applicability: ov.applicability ?? 'always' },
        verification: ref.status,
        criteria: criteriaOfRequirement(id),
        rule: ruleOf(category, usable, exploitable),
        exploitable,
      });
    });
  }
  return out;
}

export const REQUIREMENTS: readonly Requirement[] = build();
export const REQUIREMENT_BY_ID: ReadonlyMap<string, Requirement> = new Map(REQUIREMENTS.map((r) => [r.id, r]));

export const criterionKey = (rubricId: string, criterionId: string): string => `${rubricId}/${criterionId}`;

export function requirementsFor(rubricId: string, criterionId: string): Requirement[] {
  const ids = CRITERION_LINKS[criterionKey(rubricId, criterionId)] ?? [];
  return ids.map((i) => REQUIREMENT_BY_ID.get(i)).filter((r): r is Requirement => !!r);
}

/** Une exigence s'applique si sa condition de contexte est remplie (ou si elle est inconditionnelle). */
export function isApplicable(r: Requirement, ctx: DocContext | undefined): boolean {
  const a: Applicability = r.scope.applicability;
  if (a === 'always') return true;
  if (!ctx) return false;
  return a === 'financial' ? ctx.financial : ctx.nis2;
}

/** Exigences d'un critère filtrées par contexte : { applicable, excluded }. */
export function filterByContext(rubricId: string, criterionId: string, ctx: DocContext | undefined): { applicable: Requirement[]; excluded: Requirement[] } {
  const all = requirementsFor(rubricId, criterionId);
  return { applicable: all.filter((r) => isApplicable(r, ctx)), excluded: all.filter((r) => !isApplicable(r, ctx)) };
}

/**
 * Fondement d'un critère dans les références : « verified » si une exigence exploitable d'une source vérifiée le
 * fonde, « partial » si seules des sources partiellement relues le fondent, « pedagogical » sinon (attente du
 * barème sans source exploitable relue). Un critère « pedagogical » n'est jamais présenté comme une exigence
 * d'une norme ou d'un texte : il reste une attente pédagogique du laboratoire.
 */
export function groundingOf(rubricId: string, criterionId: string): Grounding {
  const usable = requirementsFor(rubricId, criterionId).filter((r) => r.exploitable && USABLE_STATUS.includes(r.verification));
  if (usable.some((r) => r.verification === 'verified')) return 'verified';
  return usable.length ? 'partial' : 'pedagogical';
}

/** Matrice de traçabilité : référence → exigence → critère → preuve attendue → règle de notation. */
export function traceabilityMatrix(rubrics: readonly Rubric[]): TraceRow[] {
  const rows: TraceRow[] = [];
  for (const rb of rubrics) {
    for (const c of rb.criteria) {
      for (const rq of requirementsFor(rb.id, c.id)) rows.push(traceRow(rb, c, rq));
    }
  }
  return rows;
}

function traceRow(rb: Rubric, c: Criterion, rq: Requirement): TraceRow {
  return {
    referenceId: rq.referenceId,
    requirementId: rq.id,
    category: rq.category,
    verification: rq.verification,
    rule: rq.rule,
    applicability: rq.scope.applicability,
    criterionKey: criterionKey(rb.id, c.id),
    rubricId: rb.id,
    criterionId: c.id,
    weight: c.weight,
    blocking: !!c.blocking,
    expectedEvidence: c.elements.map((e) => e.label),
    scoring: { minElements: c.minElements, minQuality: c.minQuality, minWords: c.minWords },
  };
}

export function referenceOf(id: string): Reference | undefined {
  return REFERENCE_BY_ID.get(id);
}
