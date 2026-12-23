import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "i-siem-correlation",
  "practice": {
    "lire-evenements": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Mot de passe deviné, connexion VPN, élévation de privilège puis sortie massive de données.",
            "Échecs répétés suivis d’une réussite à 02:14.",
            "Suspendre le compte et ses sessions, retirer l’ajout au groupe, préserver les journaux et déclencher la procédure d’incident."
          ]
        }
      ]
    },
    "regle-silence": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Alerter si aucun événement n’est reçu de cette source pendant la fenêtre.",
            "Quinze minutes, priorité haute, car la source est critique.",
            "Agent arrêté, réseau, certificat de transport expiré, disque plein ou désactivation volontaire."
          ]
        }
      ]
    },
    "labo-siem-tuning": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Précision actuelle : 1/6.",
            "Échecs puis succès depuis l’extérieur ; une source vers de nombreux comptes."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Le silence peut venir d’une source coupée ou d’un champ renommé, pas d’une absence d’attaque.",
            "Un test régulier prouve que la chaîne fonctionne."
          ]
        }
      ]
    }
  }
};
