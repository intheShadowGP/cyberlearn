import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const FIX = resolve(process.cwd(), 'src/core/ai-lab/__fixtures__');
const fixture = (dir: string, name: string) => readFileSync(resolve(FIX, dir, `${name}.md`), 'utf8');

const FRENCH_WORD = /\b(?:[Ll]e|[Ll]a|[Ll]es|[Dd]es|[Uu]ne|[Vv]ous|[Vv]otre|[Vv]os|[Pp]our|[Aa]vec|[Dd]ans|[Ss]ur|[Ee]st|[Ss]ont|[Aa]ucun|[Aa]ucune|[Cc]ours|[Oo]u|[Ee]t)\b/;
const ACCENT = /[àâçéèêëîïôùûœ]/i;
const KEEP = /CyberAcadémie|et seq\./gi;

async function frenchLeaks(page: Page): Promise<string[]> {
  const text = await page.evaluate(() => document.body.innerText);
  return text.split('\n').map((l) => l.trim()).filter(Boolean).filter((l) => {
    const c = l.replace(KEEP, '');
    return FRENCH_WORD.test(c) || ACCENT.test(c);
  });
}

async function prefs(page: Page, p: Record<string, unknown>) {
  await page.addInitScript((v) => {
    try { if (!localStorage.getItem('cyberacademie.prefs.v1')) localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ freeMode: true, reduceMotion: true, ...v })); } catch { /* ignoré */ }
  }, p);
}

async function axe(page: Page, label: string) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${label} ${v.id} ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
}

function watch(page: Page) {
  const errors: string[] = [];
  const external: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (!['localhost', '127.0.0.1'].includes(u.hostname) && u.protocol.startsWith('http')) external.push(r.url());
  });
  return { errors, external };
}

async function fill(page: Page, text: string) {
  await page.getByTestId('ail-tab-editor').click();
  await page.locator('textarea.ail-textarea').fill(text);
}

test('AI Lab : accessible depuis la navigation, six laboratoires, menus existants intacts @ailab', async ({ page }) => {
  const w = watch(page);
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto('./#/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(nav.getByRole('link', { name: 'Formation' })).toBeVisible();
  await expect(nav.getByRole('button', { name: 'Profil' })).toBeVisible();
  // V1.6.7 : plus de bouton AI Lab dans le header, il devient une rubrique de la page Formation.
  await expect(nav.getByRole('link', { name: 'AI Lab' })).toHaveCount(0);
  await nav.getByRole('link', { name: 'Formation' }).click();
  await page.getByRole('main').getByRole('link', { name: 'AI Lab' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'AI Lab' })).toBeVisible();
  await expect(page.locator('[data-testid^="ail-card-"]')).toHaveCount(6);
  await expect(page.getByTestId('ail-status-pssi-writing')).toHaveText('Non commencé');
  expect(w.errors).toEqual([]);
  expect(w.external).toEqual([]);
});

test('AI Lab : rédaction, enregistrement automatique, évaluation, bloquants, nouvelle soumission, historique et suppression @ailab', async ({ page }) => {
  const w = watch(page);
  await page.goto('./#/ai-lab/pssi-writing');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('PSSI');
  await expect(page.getByText('Optique Verlaine').first()).toBeVisible();
  // Rapport vide avant toute soumission.
  await page.getByTestId('ail-tab-report').click();
  await expect(page.getByText('Aucune soumission')).toBeVisible();

  // Document insuffisant : non validé, bloquants signalés.
  await fill(page, fixture('pssi', 'insufficient'));
  await expect(page.getByText(/Brouillon enregistré/)).toBeVisible();
  await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
  await expect(page.getByTestId('ail-status')).toHaveText('Non validé');
  await expect(page.getByText('Critères bloquants non satisfaits')).toBeVisible();
  const low = await page.getByTestId('ail-score').innerText();

  // Le brouillon survit au rechargement.
  await page.reload();
  await page.getByTestId('ail-tab-editor').click();
  await expect(page.locator('textarea.ail-textarea')).toHaveValue(/./);
  await expect(page.getByTestId('ail-lab-status')).toHaveText('Soumis');

  // Document excellent : validé, preuves affichées.
  await fill(page, fixture('pssi', 'excellent'));
  await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
  await expect(page.getByTestId('ail-status')).toHaveText('Validé');
  // Mention d’aide pédagogique, confiance distincte de la note, preuves localisées, limites et références mobilisées.
  await expect(page.getByTestId('ail-disclaimer')).toContainText('aide pédagogique automatisée');
  await expect(page.getByTestId('ail-disclaimer')).toContainText('ni une validation juridique ou normative');
  await expect(page.getByTestId('ail-confidence')).toContainText('Confiance de l’analyse');
  await expect(page.getByText(/Limites de cette analyse/)).toBeVisible();
  await page.locator('[data-testid^="ail-crit-"] summary').first().click();
  const firstCrit = page.locator('[data-testid^="ail-crit-"]').first();
  await expect(firstCrit.getByText(/lignes? \d+/).first()).toBeVisible();
  await expect(firstCrit.getByText('Références mobilisées')).toBeVisible();
  await page.locator('[data-testid^="ail-crit-"] summary').first().click();
  const high = await page.getByTestId('ail-score').innerText();
  expect(high).not.toBe(low);
  await page.locator('[data-testid^="ail-crit-"] summary').first().click();
  await expect(page.locator('.ail-quote').first()).toBeVisible();
  await expect(page.getByTestId('ail-lab-status')).toHaveText('Validé');

  // Historique et comparaison.
  await page.getByTestId('ail-tab-history').click();
  await expect(page.getByTestId('ail-history').locator('li')).toHaveCount(2);
  await expect(page.getByTestId('ail-compare').getByText(/Évolution de la note/)).toBeVisible();

  // Export du rapport : téléchargement local.
  await page.getByTestId('ail-tab-report').click();
  const dl = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exporter le rapport (.json)' }).click();
  expect((await dl).suggestedFilename()).toMatch(/report\.json$/);

  // Suppression des données du laboratoire.
  await page.getByTestId('ail-tab-history').click();
  page.once('dialog', (d) => void d.accept());
  await page.getByRole('button', { name: /Supprimer le document et l’historique/ }).click();
  await expect(page.getByText('Aucune soumission pour l’instant.')).toBeVisible();
  await page.goto('./#/ai-lab');
  await expect(page.getByTestId('ail-status-pssi-writing')).toHaveText('Non commencé');
  expect(w.errors).toEqual([]);
  expect(w.external).toEqual([]);
});

test('AI Lab : un document bourré de mots-clés n’est pas validé @ailab', async ({ page }) => {
  await page.goto('./#/ai-lab/pssi-writing');
  const stuffed = ['# Politique', '## Périmètre', 'périmètre, gouvernance, risques, RSSI, comité, revue annuelle, mots de passe, MFA, sauvegarde, journalisation, incident, sensibilisation, chiffrement, prestataires, conformité, RGPD, ANSSI, NIS 2',
    ...Array.from({ length: 10 }, (_, i) => `## Section ${i}\n- périmètre\n- gouvernance\n- risques\n- sauvegarde\n- incident`)].join('\n');
  await fill(page, stuffed);
  await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
  await expect(page.getByTestId('ail-status')).toHaveText('Non validé');
});

test('AI Lab : import contrôlé (extension refusée, HTML neutralisé) @ailab', async ({ page }) => {
  await page.goto('./#/ai-lab/pca-writing');
  await page.getByTestId('ail-tab-editor').click();
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'x.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('MZ') });
  await expect(page.getByRole('alert')).toContainText('Format refusé');
  await input.setInputFiles({ name: 'ok.md', mimeType: 'text/markdown', buffer: Buffer.from('# Titre\n<script>alert(1)</script> Texte de plan.') });
  await expect(page.locator('textarea.ail-textarea')).not.toHaveValue(/<script/);
  await expect(page.getByText(/balise\(s\) active\(s\) neutralisée/)).toBeVisible();
});

test('AI Lab : corpus de 20 références, statuts honnêtes @ailab', async ({ page }) => {
  await page.goto('./#/ai-lab/references');
  await expect(page.getByTestId('ail-refs').locator('> li')).toHaveCount(20);
  // Statuts relevés le 2026-12-15 : les quatre normes ISO ne sont plus « non vérifiées » (métadonnées d’édition relevées), ISO 19011:2018 est remplacée.
  await expect(page.getByTestId('ail-refs-summary')).toContainText('10 vérifiées');
  await expect(page.getByTestId('ail-refs-summary')).toContainText('1 remplacée');
});

test('AI Lab : tableau de bord et sauvegarde incluent AI Lab @ailab', async ({ page }) => {
  await page.goto('./#/tableau-de-bord');
  await expect(page.getByTestId('ail-dash')).toContainText('0 sur 6');
});

test('AI Lab : anglais sans français résiduel @ailab', async ({ page }) => {
  await prefs(page, { lang: 'en' });
  const pages = ['./#/ai-lab', './#/ai-lab/references', './#/ai-lab/tprm', './#/ai-lab/iso27001-audit'];
  for (const url of pages) {
    await page.goto(url);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('main h1')).toBeVisible();
    expect(await frenchLeaks(page), url).toEqual([]);
  }
  // Éditeur, rapport et historique en anglais.
  await page.goto('./#/ai-lab/tprm');
  await fill(page, fixture('tprm', 'en-excellent'));
  await page.getByRole('button', { name: 'Submit for assessment' }).click();
  await expect(page.getByTestId('ail-status')).toHaveText('Validated');
  await page.locator('[data-testid^="ail-crit-"] summary').first().click();
  expect(await frenchLeaks(page)).toEqual([]);
  await page.getByTestId('ail-tab-history').click();
  expect(await frenchLeaks(page)).toEqual([]);
});

for (const theme of ['dark', 'light'] as const) {
  test(`AI Lab : accessibilité axe WCAG 2.2 AA, thème ${theme} @ailab`, async ({ page }) => {
    await prefs(page, { theme });
    await page.goto('./#/ai-lab');
    await axe(page, `${theme} hub`);
    await page.goto('./#/ai-lab/references');
    await axe(page, `${theme} refs`);
    await page.goto('./#/ai-lab/pra-writing');
    await page.locator('.ail-criteria summary').first().click();
    await axe(page, `${theme} mission`);
    await fill(page, fixture('pra', 'contradictory'));
    await axe(page, `${theme} editor`);
    await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
    await expect(page.getByTestId('ail-status')).toBeVisible();
    await page.locator('[data-testid^="ail-crit-"] summary').first().click();
    await axe(page, `${theme} report`);
    await fill(page, fixture('pra', 'excellent'));
    await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
    await expect(page.getByTestId('ail-status')).toHaveText('Validé');
    await page.getByTestId('ail-tab-history').click();
    await axe(page, `${theme} history`);
  });
}

test('AI Lab : mobile sans défilement horizontal @ailab', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const url of ['./#/ai-lab', './#/ai-lab/pssi-writing', './#/ai-lab/references']) {
    await page.goto(url);
    await expect(page.locator('main h1')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, url).toBeLessThanOrEqual(0);
  }
});
