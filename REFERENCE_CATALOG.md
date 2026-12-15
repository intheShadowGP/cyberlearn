# Catalogue de références d’AI Lab

Corpus de **20 documents de référence** qui fondent les barèmes d’AI Lab. Chaque fiche structurée vit dans [src/data/ai-lab/references/](src/data/ai-lab/references/) (une fiche par fichier, types dans `types.ts`) ; ce catalogue en est la lecture humaine. Il est conforme à la règle du dépôt : un fait non confronté à sa source est marqué « non vérifié » ([PROJECT_RULES.md](PROJECT_RULES.md), [docs/FACT-CHECK.md](docs/FACT-CHECK.md)).

**Statuts** : 10 vérifié, 6 partiellement vérifié, 4 NON VÉRIFIÉ. **Répartition** : PSSI / gouvernance 4 · PCA / PRA 4 · ISO 27001 3 · EBIOS RM 3 · TPRM 3 · Transversal 3. Dernière vérification à la source : 2026-12-15.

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
| 08 | `iso-22301` | ISO 22301:2019 – Sécurité et résilience : systèmes de management de la continuité d’activité – Exigences | ISO | PCA / PRA | exigence normative (2) | INT | 2019 | jamais | NON VÉRIFIÉ |
| 09 | `iso-27001` | ISO/IEC 27001:2022 – Sécurité de l’information, cybersécurité et protection de la vie privée : systèmes de management de la sécurité de l’information – Exigences | ISO / IEC | ISO 27001 | exigence normative (2) | INT | 2022 | jamais | NON VÉRIFIÉ |
| 10 | `iso-19011` | ISO 19011:2018 – Lignes directrices pour l’audit des systèmes de management | ISO | ISO 27001 | bonne pratique (4) | INT | 2018 | jamais | NON VÉRIFIÉ |
| 11 | `iso-27007` | ISO/IEC 27007:2020 – Lignes directrices pour l’audit des systèmes de management de la sécurité de l’information | ISO / IEC | ISO 27001 | bonne pratique (4) | INT | 2020 | jamais | NON VÉRIFIÉ |
| 12 | `anssi-ebios-rm` | La méthode EBIOS Risk Manager – Le guide | ANSSI | EBIOS RM | exemple méthodologique (4) | FR | 2018-10-09 | 2026-12-15 | vérifié |
| 13 | `anssi-amrae-risque-numerique` | Maîtrise du risque numérique : l’atout confiance (ANSSI et AMRAE) | ANSSI et AMRAE | EBIOS RM | bonne pratique (4) | FR | 2019-11-18 | 2026-12-15 | partiellement vérifié |
| 14 | `anssi-homologation` | L’homologation de sécurité des systèmes d’information (fiche méthode pour les décideurs) | ANSSI | EBIOS RM | recommandation officielle (3) | FR | 2025-04-01 | 2026-12-15 | vérifié |
| 15 | `nist-sp800-161r1` | NIST SP 800-161 Rev. 1 (mise à jour 1) : Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations (document en anglais) | NIST (États-Unis) | TPRM | bonne pratique (4) | US | 2024-11-01 | 2026-12-15 | vérifié |
| 16 | `enisa-supply-chain` | Good Practices for Supply Chain Cybersecurity (ENISA ; document en anglais) | ENISA | TPRM | recommandation officielle (3) | EU | 2023-06-13 | 2026-12-15 | vérifié |
| 17 | `eba-third-party` | Orientations de l’ABE sur la gestion saine du risque lié aux tiers pour les services hors TIC (EBA/GL/2026/09 ; rapport final en anglais) | Autorité bancaire européenne (ABE) | TPRM | recommandation officielle (3) | EU | 2026-09-18 | 2026-12-15 | partiellement vérifié |
| 18 | `nis2` | Directive (UE) 2022/2555 (NIS 2) concernant des mesures destinées à assurer un niveau élevé commun de cybersécurité dans l’ensemble de l’Union | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2022-12-27 | 2026-12-15 | partiellement vérifié |
| 19 | `rgpd` | Règlement (UE) 2016/679 (RGPD), articles 28 et 32 | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2016-05-04 | 2026-12-15 | partiellement vérifié |
| 20 | `dora` | Règlement (UE) 2022/2554 (DORA) sur la résilience opérationnelle numérique du secteur financier, articles 12 et 30 | Parlement européen et Conseil de l’UE | Transversal | obligation légale (1) | EU | 2022-12-27 | 2026-12-15 | partiellement vérifié |

Le détail de chaque fiche est dans [docs/AI_LAB_REFERENCE_CATALOG.md](docs/AI_LAB_REFERENCE_CATALOG.md).

## Écarts et réserves honnêtes

- **ISO : quatre références non vérifiées** (ISO 22301, ISO/IEC 27001, ISO 19011, ISO/IEC 27007). `iso.org` répond HTTP 403 (protection anti-robot) ; aucun contournement n’a été tenté. Les trois références du domaine ISO 27001 (27001, 19011, 27007) sont toutes de ce type : **le domaine « audit ISO 27001 » repose donc sur des métadonnées non confirmées**. Les barèmes d’audit ne s’appuient que sur des principes d’audit (preuve, écart, qualification) et ne reprennent aucune clause. Aucune fiche n’est inventée pour compenser.
- **EUR-Lex** (NIS 2, RGPD, DORA) renvoie HTTP 202 sans contenu aux clients automatisés ; les textes ont été lus dans le navigateur intégré, ce qui ne démontre la lecture que des articles cités. Statut « partiellement vérifié ».
- **cyber.gouv.fr** est protégé par un service anti-robot ; les guides de l’ANSSI ont été lus sur `messervices.cyber.gouv.fr`, qui héberge les mêmes publications.
- **ABE (EBA/GL/2026/09)** : les dates de la page ne sont pas recoupées ; le statut « non encore applicable » est relevé tel quel.
- **Candidate de réserve, non retenue pour garder exactement 20 fiches** : *Attaques par rançongiciels, tous concernés* (ANSSI, publié le 2020-09-04, v1.0), lue en partie, pertinente pour le PRA.
- **Ce catalogue ne vaut ni avis juridique ni référentiel de conformité.** Les obligations d’une organisation dépendent de son secteur, de sa taille et du droit national de transposition.
