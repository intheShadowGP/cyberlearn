import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "mailbox-takeover",
  "title": "Épreuve de démarche — Prise de contrôle d’une messagerie",
  "level": 2,
  "durationMin": 20,
  "module": "O",
  "context": "Vous êtes administrateur d'une organisation fictive (société « Lanvier »). Un mercredi, le service financier signale que des clients ont reçu de faux courriels de facturation envoyés depuis la boîte de la comptable c.moreau. Vous disposez de trois sources pour qualifier l'incident et décider des mesures. Toutes les données sont fictives et synthétiques.",
  "objective": "Suivre la démarche face à une prise de contrôle de compte : expliquer comment la MFA a été contournée, repérer les mécanismes de persistance (consentement, règles de boîte), couper tous les accès et choisir une prévention adaptée.",
  "relatedCourses": [
    "o-identite-mfa-oauth",
    "o-acces-pratique"
  ],
  "steps": [
    "Lisez le dossier (courriel reçu, journal de connexion, règles de la boîte).",
    "Répondez aux questions dans l’ordre : chacune prolonge le raisonnement de la précédente.",
    "La correction détaillée et le débriefing s’affichent après validation (réussite à 70 %)."
  ],
  "questionCount": 7
};
