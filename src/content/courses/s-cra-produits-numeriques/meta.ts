import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "s-cra-produits-numeriques",
  "module": "S",
  "topics": [
    "S-cyber-resilience-act",
    "S-securite-generale-des-produits",
    "S-responsabilite-du-fait-des-produits-defectueux"
  ],
  "title": "Cyber Resilience Act : cybersécurité des produits comportant des éléments numériques",
  "level": 4,
  "durationMin": 130,
  "summary": "Comprendre le règlement (UE) 2024/2847 : produits et acteurs concernés, exigences essentielles, gestion des vulnérabilités et SBOM, notification des vulnérabilités activement exploitées et des incidents graves, évaluation de la conformité, marquage CE, calendrier et articulation avec NIS2, l’AI Act et la responsabilité du fait des produits.",
  "objectives": [
    "Déterminer si un produit et un acteur entrent dans le champ du Cyber Resilience Act et dans quel rôle.",
    "Citer les exigences essentielles de cybersécurité et les traduire en pratiques de développement et d’exploitation.",
    "Organiser la gestion des vulnérabilités : SBOM, politique de divulgation coordonnée, mises à jour de sécurité.",
    "Mettre en place la chaîne de notification des vulnérabilités activement exploitées et des incidents graves.",
    "Situer l’évaluation de la conformité, la documentation technique et le marquage CE.",
    "Appliquer le calendrier (11 septembre 2026 et 11 décembre 2027) et l’articuler avec les autres textes."
  ],
  "prerequisites": [
    "s-nis2-france",
    "s-cadre-juridique-numerique"
  ],
  "prerequisiteKnowledge": [
    "Cours « Droit du numérique » et « NIS2 »",
    "Notions de développement logiciel sécurisé et de gestion des vulnérabilités"
  ],
  "skills": [
    {
      "id": "cr-champ",
      "label": "Champ d’application et rôles des opérateurs",
      "level": 4
    },
    {
      "id": "cr-calendrier",
      "label": "Calendrier d’application du CRA",
      "level": 4
    },
    {
      "id": "cr-exigences",
      "label": "Exigences essentielles de cybersécurité",
      "level": 4
    },
    {
      "id": "cr-vulns",
      "label": "Gestion des vulnérabilités, SBOM et mises à jour",
      "level": 4
    },
    {
      "id": "cr-notif",
      "label": "Notification des vulnérabilités et incidents",
      "level": 4
    },
    {
      "id": "cr-conformite",
      "label": "Évaluation de la conformité et marquage CE",
      "level": 4
    },
    {
      "id": "cr-lien",
      "label": "Articulation avec NIS2, RGPD, AI Act et responsabilité du fait des produits",
      "level": 4
    }
  ],
  "sectionCount": 8,
  "questionCount": 40,
  "quizSize": 10
};
