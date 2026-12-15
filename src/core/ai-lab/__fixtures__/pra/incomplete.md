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
