# Journal des évolutions

Historique synthétique des versions et des évolutions importantes. Le détail se lit dans l’historique Git de `main` ; l’état actuel est dans [PROJECT_STATUS.md](PROJECT_STATUS.md). Les dates sont celles des commits ; les numéros de version sont ceux de `package.json` (V1.0.0, V1.4.3, V1.6.2, V1.6.3, V1.6.4 : aucun autre numéro n’a été publié).

## VP1.7.0 — consolidation, missions et évaluations (branche `feature/vp1.7.0`, non fusionnée)

- **3 nouveaux cours** (FR et EN) : sécurité des API, diagnostic réseau, sécurité mobile. 127 cours, 5 429 questions. Un sujet ajouté à la cartographie (467).
- **6 nouveaux laboratoires** sur dossier fictif : journal d’accès d’une API, panne réseau, configuration d’une application mobile, incident de routage, mémoire Linux, chaîne d’intégration continue. 66 laboratoires ; le badge « tous les laboratoires » porte désormais sur 66.
- **5 missions professionnelles** (diagnostic réseau, audit d’accès, analyse de risques, durcissement d’un serveur, revue d’une API) : contexte, ressources, contraintes, livrables, grille sur 100 points et exemple de livrable. Les épreuves Active Directory, rançongiciel et chronologie forensique reçoivent aussi des contraintes, des livrables et une grille (SOC, incident, forensique). La grille est une auto-évaluation : le texte rédigé n’est ni corrigé, ni enregistré, ni envoyé.
- **Évaluations** : deux transversales (H, N, P et Q, R, S) pour les disciplines jusque-là non couvertes ; après un examen, les cours sous le seuil sont listés avec leurs laboratoires.
- Le laboratoire OSINT est relié au cours de reconnaissance.
- Version affichée : VP1.7.0.

## VP1.6.9 — approfondissement pédagogique

- **Cours** : les 121 leçons existantes atteignent au moins 1 800 mots en français (médiane auparavant 1 743, minimum 1 001 ; 74 cours étaient sous 1 800). La version anglaise suit.
- **3 nouveaux cours** (FR et EN) : routage OSPF et BGP ; sécurité du DNS et DNSSEC ; SPF, DKIM et DMARC. 124 cours, 5 309 questions.
- **17 nouveaux laboratoires** d’analyse de dossiers fictifs, avec l’espace commun `DatasetLab` : 60 laboratoires techniques. Aucun n’exécute d’outil réel.
- **Liaisons** : les pages de cours affichent les laboratoires associés ; un test vérifie que les liens existent et sont réciproques.
- **Références** : DMARC est désormais cité d’après la RFC 9989, qui remplace la RFC 7489.
- Version affichée : VP1.6.9.
- Chaque cours a au moins trois exercices dont un cas complet (48 ajoutés) ; 79 cours ont un exercice de laboratoire.
- NIST IR 8547 : version finale d’octobre 2026 prise en compte dans le cours de migration post-quantique.
- La relecture du contenu ajouté par des professionnels est en cours ; voir [docs/FACT-CHECK.md](docs/FACT-CHECK.md).

## V1.6.8 — cours interactifs, ergonomie et AI Lab 2.1.0

### Cours interactifs

- **Points de contrôle** dans les leçons : 782 sections sur 845 proposent une à deux questions avec correction immédiate, sans note ni enregistrement (1 492 questions au total). Les sections sans question clairement liée n'en affichent pas.
- Ces questions sont **écartées du tirage noté** du cours ; il reste toujours au moins deux fois la taille du tirage.
- **Auto-test des définitions** : un bouton les masque, chacune se révèle à la demande.
- La correspondance est proposée par `npm run checkpoints` (rapprochement lexical) dans `src/content/checkpoints.ts`. Elle n'a été relue que sur un échantillon de cours.
- **15 nouveaux cours** (FR et EN), rattachés aux parcours : 121 cours, 5 182 questions. Leur relecture par des professionnels est en cours.
- **212 mises en situation** ajoutées aux 106 cours existants (deux par cours) : un extrait de journal, de configuration ou de commande à interpréter.
- **Réponses moins devinables** : des mauvaises réponses ont été allongées ou remplacées dans 238 questions dont la bonne réponse se reconnaissait à sa longueur.
- **Audit** : cinq liens ANSSI réparés, identifiant en double corrigé, extraits lisibles sur téléphone, balises de partage et robots.txt.

### Ergonomie et moteur AI Lab 2.1.0

- **Ergonomie** : menu complet à partir de 1001 px (au lieu du bouton « Menu » jusqu’à 1280 px) ; accueil avec « Votre prochaine étape » ; pages de cours avec un bouton « Commencer / Reprendre la leçon » ; catalogue trié par discipline puis niveau, 24 cours à la fois, réinitialisation des filtres, cartographie repliée par défaut ; recherche de laboratoires ; filtre par type d’évaluation ; touche « / » pour la recherche ; bouton de retour en haut.
- **AI Lab, moteur 2.1.0** : « aucun… sans X » n’est plus lu comme une absence de X ; un « non applicable » sans justification n’est plus accepté ; la phrase la plus détaillée est retenue comme preuve ; une section qui déclare son propre sujet inexistant est signalée ; un document portant une contradiction majeure n’est plus validé ; les généralisations attribuées à un texte réglementaire sont signalées « à vérifier à la source », sans effet sur la note. Les rapports déjà enregistrés restent lisibles ; une note obtenue avec le moteur 2.0.0 peut différer avec le 2.1.0.

## V1.6.7 — navigation, Formation et CTF

> Décision du propriétaire : cette mise à jour est la V1.6.7 officielle. La consolidation documentaire fusionnée auparavant sous le même numéro est conservée ci-dessous comme première étape de la V1.6.7 (aucun autre changement de numéro).

- **Header** : « Formation » devient un lien vers la page Formation (plus de menu déroulant) ; le bouton « AI Lab » est remplacé par un bouton « CTF » ; « Profil » est inchangé. Les boutons Formation restent marqués actifs sur toutes les rubriques de formation (catalogue, cours, laboratoires, AI Lab, évaluations, parcours, révisions, glossaire).
- **Page Formation** (`#/formation`) : huit cartes (catalogue des cours, laboratoires, AI Lab, VM Lab, évaluations, parcours, révisions, glossaire), même système de cartes que les disciplines de l'accueil. **VM Lab** (`#/vm-lab`) est une page « en cours de construction ».
- **Page CTF** (`#/ctf`) : onze disciplines (App - Script, App - Système, Cracking, Cryptanalyse, Forensic, Programmation, Réaliste, Réseau, Stéganographie, Web - Client, Web - Serveur), toutes « en construction » (`#/ctf/:discipline`). Aucune épreuve n'existe encore.
- **Accueil** : le bouton principal mène à Formation, le second (« Découvrir les CTF ») à CTF. Le panneau « Objectifs » de l'accueil est remplacé par deux colonnes : à gauche la **progression globale** (cours validés et laboratoires réussis, rang d'XP ; CTF, AI Lab et VM Lab non comptés faute d'XP) puis les progressions « formation » et « CTF », à droite « Cours recommandé pour vous » puis « CTF recommandé pour vous » ; aucune épreuve n'existant, elle indique 0 épreuve réussie et aucune recommandation. Les objectifs personnels et leurs données restent disponibles sur le tableau de bord et le profil.
- **Formation et CTF** : la page Formation reprend la progression et les recommandations de cours ; la page CTF reprend la progression et la recommandation CTF.
- **Fenêtre d'XP** : après un cours, un laboratoire, un examen ou une épreuve réussis (≥ 70 %), une révision réussie (≥ 70 % de bonnes réponses) ou une soumission AI Lab validée, une fenêtre indique l'XP gagnée, le rang actuel et l'XP manquante pour le rang suivant. L'XP gagnée est la différence du total dérivé avant/après l'enregistrement : aucune règle d'XP nouvelle. **AI Lab, VM Lab et CTF ne rapportent pas d'XP** (inchangé : aucune règle n'a été définie) ; la fenêtre affiche +0 XP avec la mention explicite. Décision à prendre par le propriétaire si ces activités doivent en rapporter.
- Accessibilité : étiquette accessible des boutons de langue alignée sur le texte visible (« FR – Français »), correction d'un défaut axe (étiquette dans le nom) visible en affichage large.
- Pied de page : seul « CyberAcadémie V1.6.7 » est affiché (le texte « Version <date> » est retiré ; l'identifiant de build reste lisible dans l'attribut `data-build`, utilisé par le test de mise à jour).
- Anciennes routes (`#/catalogue`, `#/laboratoires`, `#/ai-lab`, `#/evaluations`, `#/parcours`, `#/revisions`, `#/glossaire`) inchangées ; aucun contenu retiré.

## V1.6.7 (première étape) — consolidation documentaire

- Documentation seulement, aucun changement fonctionnel : `PROJECT_STATUS.md` et `README.md` ne présentent plus AI Lab comme non fusionné et reprennent l’état V1.6.6 (moteur 2.0.0, 87 documents, 10 vérifiées / 9 partielles / 1 remplacée) ; `docs/TESTING.md` : 43 laboratoires techniques (et non 39) ; fiche ISO 19011 : titre aligné sur l’édition 2026 et réserve explicite sur la source (page iso.org inaccessible, information relayée par un moteur de recherche) ; ancien `REFERENCE_CATALOG.md` racine remplacé par un renvoi ; bloc de la branche `feature/ai-lab-grc-engine` reclassé comme historique.

## V1.6.6 — fiabilisation du moteur AI Lab

- **AI Lab — fiabilisation du moteur (2.0.0).** Analyse contextuelle déterministe (négations, gabarits, injections, détail vérifiable, valeurs chiffrées exigées, annexes, synonymes), état « partiel », notation séparée de l'analyse, preuves localisées par ligne, motifs de perte, indicateur de confiance et éléments non analysables, versions du moteur/barème/référentiel dans le rapport.
- Moteur de référentiel (`src/core/ai-lab/reference-engine/`) : exigences typées, liens critères ↔ exigences (72 critères tracés), filtrage par contexte, matrice de traçabilité ; une source non vérifiée ou de métadonnées ne produit aucune pénalité.
- Références : statuts révisés le 2026-12-15 (10 vérifiées, 9 partielles, 1 remplacée : ISO 19011:2026 remplace l'édition 2018 ; aucune clause ISO lue). Les 12 critères du labo ISO n'ont pas de fondement exploitable vérifié : leurs trois bloquants sont retirés (barème ISO 1.1.0, décision du propriétaire).
- Contrat de fournisseur sémantique (interface seulement) avec validation stricte de la sortie.
- Corpus de 87 documents fictifs, grille d'évaluation humaine vierge, métriques. **Évaluation humaine non réalisée.**
- Sauvegardes : rapports V1.6.5 toujours relus. Documentation : `AI_LAB_HUMAN_EVALUATION.md`, `AI_LAB_TRACEABILITY.md`, `AI_LAB_AUDIT_V1_6_6.md` et mise à jour des cinq documents AI Lab.

## AI Lab — développement initial (2026-12-15, historique ; version affichée alors 1.6.5)

État à l’époque, conservé tel quel à titre d’historique : la fonctionnalité a été développée sur la branche `feature/ai-lab-grc-engine`, dont les commits figurent dans l’historique linéaire de `main` (il n’existe plus de branche en attente). Les chiffres ci-dessous (20 références dont 4 non vérifiées, 27 documents, moteur 1) décrivent cet état initial ; l’état actuel (moteur 2.0.0, 87 documents, 10 vérifiées, 9 partielles, 1 remplacée) est décrit dans la section V1.6.6 ci-dessus et dans [PROJECT_STATUS.md](PROJECT_STATUS.md).

- **AI Lab.** Nouvelle section de navigation : six laboratoires documentaires (PSSI, PCA, PRA, audit interne ISO 27001, EBIOS RM, TPRM) où l’apprenant rédige et un moteur de règles local évalue (six barèmes de 100 points, critères bloquants, seuil de 70, preuves, incohérences, recommandations, historique, comparaison de deux tentatives).
- Corpus de 20 références officielles structurées (nature, autorité, statut de vérification) : 10 vérifiées, 6 partielles, 4 non vérifiées (ISO).
- Stockage : magasin IndexedDB `aiLab` (schéma v3), sauvegarde au format 3 (formats 1 et 2 toujours importables, sans effacer les documents AI Lab existants).
- 27 documents de test fictifs, tests unitaires, d’intégration et e2e (axe, thèmes, FR/EN, absence de requête externe).
- Cinq documents : [docs/AI_LAB_ARCHITECTURE.md](docs/AI_LAB_ARCHITECTURE.md), [AI_LAB_SCORING.md](docs/AI_LAB_SCORING.md), [AI_LAB_REFERENCE_CATALOG.md](docs/AI_LAB_REFERENCE_CATALOG.md), [AI_LAB_PRIVACY.md](docs/AI_LAB_PRIVACY.md), [AI_LAB_TESTING.md](docs/AI_LAB_TESTING.md).

## V1.6.5 — consolidation pédagogique et qualité

- Quatre laboratoires évaluables : `k8s-cluster-policy-lab` (RBAC, NetworkPolicy, Pod Security), `supply-chain-provenance-lab` (signature, provenance, SBOM, VEX), `iso-audit-lab` (constat d’audit rédigé par l’apprenant, barème de 35 points), `crisis-simulation-lab` (injects, jauges, message de crise, RETEX) : 43 laboratoires.
- 31 paires de questions quasi identiques examinées : 7 doublons réels remplacés (`k8a-q26`, `noa-q33`, `mzt-q28`, `noi-q38`, `mw-q11`, `ia-q32`, `rtm-q3`), 22 paires justifiées ; un test refuse toute nouvelle paire non examinée.
- Références des laboratoires confrontées aux sources (voir [docs/FACT-CHECK.md](docs/FACT-CHECK.md)) ; EUR-Lex, iso.org et le PDF CISA sur VEX restent non vérifiés.
- Nettoyage de la documentation (CHANGELOG, PROJECT_RULES) et des branches.

## Entre V1.6.4 et V1.6.5 (sur `main` et déployé, version affichée alors inchangée)

- **2026-12-14 — Parcours et positionnement par paliers.** Les cours appropriés sont ajoutés à chaque parcours (ordre des prérequis vérifié par un test). Test de positionnement refondu : 20 questions (5 débutant, 5 intermédiaire, 5 avancé, 5 expert) tirées dans une banque de 52, niveau conseillé par niveau. Accès : moins de 5/20 prérequis partout ; de 5 à 15 niveaux 1 et 2 libres, niveaux 3 et 4 sous prérequis ; 16 ou plus tout le site.
- **2026-12-14 — Extension pédagogique : 12 cours spécialisés.** 94 → 106 cours, 443 → 466 sujets, 3 868 → 4 351 questions. Cours créés : `q-llm-rag-architecture`, `q-agents-mcp-securite`, `q-red-teaming-methodologie`, `s-rgpd-ia-donnees`, `s-ai-act-haut-risque-dossier`, `l-secure-sdlc-menaces`, `l-kubernetes-cluster-avance`, `l-supply-chain-provenance`, `m-audit-interne-iso27001`, `m-risque-tiers-tprm`, `m-crise-cyber-resilience`, `e-post-quantique-migration`. Huit autres sujets de la liste de départ n’ont pas donné de cours distinct, pour ne créer aucun doublon : sept étaient déjà couverts (gouvernance et risques des systèmes d’IA, AI Act « comprendre », NIS2, DORA, Cyber Resilience Act, architecture multi-cloud, EBIOS Risk Manager) et les attaques contre les applications d’IA ont été absorbées par le cours de red teaming. Les 12 cours n’ont pas de laboratoire interactif propre (exercices de mise en situation avec corrigés). Limites : textes ISO non relus (site inaccessible), EUR-Lex non lu pour NIS2, DORA et RGPD sur ces cours, FIPS 206 et NIST IR 8547 (version finale) non confirmés ; voir [docs/FACT-CHECK.md](docs/FACT-CHECK.md).
- **2026-12-06 — Expansion du programme : discipline S « Droit et conformité du numérique ».** Neuf cours (cadre juridique, RGPD, normes de management, NIS2, DORA, AI Act, Cyber Resilience Act, conformité multi-référentiels) et un cours de gouvernance de l’IA (discipline Q). 18 → 19 disciplines ; parcours GRC étendu ; deux nouveaux parcours (Responsable conformité, Sécurité et gouvernance de l’IA) ; 11 → 13 parcours. Faits réglementaires datés et statués dans [docs/FACT-CHECK.md](docs/FACT-CHECK.md) ; correspondance parcours et compétences dans [docs/METIERS_COMPETENCES.md](docs/METIERS_COMPETENCES.md).

## V1.6.4 — 2026-12-06

- Cinq nouvelles épreuves de démarche (clé d’accès cloud publiée, prise de contrôle de messagerie, rançongiciel sur un partage, écritures Modbus inattendues en OT, assistant d’IA détourné) : 8 épreuves au total.
- Quatrième audit : contrastes du thème clair corrigés (badges, terminal des laboratoires), test e2e axe sur les 39 laboratoires, tests e2e stabilisés ; `npm audit fix`.

## V1.6.3 — 2026-11-27

- Banques : plus aucune explication creuse (FR et EN, garde-fou de test), six vrais doublons de questions remplacés, « pourquoi c’est faux » expliqué pour toutes les mauvaises réponses des questions à réponse unique.
- Huit derniers cours sous 1 500 mots approfondis ; performances (textes anglais chargés à la demande, glossaire progressif).

## V1.6.2 — 2026-11-26

- Programme d’amélioration « 9,2 » : cours approfondis (deux sections ajoutées dans une trentaine de cours), 102 questions d’analyse ajoutées, laboratoires portés à 39 (mesure du 2026-11-27 : au moins un par discipline), 21 exercices reliés à un laboratoire, faits vérifiés (Volatility, Modbus, événement 7045, ANSSI RSA, ATT&CK ICS).

## Phase 5 — 2026-11-24 à 2026-11-26 (intégrée dans `main` avant V1.6.2)

- Traduction française et anglaise de toute la plateforme (mêmes identifiants dans les deux langues) ; banque de 40 à 60 questions par cours ; quatre niveaux par discipline ; 85 cours ; banque de positionnement équilibrée.
- Les cours migrés ont de nouvelles sections et exercices : un utilisateur qui les avait terminés les voit de nouveau « en cours » ; les parcours comptent plus d’étapes (le pourcentage d’avancement peut baisser).

## V1.4.3 — 2026-11-19 (phase 4)

- Icônes de disciplines, menus de navigation accessibles, onboarding et test de positionnement (mode libre déduit du test, non d’une préférence), glossaire, recherche, révisions de Leitner, examens, statistiques, gamification dérivée, profil local, export/import de format 2 avec empreinte SHA-256, indices progressifs dans les laboratoires d’investigation.

## V1.0.0 — 2026-11-15 (phases 1 à 3, 2026-11-15 à 2026-11-17)

- Phase 1 : architecture (application statique, HashRouter, PWA hors ligne, IndexedDB, CSP), modèle de menace, validateur de contenu bloquant le build, premier cours et laboratoires.
- Phase 2 : socle technique, qualité des cours et laboratoires, premières épreuves de démarche (dossier d’incident multi-sources).
- Phase 3 : plateforme pédagogique (cours, évaluations, parcours, compétences), audit de l’exactitude technique des cours à plus fort risque, grille d’évaluation commune des projets de parcours.
- Six audits indépendants consignés dans [docs/AUDIT.md](docs/AUDIT.md).
