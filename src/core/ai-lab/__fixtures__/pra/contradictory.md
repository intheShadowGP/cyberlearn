# Plan de reprise d'activité informatique – Kérialys

## 1. Périmètre technique

Ce plan couvre les environnements de production hébergés dans deux centres de données et dans le cloud, afin de rétablir le service de paie en ligne.
Les systèmes couverts sont l'application de paie, la base de données clients, l'annuaire et le DNS. Les scénarios visés sont un rançongiciel et la perte d'un centre de données.

## 2. Actifs critiques

| Actif | Criticité | Propriétaire |
| --- | --- | --- |
| Application de paie | Critique | Directeur produit |
| Base de données clients | Critique | Responsable des données |

## 3. Stratégie de sauvegarde

Les données sont sauvegardées chaque jour, une seule fois par nuit, avec une rétention de 35 jours.
Une copie hors site est conservée chez un tiers. Une sauvegarde hors ligne existe et elle est conservée dans un coffre déconnecté.
Il n'existe aucune sauvegarde hors ligne, tous les supports restent connectés au réseau de production.

## 4. Procédures de restauration

Une fiche de restauration pas à pas existe pour chaque application. La restauration se fait depuis des sources de confiance, avec un contrôle antivirus avant la remise en service.

## 5. Objectifs de reprise (RTO et RPO)

| Application | RTO | RPO |
| --- | --- | --- |
| Application de paie | 4 heures | 15 minutes |
| Base de données clients | 4 heures | 15 minutes |
| Application de paie | 12 heures | 24 heures |

Les objectifs sont validés par la direction.

## 6. Tests de restauration

Un test de restauration réel est organisé chaque trimestre avec un compte rendu à la direction.
Aucun test de restauration n'a jamais été réalisé, faute de temps.
