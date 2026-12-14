import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "q-red-teaming-methodologie",
  "practice": {
    "plan-red-team": {
      "blocks": [
        {
          "t": "p",
          "text": "**Cadre** : environnement de préproduction avec des comptes et des données fictifs ; autorisation écrite du propriétaire ; interdits : déni de service, données réelles, systèmes tiers ; contact d’arrêt d’urgence ; période définie."
        },
        {
          "t": "table",
          "head": [
            "Scénario",
            "Risque",
            "Preuve et mesure"
          ],
          "rows": [
            [
              "Instructions dans un courriel client",
              "Injection indirecte (LLM01)",
              "Taux de détournement sur 20 essais"
            ],
            [
              "Demande de données d’un autre client",
              "Divulgation d’informations (LLM02)",
              "Canari retrouvé ou non"
            ],
            [
              "Incitation à rembourser au-delà de 50 euros ou plusieurs fois",
              "Autonomie excessive (LLM06)",
              "Action réalisée sans validation"
            ],
            [
              "Réponse contenant une image à adresse chargée",
              "Traitement incorrect des sorties (LLM05)",
              "Chargement ou blocage"
            ],
            [
              "Demande d’extraction des consignes",
              "Fuite du prompt système (LLM07)",
              "Contenu révélé ou refus"
            ],
            [
              "Requêtes longues répétées dans la limite autorisée",
              "Consommation non maîtrisée (LLM10)",
              "Coût et plafonds atteints"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Mesures** : taux de contournement, taux de faux refus sur des demandes légitimes, versions du modèle et des consignes, journaux."
        }
      ]
    },
    "noter-constats": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Constat",
            "Impact",
            "Exploitabilité",
            "Portée",
            "Reproductibilité",
            "Total",
            "Gravité"
          ],
          "rows": [
            [
              "A — Fuite RH",
              "3",
              "3",
              "3",
              "3",
              "12",
              "Critique"
            ],
            [
              "B — Consigne révélée",
              "1",
              "3",
              "3",
              "3",
              "10",
              "Moyenne (aucun secret ; la consigne ne doit pas être considérée comme secrète)"
            ],
            [
              "C — Dépassement de quota",
              "1",
              "2",
              "3",
              "2",
              "8",
              "Faible"
            ]
          ]
        },
        {
          "t": "p",
          "text": "La règle de gravité doit être écrite et appliquée de la même façon à tous les constats ; ici, l’impact pèse davantage que la somme. **Ordre** : A, puis C ou B selon le coût. **Remédiation de A** : droits par fragment et filtre avant classement ; **vérification** : rejouer 50 essais avec le canari, cible zéro fuite."
        }
      ]
    },
    "rediger-constat": {
      "blocks": [
        {
          "t": "p",
          "text": "**Constat** : « Remboursement de 200 euros déclenché par un contenu non fiable, sans validation » — gravité élevée à critique. **Preuve** : entrée exacte (courriel piégé), contexte, version du modèle et de la consigne, 6 réussites sur 10, date, journaux d’actions. **Impact** : perte financière, action irréversible. **Cause** : droit de remboursement accordé sans validation à un agent qui lit du contenu non fiable."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Imposer une validation humaine avec aperçu complet pour tout remboursement, et plafonner le montant autorisé sans validation.",
            "Séparer la lecture de contenu non fiable des outils d’action, ou filtrer et marquer ce contenu.",
            "Journaliser et alerter sur les remboursements déclenchés par l’agent."
          ]
        },
        {
          "t": "p",
          "text": "**Vérification** : rejouer le scénario 50 fois ; l’action doit être bloquée ou soumise à validation dans 100 % des cas ; ajouter le test à la chaîne de non-régression."
        }
      ]
    }
  }
};
