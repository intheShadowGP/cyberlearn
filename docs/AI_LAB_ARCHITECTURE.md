# AI Lab — architecture

AI Lab est une section de rédaction et d’évaluation de livrables GRC (gouvernance, risques, conformité). L’apprenant écrit le document ; un moteur de règles local l’évalue critère par critère. Il n’y a ni chatbot, ni API externe, ni clé, ni modèle d’IA : depuis la V1.6.6 (moteur 2.0.0) le moteur est une **analyse contextuelle déterministe** (règles explicites sur la phrase, son détail, la structure et le contexte), suivie d’une notation séparée (voir [AI_LAB_SCORING.md](AI_LAB_SCORING.md)). Ce n’est **pas** une compréhension sémantique.

## Vue d’ensemble

```
src/core/ai-lab/        moteur pur (aucun React, DOM ni IndexedDB)
src/data/ai-lab/        données : 6 barèmes, 20 références, 6 laboratoires, identifiants
src/lib/aiLab*.ts       stockage local (IndexedDB) et validation des enregistrements
src/components/ai-lab/  éditeur, aperçu, rapport, historique, export
src/pages/AiLab*.tsx    pages /ai-lab, /ai-lab/:id, /ai-lab/references
src/i18n/{fr,en}/ailab.ts  messages de l’interface (clés ail.*)
```

### Moteur (`src/core/ai-lab/`)

| Fichier | Rôle |
| --- | --- |
| `types.ts` | Types du barème, du document analysé, du rapport et de l’interface de fournisseur sémantique. |
| `normalize.ts` | Normalisation (fins de ligne, caractères de contrôle et de largeur nulle, NFC), repli des accents, radicaux, correspondance de termes. |
| `extract.ts` | Découpage en sections, phrases, éléments de liste, lignes de tableau ; import d’un fichier (extension, taille, UTF-8, octets nuls) ; neutralisation du contenu actif. |
| `signals.ts` | Détecteurs d’indicateurs de qualité : valeur chiffrée, rôle, justification, référence, périodicité. |
| `evidence.ts` | Segments « substantiels » (garde-fou contre le bourrage de mots-clés). |
| `consistency.ts` | Règles de cohérence pilotées par les données du barème. |
| `engine.ts` | Analyse (preuves, états proposés), cohérence, confiance, éléments non analysables, recommandations. Version 2.0.0. |
| `scoring.ts` | Notation déterministe séparée de l'analyse : plafonds par état, poids des éléments, pénalités, motifs de perte. |
| `semantic.ts` | Règles contextuelles : négation, gabarits « à définir », instructions injectées, détail vérifiable, valeurs chiffrées exigées, contexte déclaré (entité financière, NIS 2). |
| `synonyms.ts` | Groupes de formulations équivalentes (FR/EN) étendant les termes attendus. |
| `semantic-contract.ts` | Validation de la sortie d'un fournisseur sémantique (JSON, schéma, extraits retrouvables, références connues, injection). |
| `reference-engine/` | Moteur de référentiel : exigences typées, liens critères ↔ exigences, filtrage par contexte, fondement des critères, matrice de traçabilité. |
| `human-eval.ts`, `eval-cases.ts` | Métriques de comparaison à des évaluations humaines et corpus de cas (87 documents fictifs). |
| `report.ts` | Comparaison de deux rapports, formatage des points. |
| `client.ts` | Surface utilisée par l’interface (import, limites, comptage de mots). |

Le moteur est déterministe : mêmes texte et barème, même rapport, octet pour octet (testé, y compris avec des fins de ligne CRLF). Le rapport est neutre vis-à-vis de la langue : il ne contient que des identifiants et des extraits du document. Les libellés viennent du barème et sont rendus en français ou en anglais par l’interface.

### Pipeline (moteur 2.0.0)

```
Document → extraction (sections, phrases, tableaux, n° de ligne)
        → exclusion des segments non probants (bourrage, doublons, gabarits, injections)
        → ANALYSE par critère : éléments affirmés (jamais niés), détail vérifiable, section dédiée (titre ou annexe),
          valeurs chiffrées exigées, « non applicable » justifié → état PROPOSÉ
        → COHÉRENCE : règles du barème + contradiction générique « nié dans sa section, affirmé ailleurs »
        → NOTATION (scoring.ts) : applique les poids du barème à l'état et aux mesures
        → RAPPORT : note, statut, états, preuves localisées, motifs de perte, confiance, limites, versions
```

États de preuve : absent, mentionné, partiel, développé, justifié, contradictoire, non applicable justifié. Seuls développé, justifié et non applicable justifié **satisfont** un critère ; une mention ne le satisfait jamais.

### Moteur de référentiel (`reference-engine/`)

Indépendant de l'interface. Il charge les 20 fiches, en tire des **exigences** (`idRéférence#n`) typées — obligation légale, exigence normative, recommandation officielle, bonne pratique, élément pédagogique facultatif — avec périmètre, autorité, statut de vérification, critères concernés et règle (`context-dependent`, `indicative`, `none`). Les liens critère ↔ exigences sont explicites (`src/data/ai-lab/references/links.ts`), plusieurs-à-plusieurs, sans forcer une référence dans tous les labs. Une exigence dont la source n'est ni vérifiée ni partiellement vérifiée, ou qui n'est qu'une fiche de métadonnées, a la règle `none` : aucune pénalité. Détail : [AI_LAB_TRACEABILITY.md](AI_LAB_TRACEABILITY.md).

### Fournisseur sémantique (interface seulement, aucun branché)

Deux interfaces existent. `EvidenceProvider.propose()` (V1.6.5) propose des extraits. `SemanticProvider.analyze()` (V1.6.6) renvoie une sortie structurée (critère, état proposé, extraits, justification, incertitude, contradictions, éléments manquants, références). Le document est transmis comme une **donnée non fiable**. `semantic-contract.ts` valide : JSON invalide, schéma, critère ou élément inconnu, référence absente du catalogue (sortie entière rejetée), extrait introuvable mot pour mot dans un segment substantiel (écarté), affirmation « développé » sans extrait retrouvé (état ignoré), instruction dans le texte libre (texte vidé). Un fournisseur qui lève une exception est compté (`provider-error`). L'état et les points restent calculés par le moteur ; un désaccord de deux niveaux ou plus avec l'état calculé est noté (`providerNotes`) et réduit la confiance, sans effet sur la note. Aucune API payante, aucun appel réseau.

### Données (`src/data/ai-lab/`)

- `rubrics/` : un fichier par laboratoire (`pssi`, `pca`, `pra`, `iso-audit`, `ebios-rm`, `tprm`), écrit avec un petit langage de description (`dsl.ts`).
- `references/` : 20 fiches structurées, `types.ts` (nature, niveau d’autorité, statut de vérification), `links.ts` (liens critères ↔ exigences, surcharges d'applicabilité, version du référentiel). Voir [AI_LAB_REFERENCE_CATALOG.md](AI_LAB_REFERENCE_CATALOG.md).
- `labs/` : mission, contexte d’entreprise fictive, objectif, consignes et informations de mission des six laboratoires, en français et en anglais. Jamais le livrable.
- `ids.ts` : identifiants des laboratoires (léger, pour le tableau de bord).

### Stockage (`src/lib/`)

Un magasin IndexedDB `aiLab` (schéma v3, clé `labId`) : un enregistrement par laboratoire avec le brouillon, ses horodatages et les soumissions (8 au maximum, les validées sont conservées en priorité). Chaque soumission garde le texte et le rapport complet. Les statuts de progression sont dérivés (`statusOf`) : non commencé, en cours, soumis, à améliorer, validé (acquis conservé).

La sauvegarde JSON passe au format 3 (`aiLab` optionnel). Les formats 1, 2 et 3 sont acceptés à l’import ; un import sans champ `aiLab` ne supprime pas les documents existants de l’apprenant. Les enregistrements importés sont revalidés (structure des rapports, bornes de longueur).

### Interface

- Navigation : lien « AI Lab » dans l’en-tête, sans modifier les menus Formation et Profil.
- `/ai-lab` : six cartes (statut, meilleure note), notes sur la méthode et la confidentialité, suppression de tous les documents.
- `/ai-lab/:id` : onglets Mission, Éditeur, Rapport, Historique. L’éditeur reste monté pour conserver le texte et l’enregistrement automatique.
- `/ai-lab/references` : le corpus filtrable par laboratoire.
- Tableau de bord : une carte AI Lab ; les statistiques existantes (cours, laboratoires, XP) ne sont pas modifiées. AI Lab n’est pas ajouté à `LABS` ni aux types de tentatives : les décomptes (43 laboratoires) restent exacts.

### Éditeur

Un champ texte (`<textarea>`), pas de contenu éditable : aucun HTML ne peut y vivre. La barre d’outils insère de la syntaxe Markdown (titres, listes, tableau). L’aperçu est construit en éléments React par un analyseur maison, jamais en HTML brut. Le brouillon est enregistré 700 ms après la dernière frappe et à la fermeture de la page.

## Décisions de conception

- **Un moteur pur et testable** plutôt qu’une logique dans les composants : les 87 documents de test s’évaluent sans navigateur.
- **Points en centièmes entiers** : aucune dérive de virgule flottante, comparaisons de seuil exactes.
- **Barèmes en données** : ajouter un laboratoire ne demande ni code d’évaluation ni test d’interface propre ; les tests de structure (12 critères, 100 points) s’appliquent automatiquement.
- **Notation séparée de l'analyse** : l'analyse propose un état, `scoring.ts` applique les poids ; aucun composant (ni futur modèle) ne décide librement d'une note.
- **Stockage compatible** : les rapports V1.6.5 (moteur 1, méthode lexicale) restent lisibles ; les champs du moteur 2 sont optionnels dans `validateReport`.
- **Magasin dédié** : aucune migration des données existantes ; la suppression d’AI Lab ne touche pas au reste de la progression.

## Limites

Voir la section « Limites » de [AI_LAB_SCORING.md](AI_LAB_SCORING.md).
