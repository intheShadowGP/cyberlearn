import { useState } from 'react';
import { AREAS, CLASSIFICATIONS, EMPTY_TEXT, EVIDENCE_IDS, totals, type AreaAnswer, type Classification, type FindingText } from './audit';
import { useLabTexts, type LabTexts } from '../i18n';

const fr = {
  intro: 'Société fictive « Atelier Nordik » (PME de 80 personnes, périmètre ISMS : informatique et production). Vous auditez trois zones. Pour chacune : sélectionnez les preuves utiles dans le dossier, classez la situation, puis rédigez vous-même le constat. Si une zone est conforme, ne rédigez aucun constat : en inventer un est une faute d’audit.',
  evidenceTitle: 'Dossier de preuves', pick: 'Preuves retenues',
  evidence: {
    E1: 'Procédure PR-07 « Départs » : les accès d’une personne qui part sont retirés sous 24 heures.',
    E2: 'Extrait du registre des comptes : 15 départs sur l’année ; 3 comptes retirés après 9, 11 et 14 jours.',
    E3: 'Entretien avec le responsable SI : les RH signalent les départs par courriel, sans ticket de suivi.',
    E4: 'Politique de sauvegarde : sauvegarde quotidienne et test de restauration tous les six mois.',
    E5: 'Journal de sauvegarde : 365 sauvegardes quotidiennes réussies sur les 12 derniers mois.',
    E6: 'Constat sur site : aucun compte rendu de test de restauration depuis 18 mois.',
    E7: 'Procès-verbal de la revue de direction du 12 mars : entrées de l’audit, des incidents et des risques, décisions consignées.',
    E8: 'Plan d’actions suivi : 4 actions sur 5 clôturées dans les délais.',
    E9: 'Plaquette commerciale de l’entreprise (présentation des offres).',
    E10: 'Charte graphique du site web.',
  } as Record<string, string>,
  areas: { access: 'Zone 1 : retrait des accès des personnes qui partent', backup: 'Zone 2 : sauvegardes et restauration', review: 'Zone 3 : revue de direction' } as Record<string, string>,
  classification: 'Classement', choose: '— choisir —',
  classes: { conform: 'Conforme', observation: 'Piste d’amélioration', minor: 'Non-conformité mineure', major: 'Non-conformité majeure' } as Record<Classification, string>,
  fields: { criterion: 'Critère (exigence ou procédure de référence)', evidence: 'Preuve (fait vérifiable)', gap: 'Écart constaté', risk: 'Risque ou conséquence', cause: 'Cause probable', action: 'Action corrective proposée' } as Record<keyof FindingText, string>,
  conformNote: 'Si vous classez cette zone « Conforme », laissez les champs vides.',
  evaluate: 'Évaluer mon audit', reset: 'Recommencer',
  score: (g: number, m: number) => `Score : ${g}/${m}. Barème objectif : preuves, classement et structure du constat. La qualité de la rédaction se juge avec le constat modèle ci-dessous.`,
  rubric: { evidence: 'Preuves sélectionnées (pertinentes, sans parasites)', classification: 'Classement du constat', complete: 'Critère, preuve, écart et risque renseignés', anchored: 'Constat ancré dans un fait du dossier', action: 'Cause et action corrective renseignées', 'no-invention': 'Aucun constat inventé sur une zone conforme' } as Record<string, string>,
  modelTitle: 'Constat modèle (à comparer au vôtre)',
  models: {
    access: 'Critère : PR-07 impose le retrait des accès sous 24 heures. Preuve : registre des comptes, 3 départs sur 15 avec retrait après 9, 11 et 14 jours (E2). Écart : 20 % des départs de l’échantillon dépassent le délai. Risque : accès d’une personne partie, donc accès non autorisé. Cause : signalement RH par courriel sans suivi (E3). Action : créer un ticket de départ obligatoire et un contrôle mensuel du registre. Classement : mineure (écart ponctuel, procédure existante et globalement appliquée).',
    backup: 'Critère : la politique impose un test de restauration tous les six mois (E4). Preuve : aucun compte rendu depuis 18 mois (E6), alors que les sauvegardes elles-mêmes sont réussies (E5). Écart : la capacité à restaurer n’est pas démontrée depuis trois cycles. Risque : indisponibilité prolongée ou perte de données lors d’un incident. Cause : test non planifié ni attribué. Action : planifier et exécuter un test, nommer un responsable, tracer les résultats. Classement : majeure (exigence centrale non appliquée de façon répétée).',
    review: 'Aucun constat à rédiger : le procès-verbal consigne entrées et décisions (E7) et le suivi des actions est tenu (E8). Classement : conforme.',
  } as Record<string, string>,
};
const en: typeof fr = {
  intro: 'Fictional company “Atelier Nordik” (80-person SME, ISMS scope: IT and production). You audit three areas. For each: select the useful evidence from the file, classify the situation, then write the finding yourself. If an area is conforming, write no finding: inventing one is an audit fault.',
  evidenceTitle: 'Evidence file', pick: 'Evidence retained',
  evidence: {
    E1: 'Procedure PR-07 “Leavers”: a leaver’s access is removed within 24 hours.',
    E2: 'Account register extract: 15 leavers during the year; 3 accounts removed after 9, 11 and 14 days.',
    E3: 'Interview with the IT manager: HR reports leavers by email, with no tracking ticket.',
    E4: 'Backup policy: daily backup and a restoration test every six months.',
    E5: 'Backup log: 365 successful daily backups over the last 12 months.',
    E6: 'On-site observation: no restoration test report for 18 months.',
    E7: 'Minutes of the management review of 12 March: audit, incident and risk inputs, decisions recorded.',
    E8: 'Action plan tracker: 4 actions out of 5 closed on time.',
    E9: 'Company sales brochure (presentation of offers).',
    E10: 'Website graphic charter.',
  },
  areas: { access: 'Area 1: removal of leavers’ access', backup: 'Area 2: backups and restoration', review: 'Area 3: management review' },
  classification: 'Classification', choose: '— choose —',
  classes: { conform: 'Conforming', observation: 'Improvement opportunity', minor: 'Minor nonconformity', major: 'Major nonconformity' },
  fields: { criterion: 'Criterion (requirement or reference procedure)', evidence: 'Evidence (verifiable fact)', gap: 'Gap found', risk: 'Risk or consequence', cause: 'Probable cause', action: 'Proposed corrective action' },
  conformNote: 'If you classify this area “Conforming”, leave the fields empty.',
  evaluate: 'Evaluate my audit', reset: 'Start over',
  score: (g, m) => `Score: ${g}/${m}. Objective rubric: evidence, classification and finding structure. The quality of the writing is judged against the model finding below.`,
  rubric: { evidence: 'Evidence selected (relevant, no noise)', classification: 'Classification of the finding', complete: 'Criterion, evidence, gap and risk filled in', anchored: 'Finding anchored in a fact from the file', action: 'Cause and corrective action filled in', 'no-invention': 'No finding invented on a conforming area' },
  modelTitle: 'Model finding (compare with yours)',
  models: {
    access: 'Criterion: PR-07 requires access removal within 24 hours. Evidence: account register, 3 of 15 leavers removed after 9, 11 and 14 days (E2). Gap: 20% of the sampled leavers exceed the deadline. Risk: access by someone who left, i.e. unauthorized access. Cause: HR reporting by email with no tracking (E3). Action: create a mandatory leaver ticket and a monthly register check. Classification: minor (isolated gap, existing procedure broadly applied).',
    backup: 'Criterion: the policy requires a restoration test every six months (E4). Evidence: no report for 18 months (E6), although the backups themselves succeed (E5). Gap: the ability to restore has not been demonstrated for three cycles. Risk: prolonged unavailability or data loss during an incident. Cause: test neither planned nor assigned. Action: plan and run a test, name an owner, record the results. Classification: major (central requirement repeatedly not applied).',
    review: 'No finding to write: the minutes record inputs and decisions (E7) and action tracking is maintained (E8). Classification: conforming.',
  },
};
const TEXTS: LabTexts<typeof fr> = { fr, en };
const KEYS: (keyof FindingText)[] = ['criterion', 'evidence', 'gap', 'risk', 'cause', 'action'];
const blank = (): AreaAnswer => ({ evidence: [], text: { ...EMPTY_TEXT } });

export default function IsoAuditLab() {
  const T = useLabTexts(TEXTS);
  const [answers, setAnswers] = useState<Record<string, AreaAnswer>>({});
  const [done, setDone] = useState(false);
  const get = (id: string) => answers[id] ?? blank();
  const set = (id: string, p: Partial<AreaAnswer>) => { setAnswers((s) => ({ ...s, [id]: { ...(s[id] ?? blank()), ...p } })); setDone(false); };
  const res = done ? totals(answers) : null;

  return (
    <div className="lab-workspace">
      <p>{T.intro}</p>
      <section className="panel" aria-labelledby="iso-ev">
        <h3 id="iso-ev">{T.evidenceTitle}</h3>
        <ul>{EVIDENCE_IDS.map((e) => <li key={e}><strong>{e}</strong> : {T.evidence[e]}</li>)}</ul>
      </section>
      {AREAS.map((area) => {
        const a = get(area.id);
        return (
          <section key={area.id} className="panel" aria-labelledby={`iso-${area.id}`}>
            <h3 id={`iso-${area.id}`}>{T.areas[area.id]}</h3>
            <fieldset>
              <legend>{T.pick}</legend>
              {EVIDENCE_IDS.map((e) => (
                <label key={e} style={{ marginRight: '0.75rem' }}>
                  <input type="checkbox" checked={a.evidence.includes(e)}
                    onChange={(ev) => set(area.id, { evidence: ev.target.checked ? [...a.evidence, e] : a.evidence.filter((x) => x !== e) })} /> {e}
                </label>
              ))}
            </fieldset>
            <label>{T.classification}{' '}
              <select value={a.classification ?? ''} onChange={(ev) => set(area.id, { classification: (ev.target.value || undefined) as Classification | undefined })}>
                <option value="">{T.choose}</option>
                {CLASSIFICATIONS.map((c) => <option key={c} value={c}>{T.classes[c]}</option>)}
              </select>
            </label>
            <p className="muted">{T.conformNote}</p>
            {KEYS.map((k) => (
              <label key={k} style={{ display: 'block', marginTop: '0.5rem' }}>{T.fields[k]}
                <textarea rows={2} style={{ display: 'block', width: '100%' }} value={a.text[k]}
                  onChange={(ev) => set(area.id, { text: { ...a.text, [k]: ev.target.value } })} />
              </label>
            ))}
          </section>
        );
      })}
      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={() => setDone(true)}>{T.evaluate}</button>
        <button type="button" className="btn" onClick={() => { setAnswers({}); setDone(false); }}>{T.reset}</button>
      </div>
      {res && (
        <section className="panel" role="status" aria-labelledby="iso-res">
          <h3 id="iso-res">{T.score(Math.round(res.got * 10) / 10, res.max)}</h3>
          {AREAS.map((area) => (
            <div key={area.id}>
              <h4>{T.areas[area.id]}</h4>
              <ul>{(res.byArea[area.id] ?? []).map((i) => <li key={i.id}>{T.rubric[i.id]} : {Math.round(i.got * 10) / 10}/{i.max}</li>)}</ul>
            </div>
          ))}
          <h4>{T.modelTitle}</h4>
          {AREAS.map((area) => <p key={area.id}><strong>{T.areas[area.id]}</strong><br />{T.models[area.id]}</p>)}
        </section>
      )}
    </div>
  );
}
