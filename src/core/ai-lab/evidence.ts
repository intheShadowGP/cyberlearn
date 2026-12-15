/**
 * Analyse des preuves : un segment ne compte comme preuve que s'il est « substantiel ».
 * Un segment qui n'est qu'une suite de mots du barème (bourrage de mots-clés) est écarté, ainsi que
 * les phrases répétées à l'identique : la présence d'un mot n'est jamais une preuve en soi.
 */
import type { ParsedDoc, Rubric, Segment } from './types';
import { STOPWORDS, matchesAny, termRegex, tokens } from './normalize';

/** Vocabulaire du barème : tous les radicaux d'éléments attendus et de titres. */
export function rubricVocabulary(rubric: Rubric): string[] {
  const set = new Set<string>();
  for (const c of rubric.criteria) {
    for (const e of c.elements) for (const t of e.terms) set.add(t);
    for (const h of c.headingHints) set.add(h);
  }
  return [...set];
}

/** Nombre de jetons hors mots-outils couverts par le vocabulaire du barème (termes composés « a+b » éclatés). */
function vocabularyIndexes(folded: string, regexes: RegExp[]): Set<number> {
  const covered = new Set<number>();
  const toks = [...folded.matchAll(/[a-z0-9]+/g)];
  for (const re of regexes) {
    const g = new RegExp(re.source, 'g');
    for (const m of folded.matchAll(g)) {
      const start = m.index ?? 0;
      const end = start + m[0].length;
      let wordEnd = end;
      while (wordEnd < folded.length && /[a-z0-9]/.test(folded[wordEnd] ?? ' ')) wordEnd++;
      toks.forEach((tk, idx) => {
        const s = tk.index ?? 0;
        if (s >= start && s < wordEnd && !STOPWORDS.has(tk[0])) covered.add(idx);
      });
    }
  }
  return covered;
}

export interface SubstantiveInfo {
  stuffedTermSegments: number;
  termSegments: number;
  duplicates: number;
}

/**
 * Marque chaque segment « substantiel » ou non. Règles (déterministes) :
 *  - doublon exact d'un segment antérieur : non substantiel ;
 *  - en-tête de tableau : situe les colonnes, n'est pas une preuve ;
 *  - ligne de tableau : au moins deux cellules renseignées et une densité de mots du barème ≤ 70 % ;
 *  - phrase / élément de liste : au moins 5 mots, densité de mots du barème ≤ 50 %, au moins 2 mots libres
 *    distincts, au moins 15 % de mots-outils (ou 9 mots), ni énumération de mots-clés (séparateurs > 30 %
 *    des mots) ni gabarit répété (plus de 40 % de trigrammes en doublon).
 *  Une chaîne de mots-clés n'est donc jamais une preuve, même si chaque mot est « le bon ».
 */
export function markSubstantive(doc: ParsedDoc, rubric: Rubric): SubstantiveInfo {
  const vocab = rubricVocabulary(rubric).flatMap((t) => t.split('+')).map(termRegex);
  const seen = new Set<string>();
  let termSegments = 0;
  let stuffed = 0;
  let duplicates = 0;
  for (const seg of doc.segments) {
    const toks = tokens(seg.folded);
    const covered = vocabularyIndexes(seg.folded, vocab);
    const voc = covered.size;
    const stop = toks.filter((t) => STOPWORDS.has(t)).length;
    const density = toks.length ? voc / toks.length : 0;
    const dup = seen.has(seg.folded);
    seen.add(seg.folded);
    if (dup) duplicates++;
    let ok: boolean;
    if (seg.kind === 'header') {
      ok = false;
    } else if (seg.kind === 'row') {
      const filled = seg.text.split('|').filter((c) => c.trim()).length;
      ok = filled >= 2 && density <= 0.7 && !dup;
    } else {
      const stopRatio = toks.length ? stop / toks.length : 0;
      const seps = (seg.text.match(/[,;/]/g) ?? []).length;
      const chain = seg.words > 0 && seps / seg.words > 0.3 && stopRatio < 0.25;
      // Mots « libres » distincts : ni mots-outils, ni vocabulaire du barème, ni nombres. Un gabarit répété
      // (« et notre X et notre Y… ») n'en contient presque aucun.
      const free = new Set(toks.filter((t, i) => !covered.has(i) && !STOPWORDS.has(t) && !/^\d+$/.test(t)));
      const skeleton = toks.map((t, i) => (covered.has(i) ? 'T' : /^\d+$/.test(t) ? 'N' : t));
      const grams = skeleton.slice(0, -2).map((_, i) => skeleton.slice(i, i + 3).join(' '));
      const templated = grams.length >= 6 && (grams.length - new Set(grams).size) / grams.length >= 0.4;
      ok = seg.words >= 5 && density <= 0.5 && free.size >= 2 && (stopRatio >= 0.15 || seg.words >= 9) && !chain && !templated && !dup;
    }
    seg.substantive = ok;
    if (voc > 0 && seg.kind !== 'header') {
      termSegments++;
      if (!ok) stuffed++;
    }
  }
  return { stuffedTermSegments: stuffed, termSegments, duplicates };
}

export function segmentsWithTerms(segs: Segment[], terms: readonly string[]): Segment[] {
  return segs.filter((s) => matchesAny(s.folded, terms));
}
