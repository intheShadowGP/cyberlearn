import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "f-securite-api",
  "module": "F",
  "topics": [
    "F-securisation-des-api",
    "F-idor",
    "F-broken-access-control",
    "F-authentication-flaws",
    "F-owasp-top-10"
  ],
  "title": "Sécurité des API : autorisations, jetons et abus de logique",
  "level": 3,
  "durationMin": 130,
  "summary": "Protéger une interface programmatique : inventorier ses points d’entrée, vérifier les droits objet par objet, valider les jetons, borner la consommation et détecter les abus dans les journaux.",
  "objectives": [
    "Dresser l’inventaire des points d’entrée d’une API à partir de son contrat et du trafic.",
    "Distinguer les autorisations au niveau de l’objet, de la propriété et de la fonction.",
    "Valider un jeton d’accès sans lui faire confiance au-delà de ce qu’il prouve.",
    "Choisir des limites de débit et de taille qui protègent les ressources et les parcours sensibles.",
    "Reconnaître dans des journaux une énumération d’objets ou un abus de logique."
  ],
  "prerequisites": [
    "f-web-fondamentaux"
  ],
  "prerequisiteKnowledge": [
    "Requêtes et réponses HTTP, codes de statut, en-têtes",
    "Lecture d’un document JSON"
  ],
  "skills": [
    {
      "id": "api-inventaire",
      "label": "Inventaire et contrat d’une API",
      "level": 2
    },
    {
      "id": "api-autorisation",
      "label": "Contrôle des autorisations d’une API",
      "level": 3
    },
    {
      "id": "api-jetons",
      "label": "Authentification et jetons d’API",
      "level": 3
    },
    {
      "id": "api-abus",
      "label": "Limitation, validation et détection des abus",
      "level": 3
    }
  ],
  "sectionCount": 6,
  "questionCount": 40,
  "quizSize": 10
};
