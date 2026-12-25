# Tests et validation

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run lint` | ESLint (règles TypeScript, hooks React, interdiction de `eval`, `innerHTML`, `document.write`, `dangerouslySetInnerHTML`) |
| `npm run typecheck` | TypeScript strict |
| `npm test` | Vitest : unitaires, intégration (IndexedDB simulée), validateur de contenu, inventaire |
| `npm run build` | Validateur de contenu + types + lint + build de production |
| `npm run test:e2e` | Playwright sur le build servi sous `/cyberacademie/` ; Chromium (suite complète), Firefox et WebKit (tests `@cross`) |
| `node scripts/linkcheck.mjs` | Vérification des liens externes |

## Traçabilité des 20 contrôles fonctionnels (section 14)

| # | Contrôle | Test(s) |
| --- | --- | --- |
| 1 | Le site se lance | e2e `accueil sous un sous-chemin` ; CI build + déploiement |
| 2 | Toutes les pages sont accessibles | e2e `pages secondaires`, `liens internes` (exploration de plus de 60 pages), tests des pages Glossaire, Recherche, Révisions, Profil, Compétences, Parcours, Paramètres |
| 3 | Les cours s’affichent | e2e cours ; e2e `liens internes` (tous les cours) |
| 4 | Leçon avant questions | e2e `cours : leçon avant questions` (ordre du DOM) ; validateur |
| 5 | Réponses correctement évaluées | `quiz.test.ts` (5 types, crédit partiel, typographie), `Quiz.test.tsx`, `labs.test.ts` |
| 6 | Corrections exactes | Validateur (bonne réponse existante, explication, cohérence des types) ; `labs.test.ts` (chaque option de sqlab-q2 vérifiée par le simulateur) ; calculs IPv4 testés ; faits vérifiés dans FACT-CHECK.md |
| 7 | Progression mise à jour | `progress.test.ts`, `storage-v2.test.ts` ; e2e tableau de bord, profil (XP après lecture d’une section) |
| 8 | Compétences selon les règles | `levels.test.ts`, `gamification.test.ts` (l’XP ne donne ni niveau ni déverrouillage), `unlock.test.ts` ; e2e déverrouillage par prérequis |
| 9 | Persistance après fermeture du navigateur | e2e `persistance après fermeture et réouverture` (profil Chromium persistant) |
| 10 | Export | e2e `sauvegarde : export puis import` ; `storage-v2.test.ts` (format 3, empreinte) ; AI Lab : [AI_LAB_TESTING.md](AI_LAB_TESTING.md) |
| 11 | Import | mêmes tests ; e2e déverrouillage par import |
| 12 | Données malformées rejetées | `backup.test.ts` (9 cas), `storage-v2.test.ts` (empreinte, format, révision invalide) ; e2e import malveillant |
| 13 | Suppression | e2e `paramètres : suppression complète` ; `storage-v2.test.ts` (base réellement détruite) |
| 14 | Hors ligne | e2e `hors ligne` (cours jamais visité), mise à jour du service worker |
| 15 | Fonctionne sur GitHub Pages | e2e servis sous sous-chemin ; workflow réellement exécuté et site publié (voir ci-dessous) |
| 16 | Liens internes | e2e `liens internes` |
| 17 | Filtres | e2e `filtres du catalogue et des laboratoires`, glossaire (catégorie, sigles), compétences |
| 18 | Recherche | e2e `recherche interne` ; recherche du catalogue et du glossaire |
| 19 | Laboratoires interactifs | e2e `tous les laboratoires`, interactions SQLi, terminal ; `labs.test.ts` |
| 20 | Évaluations cohérentes | e2e examen transversal (20 questions, 20 corrections), examen final de parcours ; `quiz.test.ts` ; test du tirage |

### Ajouts VP1.7.0

| Fonction | Test |
| --- | --- |
| Missions : liste, accessibilité, corrigé à 100 % | e2e `missions professionnelles` |
| Livrable : téléchargement, auto-évaluation, exemple, mobile, brouillon conservé au changement de langue et à la reprise | e2e `mission : livrable rédigé` |
| Parité FR/EN, grille sur 100 points, exemple absent du dossier | `src/content/scenarios-i18n.test.ts` |
| Lacunes par cours après un examen | `src/lib/gaps.test.ts` ; e2e `évaluations transversales ajoutées` |

## Traduction et banques de questions

| Contrôle | Test(s) |
| --- | --- |
| Banque de 40 à 60 questions par cours, types variés, difficultés, compétences, explications | `src/content/bank-quality.test.ts` |
| Pas d’indice : réponse la plus longue ≤ 40 % des QCM, longueur relative ≤ 115 %, positions équilibrées, vrai/faux équilibré | `src/content/bank-quality.test.ts` |
| Parité FR / EN (sections, blocs, tableaux, exercices, ressources, compétences, questions) | `src/content/validate.test.ts`, `src/content/bank-quality.test.ts` |
| Quatre niveaux par discipline, tous les cours migrés (`PHASE5_COMPLETE`) | `src/content/bank-quality.test.ts` (couverture globale) |
| Aucun énoncé répété entre cours et laboratoires | `src/content/validate.test.ts` |
| Banque de positionnement : options équilibrées en FR et EN | `src/lib/positioning.test.ts` |
| Aucun texte français sur les pages anglaises (toutes les routes, accessibilité axe en anglais) | `tests/e2e/i18n.spec.ts` |

## Autres catégories

| Catégorie | Tests |
| --- | --- |
| Sécurité | Validateur (aucune réponse dans les chunks de leçon) ; règles ESLint ; CSP présente et aucune erreur CSP (e2e) ; aucune requête vers une autre origine et aucun cookie (e2e) ; import malveillant et pollution de prototype ; `npm audit` en CI |
| Accessibilité | axe WCAG 2.2 AA (dont `target-size` 2.5.8) sur l’accueil, le catalogue, les cours, **les 66 laboratoires techniques (liste dérivée du catalogue, hors les six laboratoires documentaires AI Lab, deux thèmes, dont 2 après validation)**, tableau de bord, paramètres, parcours, glossaire, révisions, profil, compétences, examen final, épreuve de démarche, pages secondaires ; parcours au clavier seul |
| Responsive | e2e : les pages principales (accueil, catalogue, cours, laboratoires, épreuve, tableau de bord, parcours, profil, glossaire, compétences, paramètres, documentation) à 375 px sans débordement horizontal |
| Compatibilité | Chromium (complet), WebKit et Firefox (tests `@cross`) |
| Stockage | migration v1 → v2 sur base peuplée, transactions concurrentes, suppression |

## Navigateurs : résultats (au 2026-11-15)

| Navigateur | Local (Windows) | CI (Ubuntu, GitHub Actions) |
| --- | --- | --- |
| Chromium | 31/31 e2e réussis (suite complète) | Réussi |
| WebKit | Tests `@cross` de app.spec.ts réussis ; ceux de features.spec.ts (glossaire, recherche) exécutés seulement en CI | Réussi |
| Firefox | **Non exécutable sur le poste de développement** (binaire Playwright refusé : erreur Windows de configuration côte-à-côte) | Réussi |

« Réussi » en CI signifie que l’étape `npm run test:e2e`, qui exécute les trois projets Playwright, s’est terminée avec succès ; les journaux détaillés de la CI n’ont pas été examinés au-delà du statut des étapes.

## Déploiement : résultats réels

- Exécutions du workflow sur `main` : jusqu’au commit f6246e7 (actions épinglées par SHA), les exécutions sont terminées avec succès, chaque étape (audit, lint, tests unitaires, build, e2e trois navigateurs, déploiement) en succès. Les exécutions de c5ed531 et f702bb3 ont **échoué à l’étape lint** (`caches` non déclaré dans `scripts/live-smoke.mjs`, ajouté sans relancer le lint localement) ; corrigé dans 73c59ed, dont l’exécution (n° 43760936133) est en succès à toutes les étapes, déploiement compris ; vérification du site publié refaite ensuite : 13/13. Le contrôle « identifiant de build » affiche la date du build (`BUILD_ID` non défini en CI) sans la comparer à un commit.
- `node scripts/live-smoke.mjs` sur https://intheshadowgp.github.io/cyberlearn/ (exécuté deux fois) : **13/13 vérifications réussies** — redirection HTTP → HTTPS (301), accueil, CSP, identifiant de build, 5 routes, laboratoire interactif, service worker et cours jamais visité accessible hors ligne, aucune erreur console, aucune ressource en échec en ligne. Pendant la phase hors ligne, 6 requêtes de modules sont interrompues (`net::ERR_ABORTED`) par le rechargement immédiat du script ; le cours s’affiche ensuite depuis le cache.
- 25/12/2026, VP1.7.0 : `live-smoke.mjs` s’arrêtait après trois vérifications (l’élément `build-id` n’existe plus depuis la V1.6.7 ; le script lit désormais l’attribut `data-build`) puis signalait des `net::ERR_ABORTED` dus à ses propres navigations pendant des chargements (il attend désormais la fin des requêtes, sans ignorer d’erreur, et une requête sans réponse après 30 s compte comme un échec). Version finale : **13/13** sur l’adresse github.io ; 12/13 attendu sur cyber-académie.fr avec un identifiant volontairement faux.

## Performances (build de production)

| Mesure | Valeur |
| --- | --- |
| Bundle JavaScript initial | 334 Ko (105 Ko compressé gzip) |
| Feuille de style | 22 Ko (5 Ko gzip) |
| Plus gros chunk chargé à la demande | 16 Ko (page de cours) |
| Fichiers précachés par le service worker | 137 |
| Taille totale du site (précache hors ligne) | 1,16 Mo |
