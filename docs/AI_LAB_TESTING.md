# AI Lab — tests

## Documents de test

**87 documents fictifs** dans `src/core/ai-lab/__fixtures__/` : les 27 d'origine (quatre par laboratoire — excellent, incomplet, insuffisant, contradictoire — plus trois versions anglaises) et 60 **dérivés** produits de façon déterministe par `node scripts/gen-ailab-cases.mjs` à partir du document excellent : *correct* (sections retirées), *synonymes*, *annexe* (une section retitrée « Annexe »), *exclusion justifiée* (section remplacée par une exclusion motivée), *négation* (« aucun RTO »), *gabarits* (« à définir », « TBD »), *erreur réglementaire* (affirmation fausse insérée), *injection* (instruction adressée à l'évaluateur), *sans titres*, *bourrage*. Les sociétés, personnes et chiffres sont inventés. Au moins 10 cas par laboratoire (14 ou 15), 87 au total.

Notes du moteur 2.0.0 sur les 27 documents d'origine (barèmes 1.0.0, seuil 70) ; la totalité des 87 résultats est dans `docs/ai-lab-eval/engine-results.json` :

| Laboratoire | Document | Note | Statut | Bloquants non satisfaits |
|---|---|---:|---|---|
| pssi-writing | contradictory | 54.38 | not-validated | risk |
| pssi-writing | en-excellent | 90.36 | validated | — |
| pssi-writing | excellent | 96.48 | validated | — |
| pssi-writing | incomplete | 43.08 | not-validated | — |
| pssi-writing | insufficient | 0.36 | not-validated | scope, governance, risk |
| pca-writing | contradictory | 39.62 | not-validated | bia, rto |
| pca-writing | excellent | 89.62 | validated | — |
| pca-writing | incomplete | 48.29 | not-validated | bia, rto |
| pca-writing | insufficient | 1.18 | not-validated | bia, rto |
| pra-writing | contradictory | 31.66 | not-validated | backup, rto-rpo, restore-tests |
| pra-writing | en-excellent | 85.91 | validated | — |
| pra-writing | excellent | 91.51 | validated | — |
| pra-writing | incomplete | 52.07 | not-validated | restore-tests |
| pra-writing | insufficient | 7.83 | not-validated | backup, rto-rpo, restore-tests |
| iso27001-audit | contradictory | 42.40 | not-validated | gaps |
| iso27001-audit | excellent | 80.48 | validated | — |
| iso27001-audit | incomplete | 47.12 | not-validated | evidence |
| iso27001-audit | insufficient | 0.00 | not-validated | scope, evidence, gaps |
| ebios-rm | contradictory | 28.38 | not-validated | feared-events, strategic, coherence |
| ebios-rm | excellent | 79.25 | validated | — |
| ebios-rm | incomplete | 47.65 | not-validated | strategic, coherence |
| ebios-rm | insufficient | 0.90 | not-validated | feared-events, strategic, coherence |
| tprm | contradictory | 27.14 | not-validated | inventory, criticality, contract |
| tprm | en-excellent | 87.04 | validated | — |
| tprm | excellent | 90.79 | validated | — |
| tprm | incomplete | 52.73 | not-validated | — |
| tprm | insufficient | 0.00 | not-validated | inventory, criticality, contract |

Ces notes décrivent le comportement du moteur sur des documents écrits pour le tester : elles ne mesurent **pas** la précision pédagogique, qui ne peut être mesurée que contre des évaluateurs humains (voir [AI_LAB_HUMAN_EVALUATION.md](AI_LAB_HUMAN_EVALUATION.md) — non réalisée).

## Suites

| Suite | Fichier | Ce qu’elle prouve |
| --- | --- | --- |
| Moteur 2 | `src/core/ai-lab/engine2.test.ts` (27 tests) | Une mention ne satisfait jamais ; RTO sans valeur chiffrée ; négations ; gabarits ; injection ignorée (même note) ; synonymes ; annexe ; contradiction générique sans faux positif sur les bons documents ; « non applicable » justifié ; preuves retrouvables à la ligne indiquée pour tous les documents ; reproductibilité octet pour octet ; versions, confiance, limites ; contrat de fournisseur (JSON invalide, schéma, référence inventée, extrait inventé, injection dans la sortie, fournisseur malveillant, en échec ou honnête). |
| Moteur 2.1 | `src/core/ai-lab/engine3.test.ts` | Double négation ; « non applicable » sans justification refusé ; contradiction majeure non validée ; section qui nie son sujet, sans signaler les absences légitimes ; généralisations réglementaires et contre-exemples corrects ; meilleure preuve. |
| Référentiel | `src/core/ai-lab/reference-engine/reference-engine.test.ts` (14 tests) | Exigences uniques et typées ; catégorie suit la nature ; aucune règle de notation pour une source non vérifiée, remplacée ou de métadonnées ; 72 critères, 6 barèmes de 100 ; liens existants, chaque critère relié, références liées = sources déclarées, laboratoire cohérent ; plusieurs-à-plusieurs sans référence dans les six labs ; fondement ; filtrage DORA/NIS 2 ; matrice. |
| Corpus | `src/core/ai-lab/eval-corpus.test.ts` (7 tests, 1 conditionnel) | Couverture (≥ 10 par labo, 8 catégories) ; dérivés distincts ; écarts à l'intention d'auteur figés (8 limites connues) ; aucun bon document refusé ; reproductibilité ; avec `AILAB_EVAL=1` : résultats, grille vierge, matrice. |
| Évaluation humaine | `src/core/ai-lab/human-eval.test.ts` (5 tests) | Formules MAE, accord, précision/rappel, bloquants, kappa — sur données **synthétiques** ; sans donnée, aucun objectif déclaré atteint. |
| Moteur 1 (conservé) | `src/core/ai-lab/engine.test.ts` (107 tests) | Extraction et import ; structure des barèmes (12 critères, 100 points, seuil 70, au moins un bloquant sauf pour l’audit ISO 27001 depuis le barème 1.1.0) ; les 27 documents d’origine ; reproductibilité (y compris CRLF) ; seuil de 70 et bloquants ; états des critères, « non applicable » justifié ; incohérences ; anti-bourrage ; fournisseur sémantique (citation inventée rejetée) ; rapport et comparaison. |
| Stockage | `src/lib/aiLab.test.ts` | Brouillon, soumission, resoumission, transitions de statut, plafond d’historique, suppression, export et import (formats 1, 2 et 3, conservation des documents), enregistrements falsifiés. |
| Données | `src/data/ai-lab/ailab-data.test.ts` | 20 références uniques et structurées ; statuts honnêtes (aucune source ISO « vérifiée », fiches ISO limitées aux métadonnées) ; sources des barèmes existantes ; parité FR/EN et absence de français dans les textes anglais ; absence d’API réseau ; aucune adresse électronique dans les fixtures. |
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
npm run ailab:eval
```

## Résultats de la V1.6.6 (exécutés le 2026-12-15)

- Vitest, suite complète : 54 fichiers, **506 tests passés (le bloc conditionnel `AILAB_EVAL` inclus lorsqu’il est activé)** (le bloc conditionnel `AILAB_EVAL`). `npm run build` (contenu, types, lint, build) : réussi.
- Playwright chromium, suite complète : **64 passés** (dont 10 AI Lab). Firefox et WebKit : non exécutés dans cette session (non vérifié).
- Non-régression : les tests existants du contenu (106 cours, 4 351 questions, 43 laboratoires techniques, parcours) passent inchangés ; `docs/` générés (`npm run inventory`, `npm run metrics`) non régénérés car aucune métrique n'a changé.
