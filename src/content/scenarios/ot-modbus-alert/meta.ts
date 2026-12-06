import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "ot-modbus-alert",
  "title": "Épreuve de démarche — Écritures Modbus inattendues sur une station de pompage",
  "level": 3,
  "durationMin": 25,
  "module": "N",
  "context": "Vous êtes responsable de la sécurité industrielle d'une organisation fictive (régie « Marnel »). Un mardi à 8 h 15, la sonde passive d'une station de pompage signale des écritures sur un automate. Vous disposez de trois sources pour qualifier l'événement, protéger le procédé et décider des mesures avec l'exploitation. Toutes les données sont fictives et synthétiques.",
  "objective": "Suivre la démarche face à une alerte en environnement industriel : lire les alertes d'une sonde passive, relier l'événement à un accès distant, mesurer l'impact potentiel sur le procédé, puis choisir des mesures qui privilégient la sûreté et la disponibilité.",
  "relatedCourses": [
    "n-ics-modbus",
    "n-ot-iot-initiation"
  ],
  "steps": [
    "Lisez le dossier (alertes de la sonde, journal d’accès distant, zones et pare-feu).",
    "Répondez aux questions dans l’ordre : chacune prolonge le raisonnement de la précédente.",
    "La correction détaillée et le débriefing s’affichent après validation (réussite à 70 %)."
  ],
  "questionCount": 7
};
