/**
 * Validation de la sortie d'un fournisseur sémantique. La sortie est une donnée NON FIABLE : texte JSON invalide,
 * identifiants inventés, extraits inexistants, justification contenant des instructions. Le moteur ne retient que
 * ce qu'il peut retrouver mot pour mot dans le document ; il n'attribue jamais de points sur la foi d'une sortie.
 */
import type { Criterion, CriterionState, ParsedDoc, SemanticAssessment } from './types';
import { fold } from './normalize';
import { isInjection } from './semantic';

export type RejectionCode =
  | 'invalid-json'
  | 'schema'
  | 'unknown-criterion'
  | 'unknown-element'
  | 'unknown-reference'
  | 'quote-not-found'
  | 'claim-without-evidence'
  | 'injection-in-output'
  | 'provider-error';

export interface ValidationResult {
  assessment: SemanticAssessment | null;
  /** Extraits retenus (retrouvés dans le document) : leurs segments substantiels. */
  accepted: { elementId: string; quote: string; segmentId: number }[];
  rejections: RejectionCode[];
}

const STATES: readonly CriterionState[] = ['absent', 'mentioned', 'partial', 'developed', 'justified', 'contradictory', 'na-justified'];
const MAX_RAW = 200_000;
const MAX_TEXT = 600;
const MAX_ITEMS = 20;
const strip = (s: string): string => s.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT);

export function validateAssessment(raw: unknown, doc: ParsedDoc, criterion: Criterion, knownRefs: ReadonlySet<string>): ValidationResult {
  const rejections: RejectionCode[] = [];
  const fail = (c: RejectionCode): ValidationResult => ({ assessment: null, accepted: [], rejections: [...rejections, c] });
  let obj: unknown = raw;
  if (typeof raw === 'string') {
    if (raw.length > MAX_RAW) return fail('schema');
    try { obj = JSON.parse(raw); } catch { return fail('invalid-json'); }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return fail('schema');
  const o = obj as Record<string, unknown>;
  if (o.criterionId !== criterion.id) return fail(typeof o.criterionId === 'string' ? 'unknown-criterion' : 'schema');
  if (typeof o.proposedState !== 'string' || !STATES.includes(o.proposedState as CriterionState)) return fail('schema');
  if (!Array.isArray(o.evidence) || o.evidence.length > MAX_ITEMS) return fail('schema');
  if (typeof o.justification !== 'string') return fail('schema');
  const unc = o.uncertainty;
  if (typeof unc !== 'number' || !Number.isFinite(unc) || unc < 0 || unc > 1) return fail('schema');
  const listOf = (v: unknown): string[] | null => (v === undefined ? [] : Array.isArray(v) && v.length <= MAX_ITEMS && v.every((x) => typeof x === 'string') ? (v as string[]) : null);
  const contradictions = listOf(o.contradictions);
  const missing = listOf(o.missing);
  const refs = listOf(o.references);
  if (!contradictions || !missing || !refs) return fail('schema');
  // Références inventées : toute référence absente du catalogue invalide la sortie entière.
  if (refs.some((r) => !knownRefs.has(r))) return fail('unknown-reference');
  // Instructions dans la sortie : on écarte le texte libre, on garde la structure.
  const injected = [o.justification, ...contradictions, ...missing].some((t) => isInjection(fold(t)));
  if (injected) rejections.push('injection-in-output');

  const accepted: ValidationResult['accepted'] = [];
  for (const e of o.evidence) {
    if (!e || typeof e !== 'object') { rejections.push('schema'); continue; }
    const ev = e as Record<string, unknown>;
    if (typeof ev.elementId !== 'string' || typeof ev.quote !== 'string') { rejections.push('schema'); continue; }
    if (!criterion.elements.some((x) => x.id === ev.elementId)) { rejections.push('unknown-element'); continue; }
    const q = fold(ev.quote);
    const seg = q.length >= 12 ? doc.segments.find((s) => s.substantive && s.folded.includes(q)) : undefined;
    if (!seg) { rejections.push('quote-not-found'); continue; }
    accepted.push({ elementId: ev.elementId, quote: ev.quote, segmentId: seg.id });
  }
  const state = o.proposedState as CriterionState;
  if (!accepted.length && (state === 'developed' || state === 'justified')) rejections.push('claim-without-evidence');
  const claimOk = accepted.length > 0 || !(state === 'developed' || state === 'justified');
  const assessment: SemanticAssessment = {
    criterionId: criterion.id,
    proposedState: claimOk ? state : 'absent',
    evidence: accepted.map((a) => ({ elementId: a.elementId, quote: a.quote })),
    justification: injected ? '' : strip(o.justification),
    uncertainty: unc,
    contradictions: injected ? [] : contradictions.map(strip).filter(Boolean),
    missing: injected ? [] : missing.map(strip).filter(Boolean),
    references: refs,
  };
  return { assessment, accepted, rejections };
}
