import { Link } from 'react-router-dom';
import { COURSES, LABS, getCourse } from '../content/registry';
import { CTF_DISCIPLINES } from '../content/ctf';
import { useSnapshot } from '../lib/useSnapshot';
import { usePrefs } from '../lib/prefs';
import { effectiveFreeMode } from '../lib/unlock';
import { recommendations } from '../lib/recommend';
import { computeXp, rankOf } from '../lib/gamification';
import { ProgressBar } from './Badges';
import { useI18n, formatNumber } from '../i18n';

/** Progression de la formation (cours validés, dernier cours consulté). */
export function TrainingProgressPanel({ id }: { id: string }) {
  const { t, tp, lang } = useI18n();
  const { data, ready } = useSnapshot();
  const validated = data.progress.filter((p) => p.status === 'validated').length;
  const lastId = data.meta.find((m) => m.key === 'lastCourse')?.value;
  const last = typeof lastId === 'string' ? getCourse(lastId, lang) : undefined;
  const lastProgress = last ? data.progress.find((p) => p.courseId === last.id) : undefined;
  return (
    <section className="panel" aria-labelledby={id}>
      <h2 id={id}>{t('home.progress.title')}</h2>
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
  );
}

/** Recommandations de cours. */
export function TrainingRecoPanel({ id }: { id: string }) {
  const { t } = useI18n();
  const { data } = useSnapshot();
  const prefs = usePrefs();
  const recos = recommendations(data, effectiveFreeMode(data.profile[0]?.onboarding, prefs.freeMode));
  return (
    <section className="panel" aria-labelledby={id}>
      <h2 id={id}>{t('home.reco.title')}</h2>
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
  );
}

/** Progression CTF : aucune épreuve n'existe encore, on le dit honnêtement. */
export function CtfProgressPanel({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <section className="panel" aria-labelledby={id}>
      <h2 id={id}>{t('ctf.progress.title')}</h2>
      <p>{t('ctf.progress.none', { n: CTF_DISCIPLINES.length })}</p>
      <ProgressBar value={0} max={CTF_DISCIPLINES.length} label={t('ctf.progress.bar')} />
    </section>
  );
}

export function CtfRecoPanel({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <section className="panel" aria-labelledby={id}>
      <h2 id={id}>{t('ctf.reco.title')}</h2>
      <p className="muted">{t('ctf.reco.none')}</p>
      <p><Link to="/ctf">{t('ctf.seeAll')}</Link></p>
    </section>
  );
}

/**
 * Progression globale : cours validés + laboratoires réussis sur le total proposé, et rang d'XP.
 * Les CTF (aucune épreuve) n'entrent pas dans le décompte ; AI Lab et VM Lab non plus (pas d'XP).
 */
export function GlobalProgressPanel({ id }: { id: string }) {
  const { t, lang } = useI18n();
  const { data, ready } = useSnapshot();
  const courses = data.progress.filter((p) => p.status === 'validated' && COURSES.some((c) => c.id === p.courseId)).length;
  const labs = data.labProgress.filter((l) => l.status === 'completed' && LABS.some((x) => x.id === l.labId)).length;
  const done = courses + labs;
  const total = COURSES.length + LABS.length;
  const xp = computeXp(data).total;
  const r = rankOf(xp);
  return (
    <section className="panel" aria-labelledby={id} data-testid="global-progress">
      <h2 id={id}>{t('global.title')}</h2>
      {!ready ? (
        <p className="muted">{t('home.loading')}</p>
      ) : (
        <>
          <p>{t('global.summary', { done, total, pct: Math.round((done / total) * 100) })}</p>
          <ProgressBar value={done} max={total} label={t('global.bar')} />
          <p className="muted">{t('global.rank', { rank: r.name, xp: formatNumber(lang, xp) })}</p>
          <p className="muted small">{t('global.note')}</p>
        </>
      )}
    </section>
  );
}

/** Pages Formation et CTF : progression et recommandations de la rubrique. */
export function ProgressRecoPanels({ variant = 'training', idPrefix = 'pr' }: { variant?: 'training' | 'ctf'; idPrefix?: string }) {
  const Progress = variant === 'ctf' ? CtfProgressPanel : TrainingProgressPanel;
  const Reco = variant === 'ctf' ? CtfRecoPanel : TrainingRecoPanel;
  return (
    <div className="grid-2">
      <Progress id={`${idPrefix}-prog`} />
      <Reco id={`${idPrefix}-reco`} />
    </div>
  );
}

/** Accueil : une seule action évidente, reprendre le cours en cours ou commencer le prochain conseillé. */
export function NextStepPanel() {
  const { t, lang } = useI18n();
  const { data, ready } = useSnapshot();
  const prefs = usePrefs();
  if (!ready) return null;
  const started = [...data.progress].sort((a, b) => b.lastVisit - a.lastVisit).find((p) => p.status !== 'validated' && COURSES.some((c) => c.id === p.courseId));
  const reco = recommendations(data, effectiveFreeMode(data.profile[0]?.onboarding, prefs.freeMode), 1)[0];
  const course = started ? getCourse(started.courseId, lang) : reco?.course;
  if (!course) return null;
  return (
    <section className="panel next-step" aria-labelledby="next-h">
      <div>
        <p className="eyebrow">{t('ux.next.title')}</p>
        <h2 id="next-h" className="h3">{course.title}</h2>
        <p className="muted">{course.summary}</p>
      </div>
      <Link className="btn btn-primary" to={`/cours/${course.id}`}>{t(started ? 'ux.next.resume' : 'ux.next.start')}</Link>
    </section>
  );
}

/** Accueil : colonne de gauche = progression globale, puis formation et CTF ; colonne de droite = recommandations. */
export function HomeProgressSection() {
  return (
    <div className="grid-2 home-progress">
      <div className="stack">
        <GlobalProgressPanel id="home-global" />
        <TrainingProgressPanel id="home-prog" />
        <CtfProgressPanel id="home-ctf-prog" />
      </div>
      <div className="stack">
        <TrainingRecoPanel id="home-reco" />
        <CtfRecoPanel id="home-ctf-reco" />
      </div>
    </div>
  );
}
