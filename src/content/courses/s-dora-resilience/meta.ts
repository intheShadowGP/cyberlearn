import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-dora-resilience",
  "module": "S",
  "topics": [
    "S-dora",
    "S-registre-des-prestataires-tic",
    "S-tests-de-resilience-operationnelle"
  ],
  "title": "DORA : résilience opérationnelle numérique du secteur financier",
  "level": 3,
  "durationMin": 120,
  "summary": "Comprendre le règlement DORA : entités financières concernées, gestion du risque lié aux TIC, classification et notification des incidents majeurs, tests de résilience, gestion des prestataires tiers de services TIC (registre d’informations, contrats, prestataires critiques) et articulation avec NIS2 et les normes.",
  "objectives": [
    "Expliquer le champ d’application de DORA et sa nature de règlement directement applicable.",
    "Décrire les cinq piliers : gestion du risque TIC, incidents, tests, tiers, partage d’informations.",
    "Construire le dispositif de classification et de notification des incidents majeurs liés aux TIC.",
    "Tenir le registre d’informations sur les prestataires et encadrer leurs contrats.",
    "Situer les tests de résilience, dont les tests avancés fondés sur la menace.",
    "Articuler DORA avec NIS2, le RGPD et l’ISO/IEC 27001 sans les confondre."
  ],
  "prerequisites": [
    "s-cadre-juridique-numerique",
    "s-normes-management"
  ],
  "prerequisiteKnowledge": [
    "Cours « NIS2 » (notification, gouvernance)",
    "Notions de continuité d’activité et de gestion des fournisseurs"
  ],
  "skills": [
    {
      "id": "do-cadre",
      "label": "Nature et champ d’application de DORA",
      "level": 3
    },
    {
      "id": "do-risques",
      "label": "Gestion du risque lié aux TIC et gouvernance",
      "level": 3
    },
    {
      "id": "do-incidents",
      "label": "Classification et notification des incidents majeurs",
      "level": 3
    },
    {
      "id": "do-tests",
      "label": "Tests de résilience opérationnelle",
      "level": 3
    },
    {
      "id": "do-tiers",
      "label": "Prestataires tiers de services TIC et registre",
      "level": 3
    },
    {
      "id": "do-lien",
      "label": "Articulation avec NIS2, RGPD et normes",
      "level": 3
    }
  ],
  "sectionCount": 7,
  "questionCount": 40,
  "quizSize": 10
};
