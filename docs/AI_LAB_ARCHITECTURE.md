# AI Lab — architecture

AI Lab est une section de rédaction et d’évaluation de livrables GRC (gouvernance, risques, conformité). L’apprenant écrit le document ; un moteur de règles local l’évalue critère par critère. Il n’y a ni chatbot, ni API externe, ni clé, ni modèle d’IA : le moteur est lexical et structurel (voir [AI_LAB_SCORING.md](AI_LAB_SCORING.md)).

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
| `engine.ts` | Évaluation d’un critère (états, plafonds), score, bloquants, recommandations. |
| `report.ts` | Comparaison de deux rapports, formatage des points. |
| `client.ts` | Surface utilisée par l’interface (import, limites, comptage de mots). |

Le moteur est déterministe : mêmes texte et barème, même rapport, octet pour octet (testé, y compris avec des fins de ligne CRLF). Le rapport est neutre vis-à-vis de la langue : il ne contient que des identifiants et des extraits du document. Les libellés viennent du barème et sont rendus en français ou en anglais par l’interface.

### Interface d’un futur moteur sémantique

`EvidenceProvider.propose()` permet à un moteur sémantique (IA locale ou distante) de PROPOSER des extraits. Le moteur de règles ne retient une proposition que si l’extrait figure mot pour mot dans un segment substantiel du document, pour un élément et un critère qui existent. Les autres sont comptées dans `rejectedProposals`. Un fournisseur n’attribue jamais de points ni d’état. Aucun fournisseur n’est branché par défaut ; la détection par mots-clés n’est jamais présentée comme une compréhension sémantique.

### Données (`src/data/ai-lab/`)

- `rubrics/` : un fichier par laboratoire (`pssi`, `pca`, `pra`, `iso-audit`, `ebios-rm`, `tprm`), écrit avec un petit langage de description (`dsl.ts`).
- `references/` : 20 fiches structurées et `types.ts` (nature, niveau d’autorité, statut de vérification). Voir [AI_LAB_REFERENCE_CATALOG.md](AI_LAB_REFERENCE_CATALOG.md).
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

- **Un moteur pur et testable** plutôt qu’une logique dans les composants : les 24 documents de test s’évaluent sans navigateur.
- **Points en centièmes entiers** : aucune dérive de virgule flottante, comparaisons de seuil exactes.
- **Barèmes en données** : ajouter un laboratoire ne demande ni code d’évaluation ni test d’interface propre ; les tests de structure (12 critères, 100 points) s’appliquent automatiquement.
- **Magasin dédié** : aucune migration des données existantes ; la suppression d’AI Lab ne touche pas au reste de la progression.

## Limites

Voir la section « Limites » de [AI_LAB_SCORING.md](AI_LAB_SCORING.md).
