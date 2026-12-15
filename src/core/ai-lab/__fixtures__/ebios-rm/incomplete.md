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
