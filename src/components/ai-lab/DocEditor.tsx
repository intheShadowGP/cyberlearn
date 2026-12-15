import { useEffect, useId, useRef, useState } from 'react';
import { DocImportError, MAX_DOC_CHARS, countWordsOf, readImportFile } from '../../core/ai-lab/client';
import { saveDraft } from '../../lib/aiLab';
import { useI18n, type MsgKey } from '../../i18n';
import { DocPreview } from './DocPreview';
import { downloadText } from './download';

const AUTOSAVE_MS = 700;

type Save = 'idle' | 'saving' | 'saved' | 'error';

interface Props {
  labId: string;
  /** Texte initial (brouillon enregistré). */
  initial: string;
  onSubmit: (text: string) => Promise<void>;
  submitting: boolean;
  /** Permet au parent d'annuler l'enregistrement différé en attente (avant une suppression). */
  cancelRef?: { current: (() => void) | null };
}

/**
 * Éditeur de livrable : un simple champ texte (pas de contenu éditable ni de HTML), une barre d'outils
 * qui insère de la syntaxe Markdown, un aperçu construit en éléments React, l'enregistrement automatique
 * du brouillon et l'import contrôlé d'un fichier texte.
 */
export function DocEditor({ labId, initial, onSubmit, submitting, cancelRef }: Props) {
  const { t, date } = useI18n();
  const [text, setText] = useState(initial);
  const [save, setSave] = useState<Save>('idle');
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ids = { area: useId(), hint: useId(), file: useId(), live: useId() };
  const tooLong = text.length > MAX_DOC_CHARS;

  // Enregistrement automatique différé : planifié par le gestionnaire de changement, sans effet.
  const latest = useRef(initial);
  const change = (next: string) => {
    setText(next);
    latest.current = next;
    if (timer.current) clearTimeout(timer.current);
    if (next.length > MAX_DOC_CHARS) { timer.current = null; setSave('error'); return; }
    setSave('saving');
    timer.current = setTimeout(() => {
      timer.current = null;
      saveDraft(labId, next)
        .then((r) => { setSavedAt(r.draftAt); setSave('saved'); })
        .catch(() => setSave('error'));
    }, AUTOSAVE_MS);
  };

  useEffect(() => {
    if (!cancelRef) return undefined;
    cancelRef.current = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
    return () => { cancelRef.current = null; };
  }, [cancelRef]);

  // Enregistre sans attendre quand l'apprenant quitte la page ou change de document.
  useEffect(() => () => {
    if (timer.current) { clearTimeout(timer.current); if (latest.current.length <= MAX_DOC_CHARS) void saveDraft(labId, latest.current); }
  }, [labId]);

  const insert = (before: string, after = '', block = false) => {
    const el = areaRef.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;
    const sel = text.slice(start, end);
    const lead = block && start > 0 && text[start - 1] !== '\n' ? '\n' : '';
    const next = text.slice(0, start) + lead + before + sel + after + text.slice(end);
    change(next);
    requestAnimationFrame(() => {
      el?.focus();
      const pos = start + lead.length + before.length + sel.length;
      el?.setSelectionRange(pos, pos);
    });
  };

  const onFile = async (file: File | undefined) => {
    setError(null);
    setNote(null);
    if (!file) return;
    try {
      const r = await readImportFile(file);
      change(r.text);
      if (r.neutralized) setNote(t('ail.editor.neutralized', { n: r.neutralized }));
    } catch (e) {
      setError(t(`ail.editor.err.${e instanceof DocImportError ? e.code : 'binary'}` as MsgKey));
    }
  };

  const status =
    save === 'saving' ? t('ail.editor.saving')
    : save === 'saved' && savedAt ? t('ail.editor.saved', { time: date(savedAt, true) })
    : save === 'error' ? (tooLong ? t('ail.editor.tooLong', { max: MAX_DOC_CHARS }) : t('ail.editor.unsaved'))
    : '';

  return (
    <div className="ail-editor">
      <div className="ail-toolbar" role="toolbar" aria-label={t('ail.editor.toolbar.aria')}>
        <button type="button" className="btn btn-small" onClick={() => insert('## ', '', true)}>{t('ail.editor.h2')}</button>
        <button type="button" className="btn btn-small" onClick={() => insert('### ', '', true)}>{t('ail.editor.h3')}</button>
        <button type="button" className="btn btn-small" onClick={() => insert('- ', '', true)}>{t('ail.editor.bullet')}</button>
        <button type="button" className="btn btn-small" onClick={() => insert('1. ', '', true)}>{t('ail.editor.numbered')}</button>
        <button type="button" className="btn btn-small" onClick={() => insert('| A | B |\n| --- | --- |\n| ', ' | |\n', true)}>{t('ail.editor.table')}</button>
      </div>
      <label htmlFor={ids.area}>{t('ail.editor.label')}</label>
      <textarea
        id={ids.area}
        ref={areaRef}
        className="input ail-textarea"
        value={text}
        rows={18}
        spellCheck
        aria-describedby={ids.hint}
        aria-invalid={tooLong}
        onChange={(e) => change(e.target.value)}
      />
      <p id={ids.hint} className="muted small">{t('ail.editor.hint')}</p>
      <p className="ail-meta muted small">
        <span>{t('ail.editor.words', { n: countWordsOf(text) })}</span>
        {' · '}
        <span>{t('ail.editor.limit', { n: text.length, max: MAX_DOC_CHARS })}</span>
      </p>
      <p id={ids.live} role="status" className={save === 'error' ? 'ail-error' : 'muted small'}>{status}</p>
      {error && <p role="alert" className="ail-error">{error}</p>}
      {note && <p role="status" className="muted small">{note}</p>}

      <div className="ail-actions">
        <button
          type="button"
          className="btn btn-primary"
          disabled={submitting || tooLong || !text.trim()}
          onClick={() => void onSubmit(text)}
        >
          {submitting ? t('ail.editor.submitting') : t('ail.editor.submit')}
        </button>
        <label className="btn" htmlFor={ids.file}>{t('ail.editor.import')}</label>
        <input
          id={ids.file}
          className="sr-only"
          type="file"
          accept=".md,.markdown,.txt,text/plain,text/markdown"
          onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ''; }}
        />
        <button type="button" className="btn" disabled={!text.trim()} onClick={() => downloadText(`${labId}.md`, text, 'text/markdown;charset=utf-8')}>
          {t('ail.editor.exportDoc')}
        </button>
      </div>
      <p className="muted small">{t('ail.editor.importReplace')}</p>

      <h3 className="h4">{t('ail.editor.preview')}</h3>
      {text.trim() ? <DocPreview text={text} /> : <p className="muted">{t('ail.editor.previewEmpty')}</p>}
    </div>
  );
}
