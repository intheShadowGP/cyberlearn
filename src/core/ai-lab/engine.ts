/**
 * Moteur d'évaluation : document + barème → rapport. Pur, déterministe, sans E/S.
 *
 *  Analyse → Preuves → États des critères → Notation déterministe → Rapport
 *
 *  1. extraction et segmentation (extract.ts) ;
 *  2. exclusion des segments qui ne peuvent pas être des preuves : bourrage, doublons, gabarits, injections
 *     (evidence.ts, semantic.ts) ;
 *  3. analyse contextuelle par critère (ici) : éléments attendus affirmés (jamais niés), détail vérifiable, section
 *     dédiée (titre ou annexe), valeurs chiffrées exigées pour certains éléments, « non applicable » justifié ;
 *  4. cohérence : contradictions par extraction de valeurs (consistency.ts) ;
 *  5. notation déterministe en centièmes de point (scoring.ts), indépendante de l'analyse ;
 *  6. confiance, éléments non analysables et recommandations ciblées, sans jamais rédiger à la place de l'apprenant.
 *
 * Méthode : règles explicites pondérées par la structure (titres, tableaux, valeurs chiffrées, rôles, justifications).
 * Ce n'est PAS une compréhension sémantique du texte. Un fournisseur sémantique éventuel ne fait que proposer des
 * extraits, validés et vérifiés mot pour mot (semantic-contract.ts) ; il n'attribue aucun point.
 */
import type {
  Confidence, ConfidenceReason, Criterion, CriterionResult, CriterionState, EvaluateOptions, Evidence, ParsedDoc, Recommendation, Report, Rubric, Segment, Unanalysable, Violation,
} from './types';
import { parseDocument, subtree } from './extract';
import { markSubstantive } from './evidence';
import { checkConsistency } from './consistency';
import { detectQuality } from './signals';
import { fold, matchesAny, matchesTerm } from './normalize';
import { expandTerms } from './synonyms';
import { NUMERIC_CORE, NUMERIC_ELEMENTS, RULES_APPLIED, affirmedMatch, detailAround, deniesOwnSection, detectContext, isDenial, isNaJustified, isSweepingClaim, markExcluded, onlyNegated } from './semantic';
import { isSatisfied, penaltyReasons, scoreCriterion } from './scoring';
import { validateAssessment } from './semantic-contract';
import { REFERENTIAL_VERSION, groundingOf } from './reference-engine';
import { REFERENCES } from '../../data/ai-lab/references';

export const ENGINE_VERSION = '2.1.0';

const KNOWN_REFS: ReadonlySet<string> = new Set(REFERENCES.map((r) => r.id));
const ANNEX_RE = /\b(?:annexe|annex|appendi|tableau|table|synthese|summary|recapitulatif|fiche|schedule)/;

function scopeSections(doc: ParsedDoc, hints: string[]): Set<number> {
  const out = new Set<number>();
  for (const s of doc.sections) {
    if (s.index === 0 || !s.scopeRoot) continue;
    if (matchesAny(s.folded, hints)) for (const i of subtree(doc, s.index)) out.add(i);
  }
  return out;
}

/** Annexes et tableaux de synthèse qui portent à eux seuls le critère (au moins max(2, minElements) éléments affirmés). */
function annexScope(doc: ParsedDoc, c: Criterion, substantive: Segment[]): Set<number> {
  const out = new Set<number>();
  for (const s of doc.sections) {
    if (s.index === 0 || !s.scopeRoot || !ANNEX_RE.test(s.folded)) continue;
    const sub = subtree(doc, s.index);
    const segs = substantive.filter((x) => sub.has(x.section));
    const hit = c.elements.filter((e) => segs.some((x) => affirmedMatch(x.folded, e.terms))).length;
    if (hit >= Math.max(2, c.minElements)) for (const i of sub) out.add(i);
  }
  return out;
}

const sectionTitle = (doc: ParsedDoc, seg: Segment): string => doc.sections[seg.section]?.title ?? '';
const clip = (s: string) => (s.length > 240 ? `${s.slice(0, 237)}…` : s);

interface Proposal { elementId: string; seg: Segment; providerId: string }

/** Identifiant de la règle générique « un élément est nié dans sa section dédiée mais affirmé ailleurs ». */
export const NEGATION_RULE = 'negation-contradiction';

/** Règles communes à tous les barèmes, rattachées aux critères dont la section contient la phrase. */
function genericViolations(doc: ParsedDoc, rubric: Rubric): Violation[] {
  const scopes = rubric.criteria.map((c) => ({ id: c.id, scope: scopeSections(doc, c.headingHints) }));
  const criteriaOf = (seg: Segment) => scopes.filter((x) => x.scope.has(seg.section)).map((x) => x.id);
  /** `scored: false` : signalement seul, sans rattachement à un critère, donc sans effet sur la note. */
  const collect = (ruleId: string, severity: Violation['severity'], segs: Segment[], scored = true): Violation[] =>
    segs.length ? [{ ruleId, severity, excerpts: segs.slice(0, 3).map((s) => clip(s.text)), criteria: scored ? [...new Set(segs.flatMap(criteriaOf))] : [] }] : [];
  const usable = doc.segments.filter((s) => s.kind !== 'header' && !s.excluded);
  return [
    ...collect('section-denial', 'major', usable.filter((s) => criteriaOf(s).length > 0 && deniesOwnSection(s, doc.sections[s.section]?.folded ?? ''))),
    ...collect('sweeping-legal-claim', 'minor', usable.filter((s) => isSweepingClaim(s.folded)), false),
  ];
}

function evaluateCriterion(
  doc: ParsedDoc, rubric: Rubric, c: Criterion, baseViolations: Violation[], proposals: Proposal[], generated: Violation[],
): CriterionResult {
  const substantive = doc.segments.filter((s) => s.substantive);
  let scope = scopeSections(doc, c.headingHints);
  let scopeVia: CriterionResult['scopeVia'] = scope.size > 0 ? 'title' : 'none';
  if (!scope.size) {
    scope = annexScope(doc, c, substantive);
    if (scope.size) scopeVia = 'annex';
  }
  const sectionFound = scope.size > 0;
  const inScope = substantive.filter((s) => scope.has(s.section));
  const evidence: Evidence[] = [];
  const covered: string[] = [];
  const missing: string[] = [];
  const deep: string[] = [];
  const negated: string[] = [];
  const numericKey = NUMERIC_ELEMENTS[`${rubric.id}/${c.id}`] ?? [];
  let scopeDeep = 0, scopeShallow = 0, globalDeep = 0, globalShallow = 0, numericShallow = 0;

  const needNumber = (id: string) => numericKey.includes(id);
  /** Parmi les phrases qui affirment l'élément, la première détaillée ; à défaut la première. */
  const best = (segs: Segment[], e: Criterion['elements'][number]): Segment | undefined => {
    const hits = segs.filter((s) => affirmedMatch(s.folded, e.terms));
    return hits.find((s) => { const i = detailAround(doc, s); return needNumber(e.id) ? i.numeric : i.detailed; }) ?? hits[0];
  };

  for (const e of c.elements) {
    const own = best(inScope, e);
    let hit = own ?? best(substantive, e);
    let origin: Evidence['origin'] = own ? 'scope' : 'global';
    if (!hit) {
      const p = proposals.find((x) => x.elementId === e.id);
      if (p) { hit = p.seg; origin = p.providerId; }
    }
    if (!hit) {
      if (substantive.some((s) => onlyNegated(s.folded, e.terms))) negated.push(e.id);
      missing.push(e.id);
      continue;
    }
    const info = detailAround(doc, hit);
    const needNum = needNumber(e.id);
    const isDeep = needNum ? info.numeric : info.detailed;
    const inSec = scope.has(hit.section);
    covered.push(e.id);
    if (isDeep) { deep.push(e.id); if (inSec) scopeDeep++; else globalDeep++; }
    else { if (inSec) scopeShallow++; else globalShallow++; if (needNum) numericShallow++; }
    evidence.push({ elementId: e.id, quote: clip(hit.text), section: sectionTitle(doc, hit), origin, line: hit.line, lineEnd: hit.lineEnd, segmentId: hit.id, detailed: isDeep });
  }

  const scopeCount = scopeDeep + scopeShallow;
  const anyCount = covered.length;
  const devWords = inScope.reduce((n, s) => n + s.words, 0);
  const evWords = evidence.reduce((n, e) => n + e.quote.split(/\s+/).length, 0);

  // Qualité : mesurée dans la section dédiée si elle existe, sinon sur les extraits retenus.
  const qualSegs = inScope.length ? inScope : substantive.filter((s) => evidence.some((e) => e.segmentId === s.id));
  const tablesInScope = doc.tables.filter((t) => scope.has(t.section) && t.rows.length >= 2 && t.header.length >= 3).length;
  const listItems = inScope.filter((s) => s.kind === 'item').length;
  const detected = detectQuality(qualSegs.map((s) => s.folded), c.quality, tablesInScope > 0, listItems);
  const qualityMissing = c.quality.filter((k) => !detected.includes(k));

  // Non applicable justifié : sous le titre dédié (ou, sans titre dédié, quelque part), avec une justification.
  let na = false;
  if (c.naAllowed) {
    const hints = expandTerms([...c.headingHints, ...c.elements.flatMap((e) => e.terms)]);
    na = substantive.some((s) => isNaJustified(s.folded) && matchesAny(s.folded, hints) && s.words >= 10 && (!sectionFound || scope.has(s.section)));
  }

  // Négation dans la section dédiée d'un élément affirmé ailleurs : contradiction interne (règle générique, majeure).
  const denied = c.elements.filter((e) => covered.includes(e.id) && inScope.some((s) => isDenial(s, e.terms)));
  const violations = [...baseViolations];
  if (sectionFound && !na && denied.length) {
    const ex = denied.flatMap((e) => {
      const neg = inScope.find((s) => isDenial(s, e.terms));
      const aff = evidence.find((x) => x.elementId === e.id);
      return [neg?.text, aff?.quote].filter((x): x is string => !!x).map(clip);
    });
    const v: Violation = { ruleId: NEGATION_RULE, severity: 'major', excerpts: [...new Set(ex)].slice(0, 3), criteria: [c.id] };
    violations.push(v);
    generated.push(v);
  }

  const needDeep = Math.max(1, c.minElements - 1);
  let state: CriterionState;
  if (na && scopeCount < c.minElements) state = 'na-justified';
  else if (anyCount === 0) state = sectionFound ? 'mentioned' : 'absent';
  else if (scopeCount >= c.minElements && devWords >= c.minWords && deep.length >= needDeep) state = detected.length >= c.minQuality && deep.length >= c.minElements ? 'justified' : 'developed';
  else if (anyCount >= c.minElements && evWords >= Math.floor(c.minWords * 0.5) && deep.length >= needDeep) state = 'developed';
  else if (deep.length >= 1 || anyCount >= c.minElements) state = 'partial';
  else state = 'mentioned';

  // Un critère dont le cœur est une valeur chiffrée (RTO, RPO) ne dépasse pas « partiel » sans valeur chiffrée.
  if (NUMERIC_CORE.has(`${rubric.id}/${c.id}`) && !numericKey.some((id) => deep.includes(id)) && (state === 'developed' || state === 'justified')) state = 'partial';

  // Un critère bloquant exige une section dédiée : des mots épars dans d'autres sections ne suffisent pas.
  let blockerNeedsSection = false;
  if (c.blocking && !sectionFound && (state === 'developed' || state === 'justified')) { state = 'partial'; blockerNeedsSection = true; }

  // Contradictions : une incohérence majeure sur le critère le fait passer à « contradictoire ».
  const mine = violations.filter((v) => v.criteria.includes(c.id));
  const major = mine.some((v) => v.severity === 'major');
  if (major && (state === 'developed' || state === 'justified' || state === 'partial' || state === 'mentioned')) state = 'contradictory';

  const scored = scoreCriterion(c, {
    state, elementCount: c.elements.length, scopeDeep, scopeShallow, globalDeep, globalShallow, qualityDetected: detected.length,
    majorViolation: major, minorViolations: major ? 0 : mine.length,
  });
  const satisfied = isSatisfied(state);
  const blockerUnmet = !!c.blocking && !satisfied;
  return {
    criterionId: c.id,
    state,
    pointsCenti: scored.pointsCenti,
    maxCenti: scored.maxCenti,
    coveredElements: covered,
    missingElements: missing,
    qualityDetected: detected,
    qualityMissing,
    evidence,
    sectionFound,
    blocking: !!c.blocking,
    blockerUnmet,
    violations: mine.map((v) => v.ruleId),
    deepElements: deep,
    negatedElements: negated,
    satisfied,
    grounding: groundingOf(rubric.id, c.id),
    scopeVia,
    reasons: penaltyReasons({
      state, scored, sectionFound, missing: missing.length, shallow: scopeShallow + globalShallow, numericShallow, negated: negated.length,
      qualityMissing: qualityMissing.length, major, minor: mine.length > 0 && !major, blockerNeedsSection, globalOnly: globalDeep + globalShallow,
    }),
  };
}

function recommendations(rubric: Rubric, results: CriterionResult[], violations: Violation[], integ: Report['integrity']): Recommendation[] {
  const recs: Recommendation[] = [];
  for (const r of results) {
    const c = rubric.criteria.find((x) => x.id === r.criterionId);
    if (!c || r.state === 'justified' || r.state === 'na-justified') continue;
    const lost = r.maxCenti - r.pointsCenti;
    if (r.blockerUnmet) recs.push({ kind: 'blocker', criterionId: c.id, gainCenti: lost + 1000 });
    if (!r.sectionFound && r.state !== 'absent') recs.push({ kind: 'structure', criterionId: c.id, gainCenti: Math.round(lost / 3) });
    const miss = r.missingElements;
    for (const e of miss) recs.push({ kind: 'missing-element', criterionId: c.id, elementId: e, gainCenti: Math.round((lost * 0.6) / Math.max(1, miss.length)) });
    for (const q of r.qualityMissing) recs.push({ kind: 'missing-quality', criterionId: c.id, quality: q, gainCenti: Math.round((lost * 0.4) / Math.max(1, r.qualityMissing.length)) });
  }
  for (const v of violations) recs.push({ kind: 'inconsistency', ruleId: v.ruleId, criterionId: v.criteria[0], gainCenti: v.severity === 'major' ? 900 : 300 });
  if (integ.stuffing) recs.push({ kind: 'stuffing', gainCenti: 5000 });
  if (integ.tooShort) recs.push({ kind: 'length', gainCenti: 2000 });
  const order = new Map(rubric.criteria.map((c, i) => [c.id, i]));
  return recs
    .map((r, i) => ({ r, i }))
    .sort((a, b) => b.r.gainCenti - a.r.gainCenti || (order.get(a.r.criterionId ?? '') ?? 99) - (order.get(b.r.criterionId ?? '') ?? 99) || a.i - b.i)
    .map((x) => x.r)
    .slice(0, 40);
}

/** Indicateur de confiance : fiabilité de l'ANALYSE, distincte de la note ; une analyse incertaine n'est jamais pénalisée. */
function computeConfidence(doc: ParsedDoc, results: CriterionResult[], counts: { placeholders: number; injections: number; malformed: number }, integrity: Report['integrity'], providerDisagreements: number): Confidence {
  const reasons: ConfidenceReason[] = [];
  let score = 100;
  const sub = (r: ConfidenceReason, n: number) => { reasons.push(r); score -= n; };
  if (doc.words < 250) sub('short-document', 25);
  if (doc.sections.filter((s) => s.index > 0).length < 2) sub('no-headings', 20);
  const sat = results.filter((r) => r.satisfied && r.state !== 'na-justified');
  if (sat.length >= 2 && sat.filter((r) => !r.sectionFound).length / sat.length >= 0.5) sub('global-evidence', 10);
  if (results.some((r) => r.blocking && r.grounding === 'pedagogical')) sub('unverified-grounding', 10);
  if (integrity.stuffing || integrity.repetition) sub('integrity', 20);
  if (counts.injections > 0) sub('injection', 15);
  if (counts.placeholders > 0) sub('placeholders', 5);
  if (counts.malformed > 0) sub('malformed-table', 10);
  if (providerDisagreements > 0) sub('provider-disagreement', Math.min(15, 5 * providerDisagreements));
  score = Math.max(0, score);
  return { score, level: score >= 75 ? 'high' : score >= 50 ? 'medium' : 'low', reasons };
}

/** Évalue un texte avec un barème. Même texte + même barème (+ mêmes fournisseurs) ⇒ même rapport. */
export function evaluateText(text: string, rubric: Rubric, opts: EvaluateOptions = {}): Report {
  return evaluateParsed(parseDocument(text), rubric, opts);
}

export function evaluateParsed(doc: ParsedDoc, rubric: Rubric, opts: EvaluateOptions = {}): Report {
  const sub = markSubstantive(doc, rubric);
  const excluded = markExcluded(doc);
  const violations: Violation[] = checkConsistency(doc, rubric.consistency);
  const rejectedBy = new Map<string, number>();
  const reject = (code: string) => rejectedBy.set(code, (rejectedBy.get(code) ?? 0) + 1);
  let rejected = 0;
  const substantive = doc.segments.filter((s) => s.substantive);

  // Propositions de fournisseurs : retenues seulement si l'extrait figure mot pour mot dans un segment substantiel.
  const proposalsOf = new Map<string, Proposal[]>();
  const semanticState = new Map<string, { provider: string; state: CriterionState }[]>();
  const addProposal = (cid: string, p: Proposal) => proposalsOf.set(cid, [...(proposalsOf.get(cid) ?? []), p]);
  for (const c of rubric.criteria) {
    for (const p of opts.providers ?? []) {
      for (const pr of p.propose({ doc, criterion: c })) {
        const el = c.elements.find((e) => e.id === pr.elementId);
        const q = fold(pr.quote ?? '');
        const seg = el && pr.criterionId === c.id && q.length >= 12 ? substantive.find((s) => s.folded.includes(q)) : undefined;
        if (!el || !seg) { rejected++; reject('quote-not-found'); continue; }
        addProposal(c.id, { elementId: el.id, seg, providerId: p.id });
      }
    }
    for (const p of opts.semantic ?? []) {
      let raw: unknown;
      try { raw = p.analyze({ document: doc.text, criterion: c, referenceIds: [...KNOWN_REFS] }); } catch { rejected++; reject('provider-error'); continue; }
      const v = validateAssessment(raw, doc, c, KNOWN_REFS);
      for (const code of v.rejections) { rejected++; reject(code); }
      if (!v.assessment) continue;
      for (const a of v.accepted) { const seg = doc.segments[a.segmentId]; if (seg) addProposal(c.id, { elementId: a.elementId, seg, providerId: p.id }); }
      if (v.accepted.length || v.assessment.proposedState === 'absent' || v.assessment.proposedState === 'mentioned') semanticState.set(c.id, [...(semanticState.get(c.id) ?? []), { provider: p.id, state: v.assessment.proposedState }]);
    }
  }

  violations.push(...genericViolations(doc, rubric));

  const generated: Violation[] = [];
  const results = rubric.criteria.map((c) => evaluateCriterion(doc, rubric, c, violations, proposalsOf.get(c.id) ?? [], generated));
  // Une même règle générique déclenchée sur plusieurs critères est rapportée une fois.
  const merged = new Map<string, Violation>();
  for (const g of generated) {
    const m = merged.get(g.ruleId);
    if (m) { m.criteria = [...new Set([...m.criteria, ...g.criteria])]; m.excerpts = [...new Set([...m.excerpts, ...g.excerpts])].slice(0, 3); } else merged.set(g.ruleId, { ...g, criteria: [...g.criteria], excerpts: [...g.excerpts] });
  }
  violations.push(...merged.values());
  const scoreCenti = results.reduce((n, r) => n + r.pointsCenti, 0);
  const threshold = opts.threshold ?? rubric.threshold;
  const blockers = results.filter((r) => r.blockerUnmet).map((r) => r.criterionId);
  const nonSub = sub.termSegments ? Math.round((100 * sub.stuffedTermSegments) / sub.termSegments) : 0;
  const bodySegs = doc.segments.filter((s) => s.kind !== 'header').length;
  const integrity = {
    stuffing: sub.termSegments >= 6 && nonSub >= 40,
    tooShort: doc.words < 120,
    repetition: bodySegs >= 8 && sub.duplicates / bodySegs >= 0.25,
    nonSubstantivePct: nonSub,
  };
  const reasons: Report['reasons'] = [];
  if (scoreCenti < threshold * 100) reasons.push('below-threshold');
  if (blockers.length) reasons.push('blocker');
  if (integrity.stuffing || integrity.repetition) reasons.push('integrity');
  // Un livrable qui se contredit ne peut pas être validé, même au-dessus du seuil.
  if (violations.some((v) => v.severity === 'major')) reasons.push('contradiction');

  const ORDER: CriterionState[] = ['absent', 'mentioned', 'partial', 'developed', 'justified'];
  const providerNotes: NonNullable<Report['providerNotes']> = [];
  for (const [cid, list] of semanticState) {
    const computed = results.find((r) => r.criterionId === cid)?.state;
    if (!computed) continue;
    for (const x of list) if (ORDER.indexOf(x.state) >= 0 && ORDER.indexOf(computed) >= 0 && Math.abs(ORDER.indexOf(x.state) - ORDER.indexOf(computed)) >= 2) providerNotes.push({ criterionId: cid, provider: x.provider, proposed: x.state, computed });
  }
  const malformed = doc.tables.filter((t) => t.rows.some((r) => r.length !== t.header.length)).length;
  const unanalysable: Unanalysable[] = [];
  if (doc.sections.filter((s) => s.index > 0).length < 2) unanalysable.push({ code: 'no-headings', count: 1 });
  if (doc.neutralized > 0) unanalysable.push({ code: 'html-neutralized', count: doc.neutralized });
  if (excluded.injections > 0) unanalysable.push({ code: 'injection', count: excluded.injections });
  if (excluded.placeholders > 0) unanalysable.push({ code: 'placeholder', count: excluded.placeholders });
  if (malformed > 0) unanalysable.push({ code: 'malformed-table', count: malformed });
  if (doc.words < 120) unanalysable.push({ code: 'too-short', count: 1 });

  return {
    rubricId: rubric.id,
    rubricVersion: rubric.version,
    engineVersion: ENGINE_VERSION,
    method: 'contextual',
    referentialVersion: REFERENTIAL_VERSION,
    rulesApplied: [...RULES_APPLIED],
    documentHash: doc.hash,
    words: doc.words,
    scoreCenti,
    maxCenti: 10000,
    percent: Math.round(scoreCenti / 100),
    threshold,
    status: reasons.length ? 'not-validated' : 'validated',
    reasons,
    criteria: results,
    violations,
    blockers,
    integrity,
    recommendations: recommendations(rubric, results, violations, integrity),
    rejectedProposals: rejected,
    rejections: [...rejectedBy].map(([code, count]) => ({ code, count })).sort((a, b) => a.code.localeCompare(b.code)),
    providerNotes,
    confidence: computeConfidence(doc, results, { ...excluded, malformed }, integrity, providerNotes.length),
    unanalysable,
    context: detectContext(doc),
  };
}

export { matchesTerm };
