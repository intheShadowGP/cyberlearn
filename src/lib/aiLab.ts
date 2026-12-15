/**
 * Stockage local d'AI Lab (IndexedDB, magasin `aiLab`). Rien n'est transmis : le moteur s'exécute dans
 * le navigateur et l'apprenant peut supprimer à tout moment ses documents et ses historiques.
 */
import { evaluateText } from '../core/ai-lab/engine';
import { MAX_DOC_CHARS } from '../core/ai-lab/extract';
import type { Report, Rubric } from '../core/ai-lab/types';
import { del, get, getAll, openDb, req, withTx } from './db';
import { notify } from './progress';
import { AI_LAB_MAX_SUBMISSIONS, statusOf, type AiLabRecord, type AiLabStatus, type AiLabSubmission } from './aiLabTypes';

export { statusOf, bestScoreCenti } from './aiLabTypes';
export type { AiLabRecord, AiLabStatus, AiLabSubmission } from './aiLabTypes';

export const getRecord = (labId: string): Promise<AiLabRecord | undefined> => get<AiLabRecord>('aiLab', labId);
export const listRecords = (): Promise<AiLabRecord[]> => getAll<AiLabRecord>('aiLab');

const empty = (labId: string, now: number): AiLabRecord => ({ labId, draft: '', draftAt: null, submissions: [], createdAt: now, updatedAt: now });

/** Sauvegarde automatique du brouillon (écriture d'un seul enregistrement, dans une transaction). */
export async function saveDraft(labId: string, text: string, now = Date.now()): Promise<AiLabRecord> {
  if (text.length > MAX_DOC_CHARS) throw new Error('document-too-long');
  const rec = await withTx(['aiLab'], async (tx) => {
    const store = tx.objectStore('aiLab');
    const cur = ((await req(store.get(labId))) as AiLabRecord | undefined) ?? empty(labId, now);
    const next: AiLabRecord = { ...cur, draft: text, draftAt: now, updatedAt: now };
    await req(store.put(next));
    return next;
  });
  notify();
  return rec;
}

/**
 * Soumission : le moteur évalue le texte, puis le livrable et son rapport sont conservés.
 * L'évaluation est déterministe : une même soumission redonne exactement le même rapport.
 */
export async function submit(labId: string, text: string, rubric: Rubric, now = Date.now()): Promise<AiLabSubmission> {
  if (text.length > MAX_DOC_CHARS) throw new Error('document-too-long');
  const report: Report = evaluateText(text, rubric);
  const sub = await withTx(['aiLab'], async (tx) => {
    const store = tx.objectStore('aiLab');
    const cur = ((await req(store.get(labId))) as AiLabRecord | undefined) ?? empty(labId, now);
    const s: AiLabSubmission = { id: `s${now.toString(36)}${cur.submissions.length.toString(36)}`, at: now, text, report };
    // Historique plafonné : on conserve la meilleure soumission validée avant les plus anciennes.
    let subs = [...cur.submissions, s];
    while (subs.length > AI_LAB_MAX_SUBMISSIONS) {
      const idx = subs.findIndex((x, i) => i < subs.length - 1 && x.report.status !== 'validated');
      subs.splice(idx >= 0 ? idx : 0, 1);
    }
    subs = subs.slice(-AI_LAB_MAX_SUBMISSIONS);
    await req(store.put({ ...cur, draft: text, draftAt: now, submissions: subs, updatedAt: now } satisfies AiLabRecord));
    return s;
  });
  notify();
  return sub;
}

export async function deleteSubmission(labId: string, submissionId: string): Promise<void> {
  await withTx(['aiLab'], async (tx) => {
    const store = tx.objectStore('aiLab');
    const cur = (await req(store.get(labId))) as AiLabRecord | undefined;
    if (!cur) return;
    await req(store.put({ ...cur, submissions: cur.submissions.filter((s) => s.id !== submissionId), updatedAt: Date.now() }));
  });
  notify();
}

/** Supprime le livrable, les rapports et l'historique d'un laboratoire. */
export async function deleteLab(labId: string): Promise<void> {
  await del('aiLab', labId);
  notify();
}

/** Supprime tous les livrables et historiques d'AI Lab (le reste de la progression est conservé). */
export async function deleteAll(): Promise<void> {
  const db = await openDb();
  const tx = db.transaction('aiLab', 'readwrite');
  tx.objectStore('aiLab').clear();
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
  notify();
}

export interface AiLabSummary {
  byStatus: Record<AiLabStatus, number>;
  validated: number;
  started: number;
  submissions: number;
}

export function summarize(records: AiLabRecord[], labIds: string[]): AiLabSummary {
  const byStatus: Record<AiLabStatus, number> = { 'not-started': 0, 'in-progress': 0, submitted: 0, 'to-improve': 0, validated: 0 };
  for (const id of labIds) byStatus[statusOf(records.find((r) => r.labId === id))]++;
  return {
    byStatus,
    validated: byStatus.validated,
    started: labIds.length - byStatus['not-started'],
    submissions: records.filter((r) => labIds.includes(r.labId)).reduce((n, r) => n + r.submissions.length, 0),
  };
}
