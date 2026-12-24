import { useState } from 'react';
import { loadScenarioCorrections, type MissionBrief } from '../content/scenarios';
import type { Block } from '../content/types';
import { useI18n } from '../i18n';
import { Blocks } from './Blocks';
import { Inline } from './Inline';

interface Draft {
  text: string;
  /** Rangs des critères cochés de la grille (indépendants de la langue). */
  checked: number[];
}

/**
 * Brouillons gardés en mémoire seulement (jamais écrits sur l'appareil) : ils survivent au
 * changement de langue, qui remonte toute l'application, et disparaissent au rechargement.
 */
const drafts = new Map<string, Draft>();

/**
 * Partie rédigée d'une mission : contraintes, livrables, saisie libre (non enregistrée)
 * et grille d'auto-évaluation. Rien ici n'est noté automatiquement.
 */
export function MissionWork({ id, mission, unlocked }: { id: string; mission: MissionBrief; unlocked: boolean }) {
  const { t, lang } = useI18n();
  const [draft, setDraft] = useState<Draft>(() => drafts.get(id) ?? { text: '', checked: [] });
  const { text, checked } = draft;
  const onDraft = (d: Draft) => {
    drafts.set(id, d);
    setDraft(d);
  };
  const [model, setModel] = useState<Block[] | null>(null);
  const [modelError, setModelError] = useState(false);
  const total = mission.rubric.reduce((n, r, i) => n + (checked.includes(i) ? r.points : 0), 0);

  const download = () => {
    const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const showModel = () => {
    setModelError(false);
    loadScenarioCorrections(id, lang)
      .then((c) => (c?.model ? setModel(c.model) : setModelError(true)))
      .catch(() => setModelError(true));
  };

  return (
    <section className="panel" aria-labelledby="mis-h">
      <h2 id="mis-h">{t('mis.brief')}</h2>
      <h3>{t('mis.constraints')}</h3>
      <ul>{mission.constraints.map((c) => <li key={c}><Inline text={c} /></li>)}</ul>
      <h3>{t('mis.deliverables')}</h3>
      <ol>{mission.deliverables.map((d) => <li key={d}><Inline text={d} /></li>)}</ol>
      <label htmlFor="mis-draft">{t('mis.draft')}</label>
      <textarea id="mis-draft" className="input" rows={12} maxLength={20000} value={text} onChange={(e) => onDraft({ ...draft, text: e.target.value })} />
      <p className="muted">{t('mis.notSaved')}</p>
      <button type="button" className="btn" onClick={download} disabled={!text.trim()}>{t('mis.download')}</button>
      <h3>{t('mis.rubric')}</h3>
      <p className="muted">{t('mis.rubric.help')}</p>
      {mission.rubric.map((r, i) => (
        <label key={r.criterion} className="check">
          <input type="checkbox" checked={checked.includes(i)} onChange={(e) => onDraft({ ...draft, checked: e.target.checked ? [...checked, i] : checked.filter((j) => j !== i) })} />
          <span><Inline text={r.criterion} /> ({t('mis.points', { n: r.points })})</span>
        </label>
      ))}
      <p role="status"><strong>{t('mis.total', { n: total })}</strong></p>
      {!unlocked ? (
        <p className="muted">{t('mis.modelLocked')}</p>
      ) : model ? (
        <>
          <h3>{t('mis.model')}</h3>
          <Blocks blocks={model} />
        </>
      ) : (
        <button type="button" className="btn" onClick={showModel}>{t('mis.showModel')}</button>
      )}
      {modelError && <p role="alert" className="error">{t('mis.modelError')}</p>}
    </section>
  );
}
