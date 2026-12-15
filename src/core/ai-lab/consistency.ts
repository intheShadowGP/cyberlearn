/**
 * Règles de cohérence : elles extraient des valeurs du document (durées, identifiants, périodicités)
 * et vérifient qu'elles ne se contredisent pas. Un mot-clé ne suffit pas à détecter ces cas.
 */
import type { ConsistencyRule, ParsedDoc, Table, Violation } from './types';
import { durationsMinutes } from './signals';
import { matchesAny, termRegex } from './normalize';

const clip = (s: string) => (s.length > 200 ? `${s.slice(0, 197)}…` : s);

function columnIndex(t: Table, terms: string[]): number {
  return t.headerFolded.findIndex((h) => matchesAny(h, terms));
}

function firstDuration(cell: string): number | undefined {
  const d = durationsMinutes(cell.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase());
  return d.length ? d[0] : undefined;
}
const foldCell = (c: string) => c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Fréquence de sauvegarde (en minutes) déduite d'un segment qui parle de sauvegarde. */
function backupInterval(f: string): number | undefined {
  if (!/sauvegard|backup/.test(f)) return undefined;
  if (/hors ligne|offline|immuable|immutable/.test(f) && !/quotidien|daily|toutes? les|every|hebdo|weekly|mensuel|monthly|horaire|hourly/.test(f)) return undefined;
  const every = /(?:toutes? les|chaque|every)\s*(\d+)\s*(minutes?|min|heures?|hours?|h)\b/.exec(f);
  if (every) return Number(every[1]) * (/^h/.test(every[2] ?? '') ? 60 : 1);
  if (/horaire|hourly|toutes les heures|every hour/.test(f)) return 60;
  if (/quotidien|journalier|daily|nightly|chaque (?:nuit|jour)|every (?:night|day)|toutes les 24|every 24/.test(f)) return 1440;
  if (/hebdomadaire|weekly|chaque semaine|every week/.test(f)) return 10080;
  if (/mensuel|monthly|chaque mois|every month/.test(f)) return 43200;
  return undefined;
}

export function checkConsistency(doc: ParsedDoc, rules: ConsistencyRule[]): Violation[] {
  const out: Violation[] = [];
  for (const rule of rules) {
    const ex: string[] = [];
    switch (rule.kind) {
      case 'column-order': {
        // Dans chaque ligne d'un tableau portant les deux colonnes, la valeur « basse » (ex. RTO)
        // ne peut pas dépasser la valeur « haute » (ex. durée maximale d'interruption admissible).
        for (const t of doc.tables) {
          const a = columnIndex(t, rule.low);
          const b = columnIndex(t, rule.high);
          if (a < 0 || b < 0) continue;
          for (const row of t.rows) {
            const va = firstDuration(row[a] ?? '');
            const vb = firstDuration(row[b] ?? '');
            if (va !== undefined && vb !== undefined && va > vb) ex.push(clip(row.join(' | ')));
          }
        }
        // Même phrase : « RTO … 48 h … DMIA … 24 h ».
        for (const s of doc.segments) {
          if (s.kind === 'row' || s.kind === 'header') continue;
          const lowM = rule.low.map((l) => new RegExp(`(?<![a-z0-9])${l.replace('$', '')}[^.;|]{0,40}?(\\d+(?:[.,]\\d+)?\\s*[a-z]+)`).exec(s.folded)).find(Boolean);
          const highM = rule.high.map((l) => new RegExp(`(?<![a-z0-9])${l.replace('$', '')}[^.;|]{0,40}?(\\d+(?:[.,]\\d+)?\\s*[a-z]+)`).exec(s.folded)).find(Boolean);
          if (!lowM || !highM) continue;
          const va = firstDuration(lowM[1] ?? '');
          const vb = firstDuration(highM[1] ?? '');
          if (va !== undefined && vb !== undefined && va > vb) ex.push(clip(s.text));
        }
        break;
      }
      case 'rpo-backup': {
        const rpos: number[] = [];
        const backups: number[] = [];
        let replication = false;
        for (const s of doc.segments) {
          if (/repliq|replic|miroir|mirror|journalis|log shipping|synchrone|point in time|pitr|continuous data|transaction log|journaux de transaction/.test(s.folded)) replication = true;
          if (/\brpo\b|pdma|perte de donnees maximale|data loss/.test(s.folded) && s.kind !== 'header') {
            const m = /(?:rpo|pdma|perte de donnees maximale|data loss)[^.;|\n]{0,50}?(\d+(?:[.,]\d+)?\s*[a-z]+)/.exec(s.folded);
            const d = m ? firstDuration(m[1] ?? '') : undefined;
            if (d !== undefined) rpos.push(d);
          }
          const b = s.kind === 'header' ? undefined : backupInterval(s.folded);
          if (b !== undefined) backups.push(b);
        }
        for (const t of doc.tables) {
          const r = columnIndex(t, ['rpo', 'pdma']);
          const b = columnIndex(t, ['sauvegarde', 'backup', 'frequence', 'frequency']);
          if (r < 0 || b < 0) continue;
          for (const row of t.rows) {
            const vr = firstDuration(row[r] ?? '');
            const bi = backupInterval(`sauvegarde ${foldCell(row[b] ?? '')}`);
            if (vr !== undefined && bi !== undefined && vr < bi && !replication) ex.push(clip(row.join(' | ')));
          }
        }
        if (!ex.length && rpos.length && backups.length && !replication) {
          const minRpo = Math.min(...rpos);
          const maxBackup = Math.max(...backups);
          const minBackup = Math.min(...backups);
          // Tous les intervalles de sauvegarde sont plus longs que le RPO le plus exigeant, sans réplication.
          if (minBackup > minRpo) ex.push(`RPO ≈ ${minRpo} min ; sauvegarde ≥ ${minBackup} min (max ${maxBackup} min)`);
        }
        break;
      }
      case 'dup-key': {
        for (const t of doc.tables) {
          const cols = rule.columns.map((c) => columnIndex(t, [c])).filter((i) => i >= 0);
          if (!cols.length) continue;
          const seen = new Map<string, string[]>();
          for (const row of t.rows) {
            const key = foldCell(row[0] ?? '').trim();
            if (!key) continue;
            const prev = seen.get(key);
            if (prev) {
              if (cols.some((i) => foldCell(prev[i] ?? '').trim() !== foldCell(row[i] ?? '').trim() && (row[i] ?? '').trim() && (prev[i] ?? '').trim())) ex.push(clip(`${prev.join(' | ')}  ≠  ${row.join(' | ')}`));
            } else seen.set(key, row);
          }
        }
        break;
      }
      case 'dangling-ref': {
        const re = new RegExp(rule.pattern, 'g');
        const defined = new Set<string>();
        const refs = new Map<string, string>();
        for (const t of doc.tables) for (const row of t.rows) {
          const first = foldCell(row[0] ?? '').replace(/[\s-]/g, '');
          for (const m of first.matchAll(re)) defined.add(m[0].replace(/[\s-]/g, ''));
        }
        for (const s of doc.segments) {
          const startsDef = s.kind === 'item' || s.kind === 'sentence' ? new RegExp(`^(?:${rule.pattern})\\s*[:.)]`).exec(s.folded.replace(/ - /, ' ')) : null;
          if (startsDef) defined.add(startsDef[0].replace(/[^a-z0-9]/g, ''));
        }
        for (const sec of doc.sections) {
          for (const m of sec.folded.replace(/[\s-]/g, '').matchAll(re)) defined.add(m[0]);
        }
        for (const s of doc.segments) {
          if (s.kind === 'header') continue;
          for (const m of s.folded.replace(/(?<=[a-z]{1,3})[\s-](?=\d)/g, '').matchAll(re)) {
            const id = m[0].replace(/[\s-]/g, '');
            if (!refs.has(id)) refs.set(id, s.text);
          }
        }
        for (const [id, text] of refs) if (!defined.has(id)) ex.push(clip(`${id.toUpperCase()} : ${text}`));
        break;
      }
      case 'value-conflict': {
        const vals = new Map<number, string>();
        const unitRe = new RegExp(`(\\d+)\\s*${rule.unit}`);
        for (const s of doc.segments) {
          if (s.kind === 'header' || !matchesAny(s.folded, rule.context)) continue;
          const m = unitRe.exec(s.folded);
          if (m) vals.set(Number(m[1]), s.text);
        }
        if (vals.size >= 2) ex.push(...[...vals.values()].map(clip).slice(0, 3));
        break;
      }
      case 'affirm-deny': {
        const a = doc.segments.find((s) => s.kind !== 'header' && rule.affirm.some((p) => new RegExp(p).test(s.folded)));
        const d = doc.segments.find((s) => s.kind !== 'header' && rule.deny.some((p) => new RegExp(p).test(s.folded)));
        if (a && d && a.id !== d.id) ex.push(clip(a.text), clip(d.text));
        break;
      }
      case 'forbidden-claim': {
        for (const s of doc.segments) {
          if (s.kind !== 'header' && rule.patterns.some((p) => new RegExp(p).test(s.folded))) ex.push(clip(s.text));
        }
        break;
      }
    }
    if (ex.length) out.push({ ruleId: rule.id, severity: rule.severity, excerpts: [...new Set(ex)].slice(0, 3), criteria: rule.criteria });
  }
  return out;
}

export { termRegex };
