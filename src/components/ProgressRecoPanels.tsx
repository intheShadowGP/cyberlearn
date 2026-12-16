import { Link } from 'react-router-dom';
import { COURSES, getCourse } from '../content/registry';
import { CTF_DISCIPLINES } from '../content/ctf';
import { useSnapshot } from '../lib/useSnapshot';
import { usePrefs } from '../lib/prefs';
import { effectiveFreeMode } from '../lib/unlock';
import { recommendations } from '../lib/recommend';
import { ProgressBar } from './Badges';
import { useI18n } from '../i18n';

/**
 * Progression et recommandations, partagées par l'accueil et la page Formation.
 * Variante `ctf` : aucune épreuve CTF n'existe encore, la progression et les recommandations le disent honnêtement.
 */
export function ProgressRecoPanels({ variant = 'training', idPrefix = 'pr' }: { variant?: 'training' | 'ctf'; idPrefix?: string }) {
  const { t, tp, lang } = useI18n();
  const { data, ready } = useSnapshot();
  const prefs = usePrefs();
  const onboarding = data.profile[0]?.onboarding;

  if (variant === 'ctf') {
    return (
      <div className="grid-2">
        <section className="panel" aria-labelledby={`${idPrefix}-prog`}>
          <h2 id={`${idPrefix}-prog`}>{t('ctf.progress.title')}</h2>
          <p>{t('ctf.progress.none', { n: CTF_DISCIPLINES.length })}</p>
          <ProgressBar value={0} max={CTF_DISCIPLINES.length} label={t('ctf.progress.bar')} />
        </section>
        <section className="panel" aria-labelledby={`${idPrefix}-reco`}>
          <h2 id={`${idPrefix}-reco`}>{t('ctf.reco.title')}</h2>
          <p className="muted">{t('ctf.reco.none')}</p>
          <p><Link to="/ctf">{t('ctf.seeAll')}</Link></p>
        </section>
      </div>
    );
  }

  const validated = data.progress.filter((p) => p.status === 'validated').length;
  const lastId = data.meta.find((m) => m.key === 'lastCourse')?.value;
  const last = typeof lastId === 'string' ? getCourse(lastId, lang) : undefined;
  const lastProgress = last ? data.progress.find((p) => p.courseId === last.id) : undefined;
  const recos = recommendations(data, effectiveFreeMode(onboarding, prefs.freeMode));

  return (
    <div className="grid-2">
      <section className="panel" aria-labelledby={`${idPrefix}-prog`}>
        <h2 id={`${idPrefix}-prog`}>{t('home.progress.title')}</h2>
        {!ready ? (
          <p className="muted">{t('home.loading')}</p>
        ) : (
          <>
            <p>{tp('home.validated', validated, { total: COURSES.length })}</p>
            <ProgressBar value={validated} max={COURSES.length} label={t('home.validatedBar')} />
            {last && lastProgress && (
              <p className="muted">
                {t('home.last')} <Link to={`/cours/${last.id}`}>{last.title}</Link>
                {lastProgress.bestPercent != null && t('home.bestScore', { n: lastProgress.bestPercent })}.
              </p>
            )}
            <p>
              <Link to="/tableau-de-bord">{t('home.dashboardLink')}</Link>
            </p>
          </>
        )}
      </section>

      <section className="panel" aria-labelledby={`${idPrefix}-reco`}>
        <h2 id={`${idPrefix}-reco`}>{t('home.reco.title')}</h2>
        {recos.length === 0 ? (
          <p className="muted">{t('home.reco.none')}</p>
        ) : (
          <ul className="reco-list">
            {recos.map((r) => (
              <li key={r.course.id}>
                <Link to={`/cours/${r.course.id}`}>{r.course.title}</Link>
                <span className="muted">{r.reason}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
