import { useEffect, useState } from 'react';
import { subscribeXp, type XpEvent } from '../lib/xpPopup';
import { useI18n, formatNumber, type MsgKey } from '../i18n';

/**
 * Fenêtre d'XP affichée après une réussite. Non modale : elle est annoncée aux lecteurs d'écran
 * (région `status`) sans voler le focus, car la page de résultats place elle-même le focus sur le bilan.
 * Fermable au clavier : Échap, ou Tab jusqu'au bouton « Fermer ».
 */
export function XpPopup() {
  const { t, lang } = useI18n();
  const [ev, setEv] = useState<XpEvent | null>(null);

  useEffect(() => subscribeXp(setEv), []);

  useEffect(() => {
    if (!ev) return;
    const onKey = (k: KeyboardEvent) => {
      if (k.key === 'Escape') setEv(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [ev]);

  if (!ev) return null;
  const n = (v: number) => formatNumber(lang, v);
  return (
    <div className="xp-popup" role="status" aria-labelledby="xp-popup-title" data-testid="xp-popup">
      <h2 id="xp-popup-title" className="h3">{t(`xp.popup.title.${ev.kind}` as MsgKey)}</h2>
      <p className="xp-popup-gain" data-testid="xp-popup-gained">
        <span className="sr-only">{t('xp.popup.gained')} : </span>
        {t('xp.popup.gainedValue', { n: n(ev.gained) })}
      </p>
      {!ev.counted ? (
        <p className="muted" data-testid="xp-popup-note">{t('xp.popup.noRule')}</p>
      ) : ev.gained === 0 ? (
        <p className="muted" data-testid="xp-popup-note">{t('xp.popup.none')}</p>
      ) : null}
      <p>
        {t('xp.popup.rank')} : <strong data-testid="xp-popup-rank">{ev.rank}</strong> · {t('xp.popup.total', { xp: n(ev.total) })}
      </p>
      <p data-testid="xp-popup-missing">
        {ev.missing === null ? t('xp.popup.top') : t('xp.popup.missing', { n: n(ev.missing), rank: ev.nextRank ?? '' })}
      </p>
      <button type="button" className="btn btn-primary" onClick={() => setEv(null)}>{t('xp.popup.close')}</button>
    </div>
  );
}
