# Analyse de risques EBIOS RM – Centre hospitalier de Valmorin

## Atelier 1 – Cadrage et socle de sécurité

L'étude porte sur le dossier patient informatisé d'un centre hospitalier. La valeur métier principale est la prise en charge des patients, et le bien support est le dossier patient informatisé.
Le socle de sécurité a été confronté au guide d'hygiène de l'ANSSI, avec des écarts sur la sauvegarde hors ligne.

## Événements redoutés et gravité

| Événement redouté | Valeur métier | Impacts | Gravité |
| --- | --- | --- | --- |
| ER1 Indisponibilité du dossier patient | Prise en charge | Risque pour les patients | 4 |
| ER2 Fuite de données de santé | Prise en charge | Atteinte à la vie privée | 3 |
| ER2 Fuite de données de santé | Prise en charge | Atteinte à la vie privée | 4 |

## Atelier 2 – Sources de risque

| Source de risque | Objectif visé | Retenu |
| --- | --- | --- |
| SR1 Groupe cybercriminel | OV1 Extorsion | Oui |
| SR2 Initié malveillant | OV2 Vol de dossiers | Oui |

## Atelier 3 – Scénarios stratégiques

| Scénario stratégique | Source de risque | Événement redouté | Gravité |
| --- | --- | --- | --- |
| SS1 Chiffrement du dossier patient | SR1 | ER1 | 4 |
| SS2 Vol de dossiers par un sous-traitant | SR4 | ER5 | 3 |

## Atelier 4 – Scénarios opérationnels

| Scénario opérationnel | Scénario stratégique | Mode opératoire | Vraisemblance |
| --- | --- | --- | --- |
| SO1 Rançongiciel | SS1 | Intrusion puis chiffrement | 3 |
| SO3 Extraction massive | SS3 | Copie vers un support externe | 2 |

## Atelier 5 – Traitement du risque

| Mesure | Scénarios traités | Stratégie | Responsable |
| --- | --- | --- | --- |
| M1 Authentification multifacteur | SO1 | Réduire | RSSI |
| M2 Journalisation | SO4 | Réduire | RSSI |
