import { Link } from 'react-router-dom';
import { getModules } from '../content/catalog';
import { COURSES, LABS, coursesOfModule } from '../content/registry';
import { useSnapshot } from '../lib/useSnapshot';
import { ProgressRecoPanels } from '../components/ProgressRecoPanels';
import { OnboardingWelcome } from '../components/Onboarding';
import { Logo } from '../components/Logo';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n } from '../i18n';

export function HomePage() {
  usePageTitle('');
  const { t, lang } = useI18n();
  const { data, ready } = useSnapshot();
  const onboarding = data.profile[0]?.onboarding;
  // Première connexion (ou utilisateur légataire sans onboarding) : écran de bienvenue.
  if (ready && !onboarding) return <OnboardingWelcome />;
  const modules = getModules(lang);
  const totalQuestions = COURSES.reduce((n, c) => n + c.questionCount, 0);

  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="eyebrow">{t('home.eyebrow')}</p>
          <h1 id="hero-title">{t('home.title')}</h1>
          <p className="lead">{t('home.lead')}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/formation">
              {t('home.start')}
            </Link>
            <Link className="btn" to="/ctf">
              {t('home.ctfBrowse')}
            </Link>
          </div>
          <ul className="stats" aria-label={t('home.stats.aria')}>
            <li><strong>{modules.length}</strong> {t('home.stats.disciplines')}</li>
            <li><strong>{COURSES.length}</strong> {t('home.stats.courses')}</li>
            <li><strong>{LABS.length}</strong> {t('home.stats.labs')}</li>
            <li><strong>{totalQuestions}</strong> {t('home.stats.questions')}</li>
          </ul>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Logo size={160} />
        </div>
      </section>

      <ProgressRecoPanels idPrefix="home" />

      <ProgressRecoPanels variant="ctf" idPrefix="home-ctf" />

      <section aria-labelledby="disc-title">
        <h2 id="disc-title">{t('home.disciplines')}</h2>
        <ul className="module-grid">
          {modules.map((m) => {
            const courses = coursesOfModule(m.id);
            const done = courses.filter((c) => data.progress.some((p) => p.courseId === c.id && p.status === 'validated')).length;
            return (
              <li key={m.id} className="card module-card">
                <span className="module-letter" aria-hidden="true">{m.id}</span>
                <h3>
                  <Link to={`/module/${m.id}`} className="card-link">{m.title}</Link>
                </h3>
                <p className="muted">{m.description}</p>
                <p className="card-foot muted">
                  {t('home.module.counts', { courses: courses.length, topics: m.topics.length })}
                  {courses.length > 0 && t('home.module.done', { done, courses: courses.length })}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
