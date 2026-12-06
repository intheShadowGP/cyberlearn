import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "llm-agent-injection",
  "title": "Épreuve de démarche — Un assistant de support détourné par un ticket",
  "level": 3,
  "durationMin": 20,
  "module": "Q",
  "context": "Vous êtes responsable de la sécurité d'une organisation fictive (société « Corvane »). Un vendredi, l'équipe de support signale qu'un client a reçu un courriel de l'organisation… qu'aucun agent n'a envoyé. L'envoi vient de l'assistant interne qui résume les tickets. Vous disposez de trois sources pour qualifier l'incident. Toutes les données sont fictives et synthétiques.",
  "objective": "Suivre la démarche face à un incident sur un agent d'IA : retrouver l'origine de l'instruction, reconnaître une injection de prompt indirecte, identifier la combinaison de facteurs qui a permis la fuite, puis choisir des mesures qui limitent les droits plutôt que de compter sur le modèle.",
  "relatedCourses": [
    "q-securite-llm",
    "q-securite-ia-avancee"
  ],
  "steps": [
    "Lisez le dossier (journal de l’agent, contenu du ticket, configuration de l’agent).",
    "Répondez aux questions dans l’ordre : chacune prolonge le raisonnement de la précédente.",
    "La correction détaillée et le débriefing s’affichent après validation (réussite à 70 %)."
  ],
  "questionCount": 7
};
