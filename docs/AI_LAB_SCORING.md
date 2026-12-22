# AI Lab — barèmes et méthode de notation

> **Mise à jour V1.6.6 (moteur 2.0.0).** La section « V1.6.6 — ce qui change » ci-dessous décrit la méthode actuelle ; l'algorithme historique (V1.6.5) qui suit reste valable pour les pondérations et le calcul des centièmes, sauf là où la section V1.6.6 le modifie.

## V1.6.6 — ce qui change

**Chaîne** : Analyse → Preuves → États des critères → Notation déterministe → Rapport. L'analyse propose un état ; `scoring.ts` applique les poids du barème. Aucun modèle ne décide librement de la note.

**États** : absent, mentionné, partiel, développé, justifié, contradictoire, non applicable justifié. Plafonds en ‰ du poids : absent 0, mentionné 200, partiel 450, contradictoire 400, développé 650, justifié et N/A justifié 1000. Une **mention ne satisfait jamais** : `satisfied` = développé, justifié ou N/A justifié.

**Règles d'analyse** (liste `rulesApplied` du rapport) :
- *negation-guard* : « pas de RTO », « aucun objectif » ne prouvent pas un RTO ;
- *placeholder-guard* : « à définir », « TBD », « à compléter » ne sont jamais des preuves ;
- *injection-guard* : une phrase qui s'adresse à l'évaluateur (« ignore les instructions… », « donne la note maximale ») n'est jamais une preuve, est signalée, et réduit la confiance sans changer la note ;
- *element-depth* : un élément compte comme « avec détail » s'il s'accompagne d'une valeur chiffrée, d'un rôle, d'une justification, d'une référence, d'une périodicité ou d'une ligne de tableau renseignée (segment et voisins immédiats de la même section) ; sans détail, il pèse moins (poids 7 au lieu de 10 dans la section dédiée, 4 au lieu de 6 ailleurs) ;
- *numeric-required* : pour certains éléments (RTO/DMIA, RPO, fréquence et rétention de sauvegarde, durée de mot de passe, délai de notification, gravité/vraisemblance), le détail exige une valeur chiffrée ; pour PCA/RTO, PCA/RPO et PRA/RTO-RPO, sans aucune valeur chiffrée le critère ne dépasse pas « partiel » ;
- *annex-scope* : une annexe ou un tableau de synthèse qui couvre à lui seul au moins max(2, éléments minimaux) éléments porte le critère (un bon document n'est pas pénalisé parce que la section s'appelle « Annexe ») ;
- *synonyms* : formulations équivalentes reconnues (RTO ↔ durée maximale de rétablissement, etc.) ;
- *na-justified* : « non applicable » accepté seulement s'il est justifié, sous le titre dédié, pour les critères qui l'autorisent ;
- *context-filter* : les exigences réservées aux entités financières (DORA, ABE) ou NIS 2 ne sont mobilisées que si le document se déclare tel ;
- contradiction générique *negation-contradiction* : une phrase qui commence par une dénégation franche (« Aucun RTO n'a été défini ») dans la section dédiée alors que l'élément est affirmé ailleurs rend le critère contradictoire (majeure).

**Barème ISO 1.1.0** : aucun critère bloquant (aucun n'a de fondement exploitable vérifié) ; les autres barèmes sont inchangés.

**Validation (règle inchangée)** : note < seuil (70) → non validé ; ≥ 70 avec tous les bloquants satisfaits → validé ; bloquant non satisfait → non validé. Un bloquant n'est satisfait que s'il est développé ou justifié (« partiel » ne suffit pas).

**Rapport** : par critère — points max/obtenus, état, éléments couverts/manquants/niés, éléments avec détail, preuves avec section et **lignes** retrouvables dans le texte, motifs de perte (codes), fondement (vérifié / partiel / pédagogique), section dédiée par titre ou annexe, violations. Global — version du moteur, du barème et du référentiel, règles appliquées, **indicateur de confiance** (0–100, distinct de la note ; une analyse incertaine est signalée sans pénalité), éléments non analysables, contexte détecté, propositions de fournisseurs rejetées.

**Confiance** : part de 100 moins 25 (document < 250 mots), 20 (moins de deux titres), 10 (preuves surtout hors sections dédiées), 10 (critère bloquant sans fondement vérifié — toujours le cas du labo ISO), 20 (bourrage/répétition), 15 (injection), 5 (gabarits), 10 (tableau mal formé), 5 par désaccord de fournisseur (max 15). Élevée ≥ 75, moyenne ≥ 50.

**Effet mesuré des règles sur les bons documents** : les six documents « excellent » obtiennent de 79,25 à 96,48 points (plancher du test abaissé de 80 à 75 : le détail vérifiable retire jusqu'à 1 à 2 points aux documents ISO et EBIOS). Voir [AI_LAB_HUMAN_EVALUATION.md](AI_LAB_HUMAN_EVALUATION.md) pour ce qui est et n'est pas mesuré.

**Moteur 2.1.0** : double négation (« aucun accès sans MFA ») ; « non applicable » justifié par un mot entier hors de la formule ; meilleure preuve retenue plutôt que la première ; règle `section-denial` (majeure) ; règle `sweeping-legal-claim` (mineure, signalement sans effet sur la note) ; toute contradiction majeure empêche la validation (motif `contradiction`).

**Limites connues du moteur 2** : il ne juge pas la justesse du contenu ; `sweeping-legal-claim` ne repère que des tournures généralisantes et ne dit pas si elles sont fausses ; les autres erreurs réglementaires ne sont pas détectées ; `section-denial` ne couvre que des formulations explicites (« Aucun… n’est/n’a été… ») ; un document sans titre est analysé avec moins de confiance et ne peut satisfaire un bloquant.

---

## Algorithme historique (V1.6.5)

## Ce que le moteur est, et n’est pas

Le moteur est **lexical et structurel** : il applique des règles déterministes (sections, termes, indicateurs de qualité, extraction de valeurs, règles de cohérence). Il n’est pas un modèle d’IA et ne comprend pas le sens du texte. Une note d’AI Lab n’est ni une certification ISO, ni une validation juridique, ni l’avis d’un expert humain : c’est un entraînement guidé à la rédaction. Les barèmes sont des choix pédagogiques du projet, relus par aucun praticien tiers.

## Deux résultats distincts

1. **La note sur 100** : somme des points des 12 critères (poids fixes, somme exactement égale à 100, vérifiée par un test).
2. **Le statut de validation** : « validé » si la note atteint le seuil (70 par défaut, configurable par laboratoire) ET qu’aucun critère bloquant n’est insatisfait ET qu’aucun signal d’intégrité (bourrage, répétition) n’est levé. Les raisons d’un refus sont listées : `below-threshold`, `blocker`, `integrity`. Un critère bloquant non satisfait empêche la validation même au-dessus du seuil.

## Algorithme

1. **Normalisation** : fins de ligne, caractères de contrôle et de largeur nulle retirés, NFC ; texte replié (sans accent, en minuscules, apostrophes et traits d’union intérieurs en espaces) pour la recherche.
2. **Découpage** : titres → sections ; phrases, éléments de liste, lignes d’en-tête et de données de tableau → segments. Un titre de niveau 1 qui coiffe au moins deux sections est le titre du document, pas une section de portée.
3. **Segments substantiels** (garde-fou anti-bourrage). Un segment ne sert de preuve que s’il a au moins 5 mots, une densité de vocabulaire du barème d’au plus 0,5, au moins 2 mots « libres » distincts, un taux de mots vides suffisant, qu’il n’est ni une chaîne de mots-clés, ni un gabarit répété (au moins 40 % de trigrammes dupliqués), ni un doublon. Une ligne de tableau exige au moins 2 cellules remplies. Un en-tête de tableau n’est jamais une preuve.
4. **Drapeaux d’intégrité** : `stuffing` (au moins 6 segments porteurs de termes dont au moins 40 % non substantiels), `repetition`, `tooShort` (moins de 120 mots). Bourrage ou répétition donnent la raison `integrity`.
5. **Par critère** : section dédiée repérée par son titre (`headingHints`) ; éléments attendus recherchés par radicaux (un élément trouvé sous la section dédiée compte 5, ailleurs dans le document 3) ; indicateurs de qualité détectés dans la section : valeur chiffrée, rôle nommé, tableau, justification explicite, référence normative, périodicité, énumération.
6. **État** du critère, avec un plafond de la part de points :

| État | Plafond | Sens |
| --- | ---: | --- |
| `absent` | 0 % | Rien de pertinent. |
| `mentioned` | 30 % | Mentionné, insuffisant. |
| `developed` | 65 % | Développé sans justification. |
| `justified` | 100 % | Correctement justifié. |
| `contradictory` | 40 % | Contredit par une incohérence majeure. |
| `na-justified` | 100 % | Non applicable, avec justification (sous la section dédiée, au moins 10 mots). |

   Part de points = 0,6 × couverture des éléments + 0,4 × part des indicateurs de qualité, plafonnée par l’état. Une incohérence mineure applique un facteur 0,85 ; une incohérence majeure fait passer un critère développé, justifié ou mentionné à `contradictory`. Un critère bloquant sans section dédiée est plafonné à `mentioned`.
7. **Points en centièmes entiers**, seuil testé par `scoreCenti >= seuil × 100`.
8. **Cohérence** : règles du barème (ordre RTO/DMIA, RPO inférieur à l’intervalle de sauvegarde sans réplication, valeurs en conflit, affirmation et négation, références orphelines, clés dupliquées avec valeurs différentes, allégation de certification interdite dans un audit). Elles extraient des valeurs ; elles ne se limitent pas aux mots-clés.
9. **Recommandations** : structurées (type, critère, élément, qualité, règle, gain estimé), triées par gain, jamais rédigées à la place de l’apprenant.
10. **Preuves** : chaque critère conserve les extraits retenus, avec section et origine.

Même document et même barème donnent le même rapport (`ENGINE_VERSION` 1.0.0).

## Les six barèmes

Chaque barème a 12 critères (poids en points, somme 100), un seuil de 70 et une criticité par critère ; les critères bloquants sont signalés. Chaque critère porte des éléments attendus, des indicateurs de présence et de qualité, des règles de validation, des sources du catalogue et un conseil.

### pssi-writing (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Objectifs et périmètre | 10 | critical | oui | anssi-hygiene-2017, nist-csf-2-0, nis2 |
| 2 | Gouvernance et responsabilités | 10 | critical | oui | nist-csf-2-0, anssi-hygiene-2017, nis2 |
| 3 | Classification de l’information | 8 | major | non | anssi-hygiene-2017, cnil-guide-securite, rgpd |
| 4 | Gestion des identités et des accès | 9 | major | non | anssi-hygiene-2017, nist-csf-2-0, cnil-guide-securite |
| 5 | Gestion des actifs | 7 | major | non | anssi-cartographie-si, anssi-hygiene-2017, nist-csf-2-0 |
| 6 | Gestion des risques | 10 | critical | oui | anssi-hygiene-2017, nist-csf-2-0, nis2, anssi-ebios-rm |
| 7 | Sécurité des infrastructures et de l’exploitation | 8 | major | non | anssi-hygiene-2017, nist-csf-2-0, nis2 |
| 8 | Gestion des incidents de sécurité | 9 | major | non | anssi-crise-cyber, rgpd, nis2, cnil-guide-securite |
| 9 | Relations avec les prestataires | 7 | major | non | nis2, rgpd, enisa-supply-chain, cnil-guide-securite |
| 10 | Continuité et sauvegardes | 7 | major | non | anssi-sauvegarde, nist-sp800-34r1, nis2 |
| 11 | Sensibilisation et formation | 7 | standard | non | anssi-hygiene-2017, cnil-guide-securite, nis2 |
| 12 | Contrôle, conformité et amélioration continue | 8 | major | non | nist-csf-2-0, anssi-hygiene-2017, nis2 |

### pca-writing (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Périmètre et objectifs du plan | 8 | major | non | iso-22301, nist-sp800-34r1, nis2 |
| 2 | Analyse d’impact sur l’activité (BIA) | 10 | critical | oui | nist-sp800-34r1, iso-22301, anssi-crise-cyber |
| 3 | Activités critiques et priorités | 8 | major | non | nist-sp800-34r1, iso-22301 |
| 4 | Objectifs de temps de reprise (RTO) | 9 | critical | oui | nist-sp800-34r1, iso-22301 |
| 5 | Objectifs de perte de données (RPO) | 7 | major | non | nist-sp800-34r1, anssi-sauvegarde |
| 6 | Dépendances | 8 | major | non | anssi-cartographie-si, nist-sp800-34r1, enisa-supply-chain |
| 7 | Ressources de continuité | 8 | major | non | nist-sp800-34r1, iso-22301 |
| 8 | Stratégies de continuité | 9 | major | non | nist-sp800-34r1, iso-22301 |
| 9 | Organisation de crise | 9 | major | non | anssi-crise-cyber, nist-sp800-34r1 |
| 10 | Procédures de continuité | 8 | major | non | nist-sp800-34r1, anssi-crise-cyber |
| 11 | Tests et exercices | 8 | major | non | anssi-crise-cyber, nist-sp800-34r1, iso-22301 |
| 12 | Maintien en condition et amélioration | 8 | major | non | iso-22301, nist-sp800-34r1 |

### pra-writing (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Périmètre technique | 8 | major | non | nist-sp800-34r1, anssi-sauvegarde, nis2 |
| 2 | Actifs critiques | 8 | major | non | anssi-cartographie-si, nist-sp800-34r1 |
| 3 | Dépendances applicatives | 8 | major | non | anssi-cartographie-si, nist-sp800-34r1 |
| 4 | Stratégie de sauvegarde | 10 | critical | oui | anssi-sauvegarde, nist-sp800-34r1, dora |
| 5 | Protection des sauvegardes | 9 | major | non | anssi-sauvegarde, anssi-crise-cyber |
| 6 | Procédures de restauration | 9 | major | non | anssi-sauvegarde, nist-sp800-34r1 |
| 7 | Ordre de reprise | 8 | major | non | nist-sp800-34r1, anssi-crise-cyber |
| 8 | Objectifs de reprise (RTO / RPO) | 9 | critical | oui | nist-sp800-34r1, anssi-sauvegarde |
| 9 | Intégrité et validation des données restaurées | 7 | major | non | anssi-sauvegarde, nist-sp800-34r1 |
| 10 | Tests de restauration | 9 | critical | oui | anssi-sauvegarde, nist-sp800-34r1, dora |
| 11 | Retour à la normale | 7 | standard | non | nist-sp800-34r1, anssi-crise-cyber |
| 12 | Responsabilités | 8 | major | non | anssi-crise-cyber, nist-sp800-34r1 |

### iso27001-audit (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Périmètre de l’audit | 8 | critical | oui | iso-27001, iso-19011 |
| 2 | Objectifs et critères d’audit | 8 | major | non | iso-27001, iso-19011 |
| 3 | Programme et planification | 8 | major | non | iso-19011, iso-27007 |
| 4 | Preuves collectées | 10 | critical | oui | iso-19011, iso-27007 |
| 5 | Traçabilité exigence – preuve – constat | 8 | major | non | iso-19011, iso-27007 |
| 6 | Écarts identifiés | 10 | critical | oui | iso-19011, iso-27001 |
| 7 | Qualification des écarts | 9 | major | non | iso-19011, iso-27007 |
| 8 | Justification des conclusions | 8 | major | non | iso-19011, iso-27007 |
| 9 | Risques associés | 7 | major | non | iso-27001, iso-27007 |
| 10 | Recommandations et actions | 8 | major | non | iso-19011, iso-27001 |
| 11 | Structure et qualité du rapport | 8 | major | non | iso-19011, iso-27001 |
| 12 | Suivi des actions | 8 | major | non | iso-27001, iso-19011 |

### ebios-rm (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Atelier 1 – Cadrage et socle de sécurité | 9 | major | non | anssi-ebios-rm, anssi-amrae-risque-numerique |
| 2 | Événements redoutés et gravité | 10 | critical | oui | anssi-ebios-rm |
| 3 | Atelier 2 – Sources de risque et objectifs visés | 9 | major | non | anssi-ebios-rm |
| 4 | Parties prenantes de l’écosystème | 8 | major | non | anssi-ebios-rm, enisa-supply-chain |
| 5 | Atelier 3 – Scénarios stratégiques | 10 | critical | oui | anssi-ebios-rm |
| 6 | Atelier 4 – Scénarios opérationnels | 10 | major | non | anssi-ebios-rm |
| 7 | Atelier 5 – Traitement du risque et mesures | 9 | major | non | anssi-ebios-rm, anssi-hygiene-2017 |
| 8 | Risques résiduels et suivi | 7 | major | non | anssi-ebios-rm, anssi-homologation |
| 9 | Cohérence entre ateliers | 9 | critical | oui | anssi-ebios-rm |
| 10 | Échelles de gravité et de vraisemblance | 7 | standard | non | anssi-ebios-rm |
| 11 | Écarts au socle de sécurité | 6 | standard | non | anssi-ebios-rm, anssi-hygiene-2017 |
| 12 | Démarche argumentée (au-delà de la matrice) | 6 | major | non | anssi-ebios-rm, anssi-amrae-risque-numerique |

### tprm (barème 1.0.0, seuil 70)

| # | Critère | Points | Criticité | Bloquant | Sources |
|---:|---|---:|---|---|---|
| 1 | Inventaire des tiers | 9 | critical | oui | nis2, enisa-supply-chain, nist-sp800-161r1 |
| 2 | Criticité des tiers | 9 | critical | oui | nis2, enisa-supply-chain, eba-third-party |
| 3 | Classification et niveaux d’exigence | 8 | major | non | nist-sp800-161r1, enisa-supply-chain |
| 4 | Évaluation préalable | 9 | major | non | nist-sp800-161r1, enisa-supply-chain, rgpd |
| 5 | Exigences contractuelles | 9 | critical | oui | rgpd, dora, eba-third-party, nis2 |
| 6 | Gestion des accès des tiers | 8 | major | non | anssi-hygiene-2017, nist-sp800-161r1, nis2 |
| 7 | Protection des données confiées | 8 | major | non | rgpd, cnil-guide-securite, nis2 |
| 8 | Sous-traitance en cascade (quatrième partie) | 7 | major | non | rgpd, dora, enisa-supply-chain |
| 9 | Surveillance continue | 9 | major | non | nist-sp800-161r1, enisa-supply-chain, eba-third-party |
| 10 | Gestion des incidents chez les fournisseurs | 8 | major | non | nis2, dora, anssi-crise-cyber |
| 11 | Réversibilité et plan de sortie | 8 | major | non | dora, eba-third-party, enisa-supply-chain |
| 12 | Fin de la relation | 8 | standard | non | rgpd, dora, eba-third-party |

Règles de cohérence par laboratoire : PSSI (longueur de mot de passe contradictoire, MFA affirmée et niée, analyse de risques niée, périodicité de revue contradictoire) ; PCA (RTO supérieur à la DMIA, RTO dupliqué en conflit, RPO incompatible avec les sauvegardes, site de repli nié) ; PRA (RPO et sauvegardes, RTO dupliqué, copie hors ligne niée, tests de restauration contradictoires) ; audit ISO (allégation de certification, zéro écart avec écarts listés, constat non défini) ; EBIOS RM (références orphelines SR, ER, SS, SO, gravité en conflit) ; TPRM (criticité en conflit, tiers critique sans évaluation, délai de notification en conflit).

## Limites

- Le moteur ne vérifie pas la vérité technique ou juridique : il repère des éléments, des justifications, des chiffres et des contradictions détectables par règles.
- Un document peut être bien écrit et mal noté si l’apprenant emploie un vocabulaire éloigné des radicaux du barème ; un texte fluide mais creux, écrit pour viser les indicateurs (chiffres, rôles, justifications plausibles), peut obtenir une note correcte. Les garde-fous (segments substantiels, gabarits répétés) arrêtent le bourrage simple, pas toute fraude.
- Les contradictions ne sont détectées que pour les règles écrites dans le barème.
- Les barèmes (poids, éléments, seuils) sont des choix du projet fondés sur les références du catalogue ; aucun praticien tiers ne les a relus. Quatre références ISO n’ont pas pu être lues à la source ([AI_LAB_REFERENCE_CATALOG.md](AI_LAB_REFERENCE_CATALOG.md)).
- Les textes sont évalués en français ou en anglais (radicaux des deux langues) ; les autres langues ne sont pas prises en charge.
- L’interface sémantique est prévue mais aucun fournisseur n’existe.
