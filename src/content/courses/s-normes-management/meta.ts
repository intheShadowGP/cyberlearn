import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-normes-management",
  "module": "S",
  "topics": [
    "S-iso-iec-27001",
    "S-iso-iec-27002",
    "S-iso-iec-27005",
    "S-iso-22301",
    "S-certification-et-audit-de-conformite"
  ],
  "title": "Normes de management : ISO/IEC 27001, 27002, 27005 et ISO 22301",
  "level": 2,
  "durationMin": 110,
  "summary": "Comprendre comment fonctionne un système de management de la sécurité de l’information : exigences de l’ISO/IEC 27001, mesures de l’ISO/IEC 27002, appréciation des risques selon l’ISO/IEC 27005, continuité d’activité selon l’ISO 22301, et déroulement d’une certification.",
  "objectives": [
    "Expliquer la logique d’un système de management (politique, risques, mesures, amélioration continue).",
    "Distinguer l’ISO/IEC 27001 (exigences, certifiable), l’ISO/IEC 27002 (mesures), l’ISO/IEC 27005 (risques) et l’ISO 22301 (continuité).",
    "Décrire le périmètre, l’appréciation des risques et la déclaration d’applicabilité.",
    "Situer les 93 mesures de l’annexe A dans leurs quatre thèmes.",
    "Décrire le déroulement d’une certification (audits, écarts, surveillance) et le rôle de l’accréditation.",
    "Relier ces normes aux exigences légales sans les confondre."
  ],
  "prerequisites": [
    "s-cadre-juridique-numerique"
  ],
  "prerequisiteKnowledge": [
    "Cours « Droit du numérique » (distinction norme / loi)",
    "Notions de risque et de mesure de sécurité"
  ],
  "skills": [
    {
      "id": "nm-logique",
      "label": "Logique d’un système de management",
      "level": 2
    },
    {
      "id": "nm-27001",
      "label": "Exigences de l’ISO/IEC 27001 et déclaration d’applicabilité",
      "level": 2
    },
    {
      "id": "nm-27002",
      "label": "Catalogue de mesures de l’ISO/IEC 27002",
      "level": 2
    },
    {
      "id": "nm-27005",
      "label": "Gestion des risques selon l’ISO/IEC 27005",
      "level": 2
    },
    {
      "id": "nm-22301",
      "label": "Continuité d’activité (ISO 22301, BIA, RTO, RPO)",
      "level": 2
    },
    {
      "id": "nm-certif",
      "label": "Certification, accréditation et lecture d’un certificat",
      "level": 2
    },
    {
      "id": "nm-lien",
      "label": "Relier normes et exigences légales",
      "level": 2
    }
  ],
  "sectionCount": 7,
  "questionCount": 40,
  "quizSize": 10
};
