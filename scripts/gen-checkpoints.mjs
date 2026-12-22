// Propose, pour chaque section de leçon, une à deux questions de la banque qui l'illustrent
// (rapprochement lexical entre la question, sa correction et le texte de la section).
// Écrit src/content/checkpoints.ts, relisible et corrigeable à la main.
// Usage : npm run checkpoints   (ajouter « -- --sample <cours> » pour contrôler un cours)
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { registerHooks } from 'node:module';

// Les leçons importent « ./questions » sans extension (résolu par Vite) : on l'ajoute ici.
registerHooks({
  resolve: (spec, ctx, next) => {
    try { return next(spec, ctx); } catch (e) { if (spec.startsWith('.')) return next(`${spec}.ts`, ctx); throw e; }
  },
});

const root = join(import.meta.dirname, '..', 'src', 'content');
const PER_SECTION = 2;
const MIN_SCORE = 0.16; // en dessous, aucune question : mieux vaut rien qu'une question hors sujet
const MARGIN = 1.15; // la section choisie doit nettement devancer la suivante

const STOP = new Set('alors aussi autre avant avec avoir bien cette cela chaque comme comment dans depuis donc dont elle elles entre etre faire fait faut leur leurs lors mais meme moins note notre nous pas pendant peut peuvent plus pour pourquoi quand quel quelle quels quelles sans ses seul seulement sont sous sur tous tout toute toutes tres une des les est par qui que aux ces son ils on ne se du de la le un en et ou il au ce sa si'.split(' '));
const tokens = (s) => (s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().match(/[a-z0-9]+(?:\.[0-9]+)?/g) ?? [])
  .filter((w) => w.length > 1 && !STOP.has(w))
  .map((w) => (w.length > 4 ? w.replace(/(s|x)$/, '') : w));

function textOf(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => textOf(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['t', 'id', 'lang', 'kind'].includes(k)) textOf(x, out);
  return out;
}

/** Texte qui désigne le sujet de la question : énoncé, bonne réponse, explication (pas les distracteurs). */
function subject(q) {
  const good = q.t === 'single' ? [q.o[0]] : q.t === 'multi' ? q.o.slice(0, q.k) : [];
  return [q.p, q.p, ...good, ...good, q.e, q.ctx?.code ?? ''].join(' ');
}

/** Deux questions qui disent presque la même chose ne vont pas dans le même point de contrôle. */
const alike = (a, b) => {
  const x = new Set(tokens(a)), y = new Set(tokens(b));
  const common = [...x].filter((w) => y.has(w)).length;
  return common / (x.size + y.size - common || 1) > 0.35;
};

const result = {};
const sampleId = process.argv.includes('--sample') ? process.argv[process.argv.indexOf('--sample') + 1] : null;
let sections = 0, covered = 0, used = 0;

for (const id of readdirSync(join(root, 'courses')).sort()) {
  const dir = join(root, 'courses', id);
  const { bank } = await import(pathToFileURL(join(dir, 'bank.ts')).href);
  const { body } = await import(pathToFileURL(join(dir, 'body.ts')).href);
  const { meta } = await import(pathToFileURL(join(dir, 'meta.ts')).href);
  const secs = body.lesson.sections.map((s) => ({ id: s.id, words: tokens(`${s.title} ${s.title} ${textOf(s.blocks).join(' ')}`) }));
  const df = new Map();
  for (const s of secs) for (const w of new Set(s.words)) df.set(w, (df.get(w) ?? 0) + 1);
  // Un mot présent dans toutes les sections ne discrimine rien ; un mot absent de la leçon ne compte pas.
  const idf = (w) => (df.has(w) ? Math.log((secs.length + 1) / (df.get(w) + 0.5)) : 0.6);
  const sets = secs.map((s) => new Set(s.words));

  const bySection = secs.map(() => []);
  for (const q of bank) {
    if (!['single', 'multi', 'truefalse'].includes(q.t) || q.d === 3) continue;
    const words = [...new Set(tokens(subject(q)))];
    const total = words.reduce((n, w) => n + idf(w), 0) || 1;
    const scores = sets.map((set) => words.reduce((n, w) => n + (set.has(w) ? idf(w) : 0), 0) / total);
    const order = scores.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    const [best, i] = order[0];
    const second = order[1]?.[0] ?? 0;
    if (best >= MIN_SCORE && best >= second * MARGIN) bySection[i].push({ id: q.id, score: best, d: q.d, t: q.t, p: q.p });
  }

  // Le tirage de l'évaluation doit conserver au moins 2 × quizSize questions, et 4 types.
  let budget = bank.length - meta.quizSize * 2;
  const picks = {};
  for (let i = 0; i < secs.length; i++) {
    sections++;
    const chosen = [];
    for (const c of bySection[i].sort((a, b) => b.score - a.score || a.d - b.d)) {
      if (chosen.length >= Math.min(PER_SECTION, Math.max(0, budget))) break;
      if (!chosen.some((o) => alike(o.p, c.p))) chosen.push(c);
    }
    budget -= chosen.length;
    if (chosen.length) { picks[secs[i].id] = chosen.map((c) => c.id); covered++; used += chosen.length; }
    if (sampleId === id) console.log(`\n## ${secs[i].id}\n` + chosen.map((c) => `   ${c.score.toFixed(2)} ${c.p}`).join('\n'));
  }
  if (Object.keys(picks).length) result[id] = picks;
}

const lines = Object.entries(result).map(([c, s]) => `  '${c}': {\n${Object.entries(s).map(([k, v]) => `    '${k}': [${v.map((x) => `'${x}'`).join(', ')}],`).join('\n')}\n  },`);
writeFileSync(join(root, 'checkpoints.ts'), `/**
 * Points de contrôle des leçons : cours → section → identifiants de questions de la banque
 * (identiques en français et en anglais). Ces questions, affichées dans la leçon avec correction
 * immédiate et sans note, sont retirées du tirage de l'évaluation.
 * Proposé par \`npm run checkpoints\` (rapprochement lexical) ; corrigeable à la main.
 */
export const CHECKPOINTS: Record<string, Record<string, string[]>> = {
${lines.join('\n')}
};
`);
console.log(`\n${covered}/${sections} sections avec point de contrôle, ${used} questions, ${Object.keys(result).length} cours.`);
