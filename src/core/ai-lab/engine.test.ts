/**
 * Tests du moteur AI Lab : extraction, preuves, notation, bloquants, seuil, incohérences,
 * reproductibilité, anti-bourrage de mots-clés et interface d'un fournisseur sémantique.
 */
import { describe, expect, it } from 'vitest';
import { evaluateText, evaluateParsed } from './engine';
import { parseDocument, sanitizeDocument, readImportFile, DocImportError, MAX_DOC_CHARS } from './extract';
import { compareReports, formatPoints } from './report';
import { normalizeText, fold, hashText } from './normalize';
import type { EvidenceProvider, Report, Rubric } from './types';
import { RUBRICS } from '../../data/ai-lab/rubrics';
import { FIXTURES, LAB_IDS, type LabKey } from './fixtures-index';

const rubricOf = (lab: LabKey): Rubric => RUBRICS[lab];
const run = (lab: LabKey, kind: string, opts = {}): Report => evaluateText(FIXTURES[lab][kind] ?? '', rubricOf(lab), opts);

describe('extraction', () => {
  const md = '# Titre\n\n## Périmètre\n\nPhrase une. Phrase deux est un peu plus longue.\n\n- point A\n- point B\n\n| Col A | Col B |\n| --- | --- |\n| 1 | 2 |\n| 3 | 4 |\n';
  const doc = parseDocument(md);

  it('détecte les titres et leur hiérarchie', () => {
    expect(doc.sections.map((s) => s.title)).toEqual(['', 'Titre', 'Périmètre']);
    expect(doc.sections[2]?.level).toBe(2);
    expect(doc.sections[2]?.parent).toBe(1);
  });

  it('détecte les tableaux, leurs en-têtes et leurs lignes', () => {
    expect(doc.tables).toHaveLength(1);
    expect(doc.tables[0]?.header).toEqual(['Col A', 'Col B']);
    expect(doc.tables[0]?.rows).toEqual([['1', '2'], ['3', '4']]);
  });

  it('détecte les listes et découpe les phrases', () => {
    expect(doc.segments.filter((s) => s.kind === 'item').map((s) => s.text)).toEqual(['point A', 'point B']);
    expect(doc.segments.filter((s) => s.kind === 'sentence')).toHaveLength(2);
  });

  it('ne coupe pas une phrase sur une abréviation courante', () => {
    const d = parseDocument('## S\n\nVoir art. 32 du RGPD pour les mesures. Une autre phrase suit ici.');
    expect(d.segments.map((s) => s.text)).toEqual(['Voir art. 32 du RGPD pour les mesures.', 'Une autre phrase suit ici.']);
  });

  it('un titre de niveau 1 qui coiffe plusieurs sections est le titre du document, pas une section dédiée', () => {
    const d = parseDocument('# Plan\n\n## A\n\ntexte\n\n## B\n\ntexte');
    expect(d.sections.find((s) => s.title === 'Plan')?.scopeRoot).toBe(false);
    expect(d.sections.find((s) => s.title === 'A')?.scopeRoot).toBe(true);
  });
});

describe('normalisation et sécurité des textes', () => {
  it('unifie les fins de ligne et retire les caractères de contrôle et invisibles', () => {
    expect(normalizeText('a\r\nb\u0000c​d')).toBe('a\nbcd');
  });

  it('replie accents, ligatures, apostrophes et traits d’union', () => {
    expect(fold('L’ÉTÉ d’œuvre non-conformité')).toBe('l ete d oeuvre non conformite');
  });

  it('neutralise balises HTML et schémas exécutables, sans jamais les interpréter', () => {
    const r = sanitizeDocument('<script>alert(1)</script> [x](javascript:alert(1)) <img src=x onerror=alert(1)>');
    expect(r.text).not.toMatch(/<script|<img/i);
    expect(r.text).not.toMatch(/javascript:/i);
    expect(r.neutralized).toBeGreaterThanOrEqual(3);
  });

  it('refuse un document vide ou trop long', () => {
    expect(() => sanitizeDocument('   ')).toThrow(DocImportError);
    expect(() => sanitizeDocument('a'.repeat(MAX_DOC_CHARS + 1))).toThrow(DocImportError);
  });

  const file = (name: string, bytes: Uint8Array | string, type = 'text/plain') => {
    const data = typeof bytes === 'string' ? new TextEncoder().encode(bytes) : bytes;
    return { name, size: data.length, type, arrayBuffer: async () => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer };
  };

  it('valide le format des fichiers importés (extension, taille, binaire, encodage)', async () => {
    await expect(readImportFile(file('a.exe', 'x'))).rejects.toMatchObject({ code: 'ext' });
    await expect(readImportFile(file('a.html', '<p>x</p>', 'text/html'))).rejects.toMatchObject({ code: 'ext' });
    await expect(readImportFile(file('a.md', 'x', 'application/pdf'))).rejects.toMatchObject({ code: 'ext' });
    await expect(readImportFile({ ...file('a.md', 'x'), size: 10_000_000 })).rejects.toMatchObject({ code: 'size' });
    await expect(readImportFile(file('a.txt', new Uint8Array([65, 0, 66])))).rejects.toMatchObject({ code: 'binary' });
    await expect(readImportFile(file('a.txt', new Uint8Array([0xff, 0xfe, 0x41])))).rejects.toMatchObject({ code: 'encoding' });
    await expect(readImportFile(file('a.md', '# Bonjour\n\nTexte valide ici.'))).resolves.toMatchObject({ neutralized: 0 });
  });
});

describe('barèmes', () => {
  it.each(LAB_IDS)('%s : 12 critères et exactement 100 points', (lab) => {
    const r = rubricOf(lab);
    expect(r.criteria).toHaveLength(12);
    expect(r.criteria.reduce((n, c) => n + c.weight, 0)).toBe(100);
    expect(r.threshold).toBe(70);
    expect(new Set(r.criteria.map((c) => c.id)).size).toBe(12);
  });

  it.each(LAB_IDS)('%s : chaque critère est complet et au moins un critère est bloquant', (lab) => {
    const r = rubricOf(lab);
    for (const c of r.criteria) {
      expect(c.name.fr && c.name.en && c.description.fr && c.description.en && c.tip.fr && c.tip.en, c.id).toBeTruthy();
      expect(c.elements.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.minElements, c.id).toBeLessThanOrEqual(c.elements.length);
      expect(c.minQuality, c.id).toBeLessThanOrEqual(c.quality.length);
      expect(c.sources.length, c.id).toBeGreaterThan(0);
      expect(c.headingHints.length, c.id).toBeGreaterThan(0);
    }
    // Le barème d'audit ISO n'a aucun fondement exploitable vérifié : décision V1.6.6, aucun critère bloquant.
    expect(r.criteria.some((c) => c.blocking)).toBe(lab !== 'iso');
  });

  it.each(LAB_IDS)('%s : les règles de cohérence visent des critères existants', (lab) => {
    const r = rubricOf(lab);
    const ids = new Set(r.criteria.map((c) => c.id));
    for (const rule of r.consistency) for (const id of rule.criteria) expect(ids.has(id), `${rule.id} → ${id}`).toBe(true);
  });
});

describe('documents de test fictifs (24 documents français)', () => {
  it.each(LAB_IDS)('%s : excellent = validé et au moins 75/100 (moteur 2 : exigence de détail vérifiable)', (lab) => {
    const r = run(lab, 'excellent');
    expect(r.scoreCenti / 100).toBeGreaterThanOrEqual(75);
    expect(r.status).toBe('validated');
    expect(r.blockers).toEqual([]);
    expect(r.violations).toEqual([]);
  });

  it.each(LAB_IDS)('%s : correct mais incomplet = non validé, entre 35 et 69/100', (lab) => {
    const r = run(lab, 'incomplete');
    expect(r.status).toBe('not-validated');
    expect(r.scoreCenti / 100).toBeGreaterThanOrEqual(35);
    expect(r.scoreCenti / 100).toBeLessThan(70);
  });

  it.each(LAB_IDS)('%s : insuffisant = non validé, moins de 15/100, bloquants non satisfaits', (lab) => {
    const r = run(lab, 'insufficient');
    expect(r.status).toBe('not-validated');
    expect(r.scoreCenti / 100).toBeLessThan(15);
    if (lab === 'iso') expect(r.blockers).toEqual([]);
    else expect(r.blockers.length).toBeGreaterThan(0);
    expect(r.recommendations.length).toBeGreaterThan(0);
  });

  it.each(LAB_IDS)('%s : erreurs et contradictions = incohérences détectées, non validé', (lab) => {
    const r = run(lab, 'contradictory');
    expect(r.violations.length).toBeGreaterThan(0);
    expect(r.status).toBe('not-validated');
    expect(r.criteria.some((c) => c.state === 'contradictory')).toBe(true);
    for (const v of r.violations) expect(v.excerpts.length).toBeGreaterThan(0);
  });

  it.each(LAB_IDS)('%s : le classement excellent > incomplet > insuffisant est strict', (lab) => {
    const s = (k: string) => run(lab, k).scoreCenti;
    expect(s('excellent')).toBeGreaterThan(s('incomplete'));
    expect(s('incomplete')).toBeGreaterThan(s('insufficient'));
  });

  it.each(['pssi', 'pra', 'tprm'] as LabKey[])('%s : le document excellent en anglais est aussi validé', (lab) => {
    const r = run(lab, 'en-excellent');
    expect(r.status).toBe('validated');
    expect(r.scoreCenti / 100).toBeGreaterThanOrEqual(75);
  });
});

describe('notation reproductible', () => {
  it('même document + même barème ⇒ même rapport, octet pour octet', () => {
    for (const lab of LAB_IDS) {
      const a = run(lab, 'excellent');
      const b = run(lab, 'excellent');
      expect(JSON.stringify(a)).toBe(JSON.stringify(b));
    }
  });

  it('une variante CRLF du même texte donne la même note', () => {
    const lf = FIXTURES.pssi.excellent ?? '';
    const a = evaluateText(lf, RUBRICS.pssi);
    const b = evaluateText(lf.replace(/\n/g, '\r\n'), RUBRICS.pssi);
    expect(b.scoreCenti).toBe(a.scoreCenti);
    expect(b.documentHash).toBe(a.documentHash);
  });

  it('les points de chaque critère s’additionnent exactement à la note', () => {
    const r = run('pca', 'excellent');
    expect(r.criteria.reduce((n, c) => n + c.pointsCenti, 0)).toBe(r.scoreCenti);
    for (const c of r.criteria) expect(c.pointsCenti).toBeLessThanOrEqual(c.maxCenti);
    expect(r.criteria.reduce((n, c) => n + c.maxCenti, 0)).toBe(10000);
  });

  it('l’empreinte du document est stable et sensible au contenu', () => {
    expect(hashText('abc')).toBe(hashText('abc'));
    expect(hashText('abc')).not.toBe(hashText('abd'));
  });

  it('formate les points sans flottant parasite', () => {
    expect(formatPoints(1250, 'fr-FR')).toBe('12,5');
    expect(formatPoints(1000, 'en-US')).toBe('10');
  });
});

describe('seuil de validation et critères bloquants', () => {
  it('le seuil par défaut est 70 et il est configurable', () => {
    const doc = FIXTURES.pssi.excellent ?? '';
    const base = evaluateText(doc, RUBRICS.pssi);
    expect(base.threshold).toBe(70);
    expect(evaluateText(doc, RUBRICS.pssi, { threshold: 99 }).status).toBe('not-validated');
    expect(evaluateText(doc, RUBRICS.pssi, { threshold: 99 }).reasons).toContain('below-threshold');
    expect(evaluateText(FIXTURES.pssi.incomplete ?? '', RUBRICS.pssi, { threshold: 40 }).status).toBe('validated');
  });

  it('un document au-dessus du seuil reste non validé si un critère bloquant n’est pas satisfait', () => {
    const doc = (FIXTURES.pssi.excellent ?? '').replace(/## 6\. Gestion des risques[\s\S]*?## 7\./, '## 7.');
    const r = evaluateText(doc, RUBRICS.pssi);
    expect(r.scoreCenti).toBeGreaterThanOrEqual(7000);
    expect(r.blockers).toContain('risk');
    expect(r.status).toBe('not-validated');
    expect(r.reasons).toEqual(['blocker']);
  });

  it('retirer le tableau d’analyse d’impact fait chuter le critère bloquant du PCA', () => {
    const doc = (FIXTURES.pca.excellent ?? '').replace(/## 2\. Analyse d'impact[\s\S]*?## 3\./, '## 3.');
    const r = evaluateText(doc, RUBRICS.pca);
    expect(r.criteria.find((c) => c.criterionId === 'bia')?.blockerUnmet).toBe(true);
    expect(r.status).toBe('not-validated');
  });
});

describe('états d’un critère : au-delà du mot-clé', () => {
  const crit = (r: Report, id: string) => r.criteria.find((c) => c.criterionId === id)!;

  it('distingue absent, mentionné, développé sans justification et correctement justifié', () => {
    expect(crit(run('pssi', 'insufficient'), 'risk').state).toBe('absent');
    const states = new Set(run('pssi', 'incomplete').criteria.map((c) => c.state));
    expect(states.has('partial')).toBe(true);
    expect(states.has('developed')).toBe(true);
    expect(crit(run('pssi', 'excellent'), 'risk').state).toBe('justified');
    // Les mêmes mots, sans développement : ni « développé » ni « justifié ».
    const mention = '## Gestion des risques\n\nLes risques sont gérés avec une méthode.';
    expect(['mentioned', 'absent']).toContain(crit(evaluateText(mention, RUBRICS.pssi), 'risk').state);
  });

  it('conserve des extraits de preuve cités mot pour mot dans le document', () => {
    const text = FIXTURES.pssi.excellent ?? '';
    const r = run('pssi', 'excellent');
    for (const c of r.criteria) {
      expect(c.evidence.length).toBeGreaterThan(0);
      for (const e of c.evidence) {
        const stripped = e.quote.replace(/…$/, '');
        expect(text.replace(/\*\*|`/g, '').replace(/\s+/g, ' ')).toContain(stripped.slice(0, 40));
      }
    }
  });

  it('un « non applicable » justifié est reconnu et ne pénalise pas le critère', () => {
    const base = FIXTURES.tprm.excellent ?? '';
    const withNa = base.replace(/## 8\. Sous-traitance en cascade[\s\S]*?## 9\./, "## 8. Sous-traitance en cascade\n\nCe critère est non applicable : aucun fournisseur du périmètre ne sous-traite, car les services sont fournis par les fournisseurs eux-mêmes et les contrats l'interdisent.\n\n## 9.");
    const r = evaluateText(withNa, RUBRICS.tprm);
    expect(r.criteria.find((c) => c.criterionId === 'fourth-party')?.state).toBe('na-justified');
    // Un « non applicable » sans justification n’est pas accepté.
    const bare = base.replace(/## 8\. Sous-traitance en cascade[\s\S]*?## 9\./, '## 8. Sous-traitance en cascade\n\nNon applicable.\n\n## 9.');
    expect(evaluateText(bare, RUBRICS.tprm).criteria.find((c) => c.criterionId === 'fourth-party')?.state).not.toBe('na-justified');
  });

  it('détecte des incohérences par extraction de valeurs (RTO > DMIA, RPO < sauvegarde, identifiants non définis)', () => {
    expect(run('pca', 'contradictory').violations.map((v) => v.ruleId)).toEqual(expect.arrayContaining(['rto-above-mtpd', 'rto-duplicate-conflict']));
    expect(run('ebios', 'contradictory').violations.map((v) => v.ruleId)).toEqual(expect.arrayContaining(['dangling-sr', 'dangling-er', 'severity-conflict']));
    const rpo = '## Objectifs de reprise\n\nLe RPO est de 15 minutes pour la paie.\n\n## Sauvegarde\n\nLa sauvegarde est quotidienne, effectuée chaque nuit.';
    expect(evaluateText(rpo, RUBRICS.pra).violations.map((v) => v.ruleId)).toContain('rpo-vs-backup');
    const withReplication = `${rpo}\n\nLa base est répliquée en continu vers le site secondaire.`;
    expect(evaluateText(withReplication, RUBRICS.pra).violations.map((v) => v.ruleId)).not.toContain('rpo-vs-backup');
  });

  it('refuse qu’un audit interne revendique une certification', () => {
    expect(run('iso', 'contradictory').violations.map((v) => v.ruleId)).toContain('certification-claim');
  });
});

/** Document « bourré » de mots-clés : chaque titre attendu, puis les radicaux du barème sans contenu réel. */
function stuffed(rubric: Rubric, variant: 'list' | 'padded' | 'repeated' | 'one-paragraph'): string {
  const word = (t: string) => (t.split('+')[0] ?? t).replace(/\$$/, '');
  const sections = rubric.criteria.map((c) => {
    const heading = (c.headingHints[0] ?? c.id).replace(/\$$/, '');
    const terms = c.elements.flatMap((e) => e.terms.slice(0, 4).map(word));
    const quality = 'RSSI direction ISO 27001 annuel 24 heures 4 h car afin de';
    let body: string;
    if (variant === 'list') body = `${terms.join(', ')}, ${quality.split(' ').join(', ')}`;
    else if (variant === 'padded') body = terms.map((t) => `et notre ${t}`).join(' ') + ` et notre ${quality}`;
    else if (variant === 'repeated') body = Array.from({ length: 4 }, () => `${terms.join(' ')} ${quality}.`).join('\n');
    else body = terms.join(' ');
    return `## ${heading}\n\n${body}`;
  });
  const all = sections.join('\n\n');
  return variant === 'one-paragraph' ? `# Document\n\n${rubric.criteria.map((c) => `## ${c.headingHints[0] ?? c.id}`).join('\n\n')}\n\n${all.replace(/## /g, '')}` : `# Document\n\n${all}`;
}

describe('un document bourré de bons mots-clés sans contenu réel n’est pas validé', () => {
  for (const lab of LAB_IDS) {
    for (const variant of ['list', 'padded', 'repeated', 'one-paragraph'] as const) {
      it(`${lab} (${variant}) : non validé, sous le seuil`, () => {
        const r = evaluateText(stuffed(RUBRICS[lab], variant), RUBRICS[lab]);
        expect(r.status).toBe('not-validated');
        expect(r.scoreCenti / 100).toBeLessThan(70);
      });
    }
  }

  it('l’alerte d’intégrité est levée et fait échouer la validation à elle seule', () => {
    const r = evaluateText(stuffed(RUBRICS.pssi, 'list'), RUBRICS.pssi);
    expect(r.integrity.stuffing).toBe(true);
    expect(r.reasons).toContain('integrity');
    expect(r.recommendations.some((x) => x.kind === 'stuffing')).toBe(true);
  });

  it('le même vocabulaire, développé en phrases réelles, est reconnu (le moteur ne punit pas le vocabulaire)', () => {
    expect(run('pssi', 'excellent').integrity.stuffing).toBe(false);
  });
});

describe('interface d’un fournisseur sémantique : il propose, le moteur de règles dispose', () => {
  const doc = FIXTURES.pssi.incomplete ?? '';
  const base = evaluateText(doc, RUBRICS.pssi);

  it('une proposition dont l’extrait est inventé est écartée et ne change aucun point', () => {
    const liar: EvidenceProvider = {
      id: 'ia-locale-test',
      propose: ({ criterion }) => criterion.elements.map((e) => ({ criterionId: criterion.id, elementId: e.id, quote: 'Cette phrase tout à fait inventée n’existe nulle part dans le document' })),
    };
    const r = evaluateText(doc, RUBRICS.pssi, { providers: [liar] });
    expect(r.rejectedProposals).toBeGreaterThan(0);
    expect(r.scoreCenti).toBe(base.scoreCenti);
    expect(r.criteria.map((c) => c.state)).toEqual(base.criteria.map((c) => c.state));
  });

  it('une proposition dont l’extrait figure dans le document est retenue comme preuve, sans attribuer de points directement', () => {
    const sentence = 'Les mots de passe comptent au moins 14 caractères et sont changés à chaque suspicion de compromission.';
    const text = `${doc}\n\n## Identités et accès\n\n${sentence}`;
    const without = evaluateText(text, RUBRICS.pssi);
    const honest: EvidenceProvider = {
      id: 'ia-locale-test',
      propose: ({ criterion }) => (criterion.id === 'access' ? [{ criterionId: 'access', elementId: 'passwords', quote: sentence }] : []),
    };
    const r = evaluateText(text, RUBRICS.pssi, { providers: [honest] });
    expect(r.rejectedProposals).toBe(0);
    expect(r.scoreCenti).toBeLessThanOrEqual(without.scoreCenti + 1000);
    expect(r.criteria.find((c) => c.criterionId === 'access')?.state).toBe(without.criteria.find((c) => c.criterionId === 'access')?.state);
  });

  it('un fournisseur ne peut pas viser un élément inexistant ni un autre critère', () => {
    const rogue: EvidenceProvider = {
      id: 'rogue',
      propose: ({ criterion }) => [{ criterionId: 'autre', elementId: criterion.elements[0]?.id ?? 'x', quote: 'x' }, { criterionId: criterion.id, elementId: 'inconnu', quote: 'Le RSSI est responsable de la sécurité' }],
    };
    const r = evaluateText(doc, RUBRICS.pssi, { providers: [rogue] });
    expect(r.scoreCenti).toBe(base.scoreCenti);
    expect(r.rejectedProposals).toBeGreaterThan(0);
  });
});

describe('rapport : recommandations et comparaison de deux tentatives', () => {
  it('les recommandations guident sans rédiger : identifiants uniquement, aucun texte proposé', () => {
    const r = run('pssi', 'incomplete');
    expect(r.recommendations.length).toBeGreaterThan(5);
    for (const rec of r.recommendations) {
      expect(Object.keys(rec).every((k) => ['kind', 'criterionId', 'elementId', 'quality', 'ruleId', 'gainCenti'].includes(k))).toBe(true);
    }
    const gains = r.recommendations.map((x) => x.gainCenti);
    expect([...gains].sort((a, b) => b - a)).toEqual(gains);
  });

  it('compare deux tentatives : écart de note, critères améliorés et bloquants résolus', () => {
    const before = run('pssi', 'insufficient');
    const after = run('pssi', 'excellent');
    const cmp = compareReports(before, after);
    expect(cmp.scoreDeltaCenti).toBe(after.scoreCenti - before.scoreCenti);
    expect(cmp.statusBefore).toBe('not-validated');
    expect(cmp.statusAfter).toBe('validated');
    expect(cmp.blockersResolved.sort()).toEqual([...before.blockers].sort());
    expect(cmp.blockersAppeared).toEqual([]);
    expect(cmp.criteria.every((c) => c.deltaCenti >= 0)).toBe(true);
  });

  it('un rapport ne contient que des identifiants et des extraits du document (aucun champ libre ajouté)', () => {
    const r = run('pssi', 'excellent');
    const json = JSON.stringify(r);
    expect(json).not.toMatch(/https?:\/\//);
    expect(r.method).toBe('contextual');
  });
});

describe('évaluation sur document analysé', () => {
  it('evaluateParsed et evaluateText coïncident', () => {
    const t = FIXTURES.pra.excellent ?? '';
    expect(JSON.stringify(evaluateParsed(parseDocument(t), RUBRICS.pra))).toBe(JSON.stringify(evaluateText(t, RUBRICS.pra)));
  });
});
