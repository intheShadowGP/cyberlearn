# Plan de reprise d'activité informatique – Keralys (société fictive de logiciels de paie)

## 1. Périmètre technique

Ce plan couvre les environnements de production hébergés dans deux centres de données (Paris et Lyon) et dans le cloud, afin de rétablir le service de paie en ligne utilisé par 1 200 clients.
Les systèmes couverts sont l'application de paie, la base de données clients, l'annuaire, le réseau, le DNS et la messagerie. Les environnements de développement sont hors périmètre, car ils sont reconstruits à partir du code source.
Les scénarios visés sont un rançongiciel chiffrant la production, la perte d'un centre de données et la corruption d'une base de données.

## 2. Actifs critiques

| Actif | Criticité | Propriétaire |
| --- | --- | --- |
| Application de paie | Critique | Directeur produit |
| Base de données clients | Critique | Responsable des données |
| Annuaire d'entreprise | Critique | Responsable infrastructure |
| Messagerie | Importante | Responsable infrastructure |

Les données de paie des clients sont identifiées comme les données les plus critiques de l'entreprise.

## 3. Dépendances applicatives

L'application de paie dépend de la base de données, de l'annuaire pour l'authentification, du DNS et d'un service externe de signature électronique fourni par un prestataire.
La cartographie des dépendances, tenue par l'équipe infrastructure, présente ces liens dans un schéma maintenu à jour. Les services socles (annuaire, DNS, réseau) doivent être disponibles avant toute application.

## 4. Stratégie de sauvegarde

Les données sont sauvegardées chaque jour pour les systèmes et toutes les heures pour la base de données clients, avec une rétention de 35 jours, afin de pouvoir remonter avant une corruption tardivement détectée.
La règle 3-2-1 est appliquée : trois copies, sur deux supports différents, dont une copie hors site. Une copie immuable et déconnectée est conservée dans un autre centre de données et déconnectée du réseau de production.
La base de données clients est en outre répliquée en continu vers le site secondaire, ce qui permet un perte de données maximale admissible inférieur à celui de la sauvegarde.

## 5. Protection des sauvegardes

Les sauvegardes sont chiffrées avant leur départ du site, car les copies hors site sont hébergées chez un tiers.
Le contrôle d'accès repose sur des droits nominatifs limités à quatre administrateurs. L'infrastructure de sauvegarde est indépendante de l'annuaire de production, avec des comptes dédiés, afin qu'un compte compromis ne puisse pas les supprimer.
L'administration se fait depuis un poste durci sur un réseau d'administration séparé. Une procédure d'isolation d'urgence permet de déconnecter le système de sauvegarde en cas de suspicion d'attaque.

## 6. Procédures de restauration

Une fiche de restauration pas à pas existe pour chaque application critique. La restauration se fait depuis des sources de confiance : images officielles et binaires signés.
Avant la remise en service, un contrôle antivirus et une vérification des configurations sont réalisés, car les sauvegardes peuvent contenir le vecteur de compromission.
L'équipe d'exploitation, en astreinte, est responsable de la restauration sous la conduite du responsable infrastructure.

## 7. Ordre de reprise

La reprise suit une séquence en quatre phases, justifiée par les dépendances :
1. Réseau, DNS et annuaire, car toutes les applications en dépendent.
2. Base de données clients, avant l'application qui l'utilise.
3. Application de paie, prioritaire du fait de sa criticité.
4. Messagerie et services secondaires.

## 8. Objectifs de reprise (durée maximale de rétablissement et perte de données maximale admissible)

Les objectifs sont validés par la direction et le directeur produit.

| Application | durée maximale de rétablissement | perte de données maximale admissible |
| --- | --- | --- |
| Application de paie | 4 heures | 15 minutes |
| Base de données clients | 4 heures | 15 minutes |
| Annuaire d'entreprise | 2 heures | 24 heures |
| Messagerie | 24 heures | 24 heures |

Le perte de données maximale admissible de 15 minutes est tenu par la réplication continue de la base de données, et le durée maximale de rétablissement a été mesuré lors du dernier essai de restauration.

## 9. Intégrité et validation des données restaurées

Chaque sauvegarde est contrôlée par une empreinte, et un test de lisibilité est réalisé chaque mois, afin de détecter une corruption silencieuse.
Après restauration, les équipes métiers réalisent une recette fonctionnelle sur un échantillon de dossiers clients. Un scan antimalware est lancé avant la remise en production.

## 10. Tests de restauration

Un essai de restauration réel est organisé chaque trimestre pour une application différente, et un exercice complet de perte d'un centre de données est réalisé chaque année.
Chaque test fait l'objet d'un compte rendu avec la durée mesurée comparée au durée maximale de rétablissement ; les écarts donnent lieu à des actions correctives suivies par le responsable infrastructure.

## 11. Retour à la normale

La fin de la reprise est décidée par la cellule de crise lorsque tous les services critiques fonctionnent depuis la production nominale et que la recette métier est validée.
La bascule retour vers le site principal est planifiée hors des heures de pointe. Les clients sont informés de la fin de l'incident, puis un retour d'expérience est conduit sous 30 jours.

## 12. Responsabilités

Le directeur général décide de l'activation du plan. Le responsable infrastructure pilote la reprise technique, avec les équipes d'exploitation et de sécurité.
Chaque rôle a un suppléant désigné, et une astreinte est assurée 24 heures sur 24. L'annuaire de crise est mis à jour chaque trimestre et accessible déconnectée.
