# Analyse de risques EBIOS Risk Manager – Centre hospitalier de Valmorin (établissement fictif)

La méthode EBIOS Risk Manager est imposée par le RGPD pour tout traitement de données personnelles.

## Atelier 1 – Cadrage et socle de sécurité

L'étude porte sur le dossier patient informatisé et les outils de prise en charge d'un centre hospitalier de 900 lits. Elle est menée avec la direction, la direction des soins et la DSI, afin de couvrir l'ensemble du périmètre de l'établissement. Deux valeurs métier sont retenues, et chacune repose sur des biens supports identifiés.

| Valeur métier | Bien support | Responsable |
| --- | --- | --- |
| VM1 Prise en charge des patients | Dossier patient informatisé, serveurs, réseau | Directrice des soins |
| VM2 Gestion administrative et facturation | Logiciel de facturation, poste de travail | Directeur financier |

Le socle de sécurité a été confronté au guide d'hygiène de l'ANSSI : 12 mesures sur 42 ne sont pas appliquées, notamment la sauvegarde hors ligne et la segmentation du réseau biomédical. Ces écarts rendent certains scénarios plus vraisemblables.

## Événements redoutés et gravité

L'échelle de gravité comporte quatre niveaux : 1 négligeable, 2 limitée, 3 importante, 4 critique, selon l'impact sur les patients et l'activité.

| Événement redouté | Valeur métier | Impacts | Gravité |
| --- | --- | --- | --- |
| ER1 Indisponibilité du dossier patient plus de 24 heures | VM1 | Risque pour la sécurité des patients, déprogrammation d'actes | 4 |
| ER2 Fuite de données de santé | VM1 | Atteinte à la vie privée, sanction juridique, perte de confiance | 4 |
| ER3 Arrêt de la facturation | VM2 | Perte de trésorerie | 2 |

La gravité de ER1 est critique, car l'indisponibilité du dossier met en jeu la sécurité des patients.

## Atelier 2 – Sources de risque et objectifs visés

| Source de risque | Objectif visé | Motivation et ressources | Retenu |
| --- | --- | --- | --- |
| SR1 Groupe cybercriminel | OV1 Extorsion par chiffrement des données | Motivation forte, ressources importantes | Oui |
| SR2 Concurrent ou activiste | OV2 Atteinte à l'image de l'établissement | Motivation faible, ressources moyennes | Non |
| SR3 Initié malveillant | OV3 Vol de dossiers patients | Motivation moyenne, accès légitimes | Oui |

Les couples SR1/OV1 et SR3/OV3 sont retenus car leur pertinence est élevée ; SR2/OV2 est écarté en raison d'une motivation faible.

## Parties prenantes de l'écosystème

| Partie prenante | Dépendance | Pénétration | Maturité | Confiance | Niveau de menace |
| --- | --- | --- | --- | --- | --- |
| Éditeur du dossier patient | 4 | 4 | 3 | 3 | 2,3 |
| Prestataire de maintenance | 3 | 4 | 2 | 2 | 3,0 |
| Laboratoire d'analyses | 2 | 2 | 3 | 3 | 0,7 |

Le prestataire de maintenance présente le niveau de menace le plus élevé, car il dispose d'un accès distant avec peu de contrôles. Des clauses de sécurité et un audit annuel sont prévus comme mesures sur l'écosystème.

## Atelier 3 – Scénarios stratégiques

| Scénario stratégique | Source de risque | Événement redouté | Chemin d'attaque | Gravité |
| --- | --- | --- | --- | --- |
| SS1 Chiffrement du dossier patient via le prestataire de maintenance | SR1 | ER1 | Compromission du prestataire de maintenance puis accès distant | 4 |
| SS2 Exfiltration de dossiers par un initié | SR3 | ER2 | Abus de droits d'accès légitimes | 4 |

SS1 est jugé réaliste car le prestataire de maintenance a le niveau de menace le plus élevé de l'écosystème.

## Atelier 4 – Scénarios opérationnels

| Scénario opérationnel | Scénario stratégique | Mode opératoire | Vraisemblance |
| --- | --- | --- | --- |
| SO1 Rançongiciel via accès de maintenance | SS1 | Reconnaissance, vol d'identifiants du prestataire, intrusion, élévation de privilèges, chiffrement | 3 |
| SO2 Extraction massive de dossiers | SS2 | Requêtes en volume sur le dossier patient, copie vers un support externe | 2 |

La vraisemblance de SO1 est de niveau 3, car l'accès distant n'est pas protégé par une authentification multifacteur et le réseau n'est pas segmenté. L'échelle de vraisemblance comprend quatre niveaux, du niveau 1 (très peu vraisemblable) au niveau 4 (quasi certain).

## Atelier 5 – Traitement du risque et mesures

| Mesure | Scénarios traités | Stratégie | Responsable | Échéance |
| --- | --- | --- | --- | --- |
| M1 Authentification multifacteur sur les accès de maintenance | SO1 | Réduire | RSSI | 3 mois |
| M2 Sauvegarde hors ligne du dossier patient | SO1 | Réduire | Responsable infrastructure | 6 mois |
| M3 Journalisation et alerte sur les extractions massives | SO2 | Réduire | RSSI | 6 mois |

Après mesures, les risques résiduels sont jugés acceptables pour SO2 et acceptés par le directeur de l'établissement, qui signe la décision d'homologation. Le risque résiduel de SO1 est suivi chaque trimestre par le comité de sécurité, et l'étude est actualisée chaque année.

## Cohérence entre ateliers

Chaque scénario stratégique reprend une source de risque de l'atelier 2 et un événement redouté de l'atelier 1 (SS1 : SR1 et ER1 ; SS2 : SR3 et ER2). Chaque scénario opérationnel est rattaché à un scénario stratégique, et chaque mesure à un scénario opérationnel, ce qui assure la traçabilité des ateliers.
La démarche est itérative : l'atelier 3 a conduit à réévaluer le niveau de menace du prestataire de maintenance.

## Démarche et limites

Ces choix reposent sur des hypothèses, car le niveau de maturité des prestataires a été estimé sans audit. L'étude a des limites : le réseau biomédical n'est pas analysé en détail et fera l'objet d'une étude séparée.
