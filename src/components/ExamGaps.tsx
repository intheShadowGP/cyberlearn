import { Link } from 'react-router-dom';
import { getCourse, getLabs } from '../content/registry';
import { useI18n } from '../i18n';
import { courseGaps } from '../lib/gaps';
import type { QuizScore } from '../lib/quiz';

/** Après un examen : les cours fragiles de ce sujet, avec leurs laboratoires liés. */
export function ExamGaps({ score, owners }: { score: QuizScore; owners: ReadonlyMap<string, string> }) {
  const { t, lang } = useI18n();
  const gaps = courseGaps(score, owners);
  if (!gaps.length) return null;
  const labs = getLabs(lang);
  return (
    <section className="panel" aria-labelledby="gaps-h">
      <h2 id="gaps-h">{t('exam.gaps.title')}</h2>
      <p className="muted">{t('exam.gaps.help')}</p>
      <ul>
        {gaps.map((g) => {
          const related = labs.filter((l) => l.relatedCourses.includes(g.courseId));
          return (
            <li key={g.courseId}>
              <Link to={`/cours/${g.courseId}`}>{getCourse(g.courseId, lang)?.title ?? g.courseId}</Link> —{' '}
              {t('exam.gaps.score', { ok: g.points, n: g.total })}
              {related.length > 0 && (
                <>
                  <br />
                  {t('exam.gaps.labs')}{' '}
                  {related.map((l, i) => (
                    <span key={l.id}>
                      {i > 0 && ' · '}
                      <Link to={`/laboratoires/${l.id}`}>{l.title}</Link>
                    </span>
                  ))}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
