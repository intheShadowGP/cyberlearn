/**
 * Types et validation des enregistrements AI Lab. Un enregistrement par laboratoire documentaire :
 * le brouillon en cours, les soumissions et leurs rapports. Tout est local (IndexedDB) ; un fichier
 * importé est une donnée non fiable, reconstruite champ par champ.
 */
import type { CriterionResult, CriterionState, IntegrityFlags, QualityKind, Recommendation, Report, Violation } from '../core/ai-lab/types';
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
const STATES: readonly CriterionState[] = ['absent', 'mentioned', 'developed', 'justified', 'contradictory', 'na-justified'];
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
    evidence: list(v.evidence, 'evidence', 30).map((e) => {
      if (!isObj(e)) return bad('evidence');
      return { elementId: id(e.elementId, 'elementId'), quote: str(e.quote, 'quote', 300), section: str(e.section, 'section', 300), origin: str(e.origin, 'origin', 64) };
    }),
    sectionFound: bool(v.sectionFound, 'sectionFound'),
    blocking: bool(v.blocking, 'blocking'),
    blockerUnmet: bool(v.blockerUnmet, 'blockerUnmet'),
    violations: list(v.violations, 'violations', 20).map((x) => id(x, 'violation')),
  };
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
    method: oneOf(v.method, 'method', ['lexical-structural'] as const),
    documentHash: str(v.documentHash, 'documentHash', 40),
    words: int(v.words, 'words', 0, 1_000_000),
    scoreCenti: int(v.scoreCenti, 'scoreCenti', 0, 10_000),
    maxCenti: 10000,
    percent: int(v.percent, 'percent', 0, 100),
    threshold: int(v.threshold, 'threshold', 0, 100),
    status: oneOf(v.status, 'status', ['validated', 'not-validated'] as const),
    reasons: list(v.reasons, 'reasons', 5).map((x) => oneOf(x, 'reason', ['below-threshold', 'blocker', 'integrity'] as const)),
    criteria: list(v.criteria, 'criteria', 30).map(vCriterion),
    violations: list(v.violations, 'violations', 30).map(vViolation),
    blockers: list(v.blockers, 'blockers', 30).map((x) => id(x, 'blocker')),
    integrity,
    recommendations: list(v.recommendations, 'recommendations', 60).map(vRecommendation),
    rejectedProposals: int(v.rejectedProposals, 'rejected', 0, 100_000),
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
