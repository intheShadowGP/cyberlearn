# Analyse de risques EBIOS RM – Centre hospitalier de Valmorin

## Atelier 1 – Cadrage et socle de sécurité

L'étude porte sur le dossier patient informatisé d'un centre hospitalier. La valeur métier principale est la prise en charge des patients, et le bien support est le dossier patient informatisé.
Le socle de sécurité a été confronté au guide d'hygiène de l'ANSSI, avec des écarts sur la sauvegarde hors ligne.

## Événements redoutés

| Événement redouté | Valeur métier | Impacts | Gravité |
| --- | --- | --- | --- |
| ER1 Indisponibilité du dossier patient | Prise en charge | Risque pour les patients | 4 |
| ER2 Fuite de données de santé | Prise en charge | Atteinte à la vie privée | 4 |

## Sources de risque

| Source de risque | Objectif visé |
| --- | --- |
| SR1 Groupe cybercriminel | OV1 Extorsion |
| SR3 Initié malveillant | OV3 Vol de dossiers |

## Scénarios stratégiques

SS1 : le groupe cybercriminel SR1 chiffre le dossier patient en passant par le prestataire de maintenance, ce qui provoque ER1.

## Mesures

Une authentification multifacteur et une sauvegarde hors ligne sont prévues pour réduire le risque.

## Atelier 4 – Scénarios opérationnels

| Scénario opérationnel | Scénario stratégique | Mode opératoire | Vraisemblance |
| --- | --- | --- | --- |
| SO1 Rançongiciel via accès de maintenance | SS1 | Reconnaissance, vol d'identifiants, intrusion, chiffrement | 3 |

La vraisemblance de SO1 est de niveau 3, car l'accès distant n'est pas protégé par une authentification multifacteur.

## Atelier 5 – Traitement du risque et mesures

| Mesure | Scénarios traités | Stratégie | Responsable | Échéance |
| --- | --- | --- | --- | --- |
| M1 Authentification multifacteur sur les accès de maintenance | SO1 | Réduire | RSSI | 3 mois |
| M2 Sauvegarde hors ligne du dossier patient | SO1 | Réduire | Responsable infrastructure | 6 mois |

Le risque résiduel de SO1 est accepté par le directeur de l'établissement et suivi chaque trimestre.

## Parties prenantes de l'écosystème

| Partie prenante | Dépendance | Pénétration | Maturité | Confiance | Niveau de menace |
| --- | --- | --- | --- | --- | --- |
| Prestataire de maintenance | 3 | 4 | 2 | 2 | 3,0 |

Le prestataire de maintenance présente le niveau de menace le plus élevé, car il dispose d'un accès distant peu contrôlé.
