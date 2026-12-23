import { useId, useState } from 'react';
import { useLabTexts, type LabTexts } from '../labs/i18n';
import { filterLines } from './datasetFilter';

/** Pièce d'un dossier d'analyse : fichier fictif, identique dans les deux langues. */
export interface Artefact {
  name: string;
  title: { fr: string; en: string };
  text: string;
}

const fr = {
  filter: 'Filtrer les lignes',
  placeholder: 'mot, adresse, identifiant…',
  download: 'Télécharger',
  shown: 'ligne(s) affichée(s) sur',
  note: 'Données fictives, préenregistrées : aucun outil réel n’est exécuté.',
};
const en: typeof fr = {
  filter: 'Filter lines',
  placeholder: 'word, address, identifier…',
  download: 'Download',
  shown: 'line(s) shown out of',
  note: 'Fictitious, pre-recorded data: no real tool is run.',
};
const TEXTS: LabTexts<typeof fr> = { fr, en };

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function ArtefactPanel({ artefact }: { artefact: Artefact }) {
  const T = useLabTexts(TEXTS);
  const title = useLabTexts(artefact.title);
  const [query, setQuery] = useState('');
  const inputId = useId();
  const headingId = useId();
  const all = artefact.text.split('\n');
  const shown = filterLines(all, query);
  return (
    <section className="panel" aria-labelledby={headingId}>
      <h3 id={headingId}>{title} <code>{artefact.name}</code></h3>
      <label htmlFor={inputId}>{T.filter}</label>
      <input id={inputId} className="input" value={query} maxLength={80} placeholder={T.placeholder} onChange={(e) => setQuery(e.target.value)} />
      <p className="muted" role="status">{shown.length} {T.shown} {all.length}</p>
      <div className="code-block">
        <pre tabIndex={0} aria-label={artefact.name}><code>{shown.join('\n')}</code></pre>
      </div>
      <button type="button" className="btn btn-ghost" onClick={() => download(artefact.name, artefact.text)}>{T.download} {artefact.name}</button>
    </section>
  );
}

/** Espace de travail commun aux laboratoires d'analyse de dossier : lecture, filtrage et export des pièces. */
export function DatasetLab({ artefacts }: { artefacts: Artefact[] }) {
  const T = useLabTexts(TEXTS);
  return (
    <div className="lab-workspace">
      <p className="muted">{T.note}</p>
      {artefacts.map((a) => <ArtefactPanel key={a.name} artefact={a} />)}
    </div>
  );
}
