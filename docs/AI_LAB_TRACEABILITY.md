# AI Lab — traçabilité référence → exigence → critère → preuve → règle

La matrice complète (72 lignes de critères, générée) est dans [docs/ai-lab-eval/traceability-matrix.md](ai-lab-eval/traceability-matrix.md) ; elle se régénère par `npm run ailab:eval` à partir des données et ne se modifie pas à la main.

## Modèle

| Objet | Où | Contenu |
| --- | --- | --- |
| Référence | `src/data/ai-lab/references/ref-*.ts` | Titre, émetteur, URL, publication, version, date de vérification, statut, juridiction, domaine, laboratoires, nature, autorité, exigences, limites, ce qui a été lu. |
| Exigence | `reference-engine/` (construite depuis les fiches) | `idRéférence#n`, formulation originale (synthèse), localisation précise, catégorie, périmètre (labs, juridiction, condition d'application), autorité, statut, critères concernés, règle d'évaluation. |
| Lien | `references/links.ts` | Critère → exigences (plusieurs-à-plusieurs). Aucune référence n'est forcée dans tous les labs (test). |
| Critère | `rubrics/*.ts` | Éléments attendus (= preuve attendue), minimums, qualité, poids, bloquant. |
| Règle de notation | `engine.ts` + `scoring.ts` | États, plafonds, poids ; voir [AI_LAB_SCORING.md](AI_LAB_SCORING.md). |

**Catégories** (jamais confondues) : obligation légale ; exigence normative ; recommandation officielle ; bonne pratique ; élément pédagogique facultatif (méthode). La catégorie suit la nature de la source ; une recommandation n'est jamais présentée comme une obligation (test).

**Règle d'une exigence** : `context-dependent` (obligation ou norme, applicable selon le contexte déclaré : DORA et ABE pour une entité financière, NIS 2 pour une entité NIS 2) ; `indicative` (recommandation ou bonne pratique) ; `none` (source ni vérifiée ni partiellement vérifiée, ou fiche de métadonnées) → **aucune pénalité**.

**Fondement d'un critère** : *vérifié* (au moins une exigence exploitable d'une source vérifiée), *partiel* (sources partiellement relues seulement), *pédagogique* (aucune exigence exploitable de source relue). Il est affiché dans le rapport ; un critère pédagogique n'est jamais présenté comme une exigence de norme.

## État des 72 critères (relevé du 2026-12-15)

- 60 critères (PSSI, PCA, PRA, EBIOS RM, TPRM) : au moins une exigence exploitable d’une source vérifiée ou partielle ; 57 ont un fondement « vérifié », 3 « partiel » (voir la matrice, colonne *Fondement*).
- **12 critères du barème d’audit interne ISO 27001 : fondement « pédagogique »**. Ils reposent sur des principes d’audit génériques (preuve, écart, qualification, traçabilité), pas sur des clauses lues : les quatre normes ISO ne sont lues que par leurs métadonnées d’édition. **Décision du propriétaire du produit (V1.6.6) : les trois critères qui étaient bloquants (périmètre, preuves, écarts) ne le sont plus** ; barème ISO passé en 1.1.0, pondérations inchangées, seuil 70 inchangé. Un test interdit désormais tout bloquant sans fondement vérifié ou partiel. Conséquence mesurée : le document « aucune preuve collectée » (`iso/negated`) obtient 75 et est validé (limite connue).
- Critères « non vérifiables à la source » : les 12 ci-dessus. Les critères portant sur DORA/NIS 2/RGPD s'appuient sur des textes partiellement relus (articles cités uniquement).

## Limites

Cette matrice établit un lien documenté, pas une preuve de conformité du barème à la source : l'adéquation des pondérations et des attentes reste à valider par des experts (voir [AI_LAB_HUMAN_EVALUATION.md](AI_LAB_HUMAN_EVALUATION.md)). Les pondérations (100 points par barème) n'ont pas été modifiées en V1.6.6 faute de justification mesurée.
