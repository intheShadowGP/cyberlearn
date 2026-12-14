# Règles du projet

Conventions, décisions de conception et contraintes à respecter pour toute contribution. L’état du projet est dans [PROJECT_STATUS.md](PROJECT_STATUS.md), l’historique dans [CHANGELOG.md](CHANGELOG.md).

## Règles de travail

1. **`main` est la seule branche permanente.** Tout travail se fait sur une branche courte, supprimée une fois fusionnée. Aucune fusion ni publication sur `main` sans validation explicite du propriétaire ; aucun force push ; aucune réécriture de l’historique.
2. **Commits en français, sans attribution** à un outil ou à un assistant : ni co-auteur, ni mention « généré par », ni dans les messages de commit, ni dans les métadonnées, ni dans les éléments visibles de la plateforme. Les commits sont au nom du propriétaire du dépôt.
3. **Aucune régression, aucune perte de données** : tests unitaires, build et tests e2e verts avant toute fusion.
4. **Honnêteté du contenu** : un fait évolutif non confronté à sa source primaire est signalé « non vérifié » dans [docs/FACT-CHECK.md](docs/FACT-CHECK.md) et dans le cours concerné. Aucun contenu n’est présenté comme vérifié sans l’avoir été, aucune relecture par un tiers n’est revendiquée sans trace, aucun cours « coquille vide » n’est publié pour gonfler le catalogue.
5. **Données personnelles** : l’adresse électronique du propriétaire ne figure dans aucun fichier suivi ni dans aucune requête vers un service externe.
6. **Version affichée** : la version de publication (`version` de `package.json`, injectée au build : pied de page, page « À propos », README) ne change que sur demande du propriétaire.

## Décisions de conception validées

- **Application statique** : React 19, TypeScript 5.9, Vite 8, `HashRouter`, `base: './'`, aucune dépendance d’exécution externe (polices système, icônes SVG en ligne). Hébergement GitHub Pages, déploiement par GitHub Actions avec actions épinglées par SHA. CSP par balise meta (limites de GitHub Pages : `frame-ancestors`, `report-uri` et `sandbox` ignorés).
- **Une banque par cours** de 40 à 60 questions, générée à partir de `bank.ts` et `bank.en.ts` (`npm run banks`) ; les fichiers `questions[.en].ts` et `corrections[.en].ts` sont générés et ne se modifient pas à la main.
- **Quatre niveaux par discipline** (Débutant, Intermédiaire, Avancé, Expert). Les identifiants de cours existants sont conservés (ils portent la progression des utilisateurs) ; aucun cours existant n’est rendu prérequis d’un cours déjà atteint, aucun nouveau prérequis ne reverrouille un cours.
- **Le français est la source**, l’anglais en est la traduction, avec les **mêmes identifiants** (cours, sections, compétences, questions, exercices) pour que progression et révisions survivent à un changement de langue. Pas de repli silencieux sur l’autre langue. Procédure : [docs/I18N.md](docs/I18N.md).
- **Identifiants de questions** : une question remplacée reçoit un identifiant inédit, jamais la réutilisation d’un ancien (les cartes de révision `q:<id>` et l’historique en dépendent). Les variantes paramétrées de `b-ipv4-subnetting` sont conservées volontairement : en calcul de sous-réseaux, répéter avec d’autres valeurs est un exercice.
- **Corrections séparées du chunk de cours** (séparation pédagogique, pas un secret) ; le validateur interdit tout champ de réponse dans `body` et `meta`.
- **XP, rangs, badges, séries et défis dérivés** des enregistrements ; l’XP ne débloque rien. Les questions de laboratoire sont exclues des révisions isolées.
- **Accès** : le niveau d’accès libre dépend du test de positionnement (moins de 5/20 : prérequis partout ; de 5 à 15 : niveaux 1 et 2 libres, niveaux 3 et 4 sous prérequis ; 16 ou plus : tout le site). Le mode libre s’obtient en réussissant le test, pas par une bascule.
- **Pas de HTML brut** : le contenu est structuré en blocs ; le texte inline n’accepte que `**gras**`, `` `code` `` et `*italique*`. Tout fichier importé est validé champ par champ.
- **Identité visuelle** : ne pas la modifier sans demande. Thème sombre par défaut et thème clair (axe WCAG 2.2 AA dans les deux thèmes et les deux langues) ; palette définie dans `src/styles/global.css`.
- **Laboratoires** : des simulations pédagogiques et des analyses de données préenregistrées exécutées dans le navigateur, jamais l’exécution d’outils réels ; chaque laboratoire a un objectif, des étapes, des questions corrigées et un débriefing ; les contenus offensifs restent des simulations destinées à des environnements autorisés.
- **Notation interne** : la grille de [PROJECT_STATUS.md](PROJECT_STATUS.md) est figée ; on ne la modifie pas pour atteindre un objectif, et une note ne monte que sur preuve nouvelle consignée.

## Conventions de contenu et de code

- Cours : dossier `src/content/courses/<id>/`, structure imposée vérifiée au build (sections, définitions, exemples, banque, corrections, compétences, liens HTTPS). Le validateur indique chaque manquement.
- Banques : réponses réparties de façon reproductible entre les positions, bonne réponse jamais systématiquement la plus longue, explications d’au moins 60 caractères, « pourquoi c’est faux » non générique. Ces règles sont des tests (`bank-quality.test.ts`).
- Laboratoires : dossier `src/labs/<id>/` (`meta`, `body`, `corrections`, `Lab.tsx`, versions `.en`), logique pure dans un module testé ; au moins quatre questions, un débriefing d’au moins deux blocs.
- Parcours : entrée dans `src/content/paths.ts` et `paths.en.ts` ; un test vérifie l’ordre des prérequis et la taille de l’examen final.
- Fichiers générés, à régénérer après toute modification de contenu : `npm run banks`, `npm run inventory` ([docs/CURRICULUM.md](docs/CURRICULUM.md)), `npm run metrics` ([docs/QUALITY_METRICS.md](docs/QUALITY_METRICS.md)). Les tests `inventory`, `metrics` et `doc-stats` (compteurs du README) échouent tant qu’ils ne sont pas à jour.
- Les e2e utilisent `dist` : lancer `npm run build` avant `npx playwright test`. Certains tests e2e codent en dur des particularités de cours (taille de tirage, nombre de sections) : les vérifier quand on touche un cours.

## Pièges d’outillage connus

- Sous Windows, `node -e "…"` déforme les caractères accentués : écrire le script dans un fichier.
- Dans un script Node qui génère du TypeScript, un `\n` dans une chaîne devient un vrai retour à la ligne ; écrire `\\n` pour obtenir `\n` littéral.
- Les here-documents et les guillemets typographiques (’ « ») posent des problèmes de quoting : préférer l’outil d’écriture de fichiers.
- Firefox (binaire Playwright) ne démarre pas sur le poste de développement (erreur Windows de configuration côte-à-côte) : Firefox et WebKit sont exécutés en CI.
- `scripts/linkcheck.mjs` signale des échecs persistants (protections anti-robot 403 ou 525 sur iso.org, uefi.org, modbus.org, etsi.org, unece.org ; EUR-Lex renvoie HTTP 202 sans corps) : ils ne prouvent pas qu’un lien est mort, mais le lien n’est alors pas confirmé.
