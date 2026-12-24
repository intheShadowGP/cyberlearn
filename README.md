# CyberAcadémie — VP1.7.0

Plateforme d’apprentissage de la cybersécurité, du niveau débutant au niveau expert : cours structurés, laboratoires interactifs exécutés dans le navigateur, évaluations corrigées et expliquées, parcours métiers. Site **statique** (GitHub Pages), **hors ligne** (PWA), **sans compte ni traçage** : la progression reste dans le navigateur. Disponible en **français et en anglais**.

> CyberAcadémie ne délivre aucune certification officielle. Les contenus offensifs sont destinés exclusivement à des environnements autorisés.

## État du contenu (honnête)

| Élément | Quantité |
| --- | --- |
| Disciplines cartographiées (modules A à S) | 19 |
| Sujets cartographiés | 467 |
| Sujets abordés dans au moins un cours publié (déclaratif : un cours peut aborder un sujet en une seule section) | 467 |
| Cours complets (structure obligatoire 4.2 vérifiée au build) | 127, quatre niveaux (Débutant, Intermédiaire, Avancé, Expert) dans chacune des 19 disciplines |
| Questions de cours (avec correction et explication) | 5429, soit une banque de 40 à 60 questions par cours, dans les deux langues |
| Laboratoires interactifs | 66, couvrant les catégories de la section 6 (réseau, Linux, Windows, Active Directory, web, cryptographie, programmation, forensique, analyse de malware, IA, systèmes et données, SOC, OSINT, cloud, industriel), du niveau 1 (initiation) au niveau 4 (expert) |
| Parcours métiers (avec examen final) | 13 |
| Épreuves de démarche (dossier d’incident multi-sources, questions ordonnées) | 13, dont 8 avec livrable à rédiger |

Inventaire détaillé et généré : [docs/CURRICULUM.md](docs/CURRICULUM.md). Site publié : https://intheshadowgp.github.io/cyberlearn/

Les sujets non couverts apparaissent dans la cartographie comme « à venir », sans lien : aucun cours vide n’est publié. Le chiffre de couverture est recalculé par `npm test`.

## Fonctionnalités

- **Onboarding et positionnement** : à la première connexion, choix entre « débutant » (parcours guidé, sans test) et « initié » (test de positionnement de 20 questions réparties en 5 débutant, 5 intermédiaire, 5 avancé et 5 expert, tirées dans une banque de 52 ; niveau conseillé par niveau). Moins de 5/20 : prérequis partout ; de 5 à 15 : cours débutant et intermédiaire en accès libre, cours avancés et experts sous prérequis ; 16 et plus : tout le site en accès libre ; niveau *déclaré* et niveau *validé* restent distincts. Résultats conservés localement (IndexedDB), (re)passage possible depuis Profil et Compétences.
- **Accueil** : reprise du dernier cours, progression, recommandations, objectifs, disciplines.
- **Tableau de bord** : progression par discipline, cours en cours et terminés, scores, temps d’étude mesuré et estimé, compétences acquises, points faibles, objectifs.
- **Formations** : recherche, filtres (discipline, niveau, statut), cartographie complète.
- **Cours** : présentation, leçon (définitions, schémas, exemples, cas d’usage, erreurs fréquentes, bonnes pratiques, points clés), mise en pratique avec corrigés, questions tirées au hasard (5 types), correction détaillée, évaluation par compétence, validation et déblocage.
- **Laboratoires** : terminal simulé, analyse de journaux, moteur SQL simulé, calculs Web Crypto réels, décodeur Modbus, évaluateur IAM, revue de code, OSINT, chronologie forensique.
- **Évaluations** : évaluations transversales (4), examens blancs à temps limité facultatif (2), examens finaux des 13 parcours, tests par discipline (les 19 disciplines comptent désormais au moins un cours publié ; chaque test tire dans tous les cours de la discipline).
- **Épreuves de démarche** : 8 études d’incident multi-sources (intrusion Active Directory, compromission d’application web, reconstruction d’une chronologie forensique, clé d’accès cloud publiée par erreur, prise de contrôle d’une messagerie, rançongiciel sur un partage, écritures Modbus inattendues en OT, assistant d’IA détourné par un ticket) avec un dossier à lire et des questions ordonnées qui évaluent le raisonnement, pas la reconnaissance d’une définition. Huit épreuves demandent aussi un livrable : trois des précédentes (Active Directory, rançongiciel, chronologie forensique) et 5 missions professionnelles (diagnostic réseau, audit d’accès, analyse de risques, durcissement d’un serveur, revue d’une API) : contexte, ressources, contraintes, livrables à rédiger et grille d’évaluation sur 100 points, en auto-évaluation (le texte rédigé n’est ni corrigé automatiquement, ni enregistré, ni envoyé).
- **Parcours** : objectifs, prérequis, compétences visées, progression ordonnée, laboratoires, examen final, bilan des compétences ; suivi de plusieurs parcours à la fois.
- **Profil local** : pseudonyme facultatif, XP et rang (sans effet sur le déverrouillage), niveaux, quatre états par cours (consulté, leçon terminée, évaluation réussie, maîtrisé), badges, séries, défis hebdomadaires, historique, résultats.
- **Révisions** : questions ratées (révisables immédiatement), répétition espacée de Leitner, révision par discipline, flashcards du glossaire, recommandations selon les difficultés.
- **Glossaire** et **recherche interne** : construits à partir des définitions et du contenu réels des cours.
- **Compétences** : acquises, en cours, non maîtrisées, non évaluées, avec maîtrise et évaluations associées.
- **Niveaux par compétences** : une compétence est acquise à 80 % de réussite sur au moins 3 questions ; un niveau de discipline exige 80 % des compétences publiées de ce niveau et des niveaux inférieurs.
- **Paramètres** : thème, taille du texte, réduction des animations, statut de positionnement (le mode libre s’obtient en réussissant le test, non par une bascule), données conservées, export/import JSON (format 3 avec empreinte ; formats 1 et 2 toujours acceptés), réinitialisation, suppression complète du profil local.
- **Français / anglais** : sélecteur dans l’en-tête et dans les paramètres, préférence conservée localement, `<html lang>` mis à jour. Interface, cours, questions, corrections, laboratoires, parcours, examens, glossaire, recherche et test de positionnement existent dans les deux langues, avec les mêmes identifiants : la progression survit à un changement de langue.
- **Banques de questions** : chaque cours a sa propre banque de 40 à 60 questions (types variés, trois niveaux de difficulté, explications, compétences associées). Les réponses sont réparties de façon reproductible entre les positions et la longueur des options ne trahit pas la bonne réponse (vérifié par des tests).
- **AI Lab** (intégré, V1.6.6) : six laboratoires de rédaction de livrables GRC (PSSI, PCA, PRA, audit interne ISO 27001, EBIOS RM, TPRM), distincts des 60 laboratoires techniques. L’apprenant écrit ; un moteur d’évaluation **déterministe** (version 2.1.0) analyse le document dans son contexte (négations, gabarits, annexes, synonymes, valeurs chiffrées) et le note sur 100 points (12 critères par laboratoire, critères bloquants, seuil de 70), avec preuves localisées, indicateur de confiance, matrice de traçabilité critères ↔ exigences, historique et comparaison de deux tentatives. Tout fonctionne en local. Validation sur un corpus de **87 documents fictifs** (27 d’origine + 60 dérivés). Corpus de 20 références (10 vérifiées, 9 partielles, 1 remplacée ; aucune clause ISO lue). **Ce n’est pas une IA générative** : aucun modèle, aucune API, aucune donnée envoyée ; l’évaluation est une aide pédagogique, ni une certification, ni un audit professionnel, ni une validation juridique ou normative. L’évaluation humaine comparative n’a pas été réalisée. Voir [docs/AI_LAB_ARCHITECTURE.md](docs/AI_LAB_ARCHITECTURE.md).
- **Documentation** et **confidentialité** intégrées au site.

## Architecture

```
src/
  content/            Modèle de contenu, cartographie, registre, validateur, examens, parcours
    courses/<id>/     meta.ts (catalogue) · body.ts (leçon, questions SANS réponses)
                      corrections.ts (chargé à la validation) · solutions.ts (corrigés d'exercices)
  labs/<id>/          meta.ts · body.ts · corrections.ts · Lab.tsx (+ logique pure testée)
  lib/                quiz, niveaux, IndexedDB (transactions, migrations), sauvegarde, préférences
  components/         Rendu sûr des blocs, Quiz, schémas SVG, tableaux de journaux
  pages/              Pages chargées à la demande
  sw/                 Modèle du service worker et enregistrement
```

- **React 19, TypeScript 5.9, Vite 8, React Router 7 (HashRouter)**, sans autre dépendance d’exécution.
- `base: './'` + HashRouter : fonctionne à la racine comme sous `https://<utilisateur>.github.io/<depot>/`, sans réécriture serveur.
- Le service worker est généré au build avec la liste de **tous** les fichiers (cours, corrections, laboratoires) : un cours jamais ouvert reste disponible hors ligne.
- Détails de sécurité : [docs/SECURITY.md](docs/SECURITY.md). Journal d’audit : [docs/AUDIT.md](docs/AUDIT.md).

## Commandes

```bash
npm ci
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build
```

```bash
npx playwright install chromium firefox webkit
```

```bash
npm run test:e2e
```

Pour un seul navigateur : `npx playwright test --project=chromium`. Les tests marqués @cross s’exécutent aussi sous Firefox et WebKit. Sur le poste de développement, Firefox (binaire Playwright) n’a pas pu démarrer (erreur Windows de configuration côte-à-côte) : il n’a pas été vérifié localement.

`npm run build` exécute d’abord le validateur de contenu et la vérification de types : un cours incomplet ou une réponse présente dans un chunk de leçon fait échouer le build.

## Déploiement sur GitHub Pages

1. Pousser le dépôt sur GitHub (branche `main`).
2. Dans *Settings → Pages*, choisir la source **GitHub Actions** et activer *Enforce HTTPS*.
3. Le workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) exécute audit des dépendances, tests unitaires, build, tests end-to-end, puis publie `dist/`.

## Ajouter un cours

1. Créer `src/content/courses/<id>/` avec `meta.ts`, `body.ts`, `solutions.ts`, la banque `bank.ts` (40 à 60 questions) et leurs versions anglaises `meta.en.ts`, `body.en.ts`, `solutions.en.ts`, `bank.en.ts` (s’inspirer d’un cours existant). Les fichiers `questions[.en].ts` et `corrections[.en].ts` sont **générés** par `npm run banks` : ne pas les modifier à la main.
2. Référencer les sujets de la cartographie (`src/content/catalog.ts`) couverts, ajouter la fiche de vérification (`verification.ts` et `verification.en.ts`) et, si besoin, le cours dans un parcours (`paths.ts`).
3. `npm run banks` puis `npm test` : le validateur indique précisément chaque manquement (sections, exemples, définitions, banque de questions, corrections, compétences évaluées, liens HTTPS…).

## Cahier des charges : éléments déduits

Le cahier des charges reçu était **tronqué** au milieu de la section 7 (« Parcours analy… »). Les éléments suivants ont été déduits et sont à valider :

- parcours complémentaires (administrateur, analyste SOC, pentesteur, développeur, RSSI) ;
- page Paramètres (export/import, effacement, préférences) et page À propos (éthique, confidentialité, limites) ;
- exigences d’accessibilité (WCAG 2.2 AA vérifié par axe), de sécurité (CSP, import non fiable), de tests et de documentation ;
- toute exigence des sections manquantes (au-delà de 7) n’a pas pu être prise en compte.

## Documentation du dépôt

Ce README est le point d’entrée. Chaque sujet a un seul document de référence.

| Document | Contenu |
| --- | --- |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | État réel et actuel, limites connues, notation interne, prochaines étapes |
| [PROJECT_RULES.md](PROJECT_RULES.md) | Règles de travail, décisions de conception, conventions, pièges d’outillage |
| [CHANGELOG.md](CHANGELOG.md) | Historique synthétique des versions et évolutions |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Arborescence, flux de données, règles de conception |
| [docs/CURRICULUM.md](docs/CURRICULUM.md) | Inventaire généré : disciplines, cours, laboratoires, parcours, épreuves |
| [docs/QUALITY_METRICS.md](docs/QUALITY_METRICS.md) | Métriques de qualité générées (longueur des leçons, banques, doublons potentiels) |
| [docs/FACT-CHECK.md](docs/FACT-CHECK.md) | Faits sensibles aux versions : source, date, statut vérifié ou non |
| [docs/METIERS_COMPETENCES.md](docs/METIERS_COMPETENCES.md) | Correspondance parcours, métiers et compétences |
| [docs/I18N.md](docs/I18N.md) | Traduire un contenu et écrire une banque de questions |
| [docs/SECURITY.md](docs/SECURITY.md) · [docs/PRIVACY.md](docs/PRIVACY.md) | Modèle de menace et confidentialité |
| [docs/TESTING.md](docs/TESTING.md) | Tests, traçabilité des contrôles, navigateurs, performances |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Déploiement sur GitHub Pages |
| [docs/AUDIT.md](docs/AUDIT.md) | Journal des audits indépendants, constats et corrections |
| [docs/AI_LAB_ARCHITECTURE.md](docs/AI_LAB_ARCHITECTURE.md) · [docs/AI_LAB_SCORING.md](docs/AI_LAB_SCORING.md) | AI Lab : architecture, barèmes et méthode de notation, limites |
| [docs/AI_LAB_REFERENCE_CATALOG.md](docs/AI_LAB_REFERENCE_CATALOG.md) | AI Lab : les 20 références et leur statut de vérification |
| [docs/AI_LAB_HUMAN_EVALUATION.md](docs/AI_LAB_HUMAN_EVALUATION.md) · [docs/AI_LAB_TRACEABILITY.md](docs/AI_LAB_TRACEABILITY.md) · [docs/AI_LAB_AUDIT_V1_6_6.md](docs/AI_LAB_AUDIT_V1_6_6.md) | AI Lab : évaluation humaine (non réalisée), traçabilité des 72 critères, audit |
| [docs/AI_LAB_PRIVACY.md](docs/AI_LAB_PRIVACY.md) · [docs/AI_LAB_TESTING.md](docs/AI_LAB_TESTING.md) | AI Lab : confidentialité et sécurité, tests et résultats sur les 87 documents |

## Licence

Code sous licence MIT ; contenus pédagogiques sous CC BY-SA 4.0. Voir [LICENSE](LICENSE).
