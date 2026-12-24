import { useState } from 'react';
import { loadScenarioCorrections, type MissionBrief } from '../content/scenarios';
import type { Block } from '../content/types';
import { useI18n } from '../i18n';
import { Blocks } from './Blocks';
import { Inline } from './Inline';

/**
 * Partie rédigée d'une mission : contraintes, livrables, saisie libre (non enregistrée)
 * et grille d'auto-évaluation. Rien ici n'est noté automatiquement.
 */
export function MissionWork({ id, mission }: { id: string; mission: MissionBrief }) {
  const { t, lang } = useI18n();
  const [draft, setDraft] = useState('');
  const [checked, setChecked] = useState<boolean[]>(() => mission.rubric.map(() => false));
  const [model, setModel] = useState<Block[] | null>(null);
  const [modelError, setModelError] = useState(false);
  const total = mission.rubric.reduce((n, r, i) => n + (checked[i] ? r.points : 0), 0);

  const download = () => {
    const url = URL.createObjectURL(new Blob([draft + '\n'], { type: 'text/plain;charset=utf-8' }));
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
      <textarea id="mis-draft" className="input" rows={12} maxLength={20000} value={draft} onChange={(e) => setDraft(e.target.value)} />
      <p className="muted">{t('mis.notSaved')}</p>
      <button type="button" className="btn" onClick={download} disabled={!draft.trim()}>{t('mis.download')}</button>
      <h3>{t('mis.rubric')}</h3>
      <p className="muted">{t('mis.rubric.help')}</p>
      {mission.rubric.map((r, i) => (
        <label key={r.criterion} className="check">
          <input type="checkbox" checked={checked[i] ?? false} onChange={(e) => setChecked((v) => v.map((x, j) => (j === i ? e.target.checked : x)))} />
          <span><Inline text={r.criterion} /> ({t('mis.points', { n: r.points })})</span>
        </label>
      ))}
      <p role="status"><strong>{t('mis.total', { n: total })}</strong></p>
      {model ? (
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
