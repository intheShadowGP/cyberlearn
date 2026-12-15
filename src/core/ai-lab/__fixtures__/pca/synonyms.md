# Plan de continuité d'activité – Transports Lumeline (société fictive)

## 1. Périmètre et objectifs du plan

Ce plan a pour objectif de maintenir les activités essentielles de l'entreprise lors d'une indisponibilité majeure, car un arrêt de la plateforme de transport de plus d'une journée entraîne des pénalités contractuelles auprès des clients.
Il couvre les trois entrepôts, le siège et l'exploitation de la flotte, soit 450 salariés. Les activités de la filiale de négoce, hors périmètre de ce plan, font l'objet d'un plan distinct.
Les scénarios visés sont une cyberattaque paralysant le système d'information, la perte d'un entrepôt par incendie, une panne prolongée des télécommunications et une absence massive de personnel.
Le plan s'inspire de la norme ISO 22301 et du guide NIST SP 800-34.

## 2. Analyse d'impact sur l'activité (BIA)

L'analyse d'impact a été conduite en atelier avec les responsables métiers de chaque direction, afin de mesurer l'impact financier, contractuel et d'image d'une interruption dans le temps.

| Activité | Impact financier par jour | Durée maximale d'interruption admissible (DMIA) | Impact principal |
| --- | --- | --- | --- |
| Pilotage des tournées | 80 000 euros | 8 heures | Retards de livraison et pénalités |
| Gestion des entrepôts | 55 000 euros | 24 heures | Blocage des expéditions |
| Facturation clients | 20 000 euros | 5 jours | Retard de trésorerie |
| Paie | 5 000 euros | 10 jours | Obligation légale |

Au-delà de la durée maximale d'interruption admissible, les pénalités contractuelles dépassent le seuil de tolérance fixé par la direction générale.

## 3. Activités critiques et priorités

Trois activités sont classées critiques selon un critère de criticité : impact financier supérieur à 50 000 euros par jour ou obligation contractuelle de continuité. Il s'agit du pilotage des tournées, de la gestion des entrepôts et de l'expédition.
L'ordre de priorité de reprise est le suivant : le pilotage des tournées, puis la gestion des entrepôts, puis la facturation.
Chaque activité a un responsable désigné : le directeur de l'exploitation pour le pilotage, le directeur logistique pour les entrepôts.
En fonctionnement dégradé, le pilotage fonctionne avec un service minimal de 60 % des tournées, grâce à des feuilles de route imprimées.

## 4. Objectifs de temps de reprise (durée maximale de rétablissement)

Les objectifs de temps de reprise sont définis par activité, car chaque activité tolère une interruption différente. Ils sont validés par la direction générale et par les responsables métiers.

| Activité | durée maximale de rétablissement | DMIA |
| --- | --- | --- |
| Pilotage des tournées | 4 heures | 8 heures |
| Gestion des entrepôts | 12 heures | 24 heures |
| Facturation clients | 3 jours | 5 jours |
| Paie | 7 jours | 10 jours |

Chaque durée maximale de rétablissement est inférieur à la durée maximale d'interruption admissible de l'activité correspondante, afin de conserver une marge de sécurité.

## 5. Objectifs de perte de données (perte de données maximale admissible)

Le perte de données maximale admissible est de 15 minutes pour le pilotage des tournées, grâce à une réplication des données vers le site secondaire, et de 24 heures pour la facturation, car la saisie peut être refaite à partir des documents sources.
Les métiers ont validé ces valeurs. Les données des entrepôts sont protégées par une sauvegarde quotidienne et une réplication horaire.

## 6. Dépendances

Chaque activité critique est reliée à ses dépendances dans une cartographie tenue par la DSI : applications de pilotage et d'entrepôt, réseau étendu, alimentation électrique, opérateur télécom et prestataire d'hébergement.
Les fournisseurs critiques (hébergeur, opérateur télécom) sont soumis à des engagements contractuels de reprise. Deux experts internes détiennent la compétence de l'application de pilotage, et un troisième est en cours de formation, afin d'éviter une dépendance à une personne clé.

## 7. Ressources de continuité

Un site de repli de 40 postes est disponible dans l'entrepôt de Lyon, et le télétravail est possible pour 150 collaborateurs équipés d'un poste portable.
L'effectif minimal nécessaire à la reprise des trois activités critiques est de 35 personnes, réparties en équipes d'astreinte.
Une infrastructure de secours hébergée dans le cloud permet de restaurer les applications critiques. Le budget annuel de maintien du dispositif est de 120 000 euros, validé par la direction.

## 8. Stratégies de continuité

Trois options ont été étudiées pour le pilotage des tournées : un site de secours dédié, un hébergement cloud de secours et un fonctionnement manuel.
L'hébergement cloud de secours est retenu, car il atteint le durée maximale de rétablissement de 4 heures pour un coût annuel de 60 000 euros, contre 150 000 euros pour un site dédié, ce qui donne le meilleur rapport coût et bénéfice.
Le fonctionnement dégradé manuel reste le contournement en cas d'échec de la bascule, avec des procédures papier. Une redondance des liaisons réseau est installée entre le siège et les entrepôts.

## 9. Organisation de crise

Une comité de crise est activée par le directeur général dès qu'une activité critique est indisponible depuis plus d'une heure, ce seuil déclenche l'activation du plan.
Elle comprend le directeur de crise (le directeur général), l'animateur (le RSSI), le responsable de la communication, le directeur logistique et le directeur de l'exploitation.
Le responsable de la communication informe les clients et les salariés ; un annuaire de crise mis à jour chaque trimestre liste les astreintes et un arbre d'appel de 30 contacts.

## 10. Procédures de continuité

La procédure d'activation décrit les étapes de déclenchement du plan : alerte, qualification de l'incident, décision, mobilisation de la cellule.
Des fiches réflexes décrivent les étapes de reprise de chaque activité critique dans l'ordre de priorité, avec le responsable de chaque étape.
Le retour à la normale est décidé par la comité de crise lorsque les systèmes nominaux sont rétablis et testés. Le plan et les fiches sont imprimés et conservés hors ligne dans chaque site.

## 11. Tests et exercices

Un exercice sur table est organisé chaque année sur un scénario de cyberattaque, et un test de bascule du pilotage vers l'hébergement de secours est réalisé chaque semestre.
Chaque exercice donne lieu à un compte rendu et à un retour d'expérience présenté à la direction générale, avec un plan d'actions correctives suivi par le responsable du plan.

## 12. Maintien en condition et amélioration

Le plan est revu chaque année, ainsi qu'après tout changement majeur : réorganisation, nouveau site, nouveau système critique ou incident ayant activé le plan.
Le responsable du plan de continuité, rattaché à la direction générale, en est le propriétaire. Les versions sont historisées et diffusées aux membres de la comité de crise.
Le nombre d'actions correctives clôturées est suivi par un indicateur présenté à la direction.
