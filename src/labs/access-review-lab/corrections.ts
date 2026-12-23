import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "access-review-lab",
  "questions": {
    "arl-q1": {
      "type": "short",
      "accepted": [
        "c.simon"
      ],
      "explanation": "c.simon a quitté l’entreprise le 15 novembre 2025 et le compte existe toujours : à désactiver, puis vérifier qu’il n’a pas servi depuis."
    },
    "arl-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Saisir et approuver un paiement permet à une seule personne de le réaliser de bout en bout : la séparation des tâches est rompue.",
      "whyWrong": {
        "a": "Elle est active.",
        "c": "La mutation appelle une revue des droits, pas une interdiction.",
        "d": "Dernière connexion le 30 mai."
      }
    },
    "arl-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Le compte générique « admin » empêche d’attribuer les actions à une personne, et les comptes administrateurs n’ont pas de second facteur.",
      "whyWrong": {
        "a": "C’est attendu si son rôle est justifié.",
        "d": "Ce rôle n’est pas à privilèges."
      }
    },
    "arl-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Une validation en bloc ne prouve aucun examen. Il faut une décision par accès, les retraits exécutés et leur vérification."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Ce qu’il fallait voir"
    },
    {
      "t": "list",
      "items": [
        "Désactiver c.simon et rechercher des connexions postérieures au départ.",
        "Retirer un des deux rôles de b.leroy, hérité ou non de sa mutation.",
        "Remplacer « admin » par des comptes nominatifs, garder un accès de secours scellé, imposer la MFA."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Une revue utile produit des retraits tracés, pas seulement une signature."
    }
  ]
};
