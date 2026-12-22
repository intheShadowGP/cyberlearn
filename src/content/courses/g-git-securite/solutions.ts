import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-git-securite",
  "practice": {
    "relire-diff": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Jeton écrit en dur, requête concaténée (injection) et aucune vérification du propriétaire.",
            "Révoquer le jeton immédiatement, puis corriger l’injection et l’autorisation avant fusion.",
            "Demander une requête paramétrée filtrée sur le compte, la lecture du jeton depuis l’environnement et un test de refus."
          ]
        }
      ]
    },
    "regles-branche": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Fusion par demande, une approbation, tests obligatoires, pas de poussée forcée.",
            "Secrets dans la plateforme, limités à l’étape de déploiement depuis la branche protégée.",
            "Urgence : correctif relu par une seconde personne au plus tôt, exception notée et revue ensuite."
          ]
        }
      ]
    }
  }
};
