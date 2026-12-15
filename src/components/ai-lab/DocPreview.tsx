import { Fragment, type ReactNode } from 'react';
import { useI18n } from '../../i18n';

type Block =
  | { k: 'h'; level: number; text: string }
  | { k: 'p'; text: string }
  | { k: 'ul' | 'ol'; items: string[] }
  | { k: 'table'; rows: string[][] };

const cells = (line: string): string[] => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const isSep = (line: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);

/** Aperçu structuré : un analyseur minimal produit des éléments React (jamais de HTML brut). */
export function parseBlocks(text: string): Block[] {
  const out: Block[] = [];
  let para: string[] = [];
  const flush = () => { if (para.length) out.push({ k: 'p', text: para.join(' ') }); para = []; };
  for (const line of text.split('\n')) {
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    const ul = /^\s*[-*•]\s+(.*)$/.exec(line);
    const ol = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    if (!line.trim()) { flush(); continue; }
    if (h) { flush(); out.push({ k: 'h', level: h[1]!.length, text: h[2]! }); continue; }
    if (line.includes('|') && line.trim().startsWith('|')) {
      flush();
      if (isSep(line)) continue;
      const last = out[out.length - 1];
      if (last?.k === 'table') last.rows.push(cells(line));
      else out.push({ k: 'table', rows: [cells(line)] });
      continue;
    }
    if (ul || ol) {
      flush();
      const kind = ul ? 'ul' : 'ol';
      const last = out[out.length - 1];
      const txt = (ul ?? ol)![1]!;
      if (last && last.k === kind) last.items.push(txt);
      else out.push({ k: kind, items: [txt] });
      continue;
    }
    para.push(line.trim());
  }
  flush();
  return out;
}

export function DocPreview({ text }: { text: string }): ReactNode {
  const { t } = useI18n();
  const blocks = parseBlocks(text);
  return (
    <div className="ail-preview">
      {blocks.map((b, i) => {
        switch (b.k) {
          case 'h': {
            const lvl = Math.min(6, b.level + 2);
            const Tag = `h${lvl}` as 'h3';
            return <Tag key={i} className="h4">{b.text}</Tag>;
          }
          case 'p': return <p key={i}>{b.text}</p>;
          case 'ul': return <ul key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ul>;
          case 'ol': return <ol key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ol>;
          case 'table': {
            const [head, ...rows] = b.rows;
            return (
              <div key={i} className="table-wrap" tabIndex={0} role="region" aria-label={t('ail.editor.preview')}>
                <table>
                  <thead><tr>{head!.map((c, j) => <th key={j} scope="col">{c}</th>)}</tr></thead>
                  <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, k) => <Fragment key={k}><td>{c}</td></Fragment>)}</tr>)}</tbody>
                </table>
              </div>
            );
          }
        }
      })}
    </div>
  );
}
