import { useId, useState } from 'react';
import { compareReports, formatPoints } from '../../core/ai-lab';
import type { Rubric } from '../../core/ai-lab/types';
import { deleteLab, deleteSubmission, type AiLabRecord } from '../../lib/aiLab';
import { useI18n, LOCALE, type MsgKey } from '../../i18n';
import { critOf } from './reportText';

interface Props {
  record: AiLabRecord | undefined;
  rubric: Rubric;
  onView: (id: string) => void;
  onRestore: (text: string) => void;
  onDeletedLab: () => void;
  /** Appelé avant la suppression : le parent annule l'enregistrement différé du brouillon. */
  beforeDeleteLab?: () => void;
}

export function HistoryPanel({ record, rubric, onView, onRestore, onDeletedLab, beforeDeleteLab }: Props) {
  const { t, lang, date } = useI18n();
  const fmt = (c: number) => formatPoints(c, LOCALE[lang]);
  const subs = record?.submissions ?? [];
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [msg, setMsg] = useState('');
  const ids = { a: useId(), b: useId() };
  const sa = subs.find((s) => s.id === a) ?? subs[Math.max(0, subs.length - 2)];
  const sb = subs.find((s) => s.id === b) ?? subs[subs.length - 1];
  const cmp = subs.length >= 2 && sa && sb && sa.id !== sb.id ? compareReports(sa.report, sb.report) : null;
  const changed = cmp?.criteria.filter((c) => c.deltaCenti !== 0 || c.before !== c.after) ?? [];
  const names = (list: string[]) => list.map((id) => critOf(rubric, id)?.name[lang] ?? id).join(', ');
  const label = (s: (typeof subs)[number]) => t('ail.history.item', { date: date(s.at, true), score: fmt(s.report.scoreCenti) });

  const onDelete = async (id: string) => {
    if (!window.confirm(t('ail.history.deleteConfirm'))) return;
    await deleteSubmission(rubric.labId, id);
  };
  const onDeleteLab = async () => {
    if (!window.confirm(t('ail.history.deleteLabConfirm'))) return;
    beforeDeleteLab?.();
    await deleteLab(rubric.labId);
    setMsg(t('ail.history.deleted'));
    onDeletedLab();
  };

  return (
    <section aria-labelledby="ail-hist-h">
      <h2 id="ail-hist-h" className="h3">{t('ail.history.title')}</h2>
      <p className="muted">{t('ail.history.lead')}</p>
      {subs.length === 0 ? <p className="muted">{t('ail.history.empty')}</p> : (
        <ul className="ail-history" data-testid="ail-history">
          {[...subs].reverse().map((s) => (
            <li key={s.id} className="panel">
              <p>
                <strong>{label(s)}</strong>{' '}
                <span className={s.report.status === 'validated' ? 'badge badge-ok' : 'badge badge-warn'}>{t(`ail.report.status.${s.report.status}` as MsgKey)}</span>
              </p>
              <div className="ail-actions">
                <button type="button" className="btn btn-small" onClick={() => onView(s.id)}>{t('ail.history.view')}</button>
                <button type="button" className="btn btn-small" onClick={() => onRestore(s.text)}>{t('ail.history.restore')}</button>
                <button type="button" className="btn btn-small" onClick={() => void onDelete(s.id)}>{t('ail.history.delete')}</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h3 className="h4">{t('ail.history.compare')}</h3>
      {subs.length < 2 ? <p className="muted">{t('ail.history.compareNeed')}</p> : (
        <div data-testid="ail-compare">
          <div className="form-row">
            <div>
              <label htmlFor={ids.a}>{t('ail.history.from')}</label>
              <select id={ids.a} className="input" value={sa?.id ?? ''} onChange={(e) => setA(e.target.value)}>
                {subs.map((s) => <option key={s.id} value={s.id}>{label(s)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={ids.b}>{t('ail.history.to')}</label>
              <select id={ids.b} className="input" value={sb?.id ?? ''} onChange={(e) => setB(e.target.value)}>
                {subs.map((s) => <option key={s.id} value={s.id}>{label(s)}</option>)}
              </select>
            </div>
          </div>
          {cmp && (
            <div className="panel" role="status">
              <p><strong>{t('ail.history.scoreDelta', { d: `${cmp.scoreDeltaCenti > 0 ? '+' : ''}${fmt(cmp.scoreDeltaCenti)}` })}</strong></p>
              <p>{t('ail.history.statusChange', { a: t(`ail.report.status.${cmp.statusBefore}` as MsgKey), b: t(`ail.report.status.${cmp.statusAfter}` as MsgKey) })}</p>
              {cmp.blockersResolved.length > 0 && <p>{t('ail.history.resolved', { list: names(cmp.blockersResolved) })}</p>}
              {cmp.blockersAppeared.length > 0 && <p>{t('ail.history.appeared', { list: names(cmp.blockersAppeared) })}</p>}
              {cmp.violationsResolved.length > 0 && <p>{t('ail.history.violResolved', { n: cmp.violationsResolved.length })}</p>}
              {cmp.violationsAppeared.length > 0 && <p>{t('ail.history.violAppeared', { n: cmp.violationsAppeared.length })}</p>}
              <h4 className="h4">{t('ail.history.criteria')}</h4>
              {changed.length === 0 ? <p className="muted">{t('ail.history.noChange')}</p> : (
                <ul>
                  {changed.map((c) => (
                    <li key={c.criterionId}>
                      {critOf(rubric, c.criterionId)?.name[lang] ?? c.criterionId} : {t(`ail.report.state.${c.before}` as MsgKey)} → {t(`ail.report.state.${c.after}` as MsgKey)} ({c.deltaCenti > 0 ? '+' : ''}{fmt(c.deltaCenti)})
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      <div className="ail-actions">
        <button type="button" className="btn" onClick={() => void onDeleteLab()} disabled={!record}>{t('ail.history.deleteLab')}</button>
      </div>
      <p role="status" className="muted">{msg}</p>
    </section>
  );
}
