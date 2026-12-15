import { useId } from 'react';
import { formatPoints } from '../../core/ai-lab';
import type { Report, Rubric } from '../../core/ai-lab/types';
import { useI18n, LOCALE, type MsgKey } from '../../i18n';
import { downloadText } from './download';
import { critOf, recText, reportToMarkdown } from './reportText';
import { filterByContext, referenceOf } from '../../core/ai-lab/reference-engine';

const STATE_CLASS: Record<string, string> = {
  absent: 'badge badge-muted',
  mentioned: 'badge badge-warn',
  partial: 'badge badge-warn',
  developed: 'badge badge-warn',
  justified: 'badge badge-ok',
  contradictory: 'badge badge-danger',
  'na-justified': 'badge',
};

export function ReportView({ report, rubric, at, filename }: { report: Report; rubric: Rubric; at: number; filename: string }) {
  const { t, lang, date } = useI18n();
  const fmt = (c: number) => formatPoints(c, LOCALE[lang]);
  const headId = useId();
  const ok = report.status === 'validated';

  return (
    <section className="ail-report" aria-labelledby={headId}>
      <h2 id={headId} className="h3">{t('ail.report.score')}</h2>
      <div className="ail-score panel">
        <p className="ail-score-num" data-testid="ail-score">{t('ail.report.outOf', { score: fmt(report.scoreCenti) })}</p>
        <p>
          <span className={ok ? 'badge badge-ok' : 'badge badge-danger'} data-testid="ail-status">{t(`ail.report.status.${report.status}` as MsgKey)}</span>{' '}
          <span className="muted">{t('ail.report.threshold', { n: report.threshold })}</span>
        </p>
        {report.reasons.length > 0 && (
          <ul>{report.reasons.map((r) => <li key={r}>{t(`ail.report.reason.${r}` as MsgKey)}</li>)}</ul>
        )}
        {report.blockers.length > 0 && (
          <p>{t('ail.report.blockers', { list: report.blockers.map((id) => critOf(rubric, id)?.name[lang] ?? id).join(', ') })}</p>
        )}
        <p className="muted small">
          {t('ail.report.when', { date: date(at, true) })} · {t('ail.report.words', { n: report.words })}
        </p>
        <p className="muted small">{t('ail.report.hash', { h: report.documentHash })}</p>
        <p className="muted small">{t('ail.report.engine', { v: report.engineVersion, r: report.rubricVersion })}</p>
        {report.method === 'contextual' && (
          <p className="muted small">{t('ail.report.method', { ref: report.referentialVersion ?? '—', rules: (report.rulesApplied ?? []).join(', ') })}</p>
        )}
        {report.confidence && (
          <div data-testid="ail-confidence">
            <p><strong>{t('ail.report.confidence', { level: t(`ail.report.confidence.${report.confidence.level}` as MsgKey), n: report.confidence.score })}</strong></p>
            <p className="muted small">{t('ail.report.confidence.note')}</p>
            {report.confidence.reasons.length > 0 && <ul>{report.confidence.reasons.map((r) => <li key={r}>{t(`ail.report.confreason.${r}` as MsgKey)}</li>)}</ul>}
          </div>
        )}
      </div>
      <p className="ail-disclaimer panel" role="note" data-testid="ail-disclaimer">{t('ail.report.disclaimer.official')}</p>

      <h3 className="h4">{t('ail.report.integrity')}</h3>
      {report.integrity.stuffing || report.integrity.repetition || report.integrity.tooShort ? (
        <ul>
          {report.integrity.stuffing && <li>{t('ail.report.integrity.stuffing', { pct: report.integrity.nonSubstantivePct })}</li>}
          {report.integrity.repetition && <li>{t('ail.report.integrity.repetition')}</li>}
          {report.integrity.tooShort && <li>{t('ail.report.integrity.tooShort')}</li>}
        </ul>
      ) : <p className="muted">{t('ail.report.integrity.ok')}</p>}

      <h3 className="h4">{t('ail.report.criteria')}</h3>
      <ul className="ail-criteria">
        {report.criteria.map((cr) => {
          const c = critOf(rubric, cr.criterionId);
          if (!c) return null;
          return (
            <li key={cr.criterionId} className="panel" data-testid={`ail-crit-${cr.criterionId}`}>
              <details>
                <summary>
                  <strong>{c.name[lang]}</strong>{' '}
                  <span className={STATE_CLASS[cr.state]}>{t(`ail.report.state.${cr.state}` as MsgKey)}</span>{' '}
                  {c.blocking && <span className="badge badge-warn">{t('ail.crit.blocking')}</span>}{' '}
                  <span className="muted">{t('ail.report.points', { got: fmt(cr.pointsCenti), max: fmt(cr.maxCenti) })}</span>
                </summary>
                <p className="muted">{c.description[lang]}</p>
                {cr.coveredElements.length > 0 && (
                  <p><strong>{t('ail.report.covered')}</strong> : {cr.coveredElements.map((id) => c.elements.find((e) => e.id === id)?.label[lang] ?? id).join(', ')}</p>
                )}
                {cr.missingElements.length > 0 && (
                  <p><strong>{t('ail.report.missing')}</strong> : {cr.missingElements.map((id) => c.elements.find((e) => e.id === id)?.label[lang] ?? id).join(', ')}</p>
                )}
                {cr.qualityDetected.length > 0 && (
                  <p><strong>{t('ail.report.qualityOk')}</strong> : {cr.qualityDetected.map((q) => t(`ail.quality.${q}` as MsgKey)).join(', ')}</p>
                )}
                {cr.qualityMissing.length > 0 && (
                  <p><strong>{t('ail.report.qualityMissing')}</strong> : {cr.qualityMissing.map((q) => t(`ail.quality.${q}` as MsgKey)).join(', ')}</p>
                )}
                <p>
                  <span className={cr.satisfied ? 'badge badge-ok' : 'badge badge-muted'}>{t(cr.satisfied ? 'ail.report.satisfied' : 'ail.report.notSatisfied')}</span>{' '}
                  {cr.grounding && <span className="muted small">{t(`ail.report.grounding.${cr.grounding}` as MsgKey)}</span>}
                </p>
                {cr.reasons && cr.reasons.length > 0 && (
                  <div data-testid={`ail-why-${cr.criterionId}`}>
                    <p><strong>{t('ail.report.why')}</strong></p>
                    <ul>{cr.reasons.map((r) => <li key={r}>{t(`ail.report.penalty.${r}` as MsgKey)}</li>)}</ul>
                  </div>
                )}
                <p><strong>{t('ail.report.evidence')}</strong></p>
                {cr.evidence.length === 0 ? <p className="muted">{t('ail.report.noEvidence')}</p> : (
                  <ul>
                    {cr.evidence.map((ev, i) => (
                      <li key={i}>
                        <blockquote className="ail-quote">{ev.quote}</blockquote>
                        <span className="muted small">
                          {c.elements.find((e) => e.id === ev.elementId)?.label[lang] ?? ev.elementId} · {t('ail.report.section', { s: ev.section || '—' })}
                          {ev.origin === 'scope' || ev.origin === 'global' ? ` · ${t(`ail.report.origin.${ev.origin}` as MsgKey)}` : ''}
                          {ev.line ? ` · ${ev.lineEnd && ev.lineEnd !== ev.line ? t('ail.report.locationRange', { a: ev.line, b: ev.lineEnd }) : t('ail.report.location', { a: ev.line })}` : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <Refs rubricId={rubric.id} criterionId={cr.criterionId} report={report} />
                <p className="muted small">{c.tip[lang]}</p>
              </details>
            </li>
          );
        })}
      </ul>

      <h3 className="h4">{t('ail.report.limits')}</h3>
      {!report.unanalysable || report.unanalysable.length === 0 ? <p className="muted">{t('ail.report.limits.none')}</p> : (
        <ul data-testid="ail-limits">{report.unanalysable.map((u) => <li key={u.code}>{t(`ail.report.unan.${u.code}` as MsgKey, { n: u.count })}</li>)}</ul>
      )}

      <h3 className="h4">{t('ail.report.violations')}</h3>
      {report.violations.length === 0 ? <p className="muted">{t('ail.report.noViolations')}</p> : (
        <ul data-testid="ail-violations">
          {report.violations.map((v, i) => (
            <li key={i}>
              <span className={v.severity === 'major' ? 'badge badge-danger' : 'badge badge-warn'}>{t(`ail.report.severity.${v.severity}` as MsgKey)}</span>{' '}
              {rubric.consistency.find((r) => r.id === v.ruleId)?.message[lang] ?? v.ruleId}
              {v.excerpts.map((x, j) => <blockquote key={j} className="ail-quote">{x}</blockquote>)}
            </li>
          ))}
        </ul>
      )}

      <h3 className="h4">{t('ail.report.recs')}</h3>
      {report.recommendations.length === 0 ? <p className="muted">{t('ail.report.noRecs')}</p> : (
        <ol>
          {report.recommendations.slice(0, 12).map((r, i) => (
            <li key={i}>
              {recText(r, rubric, lang, t)}{' '}
              {r.gainCenti > 0 && <span className="muted small">({t('ail.report.gain', { n: fmt(r.gainCenti) })})</span>}
            </li>
          ))}
        </ol>
      )}

      <div className="ail-actions">
        <button type="button" className="btn" onClick={() => downloadText(`${filename}-report.json`, JSON.stringify(report, null, 2), 'application/json;charset=utf-8')}>{t('ail.report.exportJson')}</button>
        <button type="button" className="btn" onClick={() => downloadText(`${filename}-report.md`, reportToMarkdown(report, rubric, lang, t, fmt), 'text/markdown;charset=utf-8')}>{t('ail.report.exportMd')}</button>
      </div>
      <p className="muted small">{t('ail.report.disclaimer.official')}</p>
      <p className="muted small">{t('ail.report.disclaimer')}</p>
    </section>
  );
}

/** Références mobilisées pour un critère : catégorie et statut de vérification affichés, exigences hors contexte exclues. */
function Refs({ rubricId, criterionId, report }: { rubricId: string; criterionId: string; report: Report }) {
  const { t, lang } = useI18n();
  const { applicable, excluded } = filterByContext(rubricId, criterionId, report.context);
  const name = (id: string) => referenceOf(id)?.title[lang] ?? id;
  if (!applicable.length && !excluded.length) return null;
  return (
    <div className="muted small">
      <p><strong>{t('ail.report.refsUsed')}</strong></p>
      <ul>
        {applicable.map((r) => (
          <li key={r.id}>
            {name(r.referenceId)} — {r.locator[lang]} ({t(`ail.report.cat.${r.category}` as MsgKey)}, {t(`ail.report.ver.${r.verification}` as MsgKey)})
          </li>
        ))}
      </ul>
      {excluded.length > 0 && <p>{t('ail.report.refsExcluded', { list: [...new Set(excluded.map((r) => name(r.referenceId)))].join(' ; ') })}</p>}
    </div>
  );
}
