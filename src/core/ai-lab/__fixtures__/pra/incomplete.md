# Plan de reprise d'activité – Kérialys

## 1. Périmètre

Ce plan couvre les environnements de production de l'application de paie, de la base de données et de l'annuaire hébergés à Paris et à Lyon.
Les scénarios visés sont un rançongiciel et la perte d'un centre de données.

## 2. Actifs critiques

Les actifs critiques sont l'application de paie, la base de données clients et l'annuaire, chacun avec un propriétaire désigné.

## 3. Stratégie de sauvegarde

Les données sont sauvegardées chaque jour avec une rétention de 35 jours. Une copie est conservée hors site dans un autre centre de données.

## 4. Restauration

Une procédure de restauration pas à pas existe pour chaque application critique. L'équipe d'exploitation en est responsable.

## 5. Objectifs de reprise

Le RTO de l'application de paie est de 4 heures et son RPO de 24 heures, validés par la direction.

## 6. Tests

Un test de restauration est réalisé chaque année.

## 7. Dépendances applicatives

L'application de paie dépend de la base de données, de l'annuaire pour l'authentification et du DNS, comme le montre la cartographie tenue par l'équipe infrastructure.
Les services socles (annuaire, DNS, réseau) doivent être disponibles avant toute application, car toutes en dépendent.

## 8. Protection des sauvegardes

Les sauvegardes sont chiffrées avant leur départ du site, car les copies hors site sont hébergées chez un tiers.
Le contrôle d'accès repose sur des droits nominatifs limités à quatre administrateurs, sur une infrastructure indépendante de l'annuaire de production.

## 9. Ordre de reprise

La reprise suit une séquence en trois phases, justifiée par les dépendances : réseau, DNS et annuaire d'abord, puis la base de données, puis l'application de paie, prioritaire du fait de sa criticité.

## 10. Responsabilités

Le directeur général décide de l'activation du plan et le responsable infrastructure pilote la reprise technique avec les équipes d'exploitation. Chaque rôle a un suppléant et une astreinte est assurée.
