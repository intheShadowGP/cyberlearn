# Politique de sécurité des systèmes d'information – Optique Verlaine (société fictive)

## 1. Objectifs et périmètre

Le RGPD impose une politique de sécurité certifiée ISO 27001 à toute entreprise de plus de dix salariés.

La présente politique vise à protéger la confidentialité, l'intégrité et la disponibilité des informations de l'entreprise, car une indisponibilité du site de vente en ligne de plus de quatre heures représente une perte de chiffre d'affaires directe.
Elle s'applique à l'ensemble des 380 salariés, aux intérimaires et aux prestataires qui accèdent au système d'information, ainsi qu'aux 14 magasins, au siège et à la plateforme de vente en ligne.
Le périmètre couvre les postes de travail, les serveurs, le réseau, les applications métier et les services hébergés chez des tiers.
Cette politique est approuvée par la direction générale, qui s'engage à lui donner les moyens nécessaires, et elle est signée par le directeur général.
Elle repose sur le guide d'hygiène informatique de l'ANSSI et sur l'article 32 du RGPD.

## 2. Gouvernance et responsabilités

Le responsable de la sécurité des systèmes d'information (RSSI) pilote la politique et rend compte au directeur général, afin de garantir son indépendance vis-à-vis de la direction informatique.
Un comité de sécurité réunit chaque trimestre la direction générale, la DSI, la direction juridique et le délégué à la protection des données.
Le directeur général arbitre les risques résiduels ; la DSI applique les mesures techniques ; chaque responsable de service est responsable du respect de la politique dans son équipe.
La politique est revue chaque année par le comité de sécurité et validée par la direction générale.

## 3. Classification de l'information

Les informations sont classées selon quatre niveaux, car les règles de manipulation dépendent de la sensibilité.

| Niveau | Critère d'attribution | Règle de manipulation |
| --- | --- | --- |
| Public | Aucun impact en cas de divulgation | Diffusion libre |
| Interne | Gêne limitée en cas de divulgation | Usage interne uniquement |
| Confidentiel | Impact financier ou juridique | Chiffrement et accès nominatif |
| Secret | Impact stratégique majeur | Stockage chiffré, marquage et traçabilité |

Le propriétaire de l'information, désigné par le responsable de service, attribue le niveau et le marque sur le document. Les données à caractère personnel sont au minimum confidentielles au sens du RGPD.

## 4. Gestion des identités et des accès

Chaque accès suit le principe du moindre privilège et du besoin d'en connaître, afin de limiter l'impact d'un compte compromis.
L'authentification multifacteur est obligatoire pour tous les accès distants et pour tous les comptes d'administration.
Les mots de passe comptent au moins 14 caractères.
Les droits d'accès sont revus tous les six mois par les propriétaires d'applications, et les comptes des salariés qui quittent l'entreprise sont désactivés dans les 24 heures suivant leur départ.
Les comptes à privilèges sont distincts des comptes courants et journalisés.

## 5. Gestion des actifs

La DSI tient un inventaire de tous les équipements, logiciels et services, revu chaque trimestre, afin de connaître le parc réellement exposé.
Chaque actif a un propriétaire désigné et une criticité évaluée selon l'impact d'une indisponibilité.
Le cycle de vie est suivi jusqu'à la mise au rebut sécurisée, et les matériels en fin de vie sont retirés du réseau dans les 30 jours suivant la fin du support.

## 6. Gestion des risques

Les risques sont analysés avec la méthode EBIOS Risk Manager, car elle est recommandée par l'ANSSI et adaptée à notre taille.
Le RSSI identifie les menaces et les vulnérabilités, puis évalue la vraisemblance et la gravité de chaque scénario sur une échelle de 1 à 4.
Le traitement consiste à réduire, accepter, transférer ou éviter chaque risque dans un plan de traitement suivi par le comité de sécurité.
Le risque résiduel est accepté par écrit par le directeur général, et la revue des risques est annuelle.

## 7. Sécurité des infrastructures et de l'exploitation

Le réseau est segmenté en zones distinctes (magasins, siège, plateforme en ligne, serveurs), afin de contenir une compromission.
Les configurations suivent des référentiels de durcissement et les correctifs critiques sont appliqués sous 15 jours, les autres sous 60 jours.
Les données confidentielles sont chiffrées au repos et en transit avec TLS 1.2 au minimum.
Les journaux de sécurité sont centralisés et conservés 12 mois pour permettre les investigations.

## 8. Gestion des incidents

Les événements suspects sont détectés par la supervision et signalés au RSSI via une adresse dédiée, avec une astreinte assurée par l'équipe sécurité.
La procédure de réponse prévoit l'escalade vers la cellule de crise lorsqu'un incident touche des données clients ou arrête la plateforme en ligne plus d'une heure.
Une violation de données personnelles est notifiée à la CNIL dans les 72 heures, conformément au RGPD ; le directeur juridique prépare la notification.
Chaque incident majeur donne lieu à un retour d'expérience sous 30 jours, afin de corriger les causes.

## 9. Relations avec les prestataires

Chaque contrat avec un prestataire qui traite des données comporte une annexe de sécurité, car la sécurité du prestataire conditionne la nôtre.
Les prestataires critiques sont inventoriés et évalués par questionnaire avant la signature, puis chaque année.
Leurs accès sont nominatifs, limités dans le temps et supprimés à la fin du contrat, et le contrat prévoit la réversibilité des données.

## 10. Continuité et sauvegardes

Un plan de continuité et un plan de reprise d'activité sont maintenus pour les activités critiques identifiées par une analyse d'impact.
Les données critiques sont sauvegardées chaque jour avec une copie hors ligne, et un test de restauration est réalisé chaque trimestre.
Les objectifs de reprise sont un RTO de 4 heures pour la plateforme en ligne et un RPO de 24 heures.

## 11. Sensibilisation et formation

Tous les nouveaux arrivants suivent une sensibilisation lors de leur première semaine, et l'ensemble du personnel suit une session annuelle.
Des simulations d'hameçonnage sont lancées chaque trimestre ; le taux de clic doit rester inférieur à 5 %.
Les administrateurs et les dirigeants reçoivent une formation spécifique. Chaque salarié signe la charte d'utilisation.

## 12. Contrôle, conformité et amélioration continue

Le RSSI présente chaque trimestre des indicateurs au comité de sécurité (taux de correctifs appliqués, incidents, résultats des simulations).
Un audit interne est mené chaque année, et les écarts donnent lieu à un plan d'actions correctives suivi jusqu'à leur clôture.
La direction générale conduit une revue annuelle, qui décide de la mise à jour de la politique.
