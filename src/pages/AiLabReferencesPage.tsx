import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { REFERENCES } from '../data/ai-lab/references';
import { AI_LAB_IDS } from '../data/ai-lab/ids';
import { usePageTitle } from '../lib/usePageTitle';
import { useI18n, type MsgKey } from '../i18n';

const STATUS_CLASS = { verified: 'badge badge-ok', partial: 'badge badge-warn', unverified: 'badge badge-muted', obsolete: 'badge badge-muted', superseded: 'badge badge-muted', 'not-applicable': 'badge badge-muted' } as const;

export default function AiLabReferencesPage() {
  const { t, lang, date } = useI18n();
  usePageTitle(t('ail.refs.title'));
  const [lab, setLab] = useState('');
  const fid = useId();
  const list = REFERENCES.filter((r) => !lab || (r.labs as string[]).includes(lab));
  const count = (s: string) => REFERENCES.filter((r) => r.status === s).length;

  return (
    <div className="ail-page">
      <p><Link to="/ai-lab">{t('ail.back')}</Link></p>
      <h1>{t('ail.refs.title')}</h1>
      <p className="lead">{t('ail.refs.lead')}</p>
      <p data-testid="ail-refs-summary">{t('ail.refs.summary', { v: count('verified'), p: count('partial'), u: count('unverified'), o: count('superseded') + count('obsolete') })}</p>
      <div>
        <label htmlFor={fid}>{t('ail.refs.filter')}</label>
        <select id={fid} className="input" value={lab} onChange={(e) => setLab(e.target.value)}>
          <option value="">{t('ail.refs.all')}</option>
          {AI_LAB_IDS.map((id) => <option key={id} value={id}>{id}</option>)}
        </select>
      </div>
      <ul className="ail-refs" data-testid="ail-refs">
        {list.map((r) => (
          <li key={r.id} className="panel" id={r.id}>
            <h2 className="h4">{r.title[lang]}</h2>
            <p>
              <span className={STATUS_CLASS[r.status]}>{t(`ail.refs.status.${r.status}` as MsgKey)}</span>{' '}
              <span className="badge">{t(`ail.refs.nature.${r.nature}` as MsgKey)}</span>{' '}
              <span className="muted">{t('ail.refs.authority', { n: r.authority })} · {r.jurisdiction}</span>
            </p>
            <p className="muted small">
              {t('ail.refs.issuer')} : {r.issuer[lang]} · {t('ail.refs.version')} : {r.version[lang]} · {t('ail.refs.published', { d: r.publishedOn })} ·{' '}
              {r.lastVerifiedOn ? t('ail.refs.verified', { d: date(r.lastVerifiedOn) }) : t('ail.refs.neverVerified')}
            </p>
            <details>
              <summary>{t('ail.refs.requirements')}</summary>
              <ul>{r.requirements.map((q, i) => <li key={i}><em>{q.loc[lang]}</em> : {q[lang]}</li>)}</ul>
              <p><strong>{t('ail.refs.limits')}</strong> : {r.limits[lang]}</p>
              <p><strong>{t('ail.refs.check')}</strong> : {r.verification[lang]}</p>
            </details>
            <p><a href={r.url} target="_blank" rel="noopener noreferrer">{t('ail.refs.open')}</a></p>
          </li>
        ))}
      </ul>
    </div>
  );
}
