/**
 * Types et validation des enregistrements AI Lab. Un enregistrement par laboratoire documentaire :
 * le brouillon en cours, les soumissions et leurs rapports. Tout est local (IndexedDB) ; un fichier
 * importé est une donnée non fiable, reconstruite champ par champ.
 */
import type { Confidence, ConfidenceReason, CriterionResult, CriterionState, DocContext, Evidence, IntegrityFlags, PenaltyReason, QualityKind, Recommendation, Report, Unanalysable, Violation } from '../core/ai-lab/types';
import { MAX_DOC_CHARS } from '../core/ai-lab/extract';

export const AI_LAB_MAX_SUBMISSIONS = 8;

export type AiLabStatus = 'not-started' | 'in-progress' | 'submitted' | 'to-improve' | 'validated';

export interface AiLabSubmission {
  id: string;
  at: number;
  text: string;
  report: Report;
}

export interface AiLabRecord {
  labId: string;
  draft: string;
  draftAt: number | null;
  submissions: AiLabSubmission[];
  createdAt: number;
  updatedAt: number;
}

/**
 * États de progression :
 *  - non commencé : ni brouillon ni soumission ;
 *  - en cours : un brouillon, aucune soumission ;
 *  - validé : au moins une soumission validée par le moteur (acquis conservé) ;
 *  - soumis : la dernière soumission n'est pas validée et le brouillon n'a pas changé depuis ;
 *  - à améliorer : la dernière soumission n'est pas validée et le brouillon a été retravaillé depuis.
 */
export function statusOf(rec: AiLabRecord | undefined): AiLabStatus {
  if (!rec) return 'not-started';
  const last = rec.submissions[rec.submissions.length - 1];
  if (!last) return rec.draft.trim() ? 'in-progress' : 'not-started';
  if (rec.submissions.some((s) => s.report.status === 'validated')) return 'validated';
  return rec.draft === last.text || !rec.draft.trim() ? 'submitted' : 'to-improve';
}

export function bestScoreCenti(rec: AiLabRecord | undefined): number | null {
  if (!rec || !rec.submissions.length) return null;
  return Math.max(...rec.submissions.map((s) => s.report.scoreCenti));
}

/* ---------- Validation (import) ---------- */

export class AiLabValidationError extends Error {}
type Obj = Record<string, unknown>;
const ID = /^[A-Za-z0-9._:-]{1,128}$/;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const bad = (what: string): never => {
  throw new AiLabValidationError(what);
};
const str = (v: unknown, what: string, max: number): string => (typeof v === 'string' && v.length <= max ? v : bad(what));
const id = (v: unknown, what: string): string => (typeof v === 'string' && ID.test(v) ? v : bad(what));
const int = (v: unknown, what: string, min: number, max: number): number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max ? v : bad(what);
const bool = (v: unknown, what: string): boolean => (typeof v === 'boolean' ? v : bad(what));
const list = (v: unknown, what: string, max: number): unknown[] => (Array.isArray(v) && v.length <= max ? v : bad(what));
const oneOf = <T extends string>(v: unknown, what: string, values: readonly T[]): T =>
  typeof v === 'string' && (values as readonly string[]).includes(v) ? (v as T) : bad(what);

const QUALITY: readonly QualityKind[] = ['number', 'role', 'table', 'justification', 'reference', 'frequency', 'list'];
const STATES: readonly CriterionState[] = ['absent', 'mentioned', 'partial', 'developed', 'justified', 'contradictory', 'na-justified'];
const PENALTY: readonly PenaltyReason[] = ['no-section', 'missing-elements', 'mention-only', 'no-detail', 'numeric-missing', 'negated', 'quality-missing', 'contradiction', 'minor-inconsistency', 'blocker-needs-section', 'global-only'];
const CONF_REASONS: readonly ConfidenceReason[] = ['short-document', 'no-headings', 'global-evidence', 'unverified-grounding', 'integrity', 'injection', 'provider-disagreement', 'placeholders', 'malformed-table'];
const UNAN_CODES: readonly Unanalysable['code'][] = ['no-headings', 'html-neutralized', 'injection', 'placeholder', 'malformed-table', 'too-short'];
const opt = <T,>(v: unknown, f: (x: unknown) => T): T | undefined => (v === undefined ? undefined : f(v));
const REC_KINDS = ['blocker', 'missing-element', 'missing-quality', 'structure', 'inconsistency', 'stuffing', 'length'] as const;

function vCriterion(v: unknown): CriterionResult {
  if (!isObj(v)) return bad('criterion');
  return {
    criterionId: id(v.criterionId, 'criterionId'),
    state: oneOf(v.state, 'state', STATES),
    pointsCenti: int(v.pointsCenti, 'pointsCenti', 0, 10_000),
    maxCenti: int(v.maxCenti, 'maxCenti', 0, 10_000),
    coveredElements: list(v.coveredElements, 'covered', 30).map((x) => id(x, 'covered')),
    missingElements: list(v.missingElements, 'missing', 30).map((x) => id(x, 'missing')),
    qualityDetected: list(v.qualityDetected, 'quality', 10).map((x) => oneOf(x, 'quality', QUALITY)),
    qualityMissing: list(v.qualityMissing, 'qualityMissing', 10).map((x) => oneOf(x, 'qualityMissing', QUALITY)),
    evidence: list(v.evidence, 'evidence', 30).map((e): Evidence => {
      if (!isObj(e)) return bad('evidence');
      const ev: Evidence = { elementId: id(e.elementId, 'elementId'), quote: str(e.quote, 'quote', 300), section: str(e.section, 'section', 300), origin: str(e.origin, 'origin', 64) };
      if (e.line !== undefined) ev.line = int(e.line, 'line', 1, 1_000_000);
      if (e.lineEnd !== undefined) ev.lineEnd = int(e.lineEnd, 'lineEnd', 1, 1_000_000);
      if (e.segmentId !== undefined) ev.segmentId = int(e.segmentId, 'segmentId', 0, 1_000_000);
      if (e.detailed !== undefined) ev.detailed = bool(e.detailed, 'detailed');
      return ev;
    }),
    sectionFound: bool(v.sectionFound, 'sectionFound'),
    blocking: bool(v.blocking, 'blocking'),
    blockerUnmet: bool(v.blockerUnmet, 'blockerUnmet'),
    violations: list(v.violations, 'violations', 20).map((x) => id(x, 'violation')),
    ...(v.deepElements !== undefined ? { deepElements: list(v.deepElements, 'deep', 30).map((x) => id(x, 'deep')) } : {}),
    ...(v.negatedElements !== undefined ? { negatedElements: list(v.negatedElements, 'negated', 30).map((x) => id(x, 'negated')) } : {}),
    ...(v.satisfied !== undefined ? { satisfied: bool(v.satisfied, 'satisfied') } : {}),
    ...(v.grounding !== undefined ? { grounding: oneOf(v.grounding, 'grounding', ['verified', 'partial', 'pedagogical'] as const) } : {}),
    ...(v.reasons !== undefined ? { reasons: list(v.reasons, 'reasons', 15).map((x) => oneOf(x, 'reason', PENALTY)) } : {}),
    ...(v.scopeVia !== undefined ? { scopeVia: oneOf(v.scopeVia, 'scopeVia', ['title', 'annex', 'none'] as const) } : {}),
  };
}

function vConfidence(v: unknown): Confidence {
  if (!isObj(v)) return bad('confidence');
  return { score: int(v.score, 'score', 0, 100), level: oneOf(v.level, 'level', ['high', 'medium', 'low'] as const), reasons: list(v.reasons, 'reasons', 15).map((x) => oneOf(x, 'reason', CONF_REASONS)) };
}

function vViolation(v: unknown): Violation {
  if (!isObj(v)) return bad('violation');
  return {
    ruleId: id(v.ruleId, 'ruleId'),
    severity: oneOf(v.severity, 'severity', ['major', 'minor'] as const),
    excerpts: list(v.excerpts, 'excerpts', 5).map((x) => str(x, 'excerpt', 300)),
    criteria: list(v.criteria, 'criteria', 20).map((x) => id(x, 'criteria')),
  };
}

function vRecommendation(v: unknown): Recommendation {
  if (!isObj(v)) return bad('recommendation');
  const r: Recommendation = { kind: oneOf(v.kind, 'kind', REC_KINDS), gainCenti: int(v.gainCenti, 'gain', 0, 100_000) };
  if (v.criterionId !== undefined) r.criterionId = id(v.criterionId, 'criterionId');
  if (v.elementId !== undefined) r.elementId = id(v.elementId, 'elementId');
  if (v.quality !== undefined) r.quality = oneOf(v.quality, 'quality', QUALITY);
  if (v.ruleId !== undefined) r.ruleId = id(v.ruleId, 'ruleId');
  return r;
}

export function validateReport(v: unknown): Report {
  if (!isObj(v)) return bad('report');
  const ig = isObj(v.integrity) ? v.integrity : bad('integrity');
  const integrity: IntegrityFlags = {
    stuffing: bool(ig.stuffing, 'stuffing'),
    tooShort: bool(ig.tooShort, 'tooShort'),
    repetition: bool(ig.repetition, 'repetition'),
    nonSubstantivePct: int(ig.nonSubstantivePct, 'pct', 0, 100),
  };
  return {
    rubricId: id(v.rubricId, 'rubricId'),
    rubricVersion: str(v.rubricVersion, 'rubricVersion', 32),
    engineVersion: str(v.engineVersion, 'engineVersion', 32),
    method: oneOf(v.method, 'method', ['lexical-structural', 'contextual'] as const),
    documentHash: str(v.documentHash, 'documentHash', 40),
    words: int(v.words, 'words', 0, 1_000_000),
    scoreCenti: int(v.scoreCenti, 'scoreCenti', 0, 10_000),
    maxCenti: 10000,
    percent: int(v.percent, 'percent', 0, 100),
    threshold: int(v.threshold, 'threshold', 0, 100),
    status: oneOf(v.status, 'status', ['validated', 'not-validated'] as const),
    reasons: list(v.reasons, 'reasons', 5).map((x) => oneOf(x, 'reason', ['below-threshold', 'blocker', 'integrity', 'contradiction'] as const)),
    criteria: list(v.criteria, 'criteria', 30).map(vCriterion),
    violations: list(v.violations, 'violations', 30).map(vViolation),
    blockers: list(v.blockers, 'blockers', 30).map((x) => id(x, 'blocker')),
    integrity,
    recommendations: list(v.recommendations, 'recommendations', 60).map(vRecommendation),
    rejectedProposals: int(v.rejectedProposals, 'rejected', 0, 100_000),
    ...(v.referentialVersion !== undefined ? { referentialVersion: str(v.referentialVersion, 'referentialVersion', 40) } : {}),
    ...(v.rulesApplied !== undefined ? { rulesApplied: list(v.rulesApplied, 'rulesApplied', 30).map((x) => id(x, 'rule')) } : {}),
    ...(v.confidence !== undefined ? { confidence: opt(v.confidence, vConfidence) } : {}),
    ...(v.unanalysable !== undefined ? { unanalysable: list(v.unanalysable, 'unanalysable', 10).map((u): Unanalysable => {
      if (!isObj(u)) return bad('unanalysable');
      return { code: oneOf(u.code, 'code', UNAN_CODES), count: int(u.count, 'count', 0, 1_000_000) };
    }) } : {}),
    ...(v.context !== undefined ? { context: ((c): DocContext => { if (!isObj(c)) return bad('context'); return { financial: bool(c.financial, 'financial'), nis2: bool(c.nis2, 'nis2') }; })(v.context) } : {}),
    ...(v.rejections !== undefined ? { rejections: list(v.rejections, 'rejections', 20).map((r) => { if (!isObj(r)) return bad('rejection'); return { code: id(r.code, 'code'), count: int(r.count, 'count', 0, 1_000_000) }; }) } : {}),
    ...(v.providerNotes !== undefined ? { providerNotes: list(v.providerNotes, 'providerNotes', 30).map((n) => { if (!isObj(n)) return bad('note'); return { criterionId: id(n.criterionId, 'criterionId'), provider: id(n.provider, 'provider'), proposed: oneOf(n.proposed, 'proposed', STATES), computed: oneOf(n.computed, 'computed', STATES) }; }) } : {}),
  };
}

export function validateAiLabRecord(v: unknown): AiLabRecord {
  if (!isObj(v)) return bad('record');
  return {
    labId: id(v.labId, 'labId'),
    draft: str(v.draft, 'draft', MAX_DOC_CHARS),
    draftAt: v.draftAt === null ? null : int(v.draftAt, 'draftAt', 0, Number.MAX_SAFE_INTEGER),
    submissions: list(v.submissions, 'submissions', AI_LAB_MAX_SUBMISSIONS).map((s) => {
      if (!isObj(s)) return bad('submission');
      return { id: id(s.id, 'id'), at: int(s.at, 'at', 0, Number.MAX_SAFE_INTEGER), text: str(s.text, 'text', MAX_DOC_CHARS), report: validateReport(s.report) };
    }),
    createdAt: int(v.createdAt, 'createdAt', 0, Number.MAX_SAFE_INTEGER),
    updatedAt: int(v.updatedAt, 'updatedAt', 0, Number.MAX_SAFE_INTEGER),
  };
}
