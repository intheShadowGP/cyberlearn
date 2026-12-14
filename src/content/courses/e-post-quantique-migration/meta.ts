import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "e-post-quantique-migration",
  "module": "E",
  "topics": [
    "E-inventaire-cryptographique",
    "E-migration-post-quantique",
    "E-agilite-cryptographique"
  ],
  "title": "Cryptographie post-quantique : inventorier, prioriser et migrer en gardant l’agilité cryptographique",
  "level": 4,
  "durationMin": 135,
  "summary": "Comprendre la menace quantique sur la cryptographie, constituer un inventaire cryptographique, hiérarchiser selon la durée de vie des secrets, choisir des mécanismes standardisés, planifier une migration progressive avec des modes hybrides, et bâtir l’agilité cryptographique, avec un état des normes daté et signalé.",
  "objectives": [
    "Expliquer ce que la menace quantique change pour les mécanismes asymétriques et symétriques.",
    "Constituer un inventaire cryptographique (CBOM) à partir des systèmes, protocoles et dépendances.",
    "Hiérarchiser les actifs selon la durée de vie de la confidentialité et l’exposition à « récolter maintenant, déchiffrer plus tard ».",
    "Situer les mécanismes post-quantiques standardisés et leurs usages, sans promettre de calendrier non confirmé.",
    "Planifier une migration par étapes : hybride, tests, interopérabilité, performance, retour arrière.",
    "Construire l’agilité cryptographique et la gouvernance associée."
  ],
  "prerequisites": [
    "e-crypto-appliquee-avancee"
  ],
  "prerequisiteKnowledge": [
    "Cours « Cryptographie appliquée avancée »",
    "Notions de PKI, TLS, signatures et échange de clés"
  ],
  "skills": [
    {
      "id": "pq-menace",
      "label": "Menace quantique sur la cryptographie",
      "level": 4
    },
    {
      "id": "pq-inventaire",
      "label": "Inventaire cryptographique (CBOM)",
      "level": 4
    },
    {
      "id": "pq-prio",
      "label": "Priorisation selon durée de vie et exposition",
      "level": 4
    },
    {
      "id": "pq-mecanismes",
      "label": "Mécanismes post-quantiques et état des normes",
      "level": 4
    },
    {
      "id": "pq-migration",
      "label": "Planification de la migration et mode hybride",
      "level": 4
    },
    {
      "id": "pq-agilite",
      "label": "Agilité cryptographique et gouvernance",
      "level": 4
    }
  ],
  "sectionCount": 6,
  "questionCount": 40,
  "quizSize": 10
};
