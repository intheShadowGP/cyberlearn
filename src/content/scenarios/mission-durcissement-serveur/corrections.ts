import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-durcissement-serveur",
  "questions": {
    "misi-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Toute écriture dans le script s’exécute ensuite avec les droits root.",
      "whyWrong": {
        "a": "C’est la fonction du site.",
        "b": "C’est une exposition de secrets, pas une élévation.",
        "c": "Sa présence est nécessaire ici."
      }
    },
    "misi-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Le retour arrière répare une erreur même si la session est coupée.",
      "whyWrong": {
        "b": "La session peut être coupée en cours de saisie.",
        "c": "Vous perdriez l’accès.",
        "d": "Cela ne protège pas d’une règle fausse."
      }
    },
    "misi-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Deux protections indépendantes suppriment l’exposition inutile.",
      "whyWrong": {
        "c": "Un balayage retrouve vite le service.",
        "d": "L’exposition reste inutile et risquée.",
        "a": "Le site en a besoin."
      }
    },
    "misi-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Seul un refus observé prouve que la restriction fonctionne."
    },
    "misi-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "On vérifie l’accès par clé avant de fermer les mots de passe.",
      "whyWrong": {
        "a": "La cible la plus puissante reste exposée.",
        "b": "Le port ne protège pas contre les essais.",
        "c": "Les actions ne seraient plus attribuables."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Enseignements"
    },
    {
      "t": "p",
      "text": "L’ordre compte : on corrige d’abord ce qui permet de prendre le contrôle, et l’on prépare le retour arrière avant de toucher au filtrage distant."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "1. Retirer l’écriture publique de `deploy.sh`, le déplacer hors de la racine web, propriétaire root.",
        "2. Restreindre `.env` au seul compte qui le lit et vérifier qu’il n’est pas servi.",
        "3. Base en écoute locale.",
        "4. Vérifier l’accès par clé, puis interdire root et les mots de passe.",
        "5. nftables : refus en entrée, 443 pour tous, 22 pour 198.51.100.0/24, avec retour arrière programmé.",
        "Tests : HTTPS répond ; SSH refusé hors réseau ; 5432 injoignable."
      ]
    }
  ]
};
