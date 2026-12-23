import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Sans service worker : sous Firefox en CI, la mise en cache hors ligne pendant l'analyse axe fait planter l'onglet (« Page crashed »).
// Le hors ligne est couvert par app.spec.ts.
test.use({ serviceWorkers: 'block' });

const CTF = ['App - Script', 'App - Système', 'Cracking', 'Cryptanalyse', 'Forensic', 'Programmation', 'Réaliste', 'Réseau', 'Stéganographie', 'Web - Client', 'Web - Serveur'];

function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

async function axe(page: Page, label: string) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${label} ${v.id} ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
}

async function onboard(page: Page) {
  await page.goto('./');
  await page.getByRole('button', { name: /Démarrer en débutant/ }).click();
  await expect(page).toHaveURL(/#\/parcours/);
}

test('accueil : boutons vers Formation et CTF, « Objectif personnel » remplacé par la section « CTF recommandé pour vous » @cross', async ({ page }) => {
  const errors = watchErrors(page);
  await page.setViewportSize({ width: 1400, height: 900 });
  await onboard(page);
  await page.goto('./#/');
  const hero = page.locator('.hero-actions');
  await expect(hero.getByRole('link', { name: 'Accéder à la formation' })).toHaveAttribute('href', /#\/formation$/);
  await expect(hero.getByRole('link', { name: 'Découvrir les CTF' })).toHaveAttribute('href', /#\/ctf$/);
  await expect(page.getByRole('heading', { name: /objectifs? personnels?/i })).toHaveCount(0);
  await expect(page.getByLabel('Nouvel objectif')).toHaveCount(0);
  // Section de recommandation CTF avec progression CTF (comme la progression et les recommandations de cours).
  await expect(page.getByRole('heading', { name: 'Progression CTF' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'CTF recommandé pour vous' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'CTF recommandé pour vous' })).toHaveCount(0);
  // Progression globale avant les progressions formation et CTF ; recommandations dans l'autre colonne.
  const [yGlobal, yProg, yCtf] = (await Promise.all(['Progression globale', 'Progression formation', 'Progression CTF'].map(async (n) => (await page.getByRole('heading', { name: n }).boundingBox())!.y))) as [number, number, number];
  expect(yGlobal).toBeLessThan(yProg);
  expect(yProg).toBeLessThan(yCtf);
  const xReco = (await page.getByRole('heading', { name: 'Cours recommandé pour vous' }).boundingBox())!.x;
  expect(xReco).toBeGreaterThan((await page.getByRole('heading', { name: 'Progression formation' }).boundingBox())!.x + 100);
  await expect(page.getByTestId('global-progress')).toContainText('0 éléments réussis');
  await hero.getByRole('link', { name: 'Accéder à la formation' }).click();
  await expect(page).toHaveURL(/#\/formation/);
  await page.goto('./#/');
  await hero.getByRole('link', { name: 'Découvrir les CTF' }).click();
  await expect(page).toHaveURL(/#\/ctf$/);
  expect(errors).toEqual([]);
});

test('page Formation : huit cartes, VM Lab en construction, AI Lab et anciennes routes conservés @cross', async ({ page }) => {
  const errors = watchErrors(page);
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto('./#/formation');
  await expect(page.getByRole('heading', { level: 1, name: 'Formation' })).toBeVisible();
  const cards = page.locator('[data-testid^="section-card-"]');
  await expect(page.getByRole('heading', { name: 'Progression formation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cours recommandé pour vous' })).toBeVisible();
  await expect(cards).toHaveCount(8);
  const titles = await cards.locator('h3').allInnerTexts();
  expect(titles).toEqual(['Catalogue des cours', 'Laboratoires', 'AI Lab', 'VM Lab', 'Évaluations', 'Parcours', 'Révisions', 'Glossaire']);
  const hrefs = await cards.locator('a.card-link').evaluateAll((els) => els.map((e) => (e.getAttribute('href') ?? '').replace(/^.*#/, '')));
  expect(hrefs).toEqual(['/catalogue', '/laboratoires', '/ai-lab', '/vm-lab', '/evaluations', '/parcours', '/revisions', '/glossaire']);
  await expect(page.getByTestId('section-card-vmlab')).toContainText('En construction');
  await axe(page, 'formation');
  // Le bouton Formation du header reste marqué actif sur la page et sur une sous-rubrique.
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(nav.getByRole('link', { name: 'Formation' })).toHaveClass(/active/);
  await page.getByTestId('section-card-ailab').getByRole('link').click();
  await expect(page).toHaveURL(/#\/ai-lab$/);
  await expect(nav.getByRole('link', { name: 'Formation' })).toHaveClass(/active/);
  // VM Lab : page en construction.
  await page.goto('./#/formation');
  await page.getByTestId('section-card-vmlab').getByRole('link').click();
  await expect(page).toHaveURL(/#\/vm-lab$/);
  await expect(page.getByRole('heading', { level: 1, name: 'VM Lab' })).toBeVisible();
  await expect(page.getByTestId('under-construction')).toContainText('En cours de construction');
  await axe(page, 'vm-lab');
  // Anciennes routes toujours servies.
  for (const [route, h1] of [['catalogue', 'Formations'], ['laboratoires', 'Laboratoires'], ['evaluations', 'Évaluations'], ['parcours', 'Parcours pédagogiques'], ['revisions', 'Révisions'], ['glossaire', 'Glossaire'], ['ai-lab', 'AI Lab']] as const) {
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1, name: h1 })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('page CTF : onze disciplines, toutes en construction @cross', async ({ page }) => {
  const errors = watchErrors(page);
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto('./#/ctf');
  await expect(page.getByRole('heading', { level: 1, name: 'CTF' })).toBeVisible();
  await expect(page.getByRole('note')).toContainText('bientôt');
  const cards = page.locator('[data-testid^="section-card-"]');
  await expect(page.getByRole('heading', { name: 'Progression CTF' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'CTF recommandé pour vous' })).toBeVisible();
  await expect(page.getByText('Aucune épreuve CTF n’est encore disponible')).toBeVisible();
  await expect(cards).toHaveCount(11);
  expect(await cards.locator('h3').allInnerTexts()).toEqual(CTF);
  await expect(cards.locator('.badge', { hasText: 'En construction' })).toHaveCount(11);
  await axe(page, 'ctf');
  await page.getByTestId('section-card-forensic').getByRole('link').click();
  await expect(page).toHaveURL(/#\/ctf\/forensic$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Forensic' })).toBeVisible();
  await expect(page.getByTestId('under-construction')).toContainText('en préparation');
  await page.getByRole('link', { name: 'Retour aux CTF' }).click();
  await expect(page).toHaveURL(/#\/ctf$/);
  // Discipline inconnue : message clair, pas de crash.
  await page.goto('./#/ctf/inconnue');
  await expect(page.getByTestId('under-construction')).toContainText('n’existe pas');
  expect(errors).toEqual([]);
});

test('pages Formation et CTF en anglais, sans français résiduel', async ({ page }) => {
  await page.addInitScript(() => {
    try { localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ freeMode: true, reduceMotion: true, lang: 'en' })); } catch { /* ignoré */ }
  });
  for (const route of ['formation', 'ctf', 'ctf/cracking', 'vm-lab']) {
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const text = await page.locator('main').innerText();
    expect(text, route).not.toMatch(/\b(Formation|Laboratoires|Évaluations|Réaliste|Réseau|bientôt)\b/);
  }
  await page.goto('./#/ctf');
  await expect(page.locator('main h3')).toContainText(['Cryptanalysis', 'Forensics', 'Steganography', 'Web - Server']);
  await page.goto('./#/formation');
  await expect(page.getByRole('heading', { level: 1, name: 'Training' })).toBeVisible();
});

test('mobile : navigation repliée, Formation et CTF accessibles, pas de défilement horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./#/formation');
  await page.getByRole('button', { name: 'Menu' }).click();
  const nav = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(nav.getByRole('link', { name: 'CTF' })).toBeVisible();
  await nav.getByRole('link', { name: 'CTF' }).click();
  await expect(page).toHaveURL(/#\/ctf$/);
  for (const route of ['formation', 'ctf', 'vm-lab']) {
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, route).toBeLessThanOrEqual(0);
  }
});

test('popup d’XP : XP gagnée, rang actuel et XP manquante après une réussite, fermable au clavier', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => {
    try { localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ freeMode: true, reduceMotion: true })); } catch { /* ignoré */ }
  });
  await page.goto('./#/epreuve/soc-intrusion-ad');
  await expect(page.locator('.question')).toHaveCount(7);
  // Un échec ne déclenche aucune popup.
  await page.getByLabel('Réponse à la question 1').fill('PC-COMPTA-07');
  await page.getByLabel('Réponse à la question 2').fill('svc_backup');
  await page.getByRole('radio', { name: /Kerberoasting/ }).check();
  await page.getByRole('radio', { name: 'Vrai' }).check();
  await page.getByRole('radio', { name: /quasi constante/ }).check();
  await page.getByRole('checkbox', { name: /Isoler PC-COMPTA-07/ }).check();
  await page.getByRole('checkbox', { name: /comptes utilisés par/ }).check();
  await page.getByRole('checkbox', { name: /Bloquer la destination/ }).check();
  await page.getByRole('radio', { name: /capturer la mémoire vive/ }).check();
  await page.getByRole('button', { name: 'Valider mes réponses' }).click();
  const save = page.getByRole('button', { name: 'Enregistrer mon évaluation' });
  if (await save.isVisible().catch(() => false)) await save.click();
  const popup = page.getByTestId('xp-popup');
  await expect(popup).toBeVisible();
  await expect(popup.getByRole('heading', { name: 'Examen réussi' })).toBeVisible();
  await expect(page.getByTestId('xp-popup-gained')).toContainText('+90 XP');
  await expect(page.getByTestId('xp-popup-rank')).toHaveText('Recrue');
  await expect(page.getByTestId('xp-popup-missing')).toContainText('Il vous manque 60 XP');
  await axe(page, 'popup xp');
  // Fermeture : Échap (le focus reste sur le bilan de l'évaluation).
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('popup d’XP : AI Lab validé — aucune XP inventée, mention explicite', async ({ page }) => {
  const { readFileSync } = await import('node:fs');
  const { resolve } = await import('node:path');
  const text = readFileSync(resolve(process.cwd(), 'src/core/ai-lab/__fixtures__/pssi/excellent.md'), 'utf8');
  await page.addInitScript(() => {
    try { localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ freeMode: true, reduceMotion: true })); } catch { /* ignoré */ }
  });
  await page.goto('./#/ai-lab/pssi-writing');
  await page.getByTestId('ail-tab-editor').click();
  await page.locator('textarea.ail-textarea').fill(text);
  await page.getByRole('button', { name: 'Soumettre pour évaluation' }).click();
  await expect(page.getByTestId('ail-status')).toHaveText('Validé');
  await expect(page.getByTestId('xp-popup-gained')).toContainText('+0 XP');
  await expect(page.getByTestId('xp-popup-note')).toContainText('aucune règle');
  await expect(page.getByTestId('xp-popup-rank')).toHaveText('Recrue');
  // Fermeture au clavier via le bouton.
  await page.getByRole('button', { name: 'Fermer' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('xp-popup')).toHaveCount(0);
});
