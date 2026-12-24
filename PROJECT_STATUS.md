# État du projet CyberAcadémie

État réel et actuel, vérifiable dans le dépôt. Historique : [CHANGELOG.md](CHANGELOG.md). Règles et décisions de conception : [PROJECT_RULES.md](PROJECT_RULES.md). Chiffres détaillés et générés : [docs/CURRICULUM.md](docs/CURRICULUM.md) et [docs/QUALITY_METRICS.md](docs/QUALITY_METRICS.md).

**Version affichée : VP1.7.0** (branche `feature/vp1.7.0`, non fusionnée ; `main` affiche VP1.6.9) (site : https://xn--cyber-acadmie-khb.fr/, soit cyber-académie.fr, vers lequel redirige https://intheshadowgp.github.io/cyberlearn/ ; publié depuis `main` par GitHub Actions). Contenu et évolutions : [CHANGELOG.md](CHANGELOG.md).

## Navigation, Formation et CTF

Le header propose Accueil, Tableau de bord, **Formation** (lien vers `#/formation`), **CTF** (lien vers `#/ctf`), Profil (menu), Paramètres, recherche, langue. AI Lab est une rubrique de Formation (route `#/ai-lab` inchangée). VM Lab (`#/vm-lab`) et les onze disciplines CTF (`#/ctf/:discipline`) sont des pages « en construction » : **aucune épreuve CTF ni machine virtuelle n'existe**. Une fenêtre d'XP s'affiche après chaque réussite (cours, laboratoire, examen, révision, AI Lab) ; AI Lab, VM Lab et CTF **ne rapportent aucune XP** (aucune règle définie, décision du propriétaire attendue). Cette mise à jour est la V1.6.7 officielle (la consolidation documentaire fusionnée sous le même numéro en est la première étape) : voir le [CHANGELOG](CHANGELOG.md).

## Contenu (au dernier inventaire généré)

| Élément | Quantité |
| --- | --- |
| Disciplines (A à S) | 19, toutes avec au moins un cours et quatre niveaux |
| Sujets cartographiés / abordés (déclaratif) | 467 / 467 |
| Cours complets | 127 |
| Questions de cours (banque de 40 à 60 par cours, FR et EN) | 5 429 |
| Laboratoires interactifs | 66 |
| Parcours métiers (avec examen final) | 13 |
| Épreuves de démarche | 13, dont 8 avec livrable à rédiger |

« Abordé » est déclaratif : un cours peut n’aborder un sujet qu’en une section, la profondeur reste donc inégale.

## Fonctionnalités terminées et testées

Cours, évaluations et examens, parcours, progression persistante (IndexedDB), compétences, révisions de Leitner, glossaire et recherche, onboarding avec test de positionnement par paliers, profil local, export/import, interface et contenus en français et en anglais, PWA hors ligne. La traçabilité des contrôles fonctionnels est dans [docs/TESTING.md](docs/TESTING.md).

## AI Lab (intégré à `main`, V1.6.6)

AI Lab est une fonctionnalité de CyberAcadémie présente sur `main` (développement initial le 2026-12-15, puis fiabilisation V1.6.6 fusionnée dans `main`). Aucune branche de fonctionnalité AI Lab n'est en attente de fusion. Six laboratoires documentaires GRC (PSSI, PCA, PRA, audit interne ISO 27001, EBIOS RM, TPRM) : l'apprenant rédige un livrable, un **moteur déterministe local** (version 2.1.0, sans modèle d'IA ni API) l'évalue sur un barème de 100 points (12 critères par laboratoire, 72 au total, seuil de 70), avec preuves localisées, indicateur de confiance, matrice de traçabilité critères ↔ exigences, historique et comparaison de deux tentatives. Magasin IndexedDB `aiLab` (schéma v3), sauvegarde au format 3. Ces six laboratoires **n'entrent pas** dans le décompte des **laboratoires techniques** ni dans l'XP.

| Donnée | Valeur | Source de vérité |
| --- | --- | --- |
| Version du moteur | 2.1.0 | `src/core/ai-lab/engine.ts` (`ENGINE_VERSION`) |
| Corpus de test | 87 documents fictifs (27 d'origine + 60 dérivés) | `src/core/ai-lab/__fixtures__/`, `docs/ai-lab-eval/engine-results.json` |
| Références recensées | 20 : 10 vérifiées, 9 partielles, 1 remplacée | `src/data/ai-lab/references/`, `docs/AI_LAB_REFERENCE_CATALOG.md` |

Sens des statuts : **recensée** = présente au catalogue ; **vérifiée** = passages lus à la source primaire et consignés ; **partielle** = lue en partie, ou seules les métadonnées (édition, date) ont été relevées sans lecture du contenu (c'est le cas des trois normes ISO 22301, 27001 et 27007) ; **remplacée** = une édition plus récente existe (ISO 19011 : 2026 remplace 2018). Une référence recensée, partielle ou remplacée n'est **pas** une exigence normative vérifiée : seules les références vérifiées ou partielles peuvent fonder une attente précise, et une source de métadonnées seules ne produit aucune pénalité. **ISO 19011** : le remplacement par l'édition 2026 provient d'un extrait du catalogue iso.org relayé par un moteur de recherche ; la page iso.org elle-même reste inaccessible (vérification anti-robot, aucun contournement tenté) et n'a pas pu confirmer l'édition ni l'intitulé. Aucune clause ISO n'a été lue.

**Évaluation humaine non réalisée** : aucune précision pédagogique n'est mesurée (grille vierge et métriques livrées seulement). Voir [docs/AI_LAB_HUMAN_EVALUATION.md](docs/AI_LAB_HUMAN_EVALUATION.md), [docs/AI_LAB_TRACEABILITY.md](docs/AI_LAB_TRACEABILITY.md), [docs/AI_LAB_AUDIT_V1_6_6.md](docs/AI_LAB_AUDIT_V1_6_6.md), [docs/AI_LAB_ARCHITECTURE.md](docs/AI_LAB_ARCHITECTURE.md), [docs/AI_LAB_SCORING.md](docs/AI_LAB_SCORING.md), [docs/AI_LAB_REFERENCE_CATALOG.md](docs/AI_LAB_REFERENCE_CATALOG.md), [docs/AI_LAB_PRIVACY.md](docs/AI_LAB_PRIVACY.md), [docs/AI_LAB_TESTING.md](docs/AI_LAB_TESTING.md).

Limites propres à AI Lab : analyse lexicale, structurelle et contextuelle déterministe, pas sémantique (ni certification, ni audit professionnel, ni validation juridique ou normative, ni expertise humaine) ; barèmes non relus par un praticien ; textes ISO non lus ; erreurs réglementaires non détectées ; date d'application de DORA reprise de FACT-CHECK sans relecture ; bourrage simple détecté, texte creux mais fluent non garanti détecté ; aucun fournisseur sémantique branché ; parcours non mesuré avec de vrais apprenants.

## Limites connues et risques résiduels

- **VP1.7.0** : les 3 cours, 6 laboratoires, 5 missions et les livrables ajoutés à 3 épreuves existantes n’ont pas été relus par un professionnel. Seuls les points listés dans [docs/FACT-CHECK.md](docs/FACT-CHECK.md) ont été contrôlés à la source. Les livrables des missions relèvent de l’auto-évaluation. Les lacunes affichées après un examen reposent sur quelques questions par cours.

- **VP1.6.9** : les ajouts aux cours et les 17 nouveaux laboratoires n’ont pas été confrontés aux sources primaires (sauf les RFC listées dans FACT-CHECK) ; leur relecture par des professionnels est en cours.
- **Relecture du contenu par des professionnels en cours.** Les fiches de vérification ne revendiquent qu’une confrontation du rédacteur à des sources.
- **Faits non vérifiés à la source primaire** : ISO/IEC 27001 annexe A et versions des normes ISO (sites inaccessibles), événement Windows 7045 (partiel), plugins Volatility et commandes The Sleuth Kit (en partie), HDS, SecNumCloud, MITRE ATLAS, et les points listés pour les 12 cours d’extension (FIPS 206, textes EUR-Lex de NIS2, DORA et RGPD non relus ce jour-là). Détail et dates : [docs/FACT-CHECK.md](docs/FACT-CHECK.md).
- **Laboratoires** : simulations et analyses de données préenregistrées, pas d’exécution d’outils réels. Quatre laboratoires évaluables (Kubernetes, chaîne d’approvisionnement, audit ISO 27001, crise cyber) couvrent quatre des 12 cours d’extension ; la relecture des barèmes d’audit et de crise par un praticien est en cours.
- **Firefox** non exécutable sur le poste de développement (erreur Windows de configuration côte-à-côte) : exécuté en CI.
- **Liens externes** : `scripts/linkcheck.mjs` laisse environ 7 à 9 liens non confirmés (protections anti-robot 403 ou 525 sur iso.org, unece.org, uefi.org, modbus.org, etsi.org ; EUR-Lex renvoie HTTP 202 sans corps). Ce ne sont pas des liens prouvés morts.
- **Test e2e** « cours : leçon avant questions » : instable lors d’un audit (échec en suite complète, succès seul ; séquence `page.reload()` puis `page.goto`), durci depuis, cause non confirmée.
- Fichiers de corrections téléchargeables (séparation pédagogique, pas un secret) ; CSP en balise meta (limites de GitHub Pages).
- Non mesuré : Lighthouse, parcours utilisateur chronométré.

## Notation interne (grille figée)

Chaque domaine est noté de 0 à 10 ; la note globale est la moyenne pondérée. La grille ne se modifie pas pour atteindre un objectif ; une note ne monte que sur preuve nouvelle consignée. Dernière réévaluation : **2026-11-27** (avant l’extension à 106 cours et les parcours du 2026-12-14, non réévaluée depuis).

| Domaine | Poids | Note initiale | Note 2026-11-27 | Objectif |
| --- | ---: | ---: | ---: | ---: |
| Vision et ambition | 5 | 8,5 | 8,5 | 9,5 |
| Architecture technique | 10 | 8,5 | 8,5 | 9,5 |
| Fonctionnalités | 10 | 8,0 | 8,0 | 9,2 |
| Organisation pédagogique | 12 | 8,0 | 8,0 | 9,3 |
| Accessibilité fonctionnelle | 8 | 8,0 | 8,0 | 9,0 |
| Prise en main et onboarding | 7 | 7,5 | 7,5 | 9,0 |
| Qualité des cours | 16 | 7,0 | 7,0 | 9,2 |
| Profondeur des programmes | 12 | 7,0 | 7,5 | 9,0 |
| Laboratoires pratiques | 12 | 6,0 | 6,0 | 9,0 |
| Fiabilité pédagogique | 8 | 6,5 | 7,5 | 9,0 |

Note initiale : **7,40 / 10**. Avec le tableau ci-dessus, la note du 2026-11-27 se calcule à **7,54 / 10**. L’ancienne feuille de route annonçait **7,92 / 10** en ajoutant des relèvements (qualité des cours +0,5, laboratoires +2,5) jamais reportés dans son propre tableau : cet écart n’a pas été tranché, le chiffre de 7,92 n’est donc pas confirmé. Dans tous les cas, l’objectif de 9,2 n’est pas atteint : il manque la profondeur des leçons, la fiabilité (faits à la source primaire, relecture tierce en cours) et une organisation pédagogique mesurée.

Ancrages mesurables (mêmes seuils pour toute nouvelle notation) :

| Domaine | Note ≥ 8 si | Note ≥ 9 si |
| --- | --- | --- |
| Qualité des cours | au moins 60 % des cours à 1 800 mots de leçon ou plus et 80 % à 1 500 mots ou plus | 90 % des cours à 1 800 mots ou plus, relecture tierce consignée pour au moins la moitié des cours |
| Profondeur des programmes | médiane des leçons ≥ 1 800 mots et aucun cours sous 1 300 mots | médiane ≥ 2 200 mots et chaque cours avec au moins 3 exercices dont un cas complet |
| Laboratoires pratiques | au moins un laboratoire par discipline et au moins 2 par niveau | au moins 36 laboratoires, au moins 60 % des cours reliés à un laboratoire |
| Fiabilité pédagogique | 0 paire de doublons avérés et 100 % des questions à choix avec « pourquoi c’est faux » | tous les faits de FACT-CHECK vérifiés à la source primaire et relecture tierce consignée |

### Réévaluation du 2026-12-23 (VP1.6.9, auto-évaluation)

| Domaine | Poids | 2026-11-27 | 2026-12-23 | Preuve ou motif |
| --- | ---: | ---: | ---: | --- |
| Vision et ambition | 5 | 8,5 | 8,5 | Aucune preuve nouvelle |
| Architecture technique | 10 | 8,5 | 8,5 | Aucune preuve nouvelle |
| Fonctionnalités | 10 | 8,0 | 8,0 | Laboratoires visibles depuis les cours : amélioration jugée insuffisante pour relever la note |
| Organisation pédagogique | 12 | 8,0 | 8,0 | Liaisons testées, mais progression et parcours non mesurés |
| Accessibilité fonctionnelle | 8 | 8,0 | 8,0 | Contrôles automatisés seulement, aucun essai avec un lecteur d’écran |
| Prise en main et onboarding | 7 | 7,5 | 7,5 | Inchangé |
| Qualité des cours | 16 | 7,0 | 8,0 | 124 cours sur 124 à 1 800 mots ou plus ; relecture tierce en cours, pas encore consignée : 9 non atteint |
| Profondeur des programmes | 12 | 7,5 | 8,0 | Médiane 1812, minimum 1 800 ; 124 cours sur 124 ont au moins 3 exercices dont un cas ; 9 exige aussi une médiane de 2 200 |
| Laboratoires pratiques | 12 | 6,0 | 8,5 | 60 laboratoires, 19 disciplines sur 19, 100 cours sur 124 reliés ; relecture des simulations en cours, d’où moins de 9 |
| Fiabilité pédagogique | 8 | 7,5 | 8,0 | 0 doublon avéré, 100 % de « pourquoi c’est faux » ; faits ajoutés non tous vérifiés |

Note calculée : **8,10 / 10** (7,54 auparavant). L’objectif de 9,2 n’est pas atteint. Il faut en priorité : consigner la relecture en cours, la vérification à la source des faits, une médiane de 2 200 mots, et des essais avec des utilisateurs et un lecteur d’écran.

79 cours sur 124 (64 %) ont un exercice qui ouvre un laboratoire. Plafond sans relecture consignée : « Qualité des cours » et « Fiabilité pédagogique » ne peuvent pas atteindre 9 ; même avec la médiane et les laboratoires à 9, la note resterait proche de 8,3.

Dernières mesures consignées (2026-11-27 et 2026-12-06, sur 85 cours, donc antérieures à l’extension) : médiane des leçons 1 747 mots, 33 cours sur 85 à 1 800 mots ou plus, 36 cours sur 85 avec un exercice lié à un laboratoire, 68 sur 85 reliés par la liste des cours liés. Les valeurs actuelles sont dans [docs/QUALITY_METRICS.md](docs/QUALITY_METRICS.md).

### Réévaluation du 2026-12-24 (VP1.7.0, auto-évaluation)

Seul le domaine « Fonctionnalités » change (8,0 → 8,5) : missions professionnelles et lacunes par cours après examen, couvertes par des tests de bout en bout. Les autres domaines restent à la valeur du 2026-12-23 : le contenu ajouté n’est ni relu par un tiers, ni essayé avec des apprenants. Cours reliés à un laboratoire : 108 sur 127 par la liste des cours liés, 82 sur 127 par un exercice ; médiane des leçons 1 812 mots, minimum 1 800.

Note calculée : **8,15 / 10** (8,10 auparavant). L’objectif de 9,2 n’est pas atteint.

## Prochaines étapes

1. Terminer la relecture des cours par des praticiens (en cours) et la consigner dans les fiches de vérification.
2. Confronter à leur source primaire les faits « non vérifiés » de [docs/FACT-CHECK.md](docs/FACT-CHECK.md).
3. Ajouter des laboratoires pour les autres cours d’extension et approfondir les sujets seulement effleurés.
4. Les 31 paires de questions quasi identiques ont été examinées en V1.6.5 (7 doublons réels remplacés, 22 paires classées dans [docs/QUALITY_METRICS.md](docs/QUALITY_METRICS.md)) ; un test refuse toute nouvelle paire non examinée.
5. Mesurer Lighthouse (mobile et ordinateur) sur le site déployé.
