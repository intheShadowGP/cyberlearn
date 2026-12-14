/**
 * Moteur du laboratoire « Durcir un cluster Kubernetes » (données FICTIVES).
 * L'apprenant configure droits RBAC, politique réseau et profil Pod Security d'un espace de noms ;
 * le moteur rejoue des scénarios d'attaque (le pod « web » est compromis) et des besoins métier.
 */
export type Profile = 'privileged' | 'baseline' | 'restricted';

export interface Grant { id: string; initial: boolean; needed: boolean }
export interface Flow { id: string; initial: boolean; needed: boolean }

/** Droits accordés au compte de service du pod « web ». `needed` : indispensable au fonctionnement. */
export const GRANTS: Grant[] = [
  { id: 'secrets-get-all', initial: true, needed: false },
  { id: 'secrets-list-ns', initial: true, needed: false },
  { id: 'pods-create', initial: true, needed: false },
  { id: 'pods-exec', initial: true, needed: false },
  { id: 'configmaps-get', initial: true, needed: true },
];

/** Flux réseau possibles dans l'espace de noms. */
export const FLOWS: Flow[] = [
  { id: 'ingress-web', initial: true, needed: true },
  { id: 'web-api', initial: true, needed: true },
  { id: 'api-db', initial: true, needed: true },
  { id: 'dns', initial: true, needed: true },
  { id: 'web-db', initial: true, needed: false },
  { id: 'web-internet', initial: true, needed: false },
  { id: 'web-metadata', initial: true, needed: false },
];

export interface ClusterConfig {
  grants: Record<string, boolean>;
  /** Politique « tout refuser » : seuls les flux cochés sont alors autorisés. */
  defaultDeny: boolean;
  flows: Record<string, boolean>;
  profile: Profile;
  /** L'image de la base a été reconstruite pour s'exécuter sans être root. */
  dbNonRoot: boolean;
}

export function initialConfig(): ClusterConfig {
  return {
    grants: Object.fromEntries(GRANTS.map((g) => [g.id, g.initial])),
    defaultDeny: false,
    flows: Object.fromEntries(FLOWS.map((f) => [f.id, f.initial])),
    profile: 'privileged',
    dbNonRoot: false,
  };
}

export type CheckKind = 'attack' | 'requirement' | 'practice';
export interface Check { id: string; kind: CheckKind; ok: boolean }

/** Un flux est effectif si aucune politique « tout refuser » n'est posée, ou s'il est explicitement autorisé. */
export function flowAllowed(c: ClusterConfig, id: string): boolean {
  return !c.defaultDeny || c.flows[id] === true;
}

/** Pods admis par le profil de l'espace de noms (web et api sont déjà compatibles « restricted »). */
export function podsAdmitted(c: ClusterConfig): boolean {
  if (c.profile === 'restricted') return c.dbNonRoot;
  return true;
}

export function evaluate(c: ClusterConfig): Check[] {
  const g = (id: string) => c.grants[id] === true;
  const f = (id: string) => flowAllowed(c, id);
  const privilegedForbidden = c.profile !== 'privileged';
  return [
    { id: 'atk-secrets', kind: 'attack', ok: !g('secrets-get-all') && !g('secrets-list-ns') },
    { id: 'atk-privileged-pod', kind: 'attack', ok: !g('pods-create') || privilegedForbidden },
    { id: 'atk-exec', kind: 'attack', ok: !g('pods-exec') },
    { id: 'atk-db', kind: 'attack', ok: !f('web-db') },
    { id: 'atk-exfil', kind: 'attack', ok: !f('web-internet') },
    { id: 'atk-metadata', kind: 'attack', ok: !f('web-metadata') },
    { id: 'req-ingress', kind: 'requirement', ok: f('ingress-web') },
    { id: 'req-web-api', kind: 'requirement', ok: f('web-api') },
    { id: 'req-api-db', kind: 'requirement', ok: f('api-db') },
    { id: 'req-dns', kind: 'requirement', ok: f('dns') },
    { id: 'req-configmap', kind: 'requirement', ok: g('configmaps-get') },
    { id: 'req-admission', kind: 'requirement', ok: podsAdmitted(c) },
    { id: 'pra-default-deny', kind: 'practice', ok: c.defaultDeny },
    { id: 'pra-restricted', kind: 'practice', ok: c.profile === 'restricted' },
  ];
}

export interface Score { attacks: number; attacksTotal: number; requirements: number; requirementsTotal: number; practices: number; practicesTotal: number; success: boolean }

export function score(checks: Check[]): Score {
  const by = (k: CheckKind) => checks.filter((x) => x.kind === k);
  const ok = (k: CheckKind) => by(k).filter((x) => x.ok).length;
  const s: Score = {
    attacks: ok('attack'), attacksTotal: by('attack').length,
    requirements: ok('requirement'), requirementsTotal: by('requirement').length,
    practices: ok('practice'), practicesTotal: by('practice').length, success: false,
  };
  s.success = s.attacks === s.attacksTotal && s.requirements === s.requirementsTotal;
  return s;
}
