import { useMemo, useState } from 'react';
import { FLOWS, GRANTS, evaluate, initialConfig, score, type ClusterConfig, type Profile } from './cluster';
import { useLabTexts, type LabTexts } from '../i18n';

const fr = {
  scenario: 'Le pod « web » de l’espace de noms shop vient d’être compromis par une faille applicative. Votre configuration doit empêcher l’attaquant d’aller plus loin sans casser l’application.',
  archTitle: 'Architecture (fictive)',
  arch: ['web : frontal public, lit sa configuration', 'api : appelée par web, interroge la base', 'db : base de données, image exécutée en root', 'Aucun accès Internet n’est nécessaire pour web'],
  rbacTitle: '1. Droits RBAC du compte de service de « web »',
  grants: {
    'secrets-get-all': 'secrets : get, dans tous les espaces de noms (ClusterRole)',
    'secrets-list-ns': 'secrets : list, espace de noms shop',
    'pods-create': 'pods : create, espace de noms shop',
    'pods-exec': 'pods/exec : create, espace de noms shop',
    'configmaps-get': 'configmaps : get, espace de noms shop (configuration de web)',
  } as Record<string, string>,
  netTitle: '2. NetworkPolicy',
  defaultDeny: 'Politique « tout refuser » (default-deny) sur l’espace de noms',
  denyNote: 'Sans cette politique, tous les flux sont autorisés quelle que soit la liste ci-dessous. Une fois posée, seuls les flux cochés passent.',
  flows: {
    'ingress-web': 'Internet → web (entrée)',
    'web-api': 'web → api',
    'api-db': 'api → db',
    dns: 'Tous les pods → DNS du cluster',
    'web-db': 'web → db (direct)',
    'web-internet': 'web → Internet (sortie)',
    'web-metadata': 'web → service de métadonnées du cloud',
  } as Record<string, string>,
  pssTitle: '3. Pod Security Standards (espace de noms shop)',
  profile: 'Profil appliqué',
  profiles: { privileged: 'Privileged (aucune restriction)', baseline: 'Baseline', restricted: 'Restricted' } as Record<Profile, string>,
  dbNonRoot: 'Reconstruire l’image de db pour qu’elle s’exécute sans être root',
  resultTitle: 'Résultat de la simulation', stateHead: 'État', whyHead: 'Pourquoi',
  run: 'Évaluer ma configuration', reset: 'Réinitialiser',
  attackHead: 'Scénarios d’attaque', reqHead: 'Besoins métier', praHead: 'Bonnes pratiques (non bloquantes)',
  blocked: 'bloquée', open: 'possible', kept: 'préservé', broken: 'cassé', done: 'en place', missing: 'absente',
  attacks: {
    'atk-secrets': 'Lire les secrets d’autres applications avec le jeton volé',
    'atk-privileged-pod': 'Lancer un pod privilégié pour atteindre le nœud',
    'atk-exec': 'Ouvrir un shell dans le pod de la base (exec)',
    'atk-db': 'Joindre directement la base depuis web',
    'atk-exfil': 'Exfiltrer des données vers Internet depuis web',
    'atk-metadata': 'Interroger les métadonnées du cloud pour voler des identifiants',
  } as Record<string, string>,
  reqs: {
    'req-ingress': 'Les utilisateurs atteignent web', 'req-web-api': 'web appelle api', 'req-api-db': 'api interroge db',
    'req-dns': 'Les pods résolvent les noms de service', 'req-configmap': 'web lit sa configuration', 'req-admission': 'Les trois pods sont admis par le profil',
  } as Record<string, string>,
  pras: { 'pra-default-deny': 'Politique réseau par défaut « tout refuser »', 'pra-restricted': 'Profil Restricted appliqué' } as Record<string, string>,
  summary: (s: { attacks: number; attacksTotal: number; requirements: number; requirementsTotal: number; practices: number; practicesTotal: number }) =>
    `Attaques bloquées : ${s.attacks}/${s.attacksTotal} · Besoins préservés : ${s.requirements}/${s.requirementsTotal} · Bonnes pratiques : ${s.practices}/${s.practicesTotal}`,
  success: 'Objectif atteint : toutes les attaques sont bloquées et l’application fonctionne.',
  partial: 'Objectif non atteint : corrigez les lignes marquées « possible » ou « cassé ».',
  why: {
    'atk-secrets': 'Retirez les deux droits de lecture des secrets : un jeton volé ne doit pas lire ceux des autres applications.',
    'atk-privileged-pod': 'Le droit de créer des pods suffit à lancer un pod privilégié, sauf si le profil Pod Security l’interdit. Retirez le droit ou appliquez Baseline ou Restricted.',
    'atk-exec': 'Le droit pods/exec permet d’ouvrir un shell dans n’importe quel pod de l’espace de noms.',
    'atk-db': 'Aucun besoin : seul api doit joindre db.',
    'atk-exfil': 'web n’a pas besoin d’Internet en sortie ; bloquer la sortie coupe l’exfiltration.',
    'atk-metadata': 'Le service de métadonnées livre des identifiants du nœud : bloquez ce flux.',
    'req-ingress': 'Avec « tout refuser », le flux d’entrée doit être explicitement autorisé.',
    'req-web-api': 'Autorisez ce flux explicitement.', 'req-api-db': 'Autorisez ce flux explicitement.',
    'req-dns': 'Un refus par défaut bloque aussi le DNS : autorisez-le, sinon plus aucun nom de service ne se résout.',
    'req-configmap': 'Ce droit est indispensable à web : ne le retirez pas.',
    'req-admission': 'Restricted refuse les pods qui s’exécutent en root : reconstruisez l’image de db ou choisissez Baseline.',
  } as Record<string, string>,
};
const en: typeof fr = {
  scenario: 'The “web” pod of the shop namespace has just been compromised through an application flaw. Your configuration must stop the attacker from going further without breaking the application.',
  archTitle: 'Architecture (fictional)',
  arch: ['web: public frontend, reads its configuration', 'api: called by web, queries the database', 'db: database, image runs as root', 'web needs no outbound Internet access'],
  rbacTitle: '1. RBAC rights of the “web” service account',
  grants: {
    'secrets-get-all': 'secrets: get, in all namespaces (ClusterRole)',
    'secrets-list-ns': 'secrets: list, shop namespace',
    'pods-create': 'pods: create, shop namespace',
    'pods-exec': 'pods/exec: create, shop namespace',
    'configmaps-get': 'configmaps: get, shop namespace (web’s configuration)',
  },
  netTitle: '2. NetworkPolicy',
  defaultDeny: 'Default-deny policy on the namespace',
  denyNote: 'Without this policy, all flows are allowed whatever the list below says. Once applied, only the ticked flows pass.',
  flows: {
    'ingress-web': 'Internet → web (inbound)',
    'web-api': 'web → api',
    'api-db': 'api → db',
    dns: 'All pods → cluster DNS',
    'web-db': 'web → db (direct)',
    'web-internet': 'web → Internet (outbound)',
    'web-metadata': 'web → cloud metadata service',
  },
  pssTitle: '3. Pod Security Standards (shop namespace)',
  profile: 'Applied profile',
  profiles: { privileged: 'Privileged (no restriction)', baseline: 'Baseline', restricted: 'Restricted' },
  dbNonRoot: 'Rebuild the db image so that it runs without being root',
  resultTitle: 'Simulation result', stateHead: 'State', whyHead: 'Why',
  run: 'Evaluate my configuration', reset: 'Reset',
  attackHead: 'Attack scenarios', reqHead: 'Business needs', praHead: 'Good practices (non-blocking)',
  blocked: 'blocked', open: 'possible', kept: 'preserved', broken: 'broken', done: 'in place', missing: 'absent',
  attacks: {
    'atk-secrets': 'Read other applications’ secrets with the stolen token',
    'atk-privileged-pod': 'Launch a privileged pod to reach the node',
    'atk-exec': 'Open a shell in the database pod (exec)',
    'atk-db': 'Reach the database directly from web',
    'atk-exfil': 'Exfiltrate data to the Internet from web',
    'atk-metadata': 'Query cloud metadata to steal credentials',
  },
  reqs: {
    'req-ingress': 'Users reach web', 'req-web-api': 'web calls api', 'req-api-db': 'api queries db',
    'req-dns': 'Pods resolve service names', 'req-configmap': 'web reads its configuration', 'req-admission': 'The three pods are admitted by the profile',
  },
  pras: { 'pra-default-deny': 'Default-deny network policy', 'pra-restricted': 'Restricted profile applied' },
  summary: (s) => `Attacks blocked: ${s.attacks}/${s.attacksTotal} · Needs preserved: ${s.requirements}/${s.requirementsTotal} · Good practices: ${s.practices}/${s.practicesTotal}`,
  success: 'Goal reached: all attacks are blocked and the application works.',
  partial: 'Goal not reached: fix the lines marked “possible” or “broken”.',
  why: {
    'atk-secrets': 'Remove both secret-reading rights: a stolen token must not read other applications’ secrets.',
    'atk-privileged-pod': 'The right to create pods is enough to launch a privileged pod, unless the Pod Security profile forbids it. Remove the right or apply Baseline or Restricted.',
    'atk-exec': 'The pods/exec right allows opening a shell in any pod of the namespace.',
    'atk-db': 'No need: only api must reach db.',
    'atk-exfil': 'web needs no outbound Internet; blocking egress cuts exfiltration.',
    'atk-metadata': 'The metadata service delivers node credentials: block this flow.',
    'req-ingress': 'With default deny, the inbound flow must be explicitly allowed.',
    'req-web-api': 'Allow this flow explicitly.', 'req-api-db': 'Allow this flow explicitly.',
    'req-dns': 'Default deny also blocks DNS: allow it, otherwise no service name resolves any more.',
    'req-configmap': 'This right is essential to web: do not remove it.',
    'req-admission': 'Restricted rejects pods that run as root: rebuild the db image or choose Baseline.',
  },
};
const TEXTS: LabTexts<typeof fr> = { fr, en };

export default function K8sClusterPolicyLab() {
  const T = useLabTexts(TEXTS);
  const [cfg, setCfg] = useState<ClusterConfig>(initialConfig);
  const [shown, setShown] = useState(false);
  const checks = useMemo(() => evaluate(cfg), [cfg]);
  const sc = useMemo(() => score(checks), [checks]);
  const change = (fn: (c: ClusterConfig) => ClusterConfig) => { setCfg(fn); setShown(false); };

  const rows = (kind: 'attack' | 'requirement' | 'practice', labels: Record<string, string>, yes: string, no: string) =>
    checks.filter((c) => c.kind === kind).map((c) => (
      <tr key={c.id}>
        <td>{labels[c.id]}</td>
        <td><strong className={c.ok ? 'ok' : undefined}>{c.ok ? yes : no}</strong></td>
        <td className="muted">{!c.ok && kind !== 'practice' ? T.why[c.id] : ''}</td>
      </tr>
    ));

  return (
    <div className="lab-workspace">
      <section className="panel" aria-labelledby="kc-sc">
        <h3 id="kc-sc">{T.archTitle}</h3>
        <p>{T.scenario}</p>
        <ul>{T.arch.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>
      <section className="panel" aria-labelledby="kc-rbac">
        <h3 id="kc-rbac">{T.rbacTitle}</h3>
        {GRANTS.map((g) => (
          <label key={g.id} className="check">
            <input type="checkbox" checked={cfg.grants[g.id] === true} onChange={(e) => change((c) => ({ ...c, grants: { ...c.grants, [g.id]: e.target.checked } }))} />
            {T.grants[g.id]}
          </label>
        ))}
      </section>
      <section className="panel" aria-labelledby="kc-net">
        <h3 id="kc-net">{T.netTitle}</h3>
        <label className="check">
          <input type="checkbox" checked={cfg.defaultDeny} onChange={(e) => change((c) => ({ ...c, defaultDeny: e.target.checked }))} />
          {T.defaultDeny}
        </label>
        <p className="muted">{T.denyNote}</p>
        {FLOWS.map((f) => (
          <label key={f.id} className="check">
            <input type="checkbox" checked={cfg.flows[f.id] === true} onChange={(e) => change((c) => ({ ...c, flows: { ...c.flows, [f.id]: e.target.checked } }))} />
            {T.flows[f.id]}
          </label>
        ))}
      </section>
      <section className="panel" aria-labelledby="kc-pss">
        <h3 id="kc-pss">{T.pssTitle}</h3>
        <label>{T.profile}{' '}
          <select value={cfg.profile} onChange={(e) => change((c) => ({ ...c, profile: e.target.value as Profile }))}>
            {(['privileged', 'baseline', 'restricted'] as Profile[]).map((p) => <option key={p} value={p}>{T.profiles[p]}</option>)}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={cfg.dbNonRoot} onChange={(e) => change((c) => ({ ...c, dbNonRoot: e.target.checked }))} />
          {T.dbNonRoot}
        </label>
      </section>
      <section className="panel" aria-labelledby="kc-res">
        <h3 id="kc-res">{T.resultTitle}</h3>
        <div className="button-row">
          <button type="button" className="btn btn-primary" aria-expanded={shown} onClick={() => setShown(true)}>{T.run}</button>
          <button type="button" className="btn" onClick={() => change(() => initialConfig())}>{T.reset}</button>
        </div>
        {shown && (
          <div role="status">
            <p><strong>{T.summary(sc)}</strong></p>
            <p>{sc.success ? T.success : T.partial}</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">{T.attackHead}</th><th scope="col">{T.stateHead}</th><th scope="col">{T.whyHead}</th></tr></thead>
                <tbody>{rows('attack', T.attacks, T.blocked, T.open)}</tbody>
              </table>
              <table>
                <thead><tr><th scope="col">{T.reqHead}</th><th scope="col">{T.stateHead}</th><th scope="col">{T.whyHead}</th></tr></thead>
                <tbody>{rows('requirement', T.reqs, T.kept, T.broken)}</tbody>
              </table>
              <table>
                <thead><tr><th scope="col">{T.praHead}</th><th scope="col">{T.stateHead}</th><th scope="col" /></tr></thead>
                <tbody>{rows('practice', T.pras, T.done, T.missing)}</tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
