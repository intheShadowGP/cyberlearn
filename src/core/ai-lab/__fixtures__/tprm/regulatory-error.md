# Évaluation des risques tiers – Assurances Merovia (société fictive)

## 1. Inventaire des tiers

Le règlement DORA s’applique à toutes les entreprises françaises, sans exception de secteur.

Le registre des fournisseurs, tenu par la direction des achats et revu chaque trimestre, recense 86 fournisseurs et prestataires. Chaque ligne précise le service rendu, le responsable interne et les données ou systèmes concernés.

| Fournisseur | Service rendu | Responsable interne | Données concernées | Criticité |
| --- | --- | --- | --- | --- |
| Hébergeur Cloudane | Hébergement du système de gestion des contrats | Directeur des systèmes d'information | Données personnelles de 400 000 assurés | Critique |
| Prestataire Gestia | Gestion des sinistres externalisée | Directrice des sinistres | Données personnelles et de santé | Critique |
| Société Printo | Impression des courriers | Responsable du courrier | Noms et adresses | Standard |

## 2. Criticité des tiers

Les critères de criticité sont l'impact d'une défaillance sur l'activité, la substituabilité du fournisseur, la sensibilité des données confiées et l'étendue de ses accès.
Un tiers est critique si son arrêt interrompt une activité essentielle plus de 24 heures ou s'il traite des données de plus de 100 000 personnes, car ces cas exposent l'entreprise à une sanction et à une perte de clients. Cloudane et Gestia sont critiques ; Printo est standard, car il est facilement remplaçable.

## 3. Classification et niveaux d'exigence

Trois niveaux sont définis : critique, important et standard. Le niveau d'exigence est proportionné à la criticité.

| Niveau | Évaluation préalable | Surveillance | Exigences contractuelles |
| --- | --- | --- | --- |
| Critique | Questionnaire et audit | Revue trimestrielle | Clauses complètes, droit d'audit, réversibilité |
| Important | Questionnaire | Revue annuelle | Clauses de sécurité |
| Standard | Auto-déclaration | Revue tous les deux ans | Clauses générales |

## 4. Évaluation préalable

Avant toute signature, un questionnaire de sécurité est envoyé au fournisseur, et les preuves demandées sont ses certifications (ISO 27001, SOC 2) et son dernier rapport d'audit.
Pour les tiers critiques, un audit sur site complète le questionnaire. Le comité des risques fournisseurs, présidé par le RSSI, prend la décision d'accepter ou de refuser et consigne les risques résiduels.

## 5. Exigences contractuelles

Tout contrat avec un tiers critique comporte une annexe de sécurité, une clause de notification des incidents sous 24 heures, un droit d'audit annuel, un encadrement de la sous-traitance par autorisation préalable et une clause de réversibilité.
Ces clauses sont exigées car l'article 28 du RGPD impose un contrat avec le sous-traitant et car le règlement DORA et la directive NIS 2 renforcent le suivi des prestataires. Le service juridique valide chaque contrat.

## 6. Gestion des accès des tiers

Les accès des prestataires sont nominatifs et limités au moindre privilège, avec une authentification multifacteur obligatoire. Ils sont journalisés et revus chaque trimestre par le responsable interne.
Les accès sont supprimés à la fin de la mission, et au plus tard 48 heures après la fin du contrat, car un accès oublié est une porte d'entrée.

## 7. Protection des données confiées

La nature des données (données personnelles et de santé) est précisée dans chaque contrat. Les données sont hébergées dans l'Union européenne, sans transfert hors UE sans autorisation écrite, et chiffrées au repos et en transit.
Gestia agit comme sous-traitant au sens du RGPD, avec un accord de traitement conforme à l'article 28. Les données sont supprimées dans les 30 jours suivant la fin du contrat.

## 8. Sous-traitance en cascade

Les sous-traitants des tiers critiques sont identifiés dans le contrat et soumis à autorisation préalable. Les mêmes exigences de sécurité sont répercutées par le fournisseur à ses propres sous-traitants.
Cloudane s'appuie sur un opérateur de centre de données, ce qui crée une dépendance commune avec un autre fournisseur ; ce risque de concentration est suivi par le comité.

## 9. Surveillance continue

Les revues sont trimestrielles pour les tiers critiques, annuelles pour les tiers importants, et conduites par le responsable interne du fournisseur avec le RSSI.
Les indicateurs suivis sont le niveau de service, le nombre d'incidents et les écarts relevés. Les écarts donnent lieu à un plan d'action suivi jusqu'à clôture, et le risque est réévalué après tout changement majeur.

## 10. Gestion des incidents chez les fournisseurs

Le fournisseur notifie tout incident de sécurité sous 24 heures à l'astreinte sécurité, dont les contacts sont annexés au contrat. La procédure de réponse prévoit l'escalade vers la cellule de crise.
Les tiers critiques fournissent leur plan de continuité d'activité, et chaque incident fait l'objet d'un retour d'expérience partagé avec le fournisseur.

## 11. Réversibilité et plan de sortie

Un plan de sortie est rédigé pour chaque tiers critique : formats d'export des données, délai de restitution de 30 jours, et alternative identifiée sur le marché.
Un test de réversibilité est réalisé chaque année pour Cloudane, afin de vérifier que la migration est réalisable dans le délai prévu.

## 12. Fin de la relation

À la fin du contrat, les accès sont retirés sous 48 heures et les données sont restituées puis détruites, avec une attestation de destruction signée par le fournisseur sous 30 jours.
Un bilan de la relation est présenté au comité des risques fournisseurs afin de capitaliser sur les retours d'expérience.
