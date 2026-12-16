import { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LevelBadge } from '../components/Badges';
import { DocEditor } from '../components/ai-lab/DocEditor';
import { HistoryPanel } from '../components/ai-lab/HistoryPanel';
import { ReportView } from '../components/ai-lab/ReportView';
import { AI_LAB_BY_ID } from '../data/ai-lab/labs';
import { rubricForLab } from '../data/ai-lab/rubrics';
import { REFERENCE_BY_ID } from '../data/ai-lab/references';
import { saveDraft, statusOf, submit } from '../lib/aiLab';
import { useSnapshot } from '../lib/useSnapshot';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n, LOCALE, type MsgKey } from '../i18n';
import { formatPoints } from '../core/ai-lab';
import { STATUS_BADGE } from './AiLabPage';
import NotFoundPage from './NotFoundPage';
import { announceXp } from '../lib/xpPopup';

type Tab = 'mission' | 'editor' | 'report' | 'history';
const TABS: Tab[] = ['mission', 'editor', 'report', 'history'];

export default function AiLabWorkspacePage() {
  const { id = '' } = useParams();
  const lab = AI_LAB_BY_ID.get(id);
  if (!lab) return <NotFoundPage />;
  return <Gate labId={id} />;
}

/** Le brouillon n'est lu qu'une fois les données chargées : l'éditeur est ensuite la source de vérité. */
function Gate({ labId }: { labId: string }) {
  const { t } = useI18n();
  const { data, ready } = useSnapshot();
  if (!ready) return <p className="loading" role="status">{t('app.loading')}</p>;
  return <Workspace labId={labId} initialDraft={(data.aiLab ?? []).find((r) => r.labId === labId)?.draft ?? ''} />;
}

function Workspace({ labId, initialDraft }: { labId: string; initialDraft: string }) {
  const { t, lang } = useI18n();
  const lab = AI_LAB_BY_ID.get(labId)!;
  const rubric = rubricForLab(labId)!;
  usePageTitle(lab.title[lang]);
  const { data } = useSnapshot();
  const record = (data.aiLab ?? []).find((r) => r.labId === labId);
  const [tab, setTab] = useState<Tab>('mission');
  const [selected, setSelected] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);
  const [notice, setNotice] = useState('');
  const [injected, setInjected] = useState<{ text: string; n: number } | null>(null);

  const subs = record?.submissions ?? [];
  const shown = subs.find((s) => s.id === selected) ?? subs[subs.length - 1];
  const st = statusOf(record);
  const label = useMemo(() => (id: string) => REFERENCE_BY_ID.get(id)?.title[lang] ?? id, [lang]);

  const onSubmit = async (text: string) => {
    setSubmitting(true);
    setNotice('');
    try {
      const s = await submit(labId, text, rubric);
      if (s.report.status === 'validated') void announceXp('ailab', 0);
      setSelected(s.id);
      setTab('report');
      setNotice(t('ail.editor.submitted', { score: formatPoints(s.report.scoreCenti, LOCALE[lang]) }));
    } catch (e) {
      setNotice(t('ail.editor.submitError', { msg: e instanceof Error ? e.message : String(e) }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ail-page">
      <p><Link to="/ai-lab">{t('ail.back')}</Link></p>
      <h1>{lab.title[lang]}</h1>
      <p className="card-foot">
        <LevelBadge level={lab.level} />
        <span className="muted">{t('ail.minutes', { n: lab.durationMin })}</span>
        <span className={STATUS_BADGE[st]} data-testid="ail-lab-status">{t(`ail.status.${st}` as MsgKey)}</span>
      </p>

      <div className="ail-tabs" role="group" aria-label={t('ail.tabs.aria')}>
        {TABS.map((k) => (
          <button key={k} type="button" className={`btn ${tab === k ? 'btn-primary' : ''}`} aria-pressed={tab === k} onClick={() => setTab(k)} data-testid={`ail-tab-${k}`}>
            {t(`ail.tab.${k}` as MsgKey)}
          </button>
        ))}
      </div>
      <p className="muted small" role="note">{t('ail.report.disclaimer.official')}</p>
      <p role="status" className="muted">{notice}</p>

      {tab === 'mission' && (
        <div>
          <p className="lead">{lab.mission[lang]}</p>
          <section className="panel"><h2 className="h4">{t('ail.mission.context')}</h2><p>{lab.context[lang]}</p></section>
          <section className="panel"><h2 className="h4">{t('ail.mission.objective')}</h2><p>{lab.objective[lang]}</p></section>
          <section className="panel">
            <h2 className="h4">{t('ail.mission.instructions')}</h2>
            <ul>{lab.instructions.map((x, i) => <li key={i}>{x[lang]}</li>)}</ul>
          </section>
          {lab.brief.map((b, i) => (
            <section key={i} className="panel">
              <h2 className="h4">{b.title[lang]}</h2>
              <ul>{b.items.map((x, j) => <li key={j}>{x[lang]}</li>)}</ul>
            </section>
          ))}
          <section className="panel"><h2 className="h4">{t('ail.mission.deliverable')}</h2><p>{lab.deliverable[lang]}</p></section>

          <h2 className="h3">{t('ail.mission.criteria')}</h2>
          <p className="muted">{t('ail.mission.criteriaLead', { n: rubric.threshold })}</p>
          <ul className="ail-criteria">
            {rubric.criteria.map((c) => (
              <li key={c.id} className="panel">
                <details>
                  <summary>
                    <strong>{c.name[lang]}</strong> <span className="muted">{t('ail.crit.weight', { n: c.weight })}</span>{' '}
                    {c.blocking && <span className="badge badge-warn">{t('ail.crit.blocking')}</span>}
                  </summary>
                  <p>{c.description[lang]}</p>
                  <p><strong>{t('ail.crit.expected')}</strong> : {c.elements.map((e) => e.label[lang]).join(', ')}</p>
                  <p className="muted small">{t('ail.crit.sources', { list: c.sources.map(label).join(' ; ') })}</p>
                </details>
              </li>
            ))}
          </ul>
          <p><button type="button" className="btn btn-primary" onClick={() => setTab('editor')}>{t('ail.mission.start')}</button></p>
        </div>
      )}

      {/* L'éditeur reste monté (masqué) pour conserver le texte et l'enregistrement automatique. */}
      <div hidden={tab !== 'editor'}>
          <DocEditor key={injected?.n ?? 0} labId={labId} initial={injected ? injected.text : initialDraft} onSubmit={onSubmit} submitting={submitting} cancelRef={cancelRef} />
      </div>

      {tab === 'report' && (shown
        ? <ReportView report={shown.report} rubric={rubric} at={shown.at} filename={`${labId}-${shown.id}`} />
        : <p className="muted">{t('ail.report.none')}</p>)}

      {tab === 'history' && (
        <HistoryPanel
          record={record}
          rubric={rubric}
          onView={(sid) => { setSelected(sid); setTab('report'); }}
          onRestore={(text) => { void saveDraft(labId, text); setInjected({ text, n: Date.now() }); setTab('editor'); }}
          beforeDeleteLab={() => cancelRef.current?.()}
          onDeletedLab={() => { setInjected({ text: '', n: Date.now() }); setSelected(null); }}
        />
      )}
    </div>
  );
}
