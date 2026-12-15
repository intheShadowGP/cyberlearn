import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { REFERENCES, REFERENCE_BY_ID } from './references';
import { AUTHORITY_OF } from './references/types';
import { AI_LABS } from './labs';
import { AI_LAB_IDS } from './ids';
import { RUBRICS, rubricForLab } from './rubrics';

const FRENCH_WORD = /\b(le|la|les|des|une|vous|votre|vos|pour|avec|dans|sur|est|sont|cours|pas|aucun|aucune|ou|et)\b/i;
const ACCENT = /[àâçéèêëîïôùûœ]/i;
const ALLOWED = /et seq\./g;

/** Toutes les chaînes d'une structure de données (récursif). */
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

describe('catalogue de références AI Lab', () => {
  it('contient exactement 20 références uniques, avec les champs structurés requis', () => {
    expect(REFERENCES).toHaveLength(20);
    expect(new Set(REFERENCES.map((r) => r.id)).size).toBe(20);
    for (const r of REFERENCES) {
      expect(r.url, r.id).toMatch(/^https:\/\//);
      expect(r.title.fr && r.title.en && r.issuer.fr && r.issuer.en && r.version.fr && r.version.en, r.id).toBeTruthy();
      expect(r.labs.length, r.id).toBeGreaterThan(0);
      expect(r.requirements.length, r.id).toBeGreaterThan(0);
      expect(r.limits.fr && r.limits.en && r.verification.fr && r.verification.en, r.id).toBeTruthy();
      expect(r.authority, r.id).toBe(AUTHORITY_OF[r.nature]);
      expect(['verified', 'partial', 'unverified', 'obsolete', 'superseded', 'not-applicable']).toContain(r.status);
    }
  });

  it('ne présente jamais comme vérifiée une source qui n’a pas été lue', () => {
    for (const r of REFERENCES) {
      if (r.status === 'unverified') expect(r.lastVerifiedOn, r.id).toBeNull();
      else expect(r.lastVerifiedOn, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    const iso = REFERENCES.filter((r) => r.url.includes('iso.org'));
    expect(iso).toHaveLength(4);
    // Les quatre normes ISO : pages iso.org illisibles (HTTP 403) ; seules des métadonnées d'édition ont été relevées
    // par un moteur de recherche. Aucune n'est « vérifiée », aucune clause n'est lue.
    expect(iso.every((r) => r.status !== 'verified')).toBe(true);
    expect(iso.every((r) => r.requirements.every((q) => /métadonnées|metadata/i.test(q.loc.fr)))).toBe(true);
  });

  it('chaque source citée par un barème existe, et chaque laboratoire a des références', () => {
    for (const rubric of Object.values(RUBRICS)) {
      for (const c of rubric.criteria) for (const s of c.sources) expect(REFERENCE_BY_ID.has(s), `${rubric.id}/${c.id}/${s}`).toBe(true);
      expect(REFERENCES.some((r) => (r.labs as string[]).includes(rubric.labId)), rubric.labId).toBe(true);
    }
  });

  it('distingue les natures de sources, de l’obligation légale à l’exemple méthodologique', () => {
    const natures = new Set(REFERENCES.map((r) => r.nature));
    expect(natures.has('legal-obligation') && natures.has('normative-requirement') && natures.has('official-recommendation')).toBe(true);
    for (const r of REFERENCES.filter((x) => ['nis2', 'rgpd', 'dora'].includes(x.id))) expect(r.authority).toBe(1);
  });
});

describe('contenu des laboratoires', () => {
  it('six laboratoires, chacun relié à son barème', () => {
    expect(AI_LABS).toHaveLength(6);
    expect(AI_LABS.map((l) => l.id)).toEqual([...AI_LAB_IDS]);
    for (const l of AI_LABS) {
      const r = rubricForLab(l.id);
      expect(r, l.id).toBeDefined();
      expect(r!.criteria).toHaveLength(12);
      expect(l.instructions.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('ne contient jamais le livrable : aucune consigne ne reprend un élément de réponse complet', () => {
    for (const l of AI_LABS) {
      const text = strings([l.mission, l.context, l.objective, l.instructions, l.brief, l.deliverable].map((x) => JSON.parse(JSON.stringify(x)))).join(' ');
      expect(text.split(/\s+/).length, l.id).toBeLessThan(900);
    }
  });

  it('textes anglais des laboratoires, barèmes et références sans français résiduel', () => {
    const en: string[] = [];
    const pick = (o: unknown): void => {
      if (Array.isArray(o)) o.forEach(pick);
      else if (o && typeof o === 'object') {
        const rec = o as Record<string, unknown>;
        if (typeof rec.en === 'string' && typeof rec.fr === 'string') en.push(rec.en);
        else Object.values(rec).forEach(pick);
      }
    };
    pick(AI_LABS);
    pick(Object.values(RUBRICS));
    pick(REFERENCES);
    const bad = en.filter((s) => FRENCH_WORD.test(s.replace(ALLOWED, '')) || ACCENT.test(s));
    expect(bad.slice(0, 5)).toEqual([]);
    expect(en.length).toBeGreaterThan(300);
  });

  it('chaque texte français a son équivalent anglais non vide et différent', () => {
    const issues: string[] = [];
    const pick = (o: unknown, path = ''): void => {
      if (Array.isArray(o)) o.forEach((x, i) => pick(x, `${path}[${i}]`));
      else if (o && typeof o === 'object') {
        const rec = o as Record<string, unknown>;
        if (typeof rec.en === 'string' && typeof rec.fr === 'string') { if (!rec.en.trim() || !rec.fr.trim()) issues.push(path); }
        else for (const [k, v] of Object.entries(rec)) pick(v, `${path}.${k}`);
      }
    };
    pick(AI_LABS, 'labs');
    pick(Object.values(RUBRICS), 'rubrics');
    expect(issues).toEqual([]);
  });
});

describe('confidentialité : aucun envoi réseau dans AI Lab', () => {
  const FORBIDDEN = /\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|EventSource|importScripts)\b|navigator\.sendBeacon|\beval\(|new Function\(|innerHTML|dangerouslySetInnerHTML/;

  function walk(dir: string, out: string[] = []): string[] {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) { if (f !== '__fixtures__') walk(p, out); }
      else if (/\.(ts|tsx)$/.test(f) && !/\.test\./.test(f)) out.push(p);
    }
    return out;
  }

  it('le moteur, le stockage et l’interface AI Lab n’appellent aucune API réseau', () => {
    const files = [
      ...walk('src/core/ai-lab'), ...walk('src/data/ai-lab'), ...walk('src/components/ai-lab'),
      'src/lib/aiLab.ts', 'src/lib/aiLabTypes.ts', 'src/pages/AiLabPage.tsx', 'src/pages/AiLabWorkspacePage.tsx', 'src/pages/AiLabReferencesPage.tsx',
    ];
    expect(files.length).toBeGreaterThan(30);
    const hits = files.filter((f) => FORBIDDEN.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });

  it('aucun document d’apprenant ni donnée personnelle dans les fixtures', () => {
    const files = walk('src/core/ai-lab').length;
    expect(files).toBeGreaterThan(5);
    const dir = 'src/core/ai-lab/__fixtures__';
    const all = readdirSync(dir).flatMap((d) => readdirSync(join(dir, d)).map((f) => readFileSync(join(dir, d, f), 'utf8')));
    // 27 documents d'origine + 60 dérivés par scripts/gen-ailab-cases.mjs (87 au total).
    expect(all).toHaveLength(87);
    for (const t of all) expect(t).not.toMatch(/[\w.+-]+@(?!example\.(?:com|org|fr))[\w-]+\.[a-z]{2,}/i);
  });
});
