# AI Lab — tests

## Documents de test

27 documents fictifs dans `src/core/ai-lab/__fixtures__/` : quatre par laboratoire (excellent, correct mais incomplet, insuffisant, erreurs et contradictions) soit 24, plus trois versions anglaises de documents excellents (PSSI, PRA, TPRM). Les sociétés, personnes et chiffres sont inventés.

Résultats du moteur (version 1.0.0 des barèmes ; seuil 70) :

| Laboratoire | Document | Note | Statut | Raisons | Bloquants non satisfaits |
|---|---|---:|---|---|---|
| pssi-writing | contradictory | 51.98 | not-validated | below-threshold, blocker | risk |
| pssi-writing | en-excellent | 89.31 | validated | — | — |
| pssi-writing | excellent | 96.73 | validated | — | — |
| pssi-writing | incomplete | 40.39 | not-validated | below-threshold | — |
| pssi-writing | insufficient | 0.54 | not-validated | below-threshold, blocker | scope, governance, risk |
| pca-writing | contradictory | 36.36 | not-validated | below-threshold, blocker | bia, rto |
| pca-writing | excellent | 89.91 | validated | — | — |
| pca-writing | incomplete | 44.77 | not-validated | below-threshold, blocker | bia, rto |
| pca-writing | insufficient | 1.79 | not-validated | below-threshold, blocker | bia, rto |
| pra-writing | contradictory | 31.66 | not-validated | below-threshold, blocker | backup, rto-rpo, restore-tests |
| pra-writing | en-excellent | 88.00 | validated | — | — |
| pra-writing | excellent | 92.33 | validated | — | — |
| pra-writing | incomplete | 50.25 | not-validated | below-threshold, blocker | restore-tests |
| pra-writing | insufficient | 7.83 | not-validated | below-threshold, blocker | backup, rto-rpo, restore-tests |
| iso27001-audit | contradictory | 40.62 | not-validated | below-threshold, blocker | gaps |
| iso27001-audit | excellent | 81.65 | validated | — | — |
| iso27001-audit | incomplete | 45.58 | not-validated | below-threshold, blocker | evidence |
| iso27001-audit | insufficient | 0.00 | not-validated | below-threshold, blocker | scope, evidence, gaps |
| ebios-rm | contradictory | 27.03 | not-validated | below-threshold, blocker | feared-events, strategic, coherence |
| ebios-rm | excellent | 84.80 | validated | — | — |
| ebios-rm | incomplete | 48.76 | not-validated | below-threshold, blocker | strategic, coherence |
| ebios-rm | insufficient | 0.90 | not-validated | below-threshold, blocker | feared-events, strategic, coherence |
| tprm | contradictory | 22.42 | not-validated | below-threshold, blocker | inventory, criticality, contract |
| tprm | en-excellent | 89.09 | validated | — | — |
| tprm | excellent | 91.73 | validated | — | — |
| tprm | incomplete | 51.37 | not-validated | below-threshold | — |
| tprm | insufficient | 0.00 | not-validated | below-threshold, blocker | inventory, criticality, contract |

Lecture : les documents excellents sont validés (81,65 à 96,73) ; les documents incomplets restent entre 35 et 69 ; les documents insuffisants sont sous 8 ; les documents contradictoires ne sont jamais validés. Ces notes décrivent le comportement du moteur sur des documents écrits pour le tester : elles ne mesurent pas la valeur pédagogique des barèmes.

## Suites

| Suite | Fichier | Ce qu’elle prouve |
| --- | --- | --- |
| Moteur | `src/core/ai-lab/engine.test.ts` (107 tests) | Extraction et import ; structure des barèmes (12 critères, 100 points, seuil 70, au moins un bloquant) ; les 27 documents ; reproductibilité (y compris CRLF) ; seuil de 70 et bloquants ; états des critères, « non applicable » justifié ; incohérences ; anti-bourrage ; fournisseur sémantique (citation inventée rejetée) ; rapport et comparaison. |
| Stockage | `src/lib/aiLab.test.ts` | Brouillon, soumission, resoumission, transitions de statut, plafond d’historique, suppression, export et import (formats 1, 2 et 3, conservation des documents), enregistrements falsifiés. |
| Données | `src/data/ai-lab/ailab-data.test.ts` | 20 références uniques et structurées ; statuts honnêtes (aucune source ISO « vérifiée ») ; sources des barèmes existantes ; parité FR/EN et absence de français dans les textes anglais ; absence d’API réseau ; aucune adresse électronique dans les fixtures. |
| Messages | `src/i18n/i18n.test.ts` | Parité des clés FR/EN et absence de mots français courants en anglais (couvre `ail.*`). |
| Stockage v2 | `src/lib/storage-v2.test.ts` | Version de base, format de sauvegarde, liste des magasins. |
| e2e | `tests/e2e/ailab.spec.ts` (`@ailab`) | Navigation et menus existants intacts ; rédaction, enregistrement automatique, soumission, bloquants, resoumission, historique et comparaison, export, suppression ; document bourré de mots-clés non validé ; import refusé ou neutralisé ; 20 références ; carte du tableau de bord ; anglais sans français résiduel ; axe WCAG 2.2 AA en thèmes sombre et clair ; mobile sans défilement horizontal ; aucune requête externe. |

## Anti-bourrage

Pour chaque laboratoire, quatre variantes de document bourré des mots-clés du barème (liste de mots, texte rembourré, répétition, paragraphe unique) sont évaluées : aucune n’est validée. Le test garantit ce comportement pour ces variantes ; il ne prétend pas que toute fraude est détectée (voir les limites de [AI_LAB_SCORING.md](AI_LAB_SCORING.md)).

## Commandes

```powershell
npx vitest run src/core/ai-lab src/lib/aiLab.test.ts src/data/ai-lab
npm run build
npx playwright test tests/e2e/ailab.spec.ts --project=chromium
```
