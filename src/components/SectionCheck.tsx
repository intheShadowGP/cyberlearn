import { useId, useState } from 'react';
import type { Answer, Correction, Question } from '../content/types';
import { emptyAnswer, gradeQuestion, isAnswered, shuffle } from '../lib/quiz';
import { useI18n, type MsgKey } from '../i18n';
import { Inline } from './Inline';

interface Props {
  questions: Question[];
  /** Chargé au premier « Vérifier » : aucune réponse n'est présente avant. */
  loadCorrections: () => Promise<Record<string, Correction>>;
}

/** Point de contrôle d'une section : correction immédiate, sans note ni enregistrement. */
export function SectionCheck({ questions, loadCorrections }: Props) {
  const { t, tp } = useI18n();
  const [open, setOpen] = useState(false);
  const panel = useId();
  return (
    <div className="checkpoint">
      <button type="button" className="btn btn-small" aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
        {open ? t('ux.check.close') : tp('ux.check.open', questions.length)}
      </button>
      {/* Masqué plutôt que démonté : refermer ne perd pas les réponses. */}
      <div id={panel} hidden={!open}>
        {open && <p className="muted">{t('ux.check.hint')}</p>}
        {questions.map((q) => (
          <CheckItem key={q.id} q={q} visible={open} loadCorrections={loadCorrections} />
        ))}
      </div>
    </div>
  );
}

function CheckItem({ q, visible, loadCorrections }: { q: Question; visible: boolean; loadCorrections: Props['loadCorrections'] }) {
  const { t } = useI18n();
  const name = useId();
  const [started, setStarted] = useState(false);
  const [options] = useState(() => (q.type === 'single' || q.type === 'multi' ? shuffle(q.options) : []));
  const [answer, setAnswer] = useState<Answer>(() => emptyAnswer(q));
  const [c, setC] = useState<Correction | null>(null);
  const [error, setError] = useState(false);
  // Aucun champ dans le DOM tant que le point de contrôle n'a pas été ouvert.
  if (visible && !started) setStarted(true);
  if (!started) return null;

  const verdict = c ? gradeQuestion(q, answer, c).verdict : null;

  async function check() {
    setError(false);
    try {
      const all = await loadCorrections();
      const found = all[q.id];
      if (!found) throw new Error();
      setC(found);
    } catch {
      setError(true);
    }
  }

  const row = (key: string, checked: boolean, good: boolean, type: 'radio' | 'checkbox', label: string, onPick: (on: boolean) => void, why?: string) => (
    <label key={key} className={`option ${c ? (good ? 'opt-good' : checked ? 'opt-bad' : '') : ''}`}>
      <input type={type} name={name} checked={checked} disabled={!!c} onChange={(e) => onPick(e.target.checked)} />
      <span>
        <Inline text={label} />
      </span>
      {c && good && <span className="opt-flag">{t('quiz.goodFlag')}</span>}
      {c && why && checked && !good && (
        <span className="opt-why">
          <Inline text={why} />
        </span>
      )}
    </label>
  );

  return (
    <fieldset className="check-item">
      <legend>
        <Inline text={q.prompt} />
        {q.type === 'multi' && <span className="muted"> — {t('quiz.type.multi' as MsgKey)}</span>}
      </legend>
      {q.context && (
        <pre className="q-context" tabIndex={0}>
          <code data-lang={q.context.lang}>{q.context.code}</code>
        </pre>
      )}
      <div className="options">
        {answer.type === 'single' &&
          options.map((o) =>
            row(o.id, answer.value === o.id, c?.type === 'single' && c.correct === o.id, 'radio', o.text, () => setAnswer({ type: 'single', value: o.id }), c?.type === 'single' ? c.whyWrong?.[o.id] : undefined),
          )}
        {answer.type === 'multi' &&
          options.map((o) =>
            row(o.id, answer.value.includes(o.id), c?.type === 'multi' && c.correct.includes(o.id), 'checkbox', o.text, (on) => setAnswer({ type: 'multi', value: on ? [...answer.value, o.id] : answer.value.filter((x) => x !== o.id) }), c?.type === 'multi' ? c.whyWrong?.[o.id] : undefined),
          )}
        {answer.type === 'truefalse' &&
          [true, false].map((v) =>
            row(String(v), answer.value === v, c?.type === 'truefalse' && c.correct === v, 'radio', v ? t('quiz.true') : t('quiz.false'), () => setAnswer({ type: 'truefalse', value: v })),
          )}
      </div>
      <div aria-live="polite">
        {c && (
          <div className="check-feedback">
            <p className={`verdict v-${verdict}`}>{t(`quiz.verdict.${verdict}` as MsgKey)}</p>
            <p>
              <Inline text={c.explanation} />
            </p>
          </div>
        )}
      </div>
      {error && (
        <p role="alert" className="error">
          {t('quiz.loadError')}
        </p>
      )}
      {c ? (
        <button type="button" className="btn btn-small" onClick={() => { setC(null); setAnswer(emptyAnswer(q)); }}>
          {t('ux.check.retry')}
        </button>
      ) : (
        <button type="button" className="btn btn-small" disabled={!isAnswered(answer)} onClick={() => void check()}>
          {t('ux.check.verify')}
        </button>
      )}
    </fieldset>
  );
}
