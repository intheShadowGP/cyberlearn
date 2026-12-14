import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "l-secure-sdlc-menaces",
  "module": "L",
  "topics": [
    "L-modelisation-des-menaces",
    "L-secure-sdlc",
    "L-devsecops"
  ],
  "title": "Secure SDLC et modélisation des menaces : concevoir la sécurité avant de la tester",
  "level": 3,
  "durationMin": 130,
  "summary": "Intégrer la sécurité à chaque phase du cycle de développement : modéliser les menaces d’un service avec un schéma de flux et la méthode STRIDE, en déduire des exigences et des tests, choisir entre analyse statique, dynamique et interactive, définir des portes de sécurité fondées sur le risque, gérer les exceptions et mesurer le programme.",
  "objectives": [
    "Situer les activités de sécurité dans les phases d’un cycle de développement sécurisé.",
    "Modéliser les menaces d’un service : schéma de flux, frontières de confiance, méthode STRIDE.",
    "Transformer des menaces en exigences, en cas d’abus et en tests vérifiables.",
    "Distinguer SAST, DAST, IAST et analyse de composition, et choisir où les placer.",
    "Définir des portes de sécurité fondées sur le risque et une gestion d’exceptions maîtrisée.",
    "Mesurer un programme de sécurité applicative avec des indicateurs utiles."
  ],
  "prerequisites": [
    "g-code-securise-bases"
  ],
  "prerequisiteKnowledge": [
    "Cours « Sécurité du code : bases »",
    "Notions de pipeline d’intégration continue"
  ],
  "skills": [
    {
      "id": "sd-cycle",
      "label": "Cycle de développement sécurisé",
      "level": 3
    },
    {
      "id": "sd-modele",
      "label": "Modélisation des menaces : schéma de flux et frontières de confiance",
      "level": 3
    },
    {
      "id": "sd-stride",
      "label": "Méthode STRIDE",
      "level": 3
    },
    {
      "id": "sd-exigences",
      "label": "Exigences, cas d’abus et tests issus des menaces",
      "level": 3
    },
    {
      "id": "sd-outils",
      "label": "SAST, DAST, IAST et analyse de composition",
      "level": 3
    },
    {
      "id": "sd-portes",
      "label": "Portes de sécurité et gestion des exceptions",
      "level": 3
    },
    {
      "id": "sd-mesures",
      "label": "Indicateurs d’un programme de sécurité applicative",
      "level": 3
    }
  ],
  "sectionCount": 8,
  "questionCount": 40,
  "quizSize": 10
};
