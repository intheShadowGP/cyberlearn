# Extension pédagogique — 20 sujets spécialisés : audit, matrice de non-redondance et suivi

Branche : `feature/extension-20-cours` (créée depuis `main` = `3d031c4`, V1.6.4). Rien n’est fusionné ni publié sur `main` sans demande explicite. Commits en français, sans attribution à un outil.

Légende des preuves : **V** vérifié dans cette session (source lue ou commande exécutée) · **N** non vérifié.

## 1. Audit de l’existant (V, 2026-12-14)

94 cours, 19 disciplines, 3 868 questions, 39 laboratoires, 8 épreuves de démarche, 13 parcours. Les 18 cours les plus proches des sujets demandés ont été lus section par section (titres de leçon relevés par script). Un sujet « cité » dans un cours n’est pas un sujet « couvert » : la colonne *Contenu existant* donne le jugement après lecture.

## 2. Matrice de non-redondance

| N° | Sujet demandé | Contenu existant (lu) | Lacunes réelles | Décision |
| --- | --- | --- | --- | --- |
| 01 | Architecture sécurisée des LLM et RAG | `q-securite-llm` : anatomie d’une application LLM, une section « Données, RAG et confidentialité » ; « tokenisation », « vecteurs », « chunking » : **0 occurrence** | Tokenisation, embeddings, bases vectorielles, chunking, récupération filtrée par permissions, cloisonnement, évaluation, observabilité | **Nouveau** (Q) |
| 02 | Attaques et menaces contre les applications d’IA | `q-securite-llm` (injection, OWASP, ATLAS), `q-ia-defense-ml` (menaces contre les modèles), `q-securite-ia-avancee` (empoisonnement, portes dérobées, extraction) | Peu : l’angle pratique « analyser un environnement et produire un rapport » | **Fusionné avec 04** : couvert, pas de doublon |
| 03 | Sécurité des agents et outils autonomes | `q-securite-llm` (agents, outils, connecteurs), `q-securite-ia-avancee` (architecture sûre d’agents) ; « MCP » : **0** | Protocole MCP, identités et jetons des agents, bac à sable, validation humaine, traçabilité, modèle de confiance | **Nouveau** (Q) |
| 04 | AI Red Teaming et audit des modèles | `q-securite-ia-avancee` (une section « évaluation adverse »), `q-gouvernance-audit-ia` (section red teaming) | Méthodologie complète : périmètre, modélisation des menaces, scoring, rapport, preuves reproductibles | **Nouveau** (Q), absorbe 02 |
| 05 | Gouvernance, risques et sécurité des systèmes d’IA | `q-gouvernance-audit-ia` (créé le 2026-12-06 : NIST AI RMF, ISO/IEC 42001, inventaire, audit, incidents) | Aucune de substance | **Déjà couvert** : aucun cours créé |
| 06 | AI Act : comprendre | `s-ai-act-conformite` (rôles, calendrier, interdits, haut risque, GPAI, sanctions) | Aucune de substance | **Déjà couvert** : aucun cours créé |
| 07 | AI Act : conformité haut risque | `s-ai-act-conformite` : une section d’exigences en tableau | Dossier de conformité opérationnel : gestion des risques, données, documentation, journaux, supervision, évaluation de conformité, surveillance après commercialisation | **Nouveau** (S, niveau 4) |
| 08 | NIS2 : mise en conformité | `s-nis2-france` (9 sections : périmètre, gouvernance, article 21, notification, France, plan) | Aucune de substance | **Déjà couvert** |
| 09 | DORA | `s-dora-resilience`, `m-gouvernance-avancee` (tiers critiques, concentration) | Aucune de substance ; faits d’EUR-Lex non relus (N) | **Déjà couvert** |
| 10 | Cyber Resilience Act | `s-cra-produits-numeriques` (8 sections), SBOM dans `l-devsecops-pipeline` | Aucune de substance | **Déjà couvert** |
| 11 | RGPD et IA | `s-rgpd-pratique` (RGPD général), `q-ia-pratique` (politique d’usage, RGPD et AI Act en une section) | Données d’entraînement, données personnelles dans les prompts, AIPD d’un système d’IA, décisions automatisées, rôles, articulation | **Nouveau** (S, niveau 3) |
| 12 | Architecture multi-cloud AWS, Azure, GCP | `l-cloud-iam`, `l-multicloud-serverless-hybride`, `l-cloud-avance` (zones d’atterrissage, politiques en code, CSPM, détection) | Aucune de substance | **Déjà couvert** |
| 13 | Kubernetes et conteneurs | `l-conteneurs-kubernetes` (niveau 3, une leçon) ; « NetworkPolicy » : 1 cours | Plan de contrôle, RBAC audité, politiques réseau, admission, Pod Security Standards, secrets, détection à l’exécution, revue d’un cluster | **Nouveau** (L, niveau 4) |
| 14 | DevSecOps et cycle de développement | `l-devsecops-pipeline`, `g-code-securise-avance` ; « modélisation des menaces » : 1 mention seulement | Secure SDLC et **modélisation des menaces** (STRIDE, diagrammes de flux, exigences, vérification), IAST, portes de sécurité par risque | **Réorienté** : cours « Secure SDLC et modélisation des menaces » (L, niveau 3) |
| 15 | Chaîne d’approvisionnement logicielle | `l-devsecops-pipeline` (une section), `q-securite-ia-avancee` (chaîne de l’IA), `g-code-securise-avance` | SLSA, provenance, signature, transparence, VEX, reproductibilité, réponse à compromission | **Nouveau** (L, niveau 4) |
| 16 | EBIOS Risk Manager | `m-ebios-pratique` (5 ateliers, étude fil rouge, erreurs fréquentes) | Aucune de substance | **Déjà couvert** |
| 17 | Audit ISO 27001 | `s-normes-management` (principes, certification), `m-gouvernance-avancee` (audit et preuve) | Conduite d’un audit interne : programme, plan, entretiens, échantillonnage, constats, rapport, suivi | **Nouveau** (M, niveau 3) |
| 18 | Risque tiers (TPRM) | `m-gouvernance-operationnelle` (une section fournisseurs), `m-gouvernance-avancee` (tiers critiques), `s-dora-resilience` (registre) ; « TPRM », « due diligence » : **0** | Cycle de vie complet : cartographie, criticité, diligence, clauses, surveillance, incidents, sortie, indicateurs | **Nouveau** (M, niveau 3) |
| 19 | Gestion de crise cyber | `m-risques-conformite` et `m-gouvernance-avancee` (« cellule de crise » en passage), `i-soc-detection` (réponse à incident technique) | Gouvernance de crise, cellule, décisions, communication, continuité, exercices, retour d’expérience | **Nouveau** (M, niveau 4) |
| 20 | Cryptographie post-quantique et migration | `e-crypto-appliquee-avancee` (section « agilité cryptographique et transition »), `e-chiffrement-tls-pki` (ML-KEM, ML-DSA, SLH-DSA cités) | Inventaire cryptographique, stratégie et calendrier de migration, hybridation, risques à long terme | **Nouveau** (E, niveau 4) |

Bilan : **12 cours nouveaux ou réorientés** sur 20 ; **8 sujets déjà couverts** (02 fusionné, 05, 06, 08, 09, 10, 12, 16), pour lesquels aucun cours n’est créé afin d’éviter un doublon. Aucun cours existant n’est supprimé. L’objectif de 20 est une cible ; la qualité prime.

## 3. Répartition retenue

| Nouveau cours (id) | Discipline | Niveau | Prérequis |
| --- | --- | :-: | --- |
| `q-llm-rag-architecture` (01) | Q | 3 | `q-ia-initiation` |
| `q-agents-mcp-securite` (03) | Q | 4 | `q-securite-llm` |
| `q-red-teaming-methodologie` (04 + 02) | Q | 4 | `q-securite-llm` |
| `s-rgpd-ia-donnees` (11) | S | 3 | `s-rgpd-pratique` |
| `s-ai-act-haut-risque-dossier` (07) | S | 4 | `s-ai-act-conformite` |
| `l-secure-sdlc-menaces` (14) | L | 3 | `g-code-securise-bases` |
| `l-kubernetes-cluster-avance` (13) | L | 4 | `l-conteneurs-kubernetes` |
| `l-supply-chain-provenance` (15) | L | 4 | `l-devsecops-pipeline` |
| `m-audit-interne-iso27001` (17) | M | 3 | `s-normes-management` |
| `m-risque-tiers-tprm` (18) | M | 3 | `m-gouvernance-operationnelle` |
| `m-crise-cyber-resilience` (19) | M | 4 | `m-gouvernance-operationnelle` |
| `e-post-quantique-migration` (20) | E | 4 | `e-crypto-appliquee-avancee` |

Chaque cours est un cours complet au modèle du dépôt (leçon structurée, exercices avec corrigés, banque FR/EN de 40 questions, fiche de vérification, ressources). Les « quatre niveaux » du dépôt sont obtenus par le niveau du cours et par les parcours de la discipline, non par quatre copies d’un même texte.

## 4. Faits vérifiés pour cette extension (2026-12-14)

| Fait | Statut | Source |
| --- | :-: | --- |
| FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA) : normes publiées en août 2024 ; HQC retenu en 2025 pour standardisation (KEM) ; FN-DSA (Falcon) en cours de standardisation, numéro FIPS 206 non confirmé | V / N (FIPS 206) | NIST |
| NIST IR 8547 « Transition to Post-Quantum Cryptography Standards » : projet du 12 novembre 2024, version finale datée du 27 octobre 2026 (page non lue, HTTP 503) ; horizon 2035 pour la dépréciation puis le retrait des algorithmes vulnérables (page projet) | V (projet) / N (dates 2030, 2035 détaillées) | NIST |
| Feuille de route européenne coordonnée de transition post-quantique, adoptée en juin 2025 : début de transition d’ici fin 2026, cas à haut risque protégés d’ici fin 2030 ; recommandation de la Commission d’avril 2024 | V | Commission européenne |
| ANSSI : page sur la cryptographie post-quantique non chargée ; l’hybridation n’est pas confirmée par une source lue | N | ANSSI |
| SLSA v1.2 (approuvée) : pistes Build et Source ; niveaux Build L0 à L3 ; provenance = informations vérifiables sur l’origine d’un artefact | V | slsa.dev |
| Sigstore : cosign (signature et vérification), Fulcio (certificats éphémères liés à une identité OIDC), Rekor (journal de transparence) ; in-toto : intégrité de bout en bout de la chaîne ; CycloneDX (ECMA-424), SPDX (ISO/IEC 5962:2021) ; VEX | V | docs.sigstore.dev, in-toto.io, cyclonedx.org, spdx.dev, openvex |
| Kubernetes : trois profils Pod Security Standards (Privileged, Baseline, Restricted) ; sans NetworkPolicy tout le trafic est autorisé ; un refus par défaut bloque aussi le DNS ; Role, ClusterRole, RoleBinding ; contrôleurs d’admission validating et mutating | V (passages issus de résumés extraits) | kubernetes.io |
| MCP : standard ouvert de connexion des applications d’IA à des systèmes externes ; spécification référencée 2026-07-28 ; primitives Resources, Prompts, Tools ; principes de consentement, de confidentialité et de sûreté des outils ; description des outils non fiable sauf serveur de confiance ; la spécification ne peut pas imposer ces principes | V | modelcontextprotocol.io |
| OWASP Top 10 for Agentic Applications 2026 : ASI01 à ASI10 (détournement d’objectif, mauvais usage des outils, abus d’identité et de privilèges, chaîne d’approvisionnement, exécution de code inattendue, empoisonnement de mémoire et de contexte, communication inter-agents non sûre, défaillances en cascade, exploitation de la confiance homme-agent, agents dévoyés) ; OWASP Top 10 web actuel : 2025 | V | genai.owasp.org, owasp.org |
| Modélisation des menaces : quatre questions du Threat Modeling Manifesto ; STRIDE (usurpation, altération, répudiation, divulgation d’informations, déni de service, élévation de privilèges) | V | threatmodelingmanifesto.org, Microsoft Learn |

Les faits non vérifiés (textes ISO, ISO 19011, HDS, SecNumCloud, détails d’EUR-Lex) restent signalés comme tels dans `docs/FACT-CHECK.md` et dans chaque leçon concernée.

## 5. Suivi de production

| Phase | État |
| --- | --- |
| 1 — Audit et matrice | Fait (§ 1 et 2) |
| 2 — Répartition | Fait (§ 3) |
| 3 à 4 — Production (contenus, questions, exercices) | Fait : 12 cours créés, FR et EN, avec banques de 40 ou 41 questions |
| 5 — Intégration | Fait : parcours, cartographie, fiches de vérification, documents et compteurs |
| 6 — Validation | Voir § 7 (résultats des contrôles réellement exécutés) |

## 6. Cours créés, intégrés, validés, publiés

Les quatre états sont distincts.

| Cours | Créé | Intégré (parcours) | Validé (tests unitaires) | Publié |
| --- | :-: | --- | :-: | :-: |
| `q-llm-rag-architecture` | oui | `ia-securite-gouvernance` | oui | non |
| `q-agents-mcp-securite` | oui | `ia-securite-gouvernance`, `devsecops`, `expert` | oui | non |
| `q-red-teaming-methodologie` | oui | `ia-securite-gouvernance`, `expert` | oui | non |
| `s-rgpd-ia-donnees` | oui | `ia-securite-gouvernance`, `grc`, `responsable-conformite` | oui | non |
| `s-ai-act-haut-risque-dossier` | oui | `ia-securite-gouvernance`, `grc`, `responsable-conformite` | oui | non |
| `l-secure-sdlc-menaces` | oui | `devsecops` | oui | non |
| `l-kubernetes-cluster-avance` | oui | `cloud-security`, `devsecops`, `ingenieur-cybersecurite` | oui | non |
| `l-supply-chain-provenance` | oui | `cloud-security`, `devsecops` | oui | non |
| `m-audit-interne-iso27001` | oui | `grc`, `responsable-conformite` | oui | non |
| `m-risque-tiers-tprm` | oui | `grc` | oui | non |
| `m-crise-cyber-resilience` | oui | `grc` | oui | non |
| `e-post-quantique-migration` | oui | `ingenieur-cybersecurite`, `expert` | oui | non |

« Publié » signifie fusionné sur `main` et déployé : rien n’est publié. Le travail est sur la branche `feature/extension-20-cours`, sans fusion ni push.

## 7. Avant / après (chiffres du dépôt)

| Indicateur | Avant | Après |
| --- | :-: | :-: |
| Cours complets | 94 | 106 |
| Sujets cartographiés | 443 | 466 |
| Sujets abordés dans au moins un cours | 443 | 466 |
| Questions de cours (FR + EN, banque) | 3868 | 4351 |
| Disciplines | 19 | 19 |
| Parcours | 13 | 13 |

## 8. Limites et points à relire

- Les textes ISO ne sont pas reproduits et n’ont pas été relus (site inaccessible) : les cours M (audit interne) et la fiche de vérification le signalent.
- EUR-Lex n’a pas pu être lu : NIS2, DORA, RGPD sont cités par référence, non confirmés par une relecture du texte ce jour.
- FIPS 206 (FN-DSA), NIST IR 8547 (version finale), recommandations de l’ANSSI sur le post-quantique : non confirmés.
- Aucun laboratoire interactif nouveau n’a été créé ; les exercices sont des mises en situation fictives avec corrigés.
- Huit sujets de la liste initiale étaient déjà couverts et n’ont pas été dupliqués (§ 2).
