import { Link } from 'react-router-dom';
import { formatPoints } from '../core/ai-lab';
import { AI_LABS } from '../data/ai-lab/labs';
import { LevelBadge } from '../components/Badges';
import { deleteAll, statusOf, bestScoreCenti } from '../lib/aiLab';
import { useSnapshot } from '../lib/useSnapshot';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n, LOCALE, type MsgKey } from '../i18n';

export const STATUS_BADGE: Record<string, string> = {
  'not-started': 'badge badge-muted',
  'in-progress': 'badge badge-warn',
  submitted: 'badge badge-warn',
  'to-improve': 'badge badge-warn',
  validated: 'badge badge-ok',
};

export default function AiLabPage() {
  const { t, lang } = useI18n();
  usePageTitle(t('ail.title'));
  const { data } = useSnapshot();
  const records = data.aiLab ?? [];

  const onDeleteAll = async () => {
    if (!window.confirm(t('ail.hub.deleteAllConfirm'))) return;
    await deleteAll();
  };

  return (
    <div className="ail-page">
      <h1>{t('ail.title')}</h1>
      <p className="lead">{t('ail.lead')}</p>

      <div className="ail-notes">
        <section className="panel" aria-labelledby="ail-method-h">
          <h2 id="ail-method-h" className="h4">{t('ail.method.title')}</h2>
          <p>{t('ail.method.body')}</p>
        </section>
        <section className="panel" aria-labelledby="ail-priv-h">
          <h2 id="ail-priv-h" className="h4">{t('ail.privacy.title')}</h2>
          <p>{t('ail.privacy.body')}</p>
        </section>
      </div>

      <h2 className="h3">{t('ail.hub.labs')}</h2>
      <ul className="card-grid">
        {AI_LABS.map((lab) => {
          const rec = records.find((r) => r.labId === lab.id);
          const st = statusOf(rec);
          const best = bestScoreCenti(rec);
          return (
            <li key={lab.id}>
              <article className="card" data-testid={`ail-card-${lab.id}`}>
                <h3 className="h3">
                  <Link to={`/ai-lab/${lab.id}`} className="card-link">{lab.title[lang]}</Link>
                </h3>
                <p className="muted">{lab.summary[lang]}</p>
                <div className="card-foot">
                  <LevelBadge level={lab.level} />
                  <span className="muted">{t('ail.minutes', { n: lab.durationMin })}</span>
                  <span className={STATUS_BADGE[st]} data-testid={`ail-status-${lab.id}`}>{t(`ail.status.${st}` as MsgKey)}</span>
                </div>
                {best !== null && <p className="muted small">{t('ail.hub.best', { score: formatPoints(best, LOCALE[lang]) })} · {t('ail.hub.attempts', { n: rec?.submissions.length ?? 0 })}</p>}
              </article>
            </li>
          );
        })}
      </ul>

      <div className="ail-actions">
        <Link className="btn" to="/ai-lab/references">{t('ail.refs.link')}</Link>
        <button type="button" className="btn" disabled={records.length === 0} onClick={() => void onDeleteAll()}>{t('ail.hub.deleteAll')}</button>
      </div>
    </div>
  );
}
