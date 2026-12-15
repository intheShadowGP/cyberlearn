# AI Lab — audit du moteur V1.6.5 et matrice des problèmes (phase 1)

Audit réalisé avant toute modification, sur `main` (742b81f), par lecture du code, des 20 fiches, des 6 barèmes (72 critères) et par sondes ciblées. **Conservé** : l'architecture (moteur pur, barèmes en données, stockage IndexedDB, interface), les 6 barèmes et leurs pondérations, les règles de cohérence, l'anti-bourrage, la neutralisation des contenus actifs, la reproductibilité, la validation (seuil 70 + bloquants). **Non remplacé** : aucune réécriture d'architecture n'était nécessaire ; le moteur a été étendu.

| # | Problème (V1.6.5) | Preuve observée | Gravité | Traitement V1.6.6 |
| --- | --- | --- | --- | --- |
| P1 | Une phrase qui nie un élément comptait comme preuve (« pas de RTO ») | sonde : document niant RTO et BIA → 16/100 avec points « mentionné » | haute | négation écartée ; contradiction générique si nié dans sa section et affirmé ailleurs |
| P2 | Un bon document dont le bloquant est dans une « Annexe » était refusé | sonde : RTO en annexe → 84/100, non validé (RTO bloquant) | haute | annexe reconnue si elle couvre ≥ max(2, minimum) éléments |
| P3 | Une phrase nommant RTO/RPO/sauvegarde suffisait à des points | sonde : critère RPO « développé » avec une phrase sans valeur | haute | détail vérifiable exigé ; valeur chiffrée exigée pour RTO/RPO ; mention plafonnée à 20 % |
| P4 | « À définir », « TBD » comptés comme contenu | lecture du code (aucune exclusion) | moyenne | gabarits exclus des preuves |
| P5 | Instructions adressées à l'évaluateur non traitées | lecture du code | moyenne | exclues des preuves, signalées, confiance réduite |
| P6 | Pas de localisation des preuves dans le document | `Evidence` sans ligne | moyenne | lignes dans le rapport, testées pour les 87 documents |
| P7 | Références jamais exploitées par le moteur (simples libellés) | `sources` = chaînes ; aucun lien exigence ↔ critère | haute | moteur de référentiel, 72 critères tracés |
| P8 | 4 références ISO « non vérifiées » dont l'édition était supposée ; ISO 19011:2018 remplacée | catalogue iso.org relevé le 2026-12-15 | haute | statuts révisés ; 19011 → remplacée |
| P9 | Les 12 critères du labo ISO n'ont aucun fondement exploitable | liens 100 % ISO (métadonnées seulement) | haute (limite) | marqués « pédagogique », signalés, **décision à prendre** |
| P10 | Pas d'indicateur de confiance ni de liste des éléments non analysables | rapport | moyenne | confiance 0–100 + limites |
| P11 | Pas de sortie structurée pour un futur fournisseur sémantique | seule `propose()` d'extraits | moyenne | `SemanticProvider` + validation stricte |
| P12 | Pas de corpus d'évaluation ni de métriques humaines | 27 documents seulement | haute | 87 cas, grille vierge, métriques ; évaluation humaine **non réalisée** |
| P13 | Critères trop dépendants des mots-clés | éléments définis par radicaux ; synonymes ad hoc | moyenne | synonymes, détail, négation ; reste lexical (limite assumée) |
| P14 | Erreurs réglementaires non détectées | documents « erreur réglementaire » validés | moyenne | **non traité** (limite documentée) |
| P15 | États : pas de niveau « partiellement développé » | `CriterionState` | basse | état `partial` |

Aucun critère de pondération n'a été modifié : aucune mesure humaine ne justifie un changement.
