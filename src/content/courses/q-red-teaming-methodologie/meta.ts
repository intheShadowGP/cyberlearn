import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "q-red-teaming-methodologie",
  "module": "Q",
  "topics": [
    "Q-methodologie-de-red-teaming",
    "Q-red-teaming-de-l-ia",
    "Q-owasp-top-10-for-llm-applications",
    "Q-mitre-atlas",
    "Q-prompt-injection",
    "Q-data-poisoning",
    "Q-model-extraction",
    "Q-model-inversion"
  ],
  "title": "Red teaming de l’IA : méthodologie, tests adversariaux, scoring et rapport d’audit",
  "level": 4,
  "durationMin": 140,
  "summary": "Conduire un audit adversarial contrôlé d’un système d’IA : cadrer le périmètre et les règles d’engagement, modéliser les menaces, concevoir des tests reproductibles (injection, jailbreak, fuite, abus d’outils, consommation), évaluer les garde-fous, noter les vulnérabilités, rédiger un rapport et un plan de remédiation. Ce cours regroupe l’étude des attaques contre les applications d’IA et leur mise en pratique.",
  "objectives": [
    "Cadrer un exercice de red teaming : périmètre, autorisations, données, règles d’engagement, arrêt d’urgence.",
    "Construire un modèle de menaces d’un système d’IA à partir des listes OWASP et MITRE ATLAS.",
    "Concevoir des tests adversariaux reproductibles et en mesurer le taux de réussite.",
    "Évaluer des garde-fous en équilibrant protection et faux refus.",
    "Noter une vulnérabilité d’IA selon son impact, son exploitabilité et sa portée.",
    "Rédiger un rapport d’audit avec preuves reproductibles et un plan de remédiation suivi."
  ],
  "prerequisites": [
    "q-securite-llm"
  ],
  "prerequisiteKnowledge": [
    "Cours « Sécurité des applications d’IA : injection de prompt, agents et données »",
    "Notions de tests d’intrusion et de rapport d’audit"
  ],
  "skills": [
    {
      "id": "rt-cadrage",
      "label": "Cadrage d’un exercice : autorisation, périmètre, règles d’engagement",
      "level": 4
    },
    {
      "id": "rt-menaces",
      "label": "Modèle de menaces d’un système d’IA (OWASP, ATLAS)",
      "level": 4
    },
    {
      "id": "rt-attaques",
      "label": "Attaques contre les applications d’IA et leur test",
      "level": 4
    },
    {
      "id": "rt-tests",
      "label": "Tests adversariaux reproductibles et non-régression",
      "level": 4
    },
    {
      "id": "rt-garde",
      "label": "Évaluation des garde-fous",
      "level": 4
    },
    {
      "id": "rt-scoring",
      "label": "Notation des vulnérabilités d’IA",
      "level": 4
    },
    {
      "id": "rt-rapport",
      "label": "Rapport d’audit et plan de remédiation",
      "level": 4
    }
  ],
  "sectionCount": 7,
  "questionCount": 42,
  "quizSize": 10
};
