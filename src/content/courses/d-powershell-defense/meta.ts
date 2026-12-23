import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "d-powershell-defense",
  "module": "D",
  "topics": [
    "D-powershell",
    "D-windows-event-logs",
    "D-hardening"
  ],
  "title": "PowerShell pour le défenseur",
  "level": 2,
  "durationMin": 70,
  "summary": "Interroger un système avec des objets, filtrer des journaux, comprendre ce que la stratégie d’exécution protège ou non, activer la journalisation et limiter les droits d’administration.",
  "objectives": [
    "Manipuler des objets avec le pipeline.",
    "Interroger processus, services, comptes et journaux.",
    "Situer la stratégie d’exécution et la signature de scripts.",
    "Activer les journalisations utiles.",
    "Écrire des scripts prudents et déléguer le strict nécessaire."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Administration Windows de base"
  ],
  "skills": [
    {
      "id": "d-ps-pipeline",
      "label": "Objets et pipeline",
      "level": 2
    },
    {
      "id": "d-ps-inventory",
      "label": "Inventaire et journaux",
      "level": 2
    },
    {
      "id": "d-ps-policy",
      "label": "Stratégie et signature",
      "level": 2
    },
    {
      "id": "d-ps-logging",
      "label": "Journalisation",
      "level": 2
    },
    {
      "id": "d-ps-safe",
      "label": "Scripts prudents et délégation",
      "level": 2
    }
  ],
  "sectionCount": 10,
  "questionCount": 40,
  "quizSize": 10
};
