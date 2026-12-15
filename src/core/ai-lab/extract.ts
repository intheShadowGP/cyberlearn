/**
 * Extraction : texte brut / Markdown → document structuré (sections, segments, tableaux).
 * Aucune interprétation de HTML : le contenu est du texte.
 */
import type { ParsedDoc, Section, Segment, Table } from './types';
import { countWords, fold, hashText, neutralizeActive, normalizeText } from './normalize';

export const MAX_DOC_CHARS = 40_000;
export const MAX_IMPORT_BYTES = 200 * 1024;
const ALLOWED_EXT = /\.(md|markdown|txt)$/i;

export type ImportErrorCode = 'ext' | 'size' | 'binary' | 'encoding' | 'long' | 'empty';
export class DocImportError extends Error {
  constructor(readonly code: ImportErrorCode) {
    super(code);
  }
}

/** Validation d'un fichier importé (données non fiables) : extension, taille, texte UTF-8, longueur. */
export async function readImportFile(file: { name: string; size: number; type?: string; arrayBuffer(): Promise<ArrayBuffer> }): Promise<{ text: string; neutralized: number }> {
  if (!ALLOWED_EXT.test(file.name)) throw new DocImportError('ext');
  if (file.type && !/^text\//.test(file.type) && file.type !== 'application/octet-stream') throw new DocImportError('ext');
  if (file.size > MAX_IMPORT_BYTES) throw new DocImportError('size');
  const buf = new Uint8Array(await file.arrayBuffer());
  if (buf.length > MAX_IMPORT_BYTES) throw new DocImportError('size');
  if (buf.includes(0)) throw new DocImportError('binary');
  let raw: string;
  try {
    raw = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch {
    throw new DocImportError('encoding');
  }
  return sanitizeDocument(raw);
}

export function sanitizeDocument(raw: string): { text: string; neutralized: number } {
  const n = normalizeText(raw);
  const { text, count } = neutralizeActive(n);
  if (text.length > MAX_DOC_CHARS) throw new DocImportError('long');
  if (!text.trim()) throw new DocImportError('empty');
  return { text, neutralized: count };
}

const ABBR = /\b(art|al|ex|cf|etc|env|no|fig|ref|vs|resp|min|max|approx|c-à-d)\./gi;

function splitSentences(paragraph: string): string[] {
  const protectedText = paragraph.replace(ABBR, (m) => m.replace('.', '\uE000'));
  return protectedText
    .split(/(?<=[.!?;])\s+(?=[\p{Lu}\p{N}"«(])/u)
    .map((s) => s.replace(/\uE000/g, '.').trim())
    .filter(Boolean);
}

const HEADING = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
const ITEM = /^\s*(?:[-*+•–]|\d{1,3}[.)])\s+(.+)$/;
const TABLE_ROW = /^\s*\|?.*\|.*\|?\s*$/;
const TABLE_SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function cells(line: string): string[] {
  let l = line.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  return l.split('|').map((c) => c.trim());
}

/** Analyse d'un texte déjà nettoyé. Pure et déterministe. */
export function parseDocument(raw: string, neutralized = 0): ParsedDoc {
  const text = normalizeText(raw);
  const lines = text.split('\n');
  const sections: Section[] = [{ index: 0, level: 0, title: '', folded: '', parent: -1, scopeRoot: false }];
  const segments: Segment[] = [];
  const tables: Table[] = [];
  const stack: number[] = [0];
  let cur = 0;
  let para: string[] = [];
  let paraStart = 0;
  let lineNo = 1;

  const push = (section: number, t: string, kind: Segment['kind'], table?: number, from = lineNo, to = lineNo) => {
    const clean = t.replace(/\*\*|__|`/g, '').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    segments.push({ id: segments.length, section, text: clean, folded: fold(clean), words: countWords(clean), kind, table, substantive: true, line: from, lineEnd: to });
  };
  const flush = () => {
    if (para.length) for (const s of splitSentences(para.join(' '))) push(cur, s, 'sentence', undefined, paraStart, paraStart + para.length - 1);
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    lineNo = i + 1;
    if (!line.trim()) { flush(); continue; }
    const h = HEADING.exec(line);
    if (h) {
      flush();
      const level = (h[1] ?? '#').length;
      while (stack.length > 1 && (sections[stack[stack.length - 1] ?? 0]?.level ?? 0) >= level) stack.pop();
      const title = (h[2] ?? '').replace(/\*\*|__|`/g, '').trim();
      const sec: Section = { index: sections.length, level, title, folded: fold(title), parent: stack[stack.length - 1] ?? 0, scopeRoot: true };
      sections.push(sec);
      stack.push(sec.index);
      cur = sec.index;
      continue;
    }
    // Tableau : une ligne à barres suivie d'une ligne de séparation.
    if (TABLE_ROW.test(line) && (line.match(/\|/g)?.length ?? 0) >= 2 && TABLE_SEP.test(lines[i + 1] ?? '')) {
      flush();
      const header = cells(line);
      const t: Table = { index: tables.length, section: cur, header, headerFolded: header.map(fold), rows: [] };
      tables.push(t);
      push(cur, header.join(' | '), 'header', t.index);
      i += 1;
      while (i + 1 < lines.length && TABLE_ROW.test(lines[i + 1] ?? '') && (lines[i + 1] ?? '').trim() && (lines[i + 1]?.match(/\|/g)?.length ?? 0) >= 1) {
        i++;
        lineNo = i + 1;
        const row = cells(lines[i] ?? '');
        t.rows.push(row);
        push(cur, row.join(' | '), 'row', t.index);
      }
      continue;
    }
    const it = ITEM.exec(line);
    if (it) {
      flush();
      push(cur, it[1] ?? '', 'item');
      continue;
    }
    if (!para.length) paraStart = i + 1;
    para.push(line.trim());
  }
  flush();

  // Un titre de niveau 1 qui coiffe plusieurs sections est le titre du document, pas une section dédiée.
  for (const s of sections) {
    if (s.level === 1) {
      const children = sections.filter((c) => c.parent === s.index).length;
      if (children >= 2) s.scopeRoot = false;
    }
  }
  const words = segments.reduce((n, s) => n + s.words, 0);
  const doc: ParsedDoc = { text, folded: fold(text), hash: hashText(text), sections, segments, tables, words, neutralized };
  return doc;
}

/** Sections d'un sous-arbre (la section et ses descendantes). */
export function subtree(doc: ParsedDoc, root: number): Set<number> {
  const set = new Set<number>([root]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const s of doc.sections) {
      if (!set.has(s.index) && set.has(s.parent)) { set.add(s.index); grew = true; }
    }
  }
  return set;
}
