# Expansion du programme pédagogique — audit, stratégie et suivi

Branche de travail : `feature/expansion-programme` (créée depuis `main` = `42521a8`, version V1.6.4). Rien n’est publié sur `main` sans demande explicite du propriétaire. Commits en français, sans attribution à un outil (règle du projet).

Légende des preuves : **V** vérifié dans cette session (commande exécutée, source officielle lue) · **D** déclaré (document du dépôt, non revérifié) · **N** non vérifié.

## 1. Audit de l’existant (état du dépôt au départ)

| Mesure | Valeur | Preuve |
| --- | ---: | --- |
| Disciplines | 18 (A à R) | V (`docs/CURRICULUM.md`) |
| Cours | 85, de niveau 1 à 4 | V |
| Questions de cours | 3 508 (40 à 46 par cours) | V |
| Laboratoires | 39 | V |
| Épreuves de démarche | 8 | V |
| Parcours | 11 | V |

### 1.1 Couverture des sujets du cahier des charges de l’expansion (recherche dans les leçons existantes)

Mesure : nombre de cours dont la leçon cite le sujet, et nombre total de mentions (recherche textuelle sur `body.ts`, FR). Une mention n’est pas une couverture : la dernière colonne donne le jugement après lecture des passages.

| Sujet | Cours qui le citent | Mentions | Jugement après lecture |
| --- | ---: | ---: | --- |
| RGPD | 14 | 24 | Cité partout (notification, minimisation, IA), **jamais enseigné** : pas de bases légales, droits des personnes, AIPD, sous-traitance, transferts |
| NIS2 | 9 | 24 | Une section de panorama (`m-risques-conformite`), le reste en renvois. Pas de périmètre, entités essentielles/importantes, gouvernance, sanctions, état de la transposition |
| DORA | 3 | 10 | Panorama seulement. Rien sur le registre des prestataires TIC, les tests TLPT, la gestion des incidents |
| AI Act | 4 | 8 | Citations dans les cours IA ; **aucune classification des systèmes, aucune obligation par rôle, aucun calendrier** |
| Cyber Resilience Act | 2 | 7 | Calendrier survolé (cours IoT) ; pas d’obligations des fabricants, de notification, de marquage CE |
| eIDAS 2.0, Data Act | 0 | 0 | **Absents** |
| HDS | 0 | 0 | **Absent** |
| SecNumCloud | 4 | 6 | Cité comme référence, non enseigné |
| ISO 27001 | 6 | 17 | Bien traité dans `m-risques-conformite` et `m-gouvernance-*` (cycle, déclaration d’applicabilité) |
| ISO 22301 | 0 | 0 | Absente (la continuité est enseignée par BIA, RTO, RPO sans la norme) |
| ISO 27005 | 1 | 1 | Citée seulement |
| Responsabilité du fait des produits défectueux, sécurité générale des produits | 0 | 0 | **Absentes** |
| Cryptographie post-quantique | 4 | 25 | Traitée (cours P, E) : pas de lacune majeure |
| Informatique confidentielle | 15 | 20 | Traitée (`p-materiel-zero-trust-confidentiel`) |
| Technologies d’amélioration de la vie privée (PET) | 0 | 0 | **Absentes** (chiffrement homomorphe cité dans le cours P, sans les autres techniques) |
| SBOM, chaîne d’approvisionnement | 10 | 33 | Traités (cours L, G, N ; laboratoire `sbom-triage-lab`) |
| GraphQL, applications mobiles | 1 / 11 | 7 / 22 | GraphQL survolé ; mobile cité sans cours dédié |
| NIST AI RMF, MITRE ATLAS, OWASP LLM | 3 / 3 / 2 | 6 / 6 / 6 | Cités dans `q-securite-ia-avancee` ; pas d’évaluation des risques ni d’audit d’un système d’IA de bout en bout |
| 5G, sécurité spatiale | 2 / 0 | 2 / 0 | Survolées ou absentes |
| UNECE R155 / R156 | 1 | 5 | Traités dans `n-automobile-profinet` |
| Cloud, Kubernetes, DevSecOps, Zero Trust, IaC, CSPM | nombreux | — | Traités par les disciplines L et O (6 cours cloud, 3 cours conteneurs et pipeline) : pas de lacune majeure |
| Active Directory, Windows, Linux avancés, malware, OT/ICS | nombreux | — | Traités (disciplines C, D, K, N) |

### 1.2 Doublons et regroupements possibles

- Les mentions de RGPD, NIS2 et DORA dans 14 cours ne sont pas des doublons : ce sont des renvois. Ils devront pointer vers la nouvelle discipline plutôt que répéter des obligations (`relatedCourses` des laboratoires et liens de cours).
- La section « Panorama réglementaire européen » de `m-risques-conformite` (niveau 2) reste valable comme introduction ; elle sera complétée par un renvoi explicite vers les nouveaux cours.
- Aucun contenu existant n’est réécrit sans justification.

### 1.3 Parcours concernés

Les parcours existants qui touchent aux nouveaux sujets : consultant et responsable conformité (disciplines M), RSSI, analyste cloud, ingénieur sécurité IA. Leur contenu sera enrichi après la production des cours (phase 5).

## 2. Stratégie

### 2.1 Décisions

1. **Nouvelle discipline S — « Droit, réglementation et conformité numérique »** : la réglementation européenne et française forme un ensemble cohérent et autonome (textes, périmètres, preuves, sanctions) qui ne tient pas dans la discipline M (gouvernance technique). La discipline respecte la règle du projet : au moins un cours à chacun des quatre niveaux.
2. **Extensions de disciplines existantes** (hors discipline S) : gouvernance et audit des systèmes d’IA (discipline Q, niveau 4), technologies d’amélioration de la vie privée et sécurité des systèmes spatiaux (discipline P), à produire après la discipline S selon la place disponible.
3. **Rien n’est dupliqué** : cloud, DevSecOps, Active Directory, malware, OT et post-quantique sont déjà traités ; ils ne sont pas refaits.
4. **Primauté du vrai** : tout texte réglementaire est rédigé à partir de la source officielle (EUR-Lex, Commission, CNIL, ANSSI, Légifrance) lue ou, à défaut, signalé « non vérifié » dans `docs/FACT-CHECK.md`. Aucune sanction ni échéance n’est inventée ; recommandation, norme, certification et obligation légale sont distinguées dans chaque leçon.

### 2.2 Architecture de la discipline S (huit cours)

| Cours | Niveau | Contenu | Compétence professionnelle visée |
| --- | :-: | --- | --- |
| `s-cadre-juridique-numerique` | 1 | Hiérarchie des textes (règlement, directive, norme, certification, recommandation), acteurs, vocabulaire, panorama du paysage européen et français | Responsable conformité, consultant (repères) |
| `s-rgpd-pratique` | 2 | Principes, bases légales, droits, registre, AIPD, sous-traitance, transferts, violation de données | Responsable conformité, RSSI |
| `s-normes-management` | 2 | ISO/IEC 27001, 27002, 27005, ISO 22301 : logique de système de management, certification, audit | Auditeur, consultant GRC |
| `s-nis2-france` | 3 | NIS2 : périmètre, entités, mesures, notification, supervision, sanctions, état de la transposition en France | RSSI, consultant GRC |
| `s-dora-resilience` | 3 | DORA : gestion du risque TIC, incidents, tests, prestataires, registre | Responsable conformité finance, RSSI |
| `s-ai-act-conformite` | 3 | AI Act : classification, rôles, obligations, calendrier modifié, lien avec le RGPD et le CRA | Responsable gouvernance IA, consultant |
| `s-cra-produits-numeriques` | 4 | Cyber Resilience Act, sécurité générale des produits, responsabilité du fait des produits défectueux | Ingénieur produit, auditeur |
| `s-conformite-multi-referentiels` | 4 | HDS, SecNumCloud, eIDAS 2.0, Data Act, articulation des textes, arbitrage et plan de conformité | RSSI, architecte, auditeur |

Chaque cours : leçon structurée (objectifs, prérequis, contexte, mécanismes, risques et erreurs courantes, mise en œuvre, exemple, cas professionnel, bonnes pratiques, synthèse, références), trois exercices pratiques, une banque de 40 questions ou plus avec « pourquoi c’est faux », la traduction anglaise, une fiche de vérification et des références officielles.

### 2.3 Priorisation

1. Fondations et RGPD (utilisés par tous les autres cours).
2. NIS2, AI Act, DORA, CRA (importance professionnelle et actualité).
3. Normes de management et référentiels français (HDS, SecNumCloud).
4. Extensions P et Q selon le temps disponible.

## 3. Faits réglementaires vérifiés (source officielle lue le 2026-12-06)

| Fait | Statut | Source |
| --- | :-: | --- |
| RGPD, art. 33 : notification à l’autorité de contrôle « sans retard injustifié » et si possible 72 heures après en avoir pris connaissance, motifs du retard à joindre | V | EUR-Lex, règlement (UE) 2016/679 |
| RGPD, art. 83 : plafonds de 10 millions d’euros ou 2 % du chiffre d’affaires mondial (§ 4), et de 20 millions d’euros ou 4 % (§ 5 et 6), le montant le plus élevé étant retenu | N (résumé non lu verbatim ; à reconfirmer) | EUR-Lex |
| eIDAS 2.0, règlement (UE) 2024/1183 : entrée en vigueur le 20 mai 2024 ; chaque État membre fournit au moins un portefeuille d’identité numérique dans les 24 mois suivant l’entrée en vigueur des actes d’exécution (et non du règlement) ; date de ces actes non confirmée | V (délai) / N (date des actes) | EUR-Lex |
| Data Act, règlement (UE) 2023/2854 : application le 12 septembre 2025 ; changement de fournisseur de cloud : préavis maximal de 2 mois, transition d’au moins 30 jours, récupération des données d’au moins 30 jours ; frais de changement supprimés à compter du 12 janvier 2027 | V | EUR-Lex |
| Directive (UE) 2024/2853, responsabilité du fait des produits défectueux : transposition au plus tard le 9 décembre 2026 ; le logiciel (y compris SaaS et fournisseurs de systèmes d’IA) est un produit ; les contenus numériques purs sont exclus | V | EUR-Lex |
| Règlement (UE) 2023/988, sécurité générale des produits : application le 13 décembre 2024 | V | EUR-Lex |
| AI Act, règlement (UE) 2024/1689 : entrée en vigueur le 1er août 2024 ; pratiques interdites et littératie depuis le 2 février 2025 ; modèles d’IA à usage général depuis le 2 août 2025 | V | Commission européenne, EUR-Lex |
| « Omnibus numérique sur l’IA », règlement (UE) 2026/1744, adopté le 8 juillet 2026, publié le 24 juillet 2026, en vigueur le 27 juillet 2026 : systèmes à haut risque de l’annexe III reportés du 2 août 2026 au **2 décembre 2027** ; produits réglementés de l’annexe I du 2 août 2027 au **2 août 2028** ; nouvelle interdiction (contenus intimes non consentis, abus sexuels sur mineurs) applicable à partir du 2 décembre 2026 ; obligations de transparence de l’article 50 applicables depuis le 2 août 2026, avec un régime transitoire jusqu’au 2 décembre 2026 pour certains systèmes déjà sur le marché | V (identité, dates, art. 113, 111) / N (reformulations de l’article 4 sur la littératie, définitions PME et petites entreprises à moyenne capitalisation, lues dans un résumé) | EUR-Lex, Commission européenne |
| Cyber Resilience Act, règlement (UE) 2024/2847 : obligations de notification applicables à partir du 11 septembre 2026 (vulnérabilités activement exploitées et incidents graves, y compris pour les produits déjà sur le marché) ; l’essentiel des autres obligations à partir du 11 décembre 2027 ; délais de notification de l’article 14 : alerte précoce sous 24 heures, notification sous 72 heures | V (dates, recoupées par plusieurs sources secondaires) / N (texte de l’article 14 non lu verbatim) | Sources secondaires concordantes ; texte officiel à relire |
| DORA, règlement (UE) 2022/2554 : application depuis le 17 janvier 2025 ; registre d’informations sur les prestataires TIC (art. 28, § 3), règlement d’exécution (UE) 2024/2956 ; désignation de prestataires tiers critiques par les autorités européennes de supervision | V (application, registre) / N (tests de pénétration fondés sur la menace, non recherchés) | EBA, EUR-Lex |
| NIS2 en France : le projet de loi « Résilience » a été adopté par le Sénat en mars 2025 puis par l’Assemblée nationale en première lecture le 17 novembre 2026 (464 voix contre 64) ; **aucune source ne confirme sa promulgation** ; la Commission européenne a saisi la Cour de justice de l’Union européenne le 8 juillet 2026 contre plusieurs États membres, dont la France, pour défaut de transposition | N (sources secondaires concordantes mais non officielles ; à vérifier sur Légifrance et sur le site de l’Assemblée nationale) | Sources secondaires |
| SecNumCloud, HDS, versions de ISO/IEC 27001, 27002, 22301, 27005 | **N** : les sites officiels n’ont pas pu être lus (contenu vide ou accès refusé) ; les cours présenteront ces éléments sans numéro de version affirmé, avec la mention « à vérifier » | ANSSI, esante.gouv.fr, ISO |

Règle d’écriture qui en découle : dans les leçons, un fait « non vérifié » est signalé comme tel, daté, et renvoie vers la source officielle à consulter.

## 4. Phases et suivi

| Phase | Contenu | État |
| --- | --- | --- |
| 1 — Audit | Lecture du dépôt, mesure de la couverture, doublons, parcours | Fait (ce document) |
| 2 — Stratégie | Discipline S, extensions Q et P, priorités, dépendances | Fait (§ 2) |
| 3 — Conception | Plan détaillé de chaque cours, évaluations, laboratoires | Fait pour les cours (laboratoires : voir § 5) |
| 4 — Production | Cours, questions, références, laboratoires, parcours | Fait : 9 cours, 360 questions FR + 360 EN, 2 parcours créés ; aucun laboratoire créé |
| 5 — Intégration | Catalogue, recherche, glossaire, évaluations, révisions, parcours, traductions | Fait (catalogue, glossaire par blocs `def`, parcours, README, inventaire, métriques, traductions) |
| 6 — Validation | Tests unitaires et e2e, lint, audit npm, build, doublons, références | Fait : voir § 6 |

Le détail de l’avancement (cours produits, questions, laboratoires, contrôles exécutés) est tenu à jour dans les sections suivantes au fil des commits.

## 5. Production réalisée

| Cours | Module | Niveau | Sections | Questions (FR = EN) |
| --- | :-: | :-: | ---: | ---: |
| `s-cadre-juridique-numerique` | S | 1 | 10 | 40 |
| `s-rgpd-pratique` | S | 2 | 9 | 40 |
| `s-normes-management` | S | 2 | 7 | 40 |
| `s-nis2-france` | S | 3 | 9 | 40 |
| `s-dora-resilience` | S | 3 | 7 | 40 |
| `s-ai-act-conformite` | S | 3 | 8 | 40 |
| `s-cra-produits-numeriques` | S | 4 | 8 | 40 |
| `s-conformite-multi-referentiels` | S | 4 | 8 | 40 |
| `q-gouvernance-audit-ia` | Q | 4 | 7 | 40 |

Autres éléments : cinq sujets ajoutés à la discipline Q (gouvernance de l’IA, audit des systèmes d’IA, NIST AI RMF, ISO/IEC 42001, red teaming de l’IA) ; deux parcours (`responsable-conformite`, `ia-securite-gouvernance`) et extension du parcours `grc` ; correspondance métiers dans `docs/METIERS_COMPETENCES.md` ; lignes de vérification dans `docs/FACT-CHECK.md`.

### Écarts assumés par rapport à la demande

- **Aucun laboratoire créé.** La consigne exige des laboratoires seulement s’ils sont réellement fonctionnels ; un laboratoire de conformité sérieux (registre, AIPD, classification AI Act) demande un moteur de scénario et ses tests. Les laboratoires existants `breach-deadline-lab`, `risk-matrix-lab`, `ai-data-sharing-lab` et `assistant-eval-lab` sont reliés par les parcours.
- **Sujets évalués et non créés** : post-quantique, SBOM et sécurité spatiale (déjà couverts ou hors priorité), technologies de protection de la vie privée (PET), CTI (lacune signalée dans `docs/METIERS_COMPETENCES.md`).
- **Faits non vérifiés** : HDS, SecNumCloud, versions des normes ISO, ISO/IEC 42001, MITRE ATLAS, statut français de NIS2, délais de notification de DORA et de l’article 14 du CRA, plafonds de sanctions de plusieurs textes (voir `docs/FACT-CHECK.md`). Chaque cours le signale dans la leçon et dans sa fiche de vérification.

## 6. Validation

Les résultats sont ceux des commandes exécutées le 2026-12-06 sur la branche `feature/expansion-programme` :

| Contrôle | Résultat |
| --- | --- |
| `npx vitest run` | 43 fichiers, 285 tests, tous réussis |
| `npx tsc --noEmit` | aucune erreur |
| `npm run lint` | aucune erreur |
| `npm audit` | 0 vulnérabilité |
| `npm run build` | réussi (avertissement de taille de morceau > 600 ko, déjà présent) |
| `node scripts/linkcheck.mjs` | 258 liens, 6 échecs préexistants (uefi.org, soc-cmm.com, iso.org, unece.org ×2, modbus.org) ; les liens EUR-Lex répondent HTTP 202 sans corps et ne sont donc pas confirmables |
| e2e Chromium | voir ci-dessous |

## 7. Avant / après

| Mesure | Avant (main, V1.6.4) | Après (branche) |
| --- | ---: | ---: |
| Disciplines | 18 | 19 |
| Sujets cartographiés | 403 | 443 |
| Cours | 85 | 94 |
| Questions de cours | 3 508 | 3 868 |
| Laboratoires | 39 | 39 |
| Épreuves de démarche | 8 | 8 |
| Parcours | 11 | 13 |
| Médiane de mots par leçon (FR) | 1 747 | 1 758 |
