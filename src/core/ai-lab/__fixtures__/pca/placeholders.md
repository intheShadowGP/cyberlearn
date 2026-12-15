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
En mode dégradé, le pilotage fonctionne avec un service minimal de 60 % des tournées, grâce à des feuilles de route imprimées.

## 4. Objectifs de temps de reprise (RTO)

Les objectifs de temps de reprise sont définis par activité, car chaque activité tolère une interruption différente. Ils sont validés par la direction générale et par les responsables métiers.

| Activité | RTO | DMIA |
| --- | --- | --- |
| Pilotage des tournées | 4 heures | 8 heures |
| Gestion des entrepôts | 12 heures | 24 heures |
| Facturation clients | 3 jours | 5 jours |
| Paie | 7 jours | 10 jours |

Chaque RTO est inférieur à la durée maximale d'interruption admissible de l'activité correspondante, afin de conserver une marge de sécurité.

## 5. Objectifs de perte de données (RPO)

À définir.

TBD : à compléter par le responsable.
## 6. Dépendances

Chaque activité critique est reliée à ses dépendances dans une cartographie tenue par la DSI : applications de pilotage et d'entrepôt, réseau étendu, alimentation électrique, opérateur télécom et prestataire d'hébergement.
Les fournisseurs critiques (hébergeur, opérateur télécom) sont soumis à des engagements contractuels de reprise. Deux experts internes détiennent la compétence de l'application de pilotage, et un troisième est en cours de formation, afin d'éviter une dépendance à une personne clé.

## 7. Ressources de continuité

À définir.

TBD : à compléter par le responsable.
## 8. Stratégies de continuité

À définir.

TBD : à compléter par le responsable.
## 9. Organisation de crise

Une cellule de crise est activée par le directeur général dès qu'une activité critique est indisponible depuis plus d'une heure, ce seuil déclenche l'activation du plan.
Elle comprend le directeur de crise (le directeur général), l'animateur (le RSSI), le responsable de la communication, le directeur logistique et le directeur de l'exploitation.
Le responsable de la communication informe les clients et les salariés ; un annuaire de crise mis à jour chaque trimestre liste les astreintes et un arbre d'appel de 30 contacts.

## 10. Procédures de continuité

La procédure d'activation décrit les étapes de déclenchement du plan : alerte, qualification de l'incident, décision, mobilisation de la cellule.
Des fiches réflexes décrivent les étapes de reprise de chaque activité critique dans l'ordre de priorité, avec le responsable de chaque étape.
Le retour à la normale est décidé par la cellule de crise lorsque les systèmes nominaux sont rétablis et testés. Le plan et les fiches sont imprimés et conservés hors ligne dans chaque site.

## 11. Tests et exercices

Un exercice sur table est organisé chaque année sur un scénario de cyberattaque, et un test de bascule du pilotage vers l'hébergement de secours est réalisé chaque semestre.
Chaque exercice donne lieu à un compte rendu et à un retour d'expérience présenté à la direction générale, avec un plan d'actions correctives suivi par le responsable du plan.

## 12. Maintien en condition et amélioration

Le plan est revu chaque année, ainsi qu'après tout changement majeur : réorganisation, nouveau site, nouveau système critique ou incident ayant activé le plan.
Le responsable du plan de continuité, rattaché à la direction générale, en est le propriétaire. Les versions sont historisées et diffusées aux membres de la cellule de crise.
Le nombre d'actions correctives clôturées est suivi par un indicateur présenté à la direction.
