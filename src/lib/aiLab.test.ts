/**
 * Stockage AI Lab : sauvegarde automatique, soumission, nouvelle soumission, historique, états de
 * progression, export / import (format 3), conservation lors d'un import d'ancien format, suppression.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { __resetDbForTests, countAll, deleteDatabase } from './db';
import { deleteAll, deleteLab, deleteSubmission, getRecord, listRecords, saveDraft, statusOf, submit, summarize, bestScoreCenti } from './aiLab';
import { AI_LAB_MAX_SUBMISSIONS, validateAiLabRecord, validateReport } from './aiLabTypes';
import { applyBackup, exportBackup, parseBackupFile, safeParse, validateBackup, BACKUP_FORMAT, integrityOf } from './backup';
import { loadSnapshot, recordCourseAttempt } from './progress';
import { FIXTURES } from '../core/ai-lab/fixtures-index';
import { RUBRICS } from '../data/ai-lab/rubrics';
import { MAX_DOC_CHARS } from '../core/ai-lab/extract';

const fileOf = (text: string) => ({ size: text.length, text: async () => text }) as unknown as File;
const R = RUBRICS.pssi;
const GOOD = FIXTURES.pssi.excellent ?? '';
const PARTIAL = FIXTURES.pssi.incomplete ?? '';

beforeEach(async () => {
  await deleteDatabase().catch(() => undefined);
  __resetDbForTests();
});

describe('brouillon et sauvegarde automatique', () => {
  it('conserve le brouillon et passe de « non commencé » à « en cours »', async () => {
    expect(statusOf(await getRecord(R.labId))).toBe('not-started');
    await saveDraft(R.labId, '# Début de ma PSSI', 1000);
    const rec = await getRecord(R.labId);
    expect(rec?.draft).toBe('# Début de ma PSSI');
    expect(statusOf(rec)).toBe('in-progress');
  });

  it('un brouillon n’écrase jamais une soumission et la dernière écriture l’emporte', async () => {
    await saveDraft(R.labId, 'a', 1);
    await saveDraft(R.labId, 'b', 2);
    await submit(R.labId, PARTIAL, R, 3);
    await saveDraft(R.labId, PARTIAL + '\nplus', 4);
    const rec = await getRecord(R.labId);
    expect(rec?.submissions).toHaveLength(1);
    expect(rec?.draft).toBe(PARTIAL + '\nplus');
  });

  it('refuse un document trop long', async () => {
    await expect(saveDraft(R.labId, 'x'.repeat(MAX_DOC_CHARS + 1))).rejects.toThrow('document-too-long');
    await expect(submit(R.labId, 'x'.repeat(MAX_DOC_CHARS + 1), R)).rejects.toThrow('document-too-long');
  });
});

describe('soumission, nouvelle soumission et états', () => {
  it('soumis → à améliorer (brouillon retravaillé) → validé', async () => {
    const s1 = await submit(R.labId, PARTIAL, R, 10);
    expect(s1.report.status).toBe('not-validated');
    expect(statusOf(await getRecord(R.labId))).toBe('submitted');
    await saveDraft(R.labId, PARTIAL + '\n\n## 8. Ajout\n\nUn complément.', 11);
    expect(statusOf(await getRecord(R.labId))).toBe('to-improve');
    const s2 = await submit(R.labId, GOOD, R, 12);
    expect(s2.report.status).toBe('validated');
    expect(statusOf(await getRecord(R.labId))).toBe('validated');
    expect(s2.report.scoreCenti).toBeGreaterThan(s1.report.scoreCenti);
  });

  it('la progression validée est conservée même si l’apprenant retravaille ensuite son brouillon', async () => {
    await submit(R.labId, GOOD, R, 1);
    await saveDraft(R.labId, 'brouillon tout autre', 2);
    expect(statusOf(await getRecord(R.labId))).toBe('validated');
  });

  it('conserve le livrable, le rapport et l’historique de chaque tentative', async () => {
    await submit(R.labId, FIXTURES.pssi.insufficient ?? '', R, 1);
    await submit(R.labId, PARTIAL, R, 2);
    await submit(R.labId, GOOD, R, 3);
    const rec = await getRecord(R.labId);
    expect(rec?.submissions.map((s) => s.report.status)).toEqual(['not-validated', 'not-validated', 'validated']);
    expect(rec?.submissions.map((s) => s.text)).toEqual([FIXTURES.pssi.insufficient, PARTIAL, GOOD]);
    expect(bestScoreCenti(rec)).toBe(rec?.submissions[2]?.report.scoreCenti);
  });

  it('une même soumission redonne exactement le même rapport (reproductibilité)', async () => {
    const a = await submit(R.labId, GOOD, R, 1);
    const b = await submit(R.labId, GOOD, R, 2);
    expect(JSON.stringify(a.report)).toBe(JSON.stringify(b.report));
  });

  it(`l’historique est plafonné à ${AI_LAB_MAX_SUBMISSIONS} et garde la soumission validée`, async () => {
    await submit(R.labId, GOOD, R, 1);
    for (let i = 2; i <= AI_LAB_MAX_SUBMISSIONS + 4; i++) await submit(R.labId, PARTIAL, R, i);
    const rec = await getRecord(R.labId);
    expect(rec?.submissions).toHaveLength(AI_LAB_MAX_SUBMISSIONS);
    expect(rec?.submissions.some((s) => s.report.status === 'validated')).toBe(true);
    expect(rec?.submissions[rec.submissions.length - 1]?.at).toBe(AI_LAB_MAX_SUBMISSIONS + 4);
  });

  it('le résumé du tableau de bord compte les états par laboratoire', async () => {
    await submit(RUBRICS.pssi.labId, GOOD, RUBRICS.pssi, 1);
    await saveDraft(RUBRICS.pca.labId, 'brouillon', 2);
    await submit(RUBRICS.pra.labId, FIXTURES.pra.incomplete ?? '', RUBRICS.pra, 3);
    const ids = Object.values(RUBRICS).map((r) => r.labId);
    const s = summarize(await listRecords(), ids);
    expect(s.byStatus).toMatchObject({ validated: 1, 'in-progress': 1, submitted: 1, 'not-started': 3 });
    expect(s.started).toBe(3);
    expect(s.submissions).toBe(2);
  });
});

describe('suppression par l’utilisateur', () => {
  it('supprime une tentative, un laboratoire, puis tout AI Lab, sans toucher au reste de la progression', async () => {
    const s = await submit(R.labId, GOOD, R, 1);
    await submit(R.labId, PARTIAL, R, 2);
    await submit(RUBRICS.pca.labId, 'texte', RUBRICS.pca, 3);
    await recordCourseAttempt('b-osi-tcpip', { score: 1, max: 1, percent: 100, results: [], bySkill: {} }, 5);
    await deleteSubmission(R.labId, s.id);
    expect((await getRecord(R.labId))?.submissions).toHaveLength(1);
    await deleteLab(R.labId);
    expect(await getRecord(R.labId)).toBeUndefined();
    expect(await getRecord(RUBRICS.pca.labId)).toBeDefined();
    await deleteAll();
    expect(await listRecords()).toEqual([]);
    expect((await countAll()).aiLab).toBe(0);
  });
});

describe('export et import (format 3)', () => {
  it('exporte AI Lab dans la sauvegarde, avec contrôle d’intégrité, et le restaure à l’identique', async () => {
    await submit(R.labId, GOOD, R, 1);
    await saveDraft(RUBRICS.pca.labId, '## Périmètre\n\nBrouillon en cours.', 2);
    const json = await exportBackup();
    const parsed = safeParse(json) as { format: number; data: { aiLab: unknown[] } };
    expect(parsed.format).toBe(BACKUP_FORMAT);
    expect(parsed.data.aiLab).toHaveLength(2);
    const before = await loadSnapshot();
    await deleteAll();
    expect(await listRecords()).toEqual([]);
    await applyBackup(await parseBackupFile(fileOf(json)));
    const after = await loadSnapshot();
    expect(after.aiLab).toEqual(before.aiLab);
  });

  it('détecte une altération accidentelle du fichier (empreinte)', async () => {
    await submit(R.labId, GOOD, R, 1);
    const obj = safeParse(await exportBackup()) as { data: { aiLab: { draft: string }[] } };
    obj.data.aiLab[0]!.draft = 'modifié';
    await expect(parseBackupFile(fileOf(JSON.stringify(obj)))).rejects.toThrow();
    expect(await integrityOf(obj.data)).toBeTruthy();
  });

  it('l’import d’une sauvegarde d’un ancien format (1 ou 2) conserve les livrables AI Lab locaux', async () => {
    await submit(R.labId, GOOD, R, 1);
    const v2 = { app: 'cyberacademie', format: 2, exportedAt: 'x', data: { progress: [], labProgress: [], attempts: [], skills: [], goals: [], meta: [], profile: [], activity: [], reviews: [] } };
    const data = v2.data;
    const text = JSON.stringify({ ...v2, integrity: { alg: 'SHA-256', value: await integrityOf(data) } });
    const snap = await parseBackupFile(fileOf(text));
    expect(snap.aiLab).toBeUndefined();
    await applyBackup(snap);
    expect((await getRecord(R.labId))?.submissions).toHaveLength(1);
    const v1 = { app: 'cyberacademie', format: 1, data: { progress: [], labProgress: [], attempts: [], skills: [], goals: [], meta: [] } };
    await applyBackup(validateBackup(v1));
    expect((await getRecord(R.labId))?.submissions).toHaveLength(1);
  });

  it('rejette un enregistrement AI Lab falsifié : champs inconnus ignorés, valeurs hors limites refusées', async () => {
    await submit(R.labId, GOOD, R, 1);
    const rec = (await listRecords())[0]!;
    const raw = JSON.parse(JSON.stringify(rec)) as Record<string, unknown>;
    expect(validateAiLabRecord({ ...raw, extra: '<script>' })).not.toHaveProperty('extra');
    expect(() => validateAiLabRecord({ ...raw, labId: '../etc/passwd' })).toThrow();
    expect(() => validateAiLabRecord({ ...raw, draft: 'x'.repeat(MAX_DOC_CHARS + 1) })).toThrow();
    const rep = JSON.parse(JSON.stringify(rec.submissions[0]!.report)) as { scoreCenti: number; criteria: { state: string }[] };
    expect(() => validateReport({ ...rep, scoreCenti: 99999 })).toThrow();
    rep.criteria[0]!.state = 'hacked';
    expect(() => validateReport(rep)).toThrow();
    const tooMany = { ...raw, submissions: Array.from({ length: AI_LAB_MAX_SUBMISSIONS + 1 }, () => rec.submissions[0]) };
    expect(() => validateAiLabRecord(tooMany)).toThrow();
  });

  it('relit un rapport V1.6.5 (sans champs du moteur 2) et refuse des champs du moteur 2 falsifiés', async () => {
    await submit(R.labId, GOOD, R, 1);
    const rec = (await listRecords())[0]!;
    const rep = JSON.parse(JSON.stringify(rec.submissions[0]!.report)) as Record<string, unknown> & { criteria: Record<string, unknown>[]; confidence: { score: number }; unanalysable: { code: string }[] };
    // Rapport du moteur 1 : méthode lexicale, aucun champ de confiance, de localisation ni de motifs.
    const legacy = JSON.parse(JSON.stringify(rep)) as typeof rep;
    legacy.method = 'lexical-structural';
    for (const k of ['referentialVersion', 'rulesApplied', 'confidence', 'unanalysable', 'context', 'rejections', 'providerNotes']) delete legacy[k];
    for (const c of legacy.criteria) for (const k of ['deepElements', 'negatedElements', 'satisfied', 'grounding', 'reasons', 'scopeVia']) delete c[k];
    expect(validateReport(legacy).method).toBe('lexical-structural');
    expect(validateReport(rep).confidence?.level).toBeDefined();
    expect(() => validateReport({ ...rep, confidence: { ...rep.confidence, score: 500 } })).toThrow();
    expect(() => validateReport({ ...rep, unanalysable: [{ code: 'x', count: 1 }] })).toThrow();
    expect(() => validateReport({ ...rep, method: 'ai' })).toThrow();
  });
});
