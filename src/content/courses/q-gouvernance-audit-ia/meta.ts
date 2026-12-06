import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "q-gouvernance-audit-ia",
  "module": "Q",
  "topics": [
    "Q-gouvernance-de-l-ia",
    "Q-audit-des-systemes-d-ia",
    "Q-nist-ai-rmf",
    "Q-iso-iec-42001",
    "Q-red-teaming-de-l-ia",
    "Q-mitre-atlas",
    "Q-owasp-top-10-for-llm-applications"
  ],
  "title": "Gouvernance et audit des systèmes d’IA : NIST AI RMF, ISO/IEC 42001, red teaming et incidents",
  "level": 4,
  "durationMin": 130,
  "summary": "Mettre en place la gouvernance d’un parc de systèmes d’IA : inventaire et classification, cadre NIST AI RMF, système de management ISO/IEC 42001, audit d’un système d’IA, red teaming encadré, suivi après mise en service et gestion des incidents, en lien avec l’AI Act, OWASP et MITRE ATLAS.",
  "objectives": [
    "Organiser la gouvernance de l’IA : rôles, politique, inventaire, validation avant mise en service.",
    "Appliquer les quatre fonctions du NIST AI RMF (gouverner, cartographier, mesurer, gérer) à un système.",
    "Situer l’ISO/IEC 42001 comme norme de management et la relier à l’AI Act sans les confondre.",
    "Conduire l’audit d’un système d’IA : périmètre, critères, preuves, constats.",
    "Encadrer un exercice de red teaming de l’IA et exploiter ses résultats.",
    "Gérer le suivi après mise en service, les incidents d’IA et les notifications éventuelles."
  ],
  "prerequisites": [
    "q-securite-llm",
    "s-ai-act-conformite"
  ],
  "prerequisiteKnowledge": [
    "Cours « Sécurité des applications fondées sur les LLM » et « AI Act »",
    "Notions de gestion des risques"
  ],
  "skills": [
    {
      "id": "qg-gouv",
      "label": "Gouvernance de l’IA et IA fantôme",
      "level": 4
    },
    {
      "id": "qg-inventaire",
      "label": "Inventaire, classification et validation des systèmes d’IA",
      "level": 4
    },
    {
      "id": "qg-nist",
      "label": "Cadre NIST AI RMF",
      "level": 4
    },
    {
      "id": "qg-iso",
      "label": "ISO/IEC 42001 et lien avec l’AI Act",
      "level": 4
    },
    {
      "id": "qg-audit",
      "label": "Audit d’un système d’IA",
      "level": 4
    },
    {
      "id": "qg-redteam",
      "label": "Red teaming de l’IA et listes de menaces",
      "level": 4
    },
    {
      "id": "qg-incidents",
      "label": "Suivi après mise en service et incidents d’IA",
      "level": 4
    }
  ],
  "sectionCount": 7,
  "questionCount": 40,
  "quizSize": 10
};
