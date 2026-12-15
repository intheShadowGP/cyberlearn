# Catalogue de références d’AI Lab

Corpus de **20 documents de référence** qui fondent les barèmes d’AI Lab. Chaque fiche structurée vit dans [src/data/ai-lab/references/](../src/data/ai-lab/references/) (une fiche par fichier, types dans `types.ts`) ; ce catalogue en est la lecture humaine. Il est conforme à la règle du dépôt : un fait non confronté à sa source est marqué « non vérifié » ([PROJECT_RULES.md](../PROJECT_RULES.md), [docs/FACT-CHECK.md](FACT-CHECK.md)).

**Statuts (V1.6.6)** : 10 vérifiées, 9 partiellement vérifiées, 1 remplacée, 0 non vérifiée. Statuts possibles : vérifiée à la source primaire, partiellement vérifiée, non vérifiée, obsolète, remplacée, non applicable. Seules « vérifiée » et « partiellement vérifiée » peuvent fonder une attente précise ; une référence d’un autre statut ne produit **aucune** pénalité (voir [AI_LAB_TRACEABILITY.md](AI_LAB_TRACEABILITY.md)). Les exigences (rang « n » = `idRéférence#n`), leur catégorie et leurs liens vers les 72 critères vivent dans `src/core/ai-lab/reference-engine/` et `src/data/ai-lab/references/links.ts`. **Répartition** : PSSI / gouvernance 4 · PCA / PRA 4 · ISO 27001 3 · EBIOS RM 3 · TPRM 3 · Transversal 3. Dernière vérification à la source : 2026-12-15.

Les références sont des **données** : le moteur d’évaluation ne les exécute jamais et ne s’en sert pas pour noter ; elles sont affichées avec chaque critère (« Sources ») pour que l’apprenant sache sur quoi s’appuie une attente. Aucun texte de norme payante n’est copié : les fiches ISO ne portent que des métadonnées.

## Nature et niveau d’autorité

| Niveau | Nature | Portée |
| --- | --- | --- |
| 1 | Obligation légale | Loi, règlement, directive : s’impose dans son champ d’application |
| 2 | Exigence normative | Norme volontaire (ISO) : s’impose si l’organisation s’y engage ou la fait certifier |
| 3 | Recommandation officielle | Guide d’une autorité (ANSSI, CNIL, ENISA, ABE) : ne crée pas d’obligation propre |
| 4 | Bonne pratique ou exemple méthodologique | Cadre volontaire ou méthode : inspire, ne contraint pas |

## Tableau des 20 références

| N° | Identifiant | Titre | Émetteur | Domaine | Nature (niveau) | Juridiction | Publication | Dernière vérification | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `anssi-hygiene-2017` | Guide d’hygiène informatique : renforcer la sécurité de son système d’information en 42 mesures | ANSSI | PSSI / gouvernance | recommandation officielle (3) | FR | 2017-01-23 | 2026-12-15 | vérifié |
| 02 | `nist-csf-2-0` | NIST Cybersecurity Framework (CSF) 2.0 (document en anglais) | NIST (États-Unis) | PSSI / gouvernance | bonne pratique (4) | US | 2024-02-26 | 2026-12-15 | vérifié |
| 03 | `cnil-guide-securite` | Guide de la sécurité des données personnelles | CNIL | PSSI / gouvernance | recommandation officielle (3) | FR | 2024 | 2026-12-15 | partiellement vérifié |
| 04 | `anssi-cartographie-si` | Cartographie du système d’information | ANSSI | PSSI / gouvernance | recommandation officielle (3) | FR | 2018-11-21 | 2026-12-15 | vérifié |
| 05 | `nist-sp800-34r1` | NIST SP 800-34 Rev. 1 : Contingency Planning Guide for Federal Information Systems (document en anglais) | NIST (États-Unis) | PCA / PRA | bonne pratique (4) | US | 2010-05 | 2026-12-15 | vérifié |
| 06 | `anssi-sauvegarde` | Les essentiels : sauvegarde des systèmes d’information | ANSSI | PCA / PRA | recommandation officielle (3) | FR | 2023-12-06 | 2026-12-15 | vérifié |
| 07 | `anssi-crise-cyber` | Crise d’origine cyber, les clés d’une gestion opérationnelle et stratégique | ANSSI | PCA / PRA | recommandation officielle (3) | FR | 2021-12-06 | 2026-12-15 | vérifié |
| 08 | `iso-22301` | ISO 22301:2019 – Sécurité et résilience : systèmes de management de la continuité d’activité – Exigences | ISO | PCA / PRA | exigence normative (2) | INT | 2019 | 2026-12-15 (catalogue iso.org via moteur de recherche) | partiellement vérifié |
| 09 | `iso-27001` | ISO/IEC 27001:2022 – Sécurité de l’information, cybersécurité et protection de la vie privée : systèmes de management de la sécurité de l’information – Exigences | ISO / IEC | ISO 27001 | exigence normative (2) | INT | 2022 | 2026-12-15 (catalogue iso.org via moteur de recherche) | partiellement vérifié |
| 10 | `iso-19011` | ISO 19011:2026 (4e éd.) – Lignes directrices pour l’audit des systèmes de management ; remplace l’édition 2018 | ISO | ISO 27001 | bonne pratique (4) | INT | 2026-05 | 2026-12-15 (catalogue iso.org via moteur de recherche) | remplacée |
| 11 | `iso-27007` | ISO/IEC 27007:2020 – Lignes directrices pour l’audit des systèmes de management de la sécurité de l’information | ISO / IEC | ISO 27001 | bonne pratique (4) | INT | 2020 | 2026-12-15 (catalogue iso.org via moteur de recherche) | partiellement vérifié |
| 12 | `anssi-ebios-rm` | La méthode EBIOS Risk Manager – Le guide | ANSSI | EBIOS RM | exemple méthodologique (4) | FR | 2018-10-09 | 2026-12-15 | vérifié |
| 13 | `anssi-amrae-risque-numerique` | Maîtrise du risque numérique : l’atout confiance (ANSSI et AMRAE) | ANSSI et AMRAE | EBIOS RM | bonne pratique (4) | FR | 2019-11-18 | 2026-12-15 | partiellement vérifié |
| 14 | `anssi-homologation` | L’homologation de sécurité des systèmes d’information (fiche méthode pour les décideurs) | ANSSI | EBIOS RM | recommandation officielle (3) | FR | 2025-04-01 | 2026-12-15 | vérifié |
| 15 | `nist-sp800-161r1` | NIST SP 800-161 Rev. 1 (mise à jour 1) : Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations (document en anglais) | NIST (États-Unis) | TPRM | bonne pratique (4) | US | 2024-11-01 | 2026-12-15 | vérifié |
| 16 | `enisa-supply-chain` | Good Practices for Supply Chain Cybersecurity (ENISA ; document en anglais) | ENISA | TPRM | recommandation officielle (3) | EU | 2023-06-13 | 2026-12-15 | vérifié |
| 17 | `eba-third-party` | Orientations de l’ABE sur la gestion saine du risque lié aux tiers pour les services hors TIC (EBA/GL/2026/09 ; rapport final en anglais) | Autorité bancaire européenne (ABE) | TPRM | recommandation officielle (3) | EU | 2026-09-18 | 2026-12-15 | partiellement vérifié |
| 18 | `nis2` | Directive (UE) 2022/2555 (NIS 2) concernant des mesures destinées à assurer un niveau élevé commun de cybersécurité dans l’ensemble de l’Union | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2022-12-27 | 2026-12-15 | partiellement vérifié |
| 19 | `rgpd` | Règlement (UE) 2016/679 (RGPD), articles 28 et 32 | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2016-05-04 | 2026-12-15 | partiellement vérifié |
| 20 | `dora` | Règlement (UE) 2022/2554 (DORA) sur la résilience opérationnelle numérique du secteur financier, articles 12 et 30 | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2022-12-27 | 2026-12-15 | partiellement vérifié |

## Fiches détaillées

### 01. Guide d’hygiène informatique : renforcer la sécurité de son système d’information en 42 mesures

- **Identifiant** : `anssi-hygiene-2017` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/guide-dhygiene-informatique
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/guide_hygiene_informatique_anssi.pdf
- **Publication** : 2017-01-23 — **Version / édition** : Version 2.0 – septembre 2017 (page : « Publié le 23 janvier 2017 » ; première version en janvier 2013)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : PSSI / gouvernance — **Laboratoires** : pssi-writing, tprm, ebios-rm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *mesures 1 et 2* : Former les équipes opérationnelles et sensibiliser les utilisateurs aux bonnes pratiques.
  - *mesure 6* : Organiser les procédures d’arrivée, de départ et de changement de fonction des utilisateurs.
  - *présentation* : Les 42 mesures forment un socle minimum, non exhaustif, à respecter pour protéger les informations de l’organisation.
- **Limites d’application** : Recommandation, non obligation légale ; socle minimal qui ne remplace ni une analyse de risques ni une PSSI.
- **Ce qui a réellement été lu** : Page éditeur lue le 2026-12-15 (titre, date, description) ; PDF téléchargé et texte extrait (version 2.0, septembre 2017, titres de mesures 1, 2 et 6). Le contenu des 42 mesures n’a pas été relu en entier.

### 02. NIST Cybersecurity Framework (CSF) 2.0 (document en anglais)

- **Identifiant** : `nist-csf-2-0` — **Émetteur** : NIST (États-Unis) — **Langue** : anglais — **Juridiction** : US
- **URL officielle** : https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
- **Document** : https://doi.org/10.6028/NIST.CSWP.29
- **Publication** : 2024-02-26 — **Version / édition** : CSWP 29, CSF 2.0
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : bonne pratique (niveau 4) — **Domaine** : PSSI / gouvernance — **Laboratoires** : pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *CSF Core* : Six fonctions : gouverner (GOVERN), identifier, protéger, détecter, répondre, rétablir ; la fonction GOVERN couvre la stratégie, les attentes et la politique de gestion du risque cyber de l’organisation.
  - *résumé* : Le cadre décrit des résultats attendus, sans prescrire comment les atteindre.
- **Limites d’application** : Cadre volontaire américain, utilisable par toute organisation ; aucune valeur d’obligation en France.
- **Ce qui a réellement été lu** : PDF téléchargé et texte extrait le 2026-12-15 (titre, date du 26 février 2024, résumé, fonctions de la section Core). Les catégories détaillées n’ont pas été relues.

### 03. Guide de la sécurité des données personnelles

- **Identifiant** : `cnil-guide-securite` — **Émetteur** : CNIL — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles-nouvelle-edition-2024
- **Document** : https://www.cnil.fr/sites/default/files/2026-05/cnil_guide_securite_personnelle.pdf
- **Publication** : 2024 — **Version / édition** : Version 2024, mise à jour 2026 (mention de la page de titre du PDF)
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : PSSI / gouvernance — **Laboratoires** : pssi-writing, tprm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *présentation* : Accompagne les organismes dans la mise en place de mesures de sécurité pour protéger les données personnelles ; s’adresse notamment aux délégués à la protection des données et aux responsables de la sécurité.
  - *page de présentation* : L’obligation de sécurité des traitements, inscrite dans la loi depuis 1978, est renforcée par le RGPD.
- **Limites d’application** : Guide de la CNIL : explique comment appliquer l’article 32 du RGPD, sans créer d’obligation propre.
- **Ce qui a réellement été lu** : Page lue et PDF téléchargé le 2026-12-15 (page de titre : « Version 2024, mise à jour 2026 »). Les fiches thématiques n’ont pas été relues ; date de première publication de l’édition non confirmée (2024 d’après le titre de page).

### 04. Cartographie du système d’information

- **Identifiant** : `anssi-cartographie-si` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/cartographie-du-systeme-dinformation
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/20181213_anssi_guide_cartographie_v1b.pdf
- **Publication** : 2018-11-21 — **Version / édition** : v1b (nom du fichier PDF)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : PSSI / gouvernance — **Laboratoires** : pssi-writing, pca-writing, pra-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *niveaux de granularité* : Trois niveaux de granularité : niveau 1 (informations indispensables), niveau 2 (importantes), niveau 3 (utiles).
  - *schémas* : Chaque schéma comporte un titre, une date et un numéro de version ; conserver une version papier en cas de coupure du réseau.
- **Limites d’application** : Guide méthodologique de cartographie ; il ne fixe pas d’objectifs de continuité.
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 21 novembre 2018) ; PDF téléchargé et passages sur la granularité et la tenue des schémas relus le 2026-12-15.

### 05. NIST SP 800-34 Rev. 1 : Contingency Planning Guide for Federal Information Systems (document en anglais)

- **Identifiant** : `nist-sp800-34r1` — **Émetteur** : NIST (États-Unis) — **Langue** : anglais — **Juridiction** : US
- **URL officielle** : https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
- **Publication** : 2010-05 — **Version / édition** : Révision 1 (mai 2010)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : bonne pratique (niveau 4) — **Domaine** : PCA / PRA — **Laboratoires** : pca-writing, pra-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *chapitre 3* : Processus de planification de contingence : politique, analyse d’impact sur l’activité (BIA, section 3.2), mesures préventives, stratégies de reprise, plan, tests et maintenance.
  - *chapitre 4* : Phases d’un plan : activation et notification, reprise (recovery), reconstitution.
  - *annexe B* : Modèle d’analyse d’impact (BIA) en annexe.
- **Limites d’application** : Rédigé pour les systèmes d’information fédéraux américains ; ancien (2010) et à adapter ; aucune valeur d’obligation en France.
- **Ce qui a réellement été lu** : PDF téléchargé et texte extrait le 2026-12-15 (page de titre « May 2010 », sommaire, phases du plan, annexe B). Le détail des chapitres n’a pas été relu en entier.

### 06. Les essentiels : sauvegarde des systèmes d’information

- **Identifiant** : `anssi-sauvegarde` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/sauvegarde-des-systemes-dinformation
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_sauvegarde-si_v1.1.pdf
- **Publication** : 2023-12-06 — **Version / édition** : V1.1 (12/23)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : PCA / PRA — **Laboratoires** : pra-writing, pca-writing, pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *construire et protéger* : Définir une politique de sauvegarde identifiant les données critiques et la fréquence ; traiter sauvegarde et restauration comme des opérations d’administration sensibles ; rendre l’infrastructure de sauvegarde indépendante des annuaires de production ; contrôler les accès pour que les sauvegardes ne soient ni modifiées ni altérées.
  - *anticiper et réagir* : Définir une stratégie de restauration en lien avec le plan de reprise d’activité ; réaliser régulièrement des tests de restauration et des sauvegardes hors ligne ; prévoir une procédure d’isolation d’urgence ; restaurer depuis des sources de confiance, car les sauvegardes peuvent contenir les vecteurs de compromission.
- **Limites d’application** : Fiche de synthèse d’une page : elle donne des principes, pas de valeurs chiffrées (fréquence, rétention).
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 6 décembre 2023) ; PDF téléchargé et lu en entier le 2026-12-15 (V1.1 12/23). La version anglaise a une page propre, non relue.

### 07. Crise d’origine cyber, les clés d’une gestion opérationnelle et stratégique

- **Identifiant** : `anssi-crise-cyber` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/crise-cyber-les-cles-dune-gestion-operationnelle-et-strategique
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/anssi-guide-gestion_crise_cyber.pdf
- **Publication** : 2021-12-06 — **Version / édition** : Version 1.0 – décembre 2021 (ANSSI-PA-089)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : PCA / PRA — **Laboratoires** : pca-writing, pra-writing, tprm, pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *partie 1 (fiches 1 à 7)* : Se préparer : connaître et maîtriser ses systèmes d’information, socle de capacités opérationnelles, stratégie de communication de crise, organisation de crise adaptée au scénario cyber, capacités de réponse à incident, assurances, entraînement.
  - *partie 2 (fiches 8 à 12)* : Réagir : activer et piloter le dispositif de crise, soutenir les équipes, activer les réseaux de soutien, communiquer efficacement.
- **Limites d’application** : Guide de gestion de crise d’origine cyber ; ne remplace pas un plan de continuité d’activité ni un plan de reprise technique.
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 6 décembre 2021) ; PDF téléchargé le 2026-12-15, sommaire des fiches et mention « Version 1.0 – décembre 2021 » relus. Contenu des fiches non relu en entier.

### 08. ISO 22301:2019 – Sécurité et résilience : systèmes de management de la continuité d’activité – Exigences

- **Identifiant** : `iso-22301` — **Émetteur** : ISO — **Langue** : anglais — **Juridiction** : INT
- **URL officielle** : https://www.iso.org/standard/75106.html
- **Publication** : 2019 — **Version / édition** : 2e édition 2019 avec amendement 1:2024 ; 3e édition en projet
- **Dernière vérification** : 2026-12-15 (catalogue iso.org via moteur de recherche ; page non lue directement) — **Statut** : PARTIELLEMENT VÉRIFIÉ
- **Nature** : exigence normative (niveau 2) — **Domaine** : PCA / PRA — **Laboratoires** : pca-writing, pra-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *métadonnées uniquement* : Norme d’exigences pour un système de management de la continuité d’activité (norme payante : aucune clause reproduite ici ; seule la finalité générale est rappelée).
- **Limites d’application** : Norme payante dont le contenu n’est pas reproduit ; la page iso.org renvoie une protection anti-robot (HTTP 403) : édition et date non confirmées à la source. À confirmer avant toute décision.
- **Ce qui a réellement été lu** : Partiellement vérifié : édition 2019 + amendement 1:2024 (iso.org/standard/88412) et projet de 3e édition (iso.org/standard/93606) relevés dans le catalogue iso.org restitué par un moteur de recherche ; page non lue directement (HTTP 403, aucun contournement). Aucune clause lue.

### 09. ISO/IEC 27001:2022 – Sécurité de l’information, cybersécurité et protection de la vie privée : systèmes de management de la sécurité de l’information – Exigences

- **Identifiant** : `iso-27001` — **Émetteur** : ISO / IEC — **Langue** : anglais — **Juridiction** : INT
- **URL officielle** : https://www.iso.org/standard/27001
- **Publication** : 2022 — **Version / édition** : ISO/IEC 27001:2022 avec amendement 1:2024
- **Dernière vérification** : 2026-12-15 (catalogue iso.org via moteur de recherche ; page non lue directement) — **Statut** : PARTIELLEMENT VÉRIFIÉ
- **Nature** : exigence normative (niveau 2) — **Domaine** : ISO 27001 — **Laboratoires** : iso27001-audit, pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *métadonnées uniquement* : Norme d’exigences pour un système de management de la sécurité de l’information (clauses 4 à 10 et annexe A). Norme payante : aucune clause reproduite ; l’AI Lab n’évalue pas la conformité à la norme.
- **Limites d’application** : Norme payante non reproduite ; page iso.org inaccessible (HTTP 403). Un exercice AI Lab n’est ni un audit de certification ni une attestation de conformité.
- **Ce qui a réellement été lu** : Partiellement vérifié : édition 2022 + amendement 1:2024 (iso.org/standard/88435, publié 2024-02) relevés dans le catalogue iso.org restitué par un moteur de recherche ; page non lue directement (HTTP 403). Aucune clause lue.

### 10. ISO 19011:2026 (remplace ISO 19011:2018) – Lignes directrices pour l’audit des systèmes de management

- **Identifiant** : `iso-19011` — **Émetteur** : ISO — **Langue** : anglais — **Juridiction** : INT
- **URL officielle** : https://www.iso.org/standard/19011
- **Publication** : 2026-05 — **Version / édition** : 4e édition (ISO 19011:2026) ; la 3e édition (2018) est indiquée retirée
- **Dernière vérification** : 2026-12-15 (catalogue iso.org restitué par un moteur de recherche ; page non lue directement, HTTP 403) — **Statut** : REMPLACÉE
- **Nature** : bonne pratique (niveau 4) — **Domaine** : ISO 27001 — **Laboratoires** : iso27001-audit
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *métadonnées uniquement* : Lignes directrices (non exigences) sur la gestion d’un programme d’audit, la conduite d’un audit et la compétence des auditeurs. Norme payante : rien n’est reproduit.
- **Limites d’application** : Lignes directrices non certifiables. Édition 2026 et remplacement de l’édition 2018 **non confirmés à la source primaire** (page iso.org derrière une vérification anti-robot) ; intitulé exact de l’édition 2026 non relu.
- **Ce qui a réellement été lu** : Remplacée, d’après une source SECONDAIRE : le catalogue iso.org restitué par un moteur de recherche le 2026-12-15 indique ISO 19011:2026 (4e édition, 2026-05) et l’édition 2018 retirée ; page non lue directement (HTTP 403). Le barème AI Lab repose sur des principes d’audit génériques, pas sur des clauses.

### 11. ISO/IEC 27007:2020 – Lignes directrices pour l’audit des systèmes de management de la sécurité de l’information

- **Identifiant** : `iso-27007` — **Émetteur** : ISO / IEC — **Langue** : anglais — **Juridiction** : INT
- **URL officielle** : https://www.iso.org/standard/77802.html
- **Publication** : 2020 — **Version / édition** : ISO/IEC 27007:2020 (3e éd.) ; 4e édition en projet (DIS)
- **Dernière vérification** : 2026-12-15 (catalogue iso.org via moteur de recherche ; page non lue directement) — **Statut** : PARTIELLEMENT VÉRIFIÉ
- **Nature** : bonne pratique (niveau 4) — **Domaine** : ISO 27001 — **Laboratoires** : iso27001-audit
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *métadonnées uniquement* : Complète les lignes directrices générales d’audit pour les systèmes de management de la sécurité de l’information. Norme payante : rien n’est reproduit.
- **Limites d’application** : Lignes directrices non certifiables ; page iso.org inaccessible (HTTP 403) : édition non confirmée.
- **Ce qui a réellement été lu** : Partiellement vérifié : édition 2020 (3e) et projet DIS de 4e édition (iso.org/standard/92416) relevés dans le catalogue iso.org restitué par un moteur de recherche ; page non lue directement (HTTP 403). Aucune clause lue.

### 12. La méthode EBIOS Risk Manager – Le guide

- **Identifiant** : `anssi-ebios-rm` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/la-methode-ebios-risk-manager-le-guide
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/250129_np_anssi_guide_ebios_fr_final_collection_WEB.pdf
- **Publication** : 2018-10-09 — **Version / édition** : Version 1.5 – septembre 2024 (ANSSI-PA-048) pour le PDF français ; l’édition anglaise (page « EBIOS Risk Manager – The method (EN) ») est la version 1.0 publiée le 2019-11-18
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : exemple méthodologique (niveau 4) — **Domaine** : EBIOS RM — **Laboratoires** : ebios-rm, pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *sommaire* : Démarche itérative en cinq ateliers : 1 cadrage et socle de sécurité, 2 sources de risque, 3 scénarios stratégiques, 4 scénarios opérationnels, 5 traitement du risque.
  - *ateliers* : Chaque atelier reprend les éléments des précédents ; les résultats se rattachent par identifiants, ce qui distingue la méthode d’une simple matrice de risques.
- **Limites d’application** : Méthode officielle de l’ANSSI : outil méthodologique, non obligation légale ; la version française (1.5) et la version anglaise (1.0) sont deux éditions différentes.
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 9 octobre 2018) ; PDF français téléchargé le 2026-12-15 : sommaire des cinq ateliers et mention « Version 1.5 – Septembre 2024 » relus. Le texte des ateliers n’a pas été relu en entier.

### 13. Maîtrise du risque numérique : l’atout confiance (ANSSI et AMRAE)

- **Identifiant** : `anssi-amrae-risque-numerique` — **Émetteur** : ANSSI et AMRAE — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/maitrise-du-risque-numerique-latout-confiance
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/anssi_amrae-guide-maitrise_risque_numerique-atout_confiance.pdf
- **Publication** : 2019-11-18 — **Version / édition** : Édition 2019
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : bonne pratique (niveau 4) — **Domaine** : EBIOS RM — **Laboratoires** : ebios-rm, pssi-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *sommaire* : Neuf étapes : cadre de gouvernance du risque numérique, compréhension de l’activité numérique, seuil d’acceptation des risques, pires scénarios de risque, stratégie de sécurité numérique, assurances, facteur humain, homologation des services critiques, construction de la protection.
- **Limites d’application** : Guide de gouvernance du risque à l’attention des dirigeants ; il ne détaille pas la méthode EBIOS RM.
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 18 novembre 2019) ; PDF téléchargé le 2026-12-15, sommaire des neuf étapes relu. Texte non relu en entier.

### 14. L’homologation de sécurité des systèmes d’information (fiche méthode pour les décideurs)

- **Identifiant** : `anssi-homologation` — **Émetteur** : ANSSI — **Langue** : français — **Juridiction** : FR
- **URL officielle** : https://messervices.cyber.gouv.fr/guides/lhomologation-de-securite-des-systemes-dinformation
- **Document** : https://messervices.cyber.gouv.fr/documents-guides/Fiche_methode_Lhomologation_pour_les_decideurs.pdf
- **Publication** : 2025-04-01 — **Version / édition** : Fiche méthode (page publiée le 2025-04-01)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : EBIOS RM — **Laboratoires** : ebios-rm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *fiche pour les décideurs* : L’homologation est l’étape qui autorise ou non la mise en route ou le maintien d’un système d’information ; la décision est prise par un responsable hiérarchique (l’autorité d’homologation) et peut engager sa responsabilité légale.
  - *fiche pour les décideurs* : Elle est rendue obligatoire par de nombreux textes réglementaires dans certains contextes ; elle sert à connaître le niveau de cybersécurité et les impacts d’une attaque réussie.
- **Limites d’application** : Fiche d’orientation pour décideurs ; elle ne remplace pas les guides techniques ni les réglementations applicables.
- **Ce qui a réellement été lu** : Page éditeur lue (publiée le 1er avril 2025) ; PDF de la fiche pour les décideurs téléchargé et début relu le 2026-12-15.

### 15. NIST SP 800-161 Rev. 1 (mise à jour 1) : Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations (document en anglais)

- **Identifiant** : `nist-sp800-161r1` — **Émetteur** : NIST (États-Unis) — **Langue** : anglais — **Juridiction** : US
- **URL officielle** : https://doi.org/10.6028/NIST.SP.800-161r1-upd1
- **Document** : https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-161r1-upd1.pdf
- **Publication** : 2024-11-01 — **Version / édition** : SP 800-161r1-upd1 (approuvée le 2024-09-25, intègre les mises à jour au 1er novembre 2024 ; remplace la révision 1 de mai 2022)
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : bonne pratique (niveau 4) — **Domaine** : TPRM — **Laboratoires** : tprm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *page de titre* : Pratiques de gestion du risque de chaîne d’approvisionnement cyber pour les systèmes et les organisations.
  - *historique* : La révision 1 d’origine (mai 2022) porte une note de retrait : elle est remplacée par la mise à jour 1.
- **Limites d’application** : Publication américaine, volontaire hors cadre fédéral ; volumineuse (plus de 100 000 mots) et seulement parcourue (en-tête, historique de publication).
- **Ce qui a réellement été lu** : PDF de la mise à jour 1 et de la révision d’origine téléchargés le 2026-12-15 : identifiants, approbation du 2024-09-25, mention « Includes updates as of November 1, 2024 » et note de retrait de la révision d’origine relus. Le contenu des contrôles n’a pas été relu.

### 16. Good Practices for Supply Chain Cybersecurity (ENISA ; document en anglais)

- **Identifiant** : `enisa-supply-chain` — **Émetteur** : ENISA — **Langue** : anglais — **Juridiction** : EU
- **URL officielle** : https://www.enisa.europa.eu/publications/good-practices-for-supply-chain-cybersecurity
- **Document** : https://www.enisa.europa.eu/sites/default/files/publications/Good%20Practices%20for%20Supply%20Chain%20Cybersecurity.pdf
- **Publication** : 2023-06-13 — **Version / édition** : Édition de juin 2023
- **Dernière vérification** : 2026-12-15 — **Statut** : vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : TPRM — **Laboratoires** : tprm, pssi-writing, ebios-rm, pca-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *section 1.1* : Met en regard les bonnes pratiques et la directive NIS2 (sécurité de la chaîne d’approvisionnement).
  - *section 3* : Bonnes pratiques regroupées en approche stratégique de l’entreprise, gestion du risque de chaîne d’approvisionnement, traitement des vulnérabilités, qualité des produits et des pratiques des fournisseurs.
- **Limites d’application** : Bonnes pratiques d’une agence de l’UE : non contraignantes ; l’obligation relève de la directive NIS2 et du droit national.
- **Ce qui a réellement été lu** : Page éditeur lue (« Publication date: 13 Jun 2023 ») ; PDF téléchargé le 2026-12-15 et titres des sections 1 et 3 relus. Contenu des pratiques non relu en entier.

### 17. Orientations de l’ABE sur la gestion saine du risque lié aux tiers pour les services hors TIC (EBA/GL/2026/09 ; rapport final en anglais)

- **Identifiant** : `eba-third-party` — **Émetteur** : Autorité bancaire européenne (ABE) — **Langue** : anglais — **Juridiction** : EU
- **URL officielle** : https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/internal-governance/guidelines-third-party-risk-management
- **Document** : https://www.eba.europa.eu/sites/default/files/2026-09/dc9ccbb3-79b9-493d-b693-c21adeffbcc9/Final%20report%20on%20GL%20on%20third-party%20risk%20management.pdf
- **Publication** : 2026-09-18 — **Version / édition** : EBA/GL/2026/09, rapport final (date du 18 septembre 2026 relevée sur le rapport et le communiqué)
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : recommandation officielle (niveau 3) — **Domaine** : TPRM — **Laboratoires** : tprm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *page de l’ABE* : Une fois applicables, ces orientations abrogeront les orientations sur l’externalisation ; elles visent les arrangements avec des tiers soutenant des fonctions critiques ou importantes, en cohérence avec DORA.
  - *sommaire du rapport* : Le rapport traite notamment des fonctions critiques ou importantes, de la politique contractuelle et de la sous-traitance des fonctions critiques ou importantes.
- **Limites d’application** : Orientations pour le secteur financier, limitées aux services hors TIC (les services TIC relèvent de DORA) ; statut « finales, en attente de traduction », « non encore applicables » à la lecture de la page : date d’application non confirmée. Non transposable telle quelle à un autre secteur.
- **Ce qui a réellement été lu** : Page ABE lue le 2026-12-15 (statut, mention d’abrogation des orientations sur l’externalisation) ; PDF du rapport final téléchargé, page de titre et sommaire relus. Les dates de la page de l’ABE (communiqué du 18 septembre 2026) n’ont pas été recoupées.

### 18. Directive (UE) 2022/2555 (NIS 2) concernant des mesures destinées à assurer un niveau élevé commun de cybersécurité dans l’ensemble de l’Union

- **Identifiant** : `nis2` — **Émetteur** : Parlement européen et Conseil de l’UE — **Langue** : français — **Juridiction** : EU
- **URL officielle** : https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- **Publication** : 2022-12-27 — **Version / édition** : JO L 333 du 27.12.2022, p. 80–152 ; ELI http://data.europa.eu/eli/dir/2022/2555/oj
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : obligation légale (niveau 1) — **Domaine** : Transversal — **Laboratoires** : pssi-writing, pca-writing, pra-writing, tprm, ebios-rm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *art. 21 §1* : Les entités essentielles et importantes prennent des mesures techniques, opérationnelles et organisationnelles appropriées et proportionnées pour gérer les risques.
  - *art. 21 §2 a, b, c, d* : Les mesures comprennent au moins : politiques d’analyse des risques et de sécurité des systèmes d’information ; gestion des incidents ; continuité des activités (sauvegardes, reprise, gestion de crise) ; sécurité de la chaîne d’approvisionnement.
  - *art. 21 §2 f, g, i* : Évaluation de l’efficacité des mesures ; cyberhygiène et formation ; sécurité des ressources humaines, contrôle d’accès et gestion des actifs.
- **Limites d’application** : Directive : s’applique en France par la loi nationale de transposition (état de la transposition non vérifié ici) et seulement aux entités qui entrent dans son champ ; seuls l’article 21 et les références du JO ont été relus.
- **Ce qui a réellement été lu** : Texte français lu le 2026-12-15 dans le navigateur intégré (eur-lex.europa.eu renvoie HTTP 202 aux clients automatisés) : titre, référence du JO et article 21 §1 et §2 relus. Champ d’application, seuils et autres articles non relus.

### 19. Règlement (UE) 2016/679 (RGPD), articles 28 et 32

- **Identifiant** : `rgpd` — **Émetteur** : Parlement européen et Conseil de l’UE — **Langue** : français — **Juridiction** : EU
- **URL officielle** : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- **Publication** : 2016-05-04 — **Version / édition** : JO L 119 du 4.5.2016, p. 1–88
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : obligation légale (niveau 1) — **Domaine** : Transversal — **Laboratoires** : pssi-writing, tprm, pra-writing
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *art. 32 §1* : Le responsable du traitement et le sous-traitant mettent en œuvre des mesures appropriées, dont : pseudonymisation et chiffrement, confidentialité, intégrité, disponibilité et résilience, moyens de rétablir la disponibilité des données dans des délais appropriés, procédure de test régulier de l’efficacité.
  - *art. 28 §1 à 3* : Le responsable du traitement ne fait appel qu’à des sous-traitants présentant des garanties suffisantes ; un sous-traitant ne recrute pas un autre sous-traitant sans autorisation écrite préalable ; le traitement est régi par un contrat.
- **Limites d’application** : Règlement directement applicable ; seuls les articles 28 et 32 (extraits) et la référence du JO ont été relus ; l’article 33 (notification sous 72 heures) est consigné dans docs/FACT-CHECK.md, non relu ici.
- **Ce qui a réellement été lu** : Texte français lu le 2026-12-15 dans le navigateur intégré (EUR-Lex renvoie HTTP 202 aux clients automatisés) : titre, référence du JO, articles 28 (§1 à 3 en partie) et 32 (§1 à 3 en partie).

### 20. Règlement (UE) 2022/2554 (DORA) sur la résilience opérationnelle numérique du secteur financier, articles 12 et 30

- **Identifiant** : `dora` — **Émetteur** : Parlement européen et Conseil de l’UE — **Langue** : français — **Juridiction** : EU
- **URL officielle** : https://eur-lex.europa.eu/eli/reg/2022/2554/oj
- **Publication** : 2022-12-27 — **Version / édition** : JO L 333 du 27.12.2022, p. 1–79
- **Dernière vérification** : 2026-12-15 — **Statut** : partiellement vérifié
- **Nature** : obligation légale (niveau 1) — **Domaine** : Transversal — **Laboratoires** : pra-writing, tprm
- **Exigences ou recommandations exploitables** (synthèses originales) :
  - *art. 12 §1 et §2* : Les entités financières définissent et documentent des politiques de sauvegarde (portée, fréquence minimale selon la criticité) et des procédures de restauration ; les systèmes de sauvegarde ne compromettent pas la sécurité ; les procédures sont testées périodiquement.
  - *art. 30 §1 et §2 a* : Droits et obligations écrits dans un contrat unique incluant les niveaux de service ; description complète des services TIC et conditions de la sous-traitance d’un service qui soutient une fonction critique ou importante.
- **Limites d’application** : Applicable aux entités financières (et à leurs prestataires TIC) ; hors secteur financier, il ne s’agit que d’une référence d’inspiration. Articles 12 et 30 partiellement relus.
- **Ce qui a réellement été lu** : Texte français lu le 2026-12-15 dans le navigateur intégré : titre, référence du JO, articles 12 (§1 et début du §2) et 30 (§1 et §2 a). Date d’application (17 janvier 2025) consignée dans docs/FACT-CHECK.md (vérifiée le 2026-11-15), non relue ici.

## Écarts et réserves honnêtes

- **ISO : quatre références dont aucune clause n’est lue** (ISO 22301, ISO/IEC 27001, ISO 19011, ISO/IEC 27007). `iso.org` répond HTTP 403 (protection anti-robot) ; aucun contournement n’a été tenté. Les éditions ont été relevées le 2026-12-15 dans les fiches du catalogue iso.org restituées par un moteur de recherche (pas par lecture directe des pages) : 22301:2019 + Amd 1:2024, 27001:2022 + Amd 1:2024, 27007:2020, et ISO 19011:2026 qui **remplace** l’édition 2018. Les quatre fiches ne portent que des métadonnées (`exploitable = false`) : elles ne produisent aucune règle de notation. Les 12 critères du barème d’audit ISO 27001 n’ont donc **aucun fondement exploitable vérifié** (« pédagogique ») : ils restent des attentes du laboratoire sur des principes d’audit, jamais présentées comme des exigences de norme.
- **EUR-Lex** (NIS 2, RGPD, DORA) renvoie HTTP 202 sans contenu aux clients automatisés ; les textes ont été lus dans le navigateur intégré, ce qui ne démontre la lecture que des articles cités. Statut « partiellement vérifié ».
- **cyber.gouv.fr** est protégé par un service anti-robot ; les guides de l’ANSSI ont été lus sur `messervices.cyber.gouv.fr`, qui héberge les mêmes publications.
- **ABE (EBA/GL/2026/09)** : les dates de la page ne sont pas recoupées ; le statut « non encore applicable » est relevé tel quel.
- **Candidate de réserve, non retenue pour garder exactement 20 fiches** : *Attaques par rançongiciels, tous concernés* (ANSSI, publié le 2020-09-04, v1.0), lue en partie, pertinente pour le PRA.
- **Ce catalogue ne vaut ni avis juridique ni référentiel de conformité.** Les obligations d’une organisation dépendent de son secteur, de sa taille et du droit national de transposition.
