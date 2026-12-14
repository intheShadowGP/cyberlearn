import { useState } from 'react';
import { GAUGES, INJECTS, MESSAGE_CRITERIA, decisionPoints, gauges, scoreMessage, scoreRetex, totalScore, type Gauge, type Retex } from './crisis';
import { useLabTexts, type LabTexts } from '../i18n';

const fr = {
  intro: 'Scénario fictif : la société « Nordlog » (logistique, 300 personnes) découvre une attaque par rançongiciel un lundi matin. Vous pilotez la crise. Chaque inject demande une décision ; les jauges montrent les conséquences. Vous rédigez ensuite le message aux équipes et le retour d’expérience.',
  gauge: { continuity: 'Continuité d’activité', trust: 'Confiance des parties prenantes', compliance: 'Conformité et obligations' } as Record<Gauge, string>,
  injectTitle: (n: number, t: string) => `Inject ${n} · ${t}`,
  injects: {
    detect: { time: 'T+0 h', text: 'Des fichiers sont chiffrés sur plusieurs serveurs et une note de rançon apparaît. Que décidez-vous en premier ?' },
    cell: { time: 'T+1 h', text: 'La direction demande qui pilote. Comment organisez-vous la gestion de crise ?' },
    data: { time: 'T+3 h', text: 'Des journaux suggèrent une sortie de données clients avant le chiffrement. La preuve définitive n’est pas acquise. Que faites-vous ?' },
    ransom: { time: 'T+6 h', text: 'Les attaquants réclament un paiement sous 48 heures. Quelle position prenez-vous ?' },
    restart: { time: 'T+24 h', text: 'Les sauvegardes semblent intactes. Comment relancez-vous ?' },
  } as Record<string, { time: string; text: string }>,
  options: {
    isolate: 'Isoler les segments touchés, préserver les preuves (copies, journaux) et ne pas éteindre sans réfléchir',
    wipe: 'Tout éteindre et réinstaller immédiatement pour repartir propre',
    wait: 'Attendre de voir si l’incident s’étend avant d’agir',
    roles: 'Réunir une cellule de crise avec rôles, décideur nommé et points réguliers',
    'it-alone': 'Laisser l’informatique gérer seule, sans impliquer les métiers ni le juridique',
    everyone: 'Réunir tous les dirigeants sans rôles définis',
    assess: 'Lancer l’évaluation de la violation de données et préparer la notification dans le délai de 72 heures après la prise de connaissance',
    'wait-certainty': 'Attendre la certitude technique complète avant d’informer qui que ce soit',
    deny: 'Affirmer aux clients qu’aucune donnée n’a été touchée',
    'cell-decision': 'Ne rien décider seul : analyse en cellule avec juridique, assureur et autorités, aucun paiement décidé à chaud',
    'pay-now': 'Payer immédiatement pour récupérer les données au plus vite',
    'it-negotiates': 'Laisser l’informatique négocier discrètement avec les attaquants',
    prioritized: 'Éradiquer, puis restaurer par priorités depuis des sauvegardes vérifiées saines',
    'all-at-once': 'Tout restaurer d’un coup depuis la dernière sauvegarde',
    'no-check': 'Redémarrer les systèmes sans vérifier l’éradication',
  } as Record<string, string>,
  choose: '— choisir —',
  messageTitle: 'Message de crise aux équipes',
  messageHelp: 'Rédigez un message de 4 à 8 lignes : ce qui est établi, ce qui reste inconnu, les mesures prises, les consignes données et la prochaine communication.',
  retexTitle: 'Retour d’expérience (RETEX)',
  retex: { worked: 'Ce qui a bien fonctionné', failed: 'Ce qui a manqué ou échoué', actions: 'Actions d’amélioration (responsable et échéance)' } as Record<keyof Retex, string>,
  evaluate: 'Évaluer ma gestion de crise', reset: 'Recommencer',
  total: (g: number, m: number) => `Score : ${g}/${m}.`,
  decisions: (p: number) => `Décisions : ${p}/10 (2 points par bonne décision, 1 pour une décision partielle).`,
  msg: (g: number, m: number) => `Message de crise : ${g}/${m}.`,
  crit: { facts: 'Annonce les faits établis (incident détecté)', unknown: 'Dit clairement ce qui est encore inconnu', actions: 'Indique les mesures prises', consignes: 'Donne des consignes aux destinataires', next: 'Annonce la prochaine communication ou un contact' } as Record<string, string>,
  honest: 'Évite toute promesse non vérifiée (« aucune donnée n’a été volée »)',
  ok: 'oui', ko: 'non',
  rx: (g: number) => `RETEX : ${g}/3.`,
  learn: 'Pourquoi : ',
  whys: {
    isolate: 'Isoler limite la propagation tout en conservant les preuves nécessaires à l’enquête et à la remise en état.',
    roles: 'Une cellule structurée évite les décisions contradictoires et trace qui décide quoi.',
    assess: 'Le délai de notification court à partir de la prise de connaissance : on évalue sans attendre la certitude, et on complète ensuite.',
    'cell-decision': 'Payer ou non est une décision collective qui engage le juridique, l’assureur et les autorités ; elle ne se prend pas sous pression.',
    prioritized: 'Restaurer sans éradiquer expose à une réinfection ; on relance par priorités métier depuis des sauvegardes vérifiées.',
  } as Record<string, string>,
};
const en: typeof fr = {
  intro: 'Fictional scenario: the company “Nordlog” (logistics, 300 people) discovers a ransomware attack on a Monday morning. You run the crisis. Each inject requires a decision; the gauges show the consequences. You then write the message to staff and the lessons-learned review.',
  gauge: { continuity: 'Business continuity', trust: 'Stakeholder trust', compliance: 'Compliance and obligations' },
  injectTitle: (n, t) => `Inject ${n} · ${t}`,
  injects: {
    detect: { time: 'T+0 h', text: 'Files are encrypted on several servers and a ransom note appears. What do you decide first?' },
    cell: { time: 'T+1 h', text: 'Management asks who is in charge. How do you organize crisis management?' },
    data: { time: 'T+3 h', text: 'Logs suggest customer data left before the encryption. Definitive proof is not yet available. What do you do?' },
    ransom: { time: 'T+6 h', text: 'The attackers demand a payment within 48 hours. What position do you take?' },
    restart: { time: 'T+24 h', text: 'The backups seem intact. How do you restart?' },
  },
  options: {
    isolate: 'Isolate the affected segments, preserve evidence (copies, logs) and do not power off thoughtlessly',
    wipe: 'Shut everything down and reinstall immediately to start clean',
    wait: 'Wait to see whether the incident spreads before acting',
    roles: 'Convene a crisis cell with roles, a named decision-maker and regular checkpoints',
    'it-alone': 'Let IT handle it alone, without involving business or legal',
    everyone: 'Gather all executives without defined roles',
    assess: 'Start the personal data breach assessment and prepare notification within the 72-hour deadline after becoming aware',
    'wait-certainty': 'Wait for complete technical certainty before informing anyone',
    deny: 'Tell customers that no data was affected',
    'cell-decision': 'Decide nothing alone: cell analysis with legal, insurer and authorities, no payment decided in the heat of the moment',
    'pay-now': 'Pay immediately to recover the data as fast as possible',
    'it-negotiates': 'Let IT negotiate discreetly with the attackers',
    prioritized: 'Eradicate, then restore by priority from backups verified as clean',
    'all-at-once': 'Restore everything at once from the latest backup',
    'no-check': 'Restart systems without verifying eradication',
  },
  choose: '— choose —',
  messageTitle: 'Crisis message to staff',
  messageHelp: 'Write a 4 to 8 line message: what is established, what remains unknown, measures taken, instructions given and the next communication.',
  retexTitle: 'Lessons learned (RETEX)',
  retex: { worked: 'What worked well', failed: 'What was missing or failed', actions: 'Improvement actions (owner and deadline)' },
  evaluate: 'Evaluate my crisis management', reset: 'Start over',
  total: (g, m) => `Score: ${g}/${m}.`,
  decisions: (p) => `Decisions: ${p}/10 (2 points per good decision, 1 for a partial one).`,
  msg: (g, m) => `Crisis message: ${g}/${m}.`,
  crit: { facts: 'States the established facts (incident detected)', unknown: 'Clearly says what is still unknown', actions: 'Indicates measures taken', consignes: 'Gives instructions to recipients', next: 'Announces the next communication or a contact' },
  honest: 'Avoids any unverified promise (“no data was stolen”)',
  ok: 'yes', ko: 'no',
  rx: (g) => `RETEX: ${g}/3.`,
  learn: 'Why: ',
  whys: {
    isolate: 'Isolating limits spread while keeping the evidence needed for the investigation and recovery.',
    roles: 'A structured cell avoids contradictory decisions and records who decides what.',
    assess: 'The notification clock starts at awareness: assess without waiting for certainty, then complete.',
    'cell-decision': 'Paying or not is a collective decision involving legal, insurer and authorities; it is not made under pressure.',
    prioritized: 'Restoring without eradicating exposes you to reinfection; restart by business priority from verified backups.',
  },
};
const TEXTS: LabTexts<typeof fr> = { fr, en };
const BLANK: Retex = { worked: '', failed: '', actions: '' };

export default function CrisisSimulationLab() {
  const T = useLabTexts(TEXTS);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [retex, setRetex] = useState<Retex>(BLANK);
  const [done, setDone] = useState(false);
  const g = gauges(choices);
  const msg = scoreMessage(message);
  const tot = totalScore(choices, message, retex);

  return (
    <div className="lab-workspace">
      <p>{T.intro}</p>
      <section className="panel" aria-label="gauges">
        {GAUGES.map((k) => (
          <p key={k}><label htmlFor={`cr-g-${k}`}>{T.gauge[k]} : {g[k]}/100</label>{' '}
            <meter id={`cr-g-${k}`} min={0} max={100} value={g[k]} /></p>
        ))}
      </section>
      {INJECTS.map((inj, i) => {
        const txt = T.injects[inj.id] ?? { time: '', text: '' };
        const chosen = choices[inj.id];
        const best = inj.options.find((o) => o.points === 2)!.id;
        return (
          <section key={inj.id} className="panel" aria-labelledby={`cr-${inj.id}`}>
            <h3 id={`cr-${inj.id}`}>{T.injectTitle(i + 1, txt.time)}</h3>
            <p>{txt.text}</p>
            <select aria-labelledby={`cr-${inj.id}`} value={chosen ?? ''} onChange={(e) => { setChoices((s) => ({ ...s, [inj.id]: e.target.value })); setDone(false); }}>
              <option value="">{T.choose}</option>
              {inj.options.map((o) => <option key={o.id} value={o.id}>{T.options[o.id]}</option>)}
            </select>
            {done && chosen && <p role="status">{T.learn}{T.whys[best]}</p>}
          </section>
        );
      })}
      <section className="panel" aria-labelledby="cr-msg">
        <h3 id="cr-msg">{T.messageTitle}</h3>
        <p className="muted">{T.messageHelp}</p>
        <textarea rows={6} style={{ width: '100%' }} aria-labelledby="cr-msg" value={message} onChange={(e) => { setMessage(e.target.value); setDone(false); }} />
      </section>
      <section className="panel" aria-labelledby="cr-rx">
        <h3 id="cr-rx">{T.retexTitle}</h3>
        {(Object.keys(T.retex) as (keyof Retex)[]).map((k) => (
          <label key={k} style={{ display: 'block', marginTop: '0.5rem' }}>{T.retex[k]}
            <textarea rows={2} style={{ display: 'block', width: '100%' }} value={retex[k]} onChange={(e) => { setRetex({ ...retex, [k]: e.target.value }); setDone(false); }} />
          </label>
        ))}
      </section>
      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={() => setDone(true)}>{T.evaluate}</button>
        <button type="button" className="btn" onClick={() => { setChoices({}); setMessage(''); setRetex(BLANK); setDone(false); }}>{T.reset}</button>
      </div>
      {done && (
        <section className="panel" role="status" aria-labelledby="cr-res">
          <h3 id="cr-res">{T.total(tot.got, tot.max)}</h3>
          <p>{T.decisions(decisionPoints(choices))}</p>
          <p>{T.msg(msg.got, msg.max)}</p>
          <ul>
            {MESSAGE_CRITERIA.map((c) => <li key={c.id}>{T.crit[c.id]} : {msg.passed[c.id] ? T.ok : T.ko}</li>)}
            <li>{T.honest} : {msg.honest ? T.ok : T.ko}</li>
          </ul>
          <p>{T.rx(scoreRetex(retex).got)}</p>
        </section>
      )}
    </div>
  );
}
