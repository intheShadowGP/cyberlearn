import { useState } from 'react';
import { ARTIFACTS, DISTRACTORS, REASONS, grade, verifyProvenance, verifySignature, type Answer, type Artifact, type Decision, type ReasonChoice } from './artifacts';
import { useLabTexts, type LabTexts } from '../i18n';

const fr = {
  intro: 'Six artefacts demandent à entrer en production. Pour chacun, lancez les contrôles utiles, lisez le SBOM et les VEX, puis décidez : accepter ou refuser, avec le motif principal. Aucun contrôle seul ne suffit à tout trancher.',
  verifSig: 'Vérifier la signature', verifProv: 'Vérifier la provenance', seeSbom: 'Voir le SBOM et les VEX',
  sigOk: (id: string) => `Signature valide. Identité du signataire : ${id}`, sigKo: 'Aucune signature valide',
  provNone: 'Aucune attestation de provenance fournie',
  prov: (trusted: boolean, match: boolean) => `Constructeur ${trusted ? 'attendu' : 'inattendu'} · condensat du sujet ${match ? 'identique à celui déployé' : 'DIFFÉRENT de celui déployé'}`,
  vex: { none: 'aucune VEX', not_affected: 'VEX : non affecté (code vulnérable non exécuté, justification signée)', under_investigation: 'VEX : en cours d’analyse' } as Record<string, string>,
  unknownPub: 'éditeur inconnu, nom proche d’une bibliothèque courante',
  decision: 'Décision', accept: 'Accepter', reject: 'Refuser', choose: '— choisir —', reason: 'Motif principal',
  reasons: {
    clean: 'Signature, provenance et dépendances conformes',
    'identity-no-provenance': 'Signature d’une identité personnelle et aucune provenance',
    'vex-justified': 'Vulnérabilité présente mais écartée par une VEX justifiée',
    'vuln-unresolved': 'Vulnérabilité grave sans VEX concluante',
    'digest-mismatch': 'Le condensat déployé n’est pas celui de la provenance',
    typosquat: 'Dépendance suspecte au nom usurpé',
    'old-version': 'Version trop ancienne', 'big-image': 'Image trop volumineuse',
  } as Record<ReasonChoice, string>,
  explain: {
    clean: 'Tout concorde : signature de l’identité du pipeline, provenance d’un constructeur attendu, aucun composant vulnérable.',
    'identity-no-provenance': 'Une signature prouve qui signe, pas comment l’artefact a été construit. Sans provenance, ni l’identité attendue du pipeline, rien n’atteste le processus de construction.',
    'vex-justified': 'Un SBOM liste les composants, la VEX dit si la vulnérabilité est exploitable. Une VEX « non affecté » justifiée permet d’accepter.',
    'vuln-unresolved': 'Tant que l’analyse n’a pas conclu, le risque n’est pas écarté : on refuse ou on suspend.',
    'digest-mismatch': 'La provenance décrit un autre contenu que celui déployé : l’image a pu être remplacée après la construction.',
    typosquat: 'Un composant au nom proche d’une bibliothèque connue et d’un éditeur inconnu est un indice d’usurpation de nom.',
  } as Record<string, string>,
  grade: 'Évaluer mes décisions', retry: 'Corriger',
  result: (p: number, m: number) => `Score : ${p}/${m} (1 point pour la décision, 1 point pour le motif de chaque artefact).`,
  cols: ['Artefact', 'Décision', 'Motif', 'Explication'], right: 'juste', wrong: 'à revoir', expected: 'Attendu :',
};
const en: typeof fr = {
  intro: 'Six artifacts ask to enter production. For each, run the useful checks, read the SBOM and VEX, then decide: accept or reject, with the main reason. No single check settles everything.',
  verifSig: 'Verify the signature', verifProv: 'Verify the provenance', seeSbom: 'View the SBOM and VEX',
  sigOk: (id: string) => `Valid signature. Signer identity: ${id}`, sigKo: 'No valid signature',
  provNone: 'No provenance attestation provided',
  prov: (trusted: boolean, match: boolean) => `${trusted ? 'Expected' : 'Unexpected'} builder · subject digest ${match ? 'identical to the deployed one' : 'DIFFERENT from the deployed one'}`,
  vex: { none: 'no VEX', not_affected: 'VEX: not affected (vulnerable code not executed, signed justification)', under_investigation: 'VEX: under investigation' },
  unknownPub: 'unknown publisher, name close to a popular library',
  decision: 'Decision', accept: 'Accept', reject: 'Reject', choose: '— choose —', reason: 'Main reason',
  reasons: {
    clean: 'Signature, provenance and dependencies are compliant',
    'identity-no-provenance': 'Signed by a personal identity and no provenance',
    'vex-justified': 'Vulnerability present but ruled out by a justified VEX',
    'vuln-unresolved': 'Serious vulnerability with no conclusive VEX',
    'digest-mismatch': 'The deployed digest is not the one in the provenance',
    typosquat: 'Suspicious dependency with an impersonated name',
    'old-version': 'Version too old', 'big-image': 'Image too large',
  },
  explain: {
    clean: 'Everything matches: pipeline identity signature, provenance from an expected builder, no vulnerable component.',
    'identity-no-provenance': 'A signature proves who signs, not how the artifact was built. Without provenance, nor the pipeline’s expected identity, nothing attests the build process.',
    'vex-justified': 'An SBOM lists components, the VEX says whether the vulnerability is exploitable. A justified “not affected” VEX allows acceptance.',
    'vuln-unresolved': 'As long as the analysis has not concluded, the risk is not ruled out: reject or suspend.',
    'digest-mismatch': 'The provenance describes other content than what is deployed: the image may have been replaced after the build.',
    typosquat: 'A component with a name close to a known library and an unknown publisher is a sign of name impersonation.',
  },
  grade: 'Evaluate my decisions', retry: 'Fix',
  result: (p, m) => `Score: ${p}/${m} (1 point for the decision, 1 point for the reason of each artifact).`,
  cols: ['Artifact', 'Decision', 'Reason', 'Explanation'], right: 'right', wrong: 'to review', expected: 'Expected:',
};
const TEXTS: LabTexts<typeof fr> = { fr, en };
type Shown = Partial<Record<'sig' | 'prov' | 'sbom', boolean>>;

function Card({ a, T, ans, shown, onShow, onAnswer }: { a: Artifact; T: typeof fr; ans: Answer; shown: Shown; onShow: (k: 'sig' | 'prov' | 'sbom') => void; onAnswer: (p: Answer) => void }) {
  const sig = verifySignature(a);
  const prov = verifyProvenance(a);
  return (
    <section className="panel" aria-labelledby={`sc-${a.id}`}>
      <h3 id={`sc-${a.id}`} className="mono">{a.name}</h3>
      <p className="muted mono">{a.deployedDigest}</p>
      <div className="button-row">
        <button type="button" className="btn" onClick={() => onShow('sig')}>{T.verifSig}</button>
        <button type="button" className="btn" onClick={() => onShow('prov')}>{T.verifProv}</button>
        <button type="button" className="btn" onClick={() => onShow('sbom')}>{T.seeSbom}</button>
      </div>
      {shown.sig && <p role="status">{sig.valid ? T.sigOk(sig.identity ?? '') : T.sigKo}</p>}
      {shown.prov && <p role="status">{prov.present ? T.prov(prov.builderTrusted, prov.digestMatches) : T.provNone}</p>}
      {shown.sbom && (
        <ul className="mono">
          {a.components.map((c) => (
            <li key={c.name}>{c.name} {c.version}{c.vuln ? ` — ${c.vuln.id} (${c.vuln.severity}) — ${T.vex[c.vuln.vex]}` : ''}{c.unknownPublisher ? ` — ${T.unknownPub}` : ''}</li>
          ))}
        </ul>
      )}
      <label>{T.decision}{' '}
        <select value={ans.decision ?? ''} onChange={(e) => onAnswer({ ...ans, decision: (e.target.value || undefined) as Decision | undefined })}>
          <option value="">{T.choose}</option>
          <option value="accept">{T.accept}</option>
          <option value="reject">{T.reject}</option>
        </select>
      </label>{' '}
      <label>{T.reason}{' '}
        <select value={ans.reason ?? ''} onChange={(e) => onAnswer({ ...ans, reason: (e.target.value || undefined) as ReasonChoice | undefined })}>
          <option value="">{T.choose}</option>
          {[...REASONS, ...DISTRACTORS].map((r) => <option key={r} value={r}>{T.reasons[r]}</option>)}
        </select>
      </label>
    </section>
  );
}

export default function SupplyChainProvenanceLab() {
  const T = useLabTexts(TEXTS);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [shown, setShown] = useState<Record<string, Shown>>({});
  const [graded, setGraded] = useState(false);
  const g = graded ? grade(answers) : null;

  return (
    <div className="lab-workspace">
      <p>{T.intro}</p>
      {ARTIFACTS.map((a) => (
        <Card key={a.id} a={a} T={T} ans={answers[a.id] ?? {}} shown={shown[a.id] ?? {}}
          onShow={(k) => setShown((s) => ({ ...s, [a.id]: { ...s[a.id], [k]: true } }))}
          onAnswer={(p) => { setAnswers((s) => ({ ...s, [a.id]: p })); setGraded(false); }} />
      ))}
      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={() => setGraded(true)}>{T.grade}</button>
        {graded && <button type="button" className="btn" onClick={() => setGraded(false)}>{T.retry}</button>}
      </div>
      {g && (
        <section className="panel" role="status" aria-labelledby="sc-res">
          <h3 id="sc-res">{T.result(g.points, g.max)}</h3>
          <div className="table-wrap">
            <table>
              <thead><tr>{T.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {g.items.map((i) => {
                  const a = ARTIFACTS.find((x) => x.id === i.id) as Artifact;
                  return (
                    <tr key={i.id}>
                      <td className="mono">{a.name}</td>
                      <td>{i.decisionOk ? T.right : `${T.wrong} (${T.expected} ${i.truth.decision === 'accept' ? T.accept : T.reject})`}</td>
                      <td>{i.reasonOk ? T.right : `${T.wrong} (${T.expected} ${T.reasons[i.truth.reason]})`}</td>
                      <td>{T.explain[i.truth.reason]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
