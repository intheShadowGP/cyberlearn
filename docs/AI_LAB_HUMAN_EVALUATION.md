# AI Lab — évaluation comparative humaine

## État : NON RÉALISÉE

**Aucun évaluateur humain n'a noté les documents du corpus.** Il n'existe donc aucune mesure de précision pédagogique du moteur : ni écart absolu moyen, ni taux d'accord, ni précision/rappel par rapport à des humains. Les objectifs ci-dessous (MAE ≤ 10/100, accord ≥ 85 %, aucun bloquant validé sans preuve suffisante, réduction mesurée des faux positifs, reproductibilité complète) sont des **cibles à mesurer, non des résultats**. Seule la reproductibilité est établie (tests : deux évaluations du corpus donnent des rapports identiques octet pour octet). Le taux de réussite des tests unitaires n'est pas une mesure de précision pédagogique.

## Ce qui est livré

- **Corpus** : 87 documents fictifs, au moins 10 par laboratoire (14 ou 15), couvrant les huit catégories demandées — excellents, corrects, incomplets, contradictoires, synonymes et formulations alternatives, tableaux et annexes, exigences non applicables justifiées (exclusions motivées), erreurs réglementaires — plus des cas de robustesse (gabarits, négations, bourrage, injection, sans titres). Voir [AI_LAB_TESTING.md](AI_LAB_TESTING.md).
- **Grille humaine vierge** : `docs/ai-lab-eval/human-grading-template.csv` (1 044 lignes : un cas × un critère ; satisfait oui/non, points, contradiction, commentaire, évaluateur). Elle ne contient **aucune sortie du moteur** (évaluation en aveugle) et aucune valeur pré-remplie.
- **Métriques** (`src/core/ai-lab/human-eval.ts`) : écart absolu moyen sur la note ; accord par critère sur « satisfait / non satisfait » ; précision et rappel du moteur sur l'état « satisfait » ; faux positifs et faux négatifs ; accord sur les critères bloquants et nombre de bloquants jugés satisfaits par le moteur mais pas par l'humain ; précision/rappel de détection des contradictions ; pertinence des extraits cités ; cohérence des recommandations ; accord sur le verdict global ; kappa de Cohen entre deux évaluateurs. Testées sur données **synthétiques** (arithmétique uniquement).
- **Sorties du moteur** : `docs/ai-lab-eval/engine-results.json` (87 cas, reproductible).

## Protocole à suivre

1. Au moins deux évaluateurs indépendants, compétents en GRC, qui ne voient pas `engine-results.json`.
2. Chacun lit les documents (`src/core/ai-lab/__fixtures__/<labo>/<cas>.md`) et renseigne la grille : par critère, satisfait ou non selon la description du barème (`docs/AI_LAB_SCORING.md`), points, contradictions.
3. Résolution des désaccords et calcul du kappa ; produire `docs/ai-lab-eval/human-grades.json` (tableau de `HumanGrade`, voir `human-eval.ts`).
4. Lancer `npm run ailab:eval` : le test écrit `docs/ai-lab-eval/human-metrics.json`. Les objectifs ne sont déclarés atteints que si ce fichier le montre.
5. Documenter les écarts, ajuster les barèmes ou règles, rejouer (sans ajuster le moteur sur les documents qui servent à mesurer : prévoir un lot de test séparé).

## Ce qui est mesuré sans humain (garde-fou, pas une précision)

Le **contrôle d'intention d'auteur** compare le verdict du moteur à ce que le rédacteur voulait fabriquer (`eval-cases.ts`). Ce n'est pas une évaluation humaine indépendante, et **les règles de la V1.6.6 (négation, gabarits, annexes) ont été conçues en regardant ce corpus** : le résultat ci-dessous n'est pas une mesure sur données inédites.

| Moteur | Faux positifs vs intention (validé alors que non voulu) | Faux négatifs vs intention (refusé alors que voulu validé) |
| --- | ---: | ---: |
| V1.6.5 (main, 742b81f) | 9 (négations ×4, erreurs réglementaires ×5) | 2 (annexes PCA et PRA) |
| V1.6.6 (moteur 2.0.0) | 8 (erreurs réglementaires ×5, négations PRA, TPRM et ISO) | 0 |
| Moteur 2.1.0 | 0 (le corpus a servi à la mise au point : ce chiffre ne mesure pas la précision) | 0 |

Détail dans `docs/ai-lab-eval/baseline-v1.6.5-comparison.json` (moteur 1 exécuté sur les mêmes 87 documents, hors dépôt, avant la décision sur les bloquants ISO : le chiffre V1.6.6 du tableau inclut cette décision, `iso/negated` y est ajouté). Les 8 écarts restants sont figés par un test (`KNOWN_LIMITS`) : les erreurs réglementaires insérées (un texte qui prête au RGPD, à NIS 2 ou à DORA une obligation fausse) ne sont pas détectées, sauf la revendication de certification dans l'audit ISO ; trois documents niant une section non liée à un élément nommé du barème restent validés.

## Faux positifs et faux négatifs connus (non humains)

- Faux négatif métier : erreurs réglementaires non détectées (5 laboratoires sur 6).
- Faux positif possible : « annexe » reconnue comme section dédiée seulement si elle couvre au moins max(2, éléments minimaux) éléments ; en dessous, un bon document peut perdre le bloquant.
- Un document sans titre ne peut pas satisfaire un bloquant, même s'il est bon.
- Les 12 critères du labo ISO n'ont aucun fondement exploitable vérifié (leur pertinence n'est pas démontrée par la source) ; depuis la décision V1.6.6 aucun n'est bloquant, d'où `iso/negated` validé (75) alors que sa section de preuves dit « aucune preuve collectée ».
