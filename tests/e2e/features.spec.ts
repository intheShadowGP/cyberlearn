import { chromium, expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdtempSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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

/** Échoue l'évaluation d'un cours (aucune réponse) pour alimenter les révisions. */
async function failCourseQuiz(page: Page, courseId: string) {
  await page.goto(`./#/cours/${courseId}`);
  await page.locator('#evaluation').getByRole('button', { name: 'Commencer l’évaluation' }).click();
  await page.getByRole('button', { name: 'Valider mes réponses' }).click();
  await expect(page.getByRole('heading', { name: 'Évaluation', exact: true })).toBeVisible();
}

test('glossaire : notions extraites des leçons, recherche, sigles, lien vers le cours @cross', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('./#/glossaire');
  await expect(page.locator('.glossary .definition').first()).toBeVisible();
  // Affichage progressif : une première page, puis « Afficher plus ».
  expect(await page.locator('.glossary .definition').count()).toBe(60);
  await page.getByRole('button', { name: /Afficher 60 notions de plus/ }).click();
  const total = await page.locator('.glossary .definition').count();
  expect(total).toBe(120);
  await page.getByLabel('Rechercher une notion').fill('krbtgt');
  await expect(page.locator('.glossary .definition')).toHaveCount(1);
  await page.locator('.glossary').getByRole('link', { name: /Active Directory/ }).click();
  await expect(page).toHaveURL(/#\/cours\/d-ad-authentification/);
  await page.goto('./#/glossaire?sigles=1');
  const acronyms = await page.locator('.glossary .definition').count();
  expect(acronyms).toBeGreaterThan(5);
  expect(acronyms).toBeLessThanOrEqual(60);
  await axe(page, 'glossaire');
  expect(errors).toEqual([]);
});

test('recherche interne : cours, notions, laboratoires, parcours @cross', async ({ page }) => {
  await page.goto('./#/recherche');
  // L'index se construit de façon asynchrone ; attendre qu'il soit prêt évite une course sous charge.
  await expect(page.getByText(/Construction de l.index/)).toBeHidden({ timeout: 15000 });
  await page.getByLabel(/Cours, notions/).fill('kerberos');
  await expect(page.getByRole('heading', { name: 'Cours', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: /Active Directory : Kerberos/ })).toBeVisible();
  await page.getByLabel(/Cours, notions/).fill('modbus');
  await expect(page.getByRole('heading', { name: 'Laboratoires' })).toBeVisible();
  await page.getByLabel(/Cours, notions/).fill('analyste soc');
  await expect(page.getByRole('heading', { name: 'Parcours' })).toBeVisible();
  await page.getByRole('link', { name: 'Analyste SOC' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Analyste SOC');
  await page.goto('./#/recherche');
  await expect(page.getByText(/Construction de l.index/)).toBeHidden({ timeout: 15000 });
  await page.getByLabel(/Cours, notions/).fill('reconstruction chronologie');
  await expect(page.getByRole('heading', { name: 'Épreuves de démarche' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Reconstruction d’une chronologie/ })).toBeVisible();
  await page.goto('./#/recherche?q=zzzzzz');
  // Statut de la recherche ciblé explicitement : le bandeau PWA « nouvelle version » porte aussi role="status".
  await expect(page.getByRole('status').filter({ hasText: /résultat/ })).toContainText('0 résultat');
});

test('révisions : questions ratées, répétition espacée, discipline, flashcards du glossaire', async ({ page }) => {
  const errors = watchErrors(page);
  await failCourseQuiz(page, 'b-osi-tcpip');
  await page.goto('./#/revisions');
  await expect(page.getByText(/carte.* à revoir/)).toBeVisible();
  await page.getByRole('button', { name: /Réviser \(\d+\)/ }).click();
  await page.getByRole('button', { name: 'Afficher la réponse' }).click();
  await expect(page.getByText('Réponse', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Je savais' }).click();
  await page.getByRole('button', { name: 'Arrêter la session' }).click();
  // La carte réussie quitte la liste du jour (boîte 2, dans 3 jours).
  await page.getByLabel('Discipline', { exact: true }).selectOption('B');
  await page.getByRole('button', { name: '10 questions' }).click();
  for (let i = 0; i < 10; i++) {
    await page.getByRole('button', { name: 'Afficher la réponse' }).click();
    await page.getByRole('button', { name: i % 2 ? 'Je savais' : 'Je ne savais pas' }).click();
  }
  await expect(page.getByText(/Session terminée : 5 réussites, 5 à revoir/)).toBeVisible();
  await page.getByRole('button', { name: '10 notions au hasard' }).click();
  await expect(page.getByRole('heading', { name: /Que signifie/ })).toBeVisible();
  await axe(page, 'revisions');
  expect(errors).toEqual([]);
});

test('profil, XP issue d’activités réelles, parcours suivis (plusieurs), compétences', async ({ page }) => {
  await page.goto('./#/profil');
  await expect(page.getByText('0 XP', { exact: true })).toBeVisible();
  await page.getByLabel('Pseudonyme').fill('Ada <b>');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Pseudonyme enregistré localement.')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Pseudonyme')).toHaveValue('Ada b');

  await page.goto('./#/cours/b-osi-tcpip');
  await page.locator('.read-toggle input').first().click();
  await expect(page.locator('.read-toggle input').first()).toBeChecked();
  await page.goto('./#/profil');
  // Case cochée seule : aucune XP tant que l'évaluation du cours n'a pas été tentée.
  await expect(page.getByText('0 XP', { exact: true })).toBeVisible();
  await failCourseQuiz(page, 'b-osi-tcpip');
  await page.goto('./#/profil');
  await expect(page.getByText('10 XP', { exact: true })).toBeVisible();
  await expect(page.locator('.badge-card.earned')).toContainText('Premiers pas');

  for (const p of ['analyste-soc', 'cloud-security']) {
    await page.goto(`./#/parcours/${p}`);
    await page.getByRole('button', { name: 'Suivre ce parcours' }).click();
    await expect(page.getByRole('button', { name: 'Ne plus suivre ce parcours' })).toBeVisible();
  }
  await page.goto('./#/profil');
  await expect(page.getByRole('region', { name: 'Parcours suivis' }).or(page.locator('section', { hasText: 'Parcours suivis' })).getByRole('link')).toHaveCount(2);
  await axe(page, 'profil');

  await page.goto('./#/competences');
  await expect(page.getByRole('heading', { name: 'Tableau des compétences' })).toBeVisible();
  await page.getByLabel('Afficher').selectOption('unassessed');
  await expect(page.locator('tbody tr').first()).toContainText('Non évaluée');
  await axe(page, 'competences');
});

test('parcours : 13 parcours, présentation, progression, examen final, bilan', async ({ page }) => {
  await page.goto('./#/parcours');
  await expect(page.locator('.card')).toHaveCount(13);
  await page.goto('./#/parcours/devsecops');
  for (const h of ['Objectifs pédagogiques', 'Prérequis', 'Compétences à acquérir', 'Progression structurée', 'Grille d’évaluation', 'Bilan des compétences']) {
    await expect(page.getByRole('heading', { name: h })).toBeVisible();
  }
  await expect(page.getByRole('cell', { name: 'Exactitude technique' })).toBeVisible();
  await page.getByRole('link', { name: /Examen final — DevSecOps/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Examen final — DevSecOps');
  await page.getByRole('button', { name: 'Démarrer' }).click();
  await expect(page.locator('.question')).toHaveCount(20);
  await axe(page, 'examen final');
});

test('laboratoires : tous les laboratoires respectent le contraste AA en thème clair', async ({ page }) => {
  test.setTimeout(180_000);
  await page.addInitScript(() => {
    try { localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ lang: 'fr', theme: 'light' })); } catch { /* ignoré */ }
  });
  for (const id of readdirSync('src/labs').filter((d) => !d.includes('.'))) {
    await page.goto(`./#/laboratoires/${id}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await axe(page, `laboratoire ${id} (thème clair)`);
  }
});

test('épreuves de démarche : les huit dossiers se chargent, sont accessibles et listés', async ({ page }) => {
  test.setTimeout(120_000); // huit balayages axe
  const errors = watchErrors(page);
  const ids = ['soc-intrusion-ad', 'web-appsec-intrusion', 'forensic-timeline', 'cloud-key-leak', 'mailbox-takeover', 'ransomware-triage', 'ot-modbus-alert', 'llm-agent-injection'];
  for (const id of ids) {
    await page.goto(`./#/epreuve/${id}`);
    await expect(page.getByRole('heading', { name: 'Dossier d’incident' })).toBeVisible();
    await expect.poll(() => page.locator('.question').count(), { message: id }).toBeGreaterThanOrEqual(5);
    await axe(page, `épreuve ${id}`);
  }
  await page.goto('./#/evaluations');
  await expect(page.getByRole('heading', { name: 'Épreuves de démarche' })).toBeVisible();
  for (const id of ids) await expect(page.locator(`a[href$="/epreuve/${id}"]`)).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('épreuves de démarche : les bonnes réponses du corrigé donnent 100 % (nouvelles épreuves)', async ({ page }) => {
  test.setTimeout(120_000);
  const ids = ['cloud-key-leak', 'mailbox-takeover', 'ransomware-triage', 'ot-modbus-alert', 'llm-agent-injection'];
  for (const id of ids) {
    const { body } = await import(`../../src/content/scenarios/${id}/body`);
    const { corrections } = await import(`../../src/content/scenarios/${id}/corrections`);
    await page.goto(`./#/epreuve/${id}`);
    await expect(page.locator('.question')).toHaveCount(body.questions.length);
    for (const [i, q] of body.questions.entries()) {
      const c = corrections.questions[q.id];
      if (q.type === 'short') await page.getByLabel(`Réponse à la question ${i + 1}`).fill(c.accepted[0]);
      else if (q.type === 'truefalse') await page.locator('.question').nth(i).getByRole('radio', { name: c.correct ? 'Vrai' : 'Faux' }).check();
      else {
        const ids2: string[] = q.type === 'single' ? [c.correct] : c.correct;
        for (const oid of ids2) {
          const text = (q.options.find((o: { id: string }) => o.id === oid).text as string).replace(/`/g, "").slice(0, 40);
          await page.locator('.question').nth(i).locator('label', { hasText: text }).first().click();
        }
      }
    }
    await page.getByRole('button', { name: 'Valider mes réponses' }).click();
    await expect(page.getByRole('heading', { name: /Débriefing/ })).toBeVisible();
    await expect(page.getByText(/100\s*%/).first(), id).toBeVisible();
  }
});

test('épreuve de démarche : dossier multi-sources, parcours complet, débriefing, meilleur score', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('./#/epreuve/soc-intrusion-ad');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Active Directory');
  await expect(page.getByRole('heading', { name: 'Dossier d’incident' })).toBeVisible();
  await expect(page.getByText('Source 2 — Journal de sécurité de DC01')).toBeVisible();
  await expect(page.locator('.question')).toHaveCount(7); // ordre fixe
  await axe(page, 'épreuve de démarche');

  // Réponses correctes : extraction (champs courts) et corrélation ; options ciblées par le texte (ordre mélangé).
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
  await expect(page.getByRole('heading', { name: /Débriefing/ })).toBeVisible();
  // Sans question ouverte, la validation enregistre directement ; sinon un bouton le fait.
  const save = page.getByRole('button', { name: 'Enregistrer mon évaluation' });
  if (await save.isVisible().catch(() => false)) await save.click();
  await expect(page.getByRole('heading', { name: 'Évaluation', exact: true })).toBeVisible();
  // Questions fixes : le bouton de reprise ne parle pas de « tirage ».
  await expect(page.getByRole('button', { name: 'Recommencer l’épreuve' })).toBeVisible();

  await page.goto('./#/evaluations');
  await expect(page.getByRole('heading', { name: 'Épreuves de démarche' })).toBeVisible();
  await expect(page.getByText(/meilleur score 100 %/)).toBeVisible();

  // Renvoi cours → épreuve : un cours lié affiche la ou les épreuves associées.
  await page.goto('./#/cours/i-soc-detection');
  await expect(page.getByRole('heading', { name: 'Épreuves de démarche associées' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Compromission d’une application web/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('paramètres : données conservées et suppression complète du profil', async ({ page }) => {
  await page.goto('./#/profil');
  await page.getByLabel('Pseudonyme').fill('Ada');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.goto('./#/parametres');
  await expect(page.locator('#donnees-conservees + .table-wrap')).toContainText('profile');
  await page.getByRole('button', { name: /Supprimer complètement le profil local/ }).click();
  await page.getByRole('button', { name: 'Tout supprimer définitivement' }).click();
  await expect(page.getByText('Profil local supprimé.')).toBeVisible();
  const remaining = await page.evaluate(async () => (await indexedDB.databases()).map((d) => d.name));
  // la base a été détruite puis recréée vide par l'affichage des compteurs
  const counts = await page.locator('#donnees-conservees + .table-wrap tbody td:nth-child(2)').allTextContents();
  expect(counts.every((c) => c === '0')).toBe(true);
  expect(remaining.filter((n) => n === 'cyberacademie').length).toBeLessThanOrEqual(1);
  await page.goto('./#/profil');
  await expect(page.getByLabel('Pseudonyme')).toHaveValue('');
});

test('confidentialité vérifiée : aucune requête vers une autre origine, aucun cookie', async ({ page, context }) => {
  const foreign: string[] = [];
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.origin !== 'http://localhost:4173' && u.protocol !== 'data:') foreign.push(r.url());
  });
  for (const route of ['./', './#/catalogue', './#/cours/f-injections-xss', './#/laboratoires/hash-lab', './#/glossaire', './#/recherche?q=xss', './#/revisions', './#/profil', './#/parcours/grc', './#/confidentialite', './#/documentation', './#/parametres']) {
    await page.goto(route);
    await expect(page.locator('main h1').first()).toBeVisible();
  }
  await failCourseQuiz(page, 'f-injections-xss');
  expect(foreign).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys.every((k) => k.startsWith('cyberacademie'))).toBe(true);
});

test('responsive : aucune page ne déborde horizontalement sur mobile', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const page = await ctx.newPage();
  for (const route of ['./', './#/catalogue', './#/cours/d-ad-authentification', './#/laboratoires/ad-events-lab', './#/laboratoires/code-review-lab', './#/epreuve/soc-intrusion-ad', './#/tableau-de-bord', './#/parcours/expert', './#/profil', './#/glossaire', './#/competences', './#/parametres', './#/documentation']) {
    await page.goto(`http://localhost:4173/cyberacademie/${route.slice(2)}`);
    await expect(page.locator('main h1').first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `débordement sur ${route}`).toBeLessThanOrEqual(1);
  }
  await ctx.close();
});

test('filtres du catalogue et des laboratoires', async ({ page }) => {
  await page.goto('./#/catalogue');
  await expect(page.locator('.card-grid > li').first()).toBeVisible();
  const all = await page.locator('.card-grid > li').count();
  await page.getByLabel('Discipline', { exact: true }).selectOption('L');
  // Module L : 4 cours historiques (1 de niveau 2, 3 de niveau 3) + un cours débutant (niveau 1) et un cours expert (niveau 4) ajoutés en phase 5, puis 3 cours de niveau 3 et 4 (Secure SDLC, Kubernetes avancé, chaîne d’approvisionnement) ajoutés par l’extension de 20 cours.
  await expect(page.locator('.card-grid > li')).toHaveCount(9);
  await page.getByLabel('Niveau').selectOption('3');
  await expect(page.locator('.card-grid > li')).toHaveCount(4);
  await page.goto('./#/catalogue?q=kubernetes');
  // Le cours de forensique Linux (module J) traite aussi de Kubernetes depuis la phase 5 : au moins deux résultats (le cours Kubernetes avancé s’y ajoute).
  await expect(page.locator('.card-grid > li').first()).toBeVisible();
  expect(await page.locator('.card-grid > li').count()).toBeGreaterThanOrEqual(2);
  await expect(page.locator('.card-grid > li').filter({ hasText: 'Kubernetes' }).first()).toBeVisible();
  expect(all).toBeGreaterThanOrEqual(22);
  await page.goto('./#/laboratoires');
  await expect(page.locator('.card-grid > li').filter({ hasText: 'sous-réseaux' })).toHaveCount(1);
  await page.getByLabel('Catégorie').selectOption('windows');
  // Le filtre conserve le labo Windows connu et masque les labos d'autres catégories (sans dépendre d'un compte exact).
  await expect(page.locator('.card-grid > li').filter({ hasText: 'Windows' }).first()).toBeVisible();
  await expect(page.locator('.card-grid > li').filter({ hasText: 'sous-réseaux' })).toHaveCount(0);
});

test('liens internes : chaque lien #/… mène à une page existante', async ({ page }) => {
  const seen = new Set<string>();
  const queue = ['#/', '#/catalogue', '#/laboratoires', '#/evaluations', '#/parcours', '#/documentation', '#/glossaire'];
  const broken: string[] = [];
  while (queue.length && seen.size < 260) {
    const href = queue.shift() as string;
    if (seen.has(href)) continue;
    seen.add(href);
    await page.goto(`./${href}`);
    await expect(page.locator('main h1').first()).toBeVisible();
    const h1 = await page.locator('main h1').first().textContent();
    if (h1?.includes('n’existe pas')) broken.push(href);
    const links = await page.locator('a[href^="#/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') as string));
    for (const l of links) {
      const base = l.split('?')[0] as string;
      if (!seen.has(base) && !base.startsWith('#/evaluations/')) queue.push(base);
    }
  }
  expect(broken).toEqual([]);
  expect(seen.size).toBeGreaterThan(60);
});

test('persistance après fermeture et réouverture du navigateur', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'cyber-profil-'));
  let ctx = await chromium.launchPersistentContext(dir);
  let page = await ctx.newPage();
  await page.goto('http://localhost:4173/cyberacademie/#/profil');
  await page.getByLabel('Pseudonyme').fill('Persistant');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Pseudonyme enregistré localement.')).toBeVisible();
  await ctx.close();
  ctx = await chromium.launchPersistentContext(dir);
  page = await ctx.newPage();
  await page.goto('http://localhost:4173/cyberacademie/#/profil');
  await expect(page.getByLabel('Pseudonyme')).toHaveValue('Persistant');
  await ctx.close();
});

test('révisions : un laboratoire raté n’ajoute pas de carte sans contexte', async ({ page }) => {
  await page.goto('./#/laboratoires/code-review-lab');
  await page.getByRole('button', { name: 'Valider mes réponses' }).click();
  await expect(page.getByRole('heading', { name: 'Évaluation', exact: true })).toBeVisible();
  await page.goto('./#/revisions');
  await expect(page.getByText(/Aucune carte en attente/)).toBeVisible();
});

test('confirmations : le focus va sur « Annuler » dans les dialogues destructifs', async ({ page }) => {
  await page.goto('./#/parametres');
  await page.getByRole('button', { name: /Supprimer complètement le profil local/ }).click();
  await expect(page.getByRole('alertdialog').getByRole('button', { name: 'Annuler' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
});

test('accessibilité : recherche, confidentialité, documentation (deux thèmes)', async ({ page }) => {
  for (const theme of ['dark', 'light']) {
    await page.addInitScript((t) => localStorage.setItem('cyberacademie.prefs.v1', JSON.stringify({ theme: t, freeMode: false, fontScale: 1, reduceMotion: true })), theme);
    for (const route of ['./#/recherche?q=kerberos', './#/confidentialite', './#/documentation', './#/glossaire']) {
      await page.goto(route);
      await expect(page.locator('main h1').first()).toBeVisible();
      if (route.includes('recherche')) await expect(page.getByRole('heading', { name: 'Cours', exact: true })).toBeVisible();
      await axe(page, `${theme} ${route}`);
    }
  }
});

const missionIds = ['mission-diagnostic-reseau', 'mission-audit-acces', 'mission-analyse-risques', 'mission-durcissement-serveur', 'mission-revue-api'];

test('missions professionnelles : listées, accessibles, et le corrigé donne 100 %', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = watchErrors(page);
  await page.goto('./#/evaluations');
  await expect(page.getByRole('heading', { name: 'Missions professionnelles' })).toBeVisible();
  for (const id of missionIds) await expect(page.locator(`a[href$="/epreuve/${id}"]`)).toHaveCount(1);
  for (const id of missionIds) {
    const { body } = await import(`../../src/content/scenarios/${id}/body`);
    const { corrections } = await import(`../../src/content/scenarios/${id}/corrections`);
    await page.goto(`./#/epreuve/${id}`);
    await expect(page.getByRole('heading', { name: 'Votre livrable' })).toBeVisible();
    await expect(page.locator('.question')).toHaveCount(body.questions.length);
    await axe(page, `mission ${id}`);
    for (const [i, q] of body.questions.entries()) {
      const c = corrections.questions[q.id];
      if (q.type === 'truefalse') await page.locator('.question').nth(i).getByRole('radio', { name: c.correct ? 'Vrai' : 'Faux' }).check();
      else {
        const answers: string[] = q.type === 'single' ? [c.correct] : c.correct;
        for (const oid of answers) {
          const text = (q.options.find((o: { id: string }) => o.id === oid).text as string).replace(/`/g, '').slice(0, 40);
          await page.locator('.question').nth(i).locator('label', { hasText: text }).first().click();
        }
      }
    }
    await page.getByRole('button', { name: 'Valider mes réponses' }).click();
    await expect(page.getByRole('heading', { name: /Débriefing/ })).toBeVisible();
    await expect(page.getByText(/100\s*%/).first(), id).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('mission : livrable rédigé, téléchargement, auto-évaluation, exemple à la demande, anglais et mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('./#/epreuve/mission-revue-api');
  const draft = page.getByLabel('Rédigez votre livrable');
  await expect(page.getByRole('button', { name: 'Télécharger mon livrable' })).toBeDisabled();
  await draft.fill('Constat 1 : autorisation par objet absente.');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Télécharger mon livrable' }).click();
  expect((await download).suggestedFilename()).toBe('mission-revue-api.txt');
  await page.locator('.check input[type="checkbox"]').first().check();
  await expect(page.getByRole('status').filter({ hasText: 'points sur 100' })).toContainText(/: [1-9]\d* points sur 100/);
  await expect(page.getByRole('heading', { name: 'Exemple de livrable attendu' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Afficher un exemple de livrable' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Valider mes réponses' }).click();
  await page.getByRole('button', { name: 'Afficher un exemple de livrable' }).click();
  await expect(page.getByRole('heading', { name: 'Exemple de livrable attendu' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await axe(page, 'mission (mobile)');
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.getByTestId('lang-en').first().click();
  await expect(page.getByRole('heading', { name: 'Your deliverable' })).toBeVisible();
  // Le brouillon et les cases cochées survivent au changement de langue ; l'exemple français ne reste pas affiché.
  await expect(page.getByLabel('Write your deliverable')).toHaveValue('Constat 1 : autorisation par objet absente.');
  await expect(page.locator('.check input[type="checkbox"]').first()).toBeChecked();
  await expect(page.getByRole('heading', { name: 'Exemple de livrable attendu' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Show a sample deliverable' })).toHaveCount(0);
  // Ils survivent aussi à la validation puis à la reprise des questions.
  await page.getByRole('button', { name: 'Submit my answers' }).click();
  await page.getByRole('button', { name: 'Show a sample deliverable' }).click();
  await expect(page.getByRole('heading', { name: 'Sample expected deliverable' })).toBeVisible();
  await page.getByRole('button', { name: 'Restart the exercise' }).click();
  await expect(page.getByLabel('Write your deliverable')).toHaveValue('Constat 1 : autorisation par objet absente.');
});

test('évaluations transversales ajoutées : lacunes par cours avec liens après un sujet sans réponse', async ({ page }) => {
  const errors = watchErrors(page);
  for (const id of ['transversal-offensif', 'transversal-methode']) {
    await page.goto(`./#/evaluations/${id}`);
    await page.getByRole('button', { name: 'Démarrer' }).click();
    await expect(page.locator('.question')).toHaveCount(20);
    await expect(page.getByRole('heading', { name: 'Lacunes identifiées par cours' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Valider mes réponses' }).click();
    const gaps = page.getByRole('region', { name: 'Lacunes identifiées par cours' });
    await expect(gaps.locator('a[href*="/cours/"]').first()).toBeVisible();
    await axe(page, id);
  }
  expect(errors).toEqual([]);
});

test('épreuves avec livrable : SOC, rançongiciel et forensique ont contraintes, livrables, grille et exemple', async ({ page }) => {
  const errors = watchErrors(page);
  for (const id of ['soc-intrusion-ad', 'ransomware-triage', 'forensic-timeline']) {
    await page.goto(`./#/epreuve/${id}`);
    await expect(page.getByRole('heading', { name: 'Votre livrable' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Contraintes' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Grille d’auto-évaluation' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Afficher un exemple de livrable' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Valider mes réponses' }).click();
    await page.getByRole('button', { name: 'Afficher un exemple de livrable' }).click();
    await expect(page.getByRole('heading', { name: 'Exemple de livrable attendu' })).toBeVisible();
    await axe(page, `livrable ${id}`);
  }
  expect(errors).toEqual([]);
});
