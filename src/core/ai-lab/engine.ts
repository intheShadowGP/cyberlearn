/**
 * Moteur d'évaluation : document + barème → rapport. Pur, déterministe, sans E/S.
 *
 *  1. extraction et segmentation (extract.ts) ;
 *  2. analyse des preuves : segments substantiels, éléments attendus, section dédiée (evidence.ts) ;
 *  3. cohérence : contradictions par extraction de valeurs (consistency.ts) ;
 *  4. règles d'état et notation en centièmes de point (ici) ;
 *  5. recommandations ciblées (ici), sans jamais rédiger à la place de l'apprenant.
 *
 * Méthode : règles lexicales pondérées par la structure (titres, tableaux, valeurs chiffrées, rôles,
 * justifications). Ce n'est PAS une compréhension sémantique du texte. Un fournisseur sémantique
 * éventuel ne fait que proposer des extraits, vérifiés mot pour mot, il n'attribue aucun point.
 */
import type {
  CriterionResult, CriterionState, Criterion, EvaluateOptions, Evidence, ParsedDoc, QualityKind, Recommendation, Report, Rubric, Segment, Violation,
} from './types';
import { parseDocument, subtree } from './extract';
import { markSubstantive } from './evidence';
import { checkConsistency } from './consistency';
import { detectQuality } from './signals';
import { fold, matchesAny, matchesTerm } from './normalize';

export const ENGINE_VERSION = '1.0.0';

const CEILING: Record<CriterionState, number> = { absent: 0, mentioned: 300, developed: 650, justified: 1000, contradictory: 400, 'na-justified': 1000 };
const NA_RE = /non applicable|n est pas applicable|hors perimetre|hors du perimetre|ne s applique pas|not applicable|out of scope|does not apply|n a pas lieu d etre|no such/;
const JUSTIF_RE = /car |parce que|puisque|en raison|du fait|because|since |due to|given that|aucun|sans |no |not |ne /;

function scopeSections(doc: ParsedDoc, hints: string[]): Set<number> {
  const out = new Set<number>();
  for (const s of doc.sections) {
    if (s.index === 0 || !s.scopeRoot) continue;
    if (matchesAny(s.folded, hints)) for (const i of subtree(doc, s.index)) out.add(i);
  }
  return out;
}

function sectionTitle(doc: ParsedDoc, seg: Segment): string {
  return doc.sections[seg.section]?.title ?? '';
}

const clip = (s: string) => (s.length > 240 ? `${s.slice(0, 237)}…` : s);

function evaluateCriterion(doc: ParsedDoc, c: Criterion, violations: Violation[], providers: NonNullable<EvaluateOptions['providers']>, stats: { rejected: number }): CriterionResult {
  const scope = scopeSections(doc, c.headingHints);
  const sectionFound = scope.size > 0;
  const substantive = doc.segments.filter((s) => s.substantive);
  const inScope = substantive.filter((s) => scope.has(s.section));
  const evidence: Evidence[] = [];
  const covered: string[] = [];
  const missing: string[] = [];
  let scopeCount = 0;
  let globalOnly = 0;

  // Propositions d'un moteur sémantique éventuel : retenues seulement si l'extrait figure mot pour mot.
  const proposed = new Map<string, Segment[]>();
  for (const p of providers) {
    for (const pr of p.propose({ doc, criterion: c })) {
      const el = c.elements.find((e) => e.id === pr.elementId);
      const q = fold(pr.quote ?? '');
      const seg = el && pr.criterionId === c.id && q.length >= 12 ? substantive.find((s) => s.folded.includes(q)) : undefined;
      if (!el || !seg) { stats.rejected++; continue; }
      const k = `${el.id}|${p.id}`;
      proposed.set(k, [...(proposed.get(k) ?? []), seg]);
    }
  }

  for (const e of c.elements) {
    const own = inScope.find((s) => matchesAny(s.folded, e.terms));
    const anywhere = own ?? substantive.find((s) => matchesAny(s.folded, e.terms));
    let hit = anywhere;
    let origin: Evidence['origin'] = own ? 'scope' : 'global';
    if (!hit) {
      for (const [k, segs] of proposed) {
        if (k.startsWith(`${e.id}|`) && segs[0]) { hit = segs[0]; origin = k.split('|')[1] ?? 'provider'; break; }
      }
    }
    if (hit) {
      covered.push(e.id);
      if (origin === 'scope' || scope.has(hit.section)) scopeCount++;
      else globalOnly++;
      evidence.push({ elementId: e.id, quote: clip(hit.text), section: sectionTitle(doc, hit), origin: scope.has(hit.section) && origin !== 'scope' ? origin : origin });
    } else missing.push(e.id);
  }

  const N = Math.max(1, c.elements.length);
  const devWords = new Set(inScope).size ? inScope.reduce((n, s) => n + s.words, 0) : 0;
  const evWords = evidence.length ? evidence.reduce((n, e) => n + e.quote.split(/\s+/).length, 0) : 0;

  // Qualité : mesurée dans la section dédiée si elle existe, sinon sur les extraits retenus.
  const qualSegs = inScope.length ? inScope : substantive.filter((s) => evidence.some((e) => e.quote === clip(s.text)));
  const tablesInScope = doc.tables.filter((t) => scope.has(t.section) && t.rows.length >= 2 && t.header.length >= 3).length;
  const listItems = inScope.filter((s) => s.kind === 'item').length;
  const detected = detectQuality(qualSegs.map((s) => s.folded), c.quality, tablesInScope > 0, listItems);
  const qualityMissing = c.quality.filter((k) => !detected.includes(k));

  // Non applicable justifié.
  let na = false;
  if (c.naAllowed) {
    const hints = [...c.headingHints, ...c.elements.flatMap((e) => e.terms)];
    // Le « non applicable » doit figurer sous le titre dédié (ou, sans titre dédié, quelque part) et être justifié.
    na = substantive.some((s) => NA_RE.test(s.folded) && matchesAny(s.folded, hints) && s.words >= 10 && JUSTIF_RE.test(s.folded) && (!sectionFound || scope.has(s.section)));
  }

  const anyCount = covered.length;
  const base = anyCount === 0 && !na ? 'none' : 'some';
  let state: CriterionState;
  if (na && scopeCount < c.minElements) state = 'na-justified';
  else if (base === 'none') state = sectionFound ? 'mentioned' : 'absent';
  else if (scopeCount >= c.minElements && devWords >= c.minWords) state = detected.length >= c.minQuality ? 'justified' : 'developed';
  else if (anyCount >= c.minElements && evWords >= Math.floor(c.minWords * 0.5)) state = 'developed';
  else state = 'mentioned';

  // Un critère bloquant exige une section dédiée : des mots épars dans d'autres sections ne suffisent pas.
  if (c.blocking && !sectionFound && (state === 'developed' || state === 'justified')) state = 'mentioned';

  // Contradictions : une incohérence majeure sur le critère le fait passer à « contradictoire ».
  const mine = violations.filter((v) => v.criteria.includes(c.id));
  const major = mine.some((v) => v.severity === 'major');
  if (major && (state === 'developed' || state === 'justified' || state === 'mentioned')) state = 'contradictory';

  const effNum = 5 * scopeCount + 3 * globalOnly;
  const eff = Math.min(1, effNum / (5 * N));
  const qFrac = c.minQuality > 0 ? Math.min(1, detected.length / c.minQuality) : eff;
  let permille = state === 'na-justified' ? 1000 : Math.round(1000 * (0.6 * eff + 0.4 * qFrac));
  permille = Math.min(permille, CEILING[state]);
  if (!major && mine.length) permille = Math.round(permille * 0.85);
  const maxCenti = c.weight * 100;
  const pointsCenti = Math.round((maxCenti * permille) / 1000);

  const blockerUnmet = !!c.blocking && (state === 'absent' || state === 'mentioned' || state === 'contradictory');
  return {
    criterionId: c.id,
    state,
    pointsCenti,
    maxCenti,
    coveredElements: covered,
    missingElements: missing,
    qualityDetected: detected,
    qualityMissing,
    evidence,
    sectionFound,
    blocking: !!c.blocking,
    blockerUnmet,
    violations: mine.map((v) => v.ruleId),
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

/** Évalue un texte avec un barème. Même texte + même barème (+ mêmes fournisseurs) ⇒ même rapport. */
export function evaluateText(text: string, rubric: Rubric, opts: EvaluateOptions = {}): Report {
  return evaluateParsed(parseDocument(text), rubric, opts);
}

export function evaluateParsed(doc: ParsedDoc, rubric: Rubric, opts: EvaluateOptions = {}): Report {
  const sub = markSubstantive(doc, rubric);
  const violations = checkConsistency(doc, rubric.consistency);
  const stats = { rejected: 0 };
  const results = rubric.criteria.map((c) => evaluateCriterion(doc, c, violations, opts.providers ?? [], stats));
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
  return {
    rubricId: rubric.id,
    rubricVersion: rubric.version,
    engineVersion: ENGINE_VERSION,
    method: 'lexical-structural',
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
    rejectedProposals: stats.rejected,
  };
}

export { matchesTerm };
export type { QualityKind };
