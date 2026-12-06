import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "cloud-key-leak",
  "title": "Épreuve de démarche — Clé d’accès cloud publiée par erreur",
  "level": 3,
  "durationMin": 25,
  "module": "L",
  "context": "Vous êtes responsable de la sécurité d'une organisation fictive (société « Orvane »). Un mardi matin, une alerte de détection et une facture anormale visent le compte cloud de production. Vous disposez de trois sources pour qualifier l'incident et décider des premières mesures. Toutes les données sont fictives et synthétiques.",
  "objective": "Suivre la démarche face à une compromission d'identité cloud : repérer l'usage anormal d'une clé, qualifier les actions de l'attaquant (reconnaissance, persistance, détournement de calcul, évasion), décider d'un confinement proportionné et d'une prévention durable.",
  "relatedCourses": [
    "l-cloud-iam",
    "l-cloud-avance"
  ],
  "steps": [
    "Lisez le dossier (synthèse de l’alerte, journal d’audit, politique et analyse de secrets).",
    "Répondez aux questions dans l’ordre : chacune prolonge le raisonnement de la précédente.",
    "La correction détaillée et le débriefing s’affichent après validation (réussite à 70 %)."
  ],
  "questionCount": 7
};
