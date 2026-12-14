/**
 * Moteur du laboratoire « Admettre ou refuser un artefact » (données FICTIVES).
 * Chaque artefact arrive avec un dossier de preuves (signature, provenance, SBOM, VEX).
 * L'apprenant décide d'accepter ou de refuser et indique le motif ; le moteur recalcule la vérité.
 */
export type Decision = 'accept' | 'reject';
export type Reason = 'clean' | 'identity-no-provenance' | 'vex-justified' | 'vuln-unresolved' | 'digest-mismatch' | 'typosquat';
/** Motifs proposés : les six motifs réels et deux motifs plausibles mais faux. */
export const REASONS: Reason[] = ['clean', 'identity-no-provenance', 'vex-justified', 'vuln-unresolved', 'digest-mismatch', 'typosquat'];
export const DISTRACTORS = ['old-version', 'big-image'] as const;
export type ReasonChoice = Reason | (typeof DISTRACTORS)[number];

export interface Vulnerability { id: string; severity: 'high' | 'critical'; vex: 'none' | 'not_affected' | 'under_investigation' }
export interface Component { name: string; version: string; vuln?: Vulnerability; unknownPublisher?: boolean }

export interface Artifact {
  id: string;
  name: string;
  /** Condensat de l'image effectivement déployée. */
  deployedDigest: string;
  signature: { valid: boolean; identity: string } | null;
  provenance: { builder: string; source: string; subjectDigest: string } | null;
  components: Component[];
}

export const TRUSTED_IDENTITY = 'ci@pipeline.exemple.org';
export const TRUSTED_BUILDER = 'https://ci.exemple.org/builder@v2';

const ok = (id: string, name: string, digest: string, components: Component[], over: Partial<Artifact> = {}): Artifact => ({
  id, name, deployedDigest: digest,
  signature: { valid: true, identity: TRUSTED_IDENTITY },
  provenance: { builder: TRUSTED_BUILDER, source: 'git+https://git.exemple.org/shop/' + id + '@refs/heads/main', subjectDigest: digest },
  components,
  ...over,
});

export const ARTIFACTS: Artifact[] = [
  ok('shop-web', 'shop-web:1.8.0', 'sha256:a1f3', [{ name: 'express', version: '4.19.2' }, { name: 'pino', version: '9.1.0' }]),
  ok('billing-api', 'billing-api:2.3.1', 'sha256:b7c2', [{ name: 'fastapi', version: '0.110.0' }], {
    signature: { valid: true, identity: 'marc.d@exemple.org' },
    provenance: null,
  }),
  ok('report-svc', 'report-svc:0.9.4', 'sha256:c9d4', [
    { name: 'libxml', version: '2.9.4', vuln: { id: 'CVE-2099-0001', severity: 'high', vex: 'not_affected' } },
    { name: 'jinja', version: '3.1.4' },
  ]),
  ok('auth-gw', 'auth-gw:3.1.0', 'sha256:d2e5', [
    { name: 'openssl-wrap', version: '1.2.0', vuln: { id: 'CVE-2099-0002', severity: 'critical', vex: 'under_investigation' } },
  ]),
  ok('batch-worker', 'batch-worker:1.2.7', 'sha256:e5f6', [{ name: 'celery', version: '5.4.0' }], {
    provenance: { builder: TRUSTED_BUILDER, source: 'git+https://git.exemple.org/shop/batch-worker@refs/heads/main', subjectDigest: 'sha256:0a0a' },
  }),
  ok('notif-svc', 'notif-svc:1.0.2', 'sha256:f8a7', [
    { name: 'requests', version: '2.32.0' },
    { name: 'reqeusts', version: '1.0.0', unknownPublisher: true },
  ]),
];

export interface Verdict { decision: Decision; reason: Reason }

/** Vérité du laboratoire : la première règle qui s'applique décide. */
export function assess(a: Artifact): Verdict {
  if (a.provenance && a.provenance.subjectDigest !== a.deployedDigest) return { decision: 'reject', reason: 'digest-mismatch' };
  if (a.components.some((c) => c.unknownPublisher)) return { decision: 'reject', reason: 'typosquat' };
  if (!a.signature || !a.signature.valid || a.signature.identity !== TRUSTED_IDENTITY || !a.provenance || a.provenance.builder !== TRUSTED_BUILDER) {
    return { decision: 'reject', reason: 'identity-no-provenance' };
  }
  const vulns = a.components.flatMap((c) => (c.vuln ? [c.vuln] : []));
  if (vulns.some((v) => v.vex === 'none' || v.vex === 'under_investigation')) return { decision: 'reject', reason: 'vuln-unresolved' };
  if (vulns.length > 0) return { decision: 'accept', reason: 'vex-justified' };
  return { decision: 'accept', reason: 'clean' };
}

export interface Answer { decision?: Decision; reason?: ReasonChoice }
export interface Graded { id: string; decisionOk: boolean; reasonOk: boolean; truth: Verdict }

export function grade(answers: Record<string, Answer>): { items: Graded[]; points: number; max: number } {
  const items = ARTIFACTS.map((a) => {
    const truth = assess(a);
    const ans = answers[a.id] ?? {};
    return { id: a.id, decisionOk: ans.decision === truth.decision, reasonOk: ans.reason === truth.reason, truth };
  });
  return { items, points: items.reduce((n, i) => n + (i.decisionOk ? 1 : 0) + (i.reasonOk ? 1 : 0), 0), max: ARTIFACTS.length * 2 };
}

/** Résultat d'un contrôle que l'apprenant lance lui-même sur un artefact. */
export function verifySignature(a: Artifact): { valid: boolean; identity: string | null } {
  return a.signature ? { valid: a.signature.valid, identity: a.signature.identity } : { valid: false, identity: null };
}
export function verifyProvenance(a: Artifact): { present: boolean; builderTrusted: boolean; digestMatches: boolean } {
  if (!a.provenance) return { present: false, builderTrusted: false, digestMatches: false };
  return { present: true, builderTrusted: a.provenance.builder === TRUSTED_BUILDER, digestMatches: a.provenance.subjectDigest === a.deployedDigest };
}
