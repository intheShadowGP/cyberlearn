import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "i-reponse-hameconnage",
  "practice": {
    "entetes": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Échec DMARC, réponse vers un autre domaine, urgence et secret.",
            "L’adresse affichée n’est pas confirmée ; l’intention se déduit du contexte.",
            "Ne rien payer, vérifier par un numéro connu, retirer les autres copies, bloquer l’adresse."
          ]
        }
      ]
    },
    "identifiants": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Réinitialiser, fermer les sessions, révoquer les jetons, remercier.",
            "Connexions récentes, méthodes d’authentification ajoutées, règles de transfert, envois.",
            "Autres destinataires et visiteurs du même domaine dans les journaux."
          ]
        }
      ]
    },
    "labo-mail-headers": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "From usurpé, enveloppe étrangère, Reply-To externe, DMARC en échec.",
            "Message court : ne pas répondre ni payer, signaler si une action a déjà eu lieu, contact à joindre."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "On réinitialise le mot de passe, révoque les sessions et vérifie l’authentification forte.",
            "On recherche les autres destinataires et on remercie le signalement."
          ]
        }
      ]
    }
  }
};
