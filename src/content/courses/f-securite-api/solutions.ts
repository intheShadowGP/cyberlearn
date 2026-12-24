import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "f-securite-api",
  "practice": {
    "matrice": {
      "blocks": [
        {
          "t": "p",
          "text": "Le client agit sur ses propres réservations, l’agent sur celles de son hôtel, l’administrateur selon une procédure tracée. La suppression définitive n’est pas offerte au client, qui annule."
        },
        {
          "t": "p",
          "text": "Un client peut modifier les dates ou le nombre de personnes dans les règles de vente, jamais le prix, le statut de paiement ni le propriétaire."
        },
        {
          "t": "p",
          "text": "Tests : client A sur la réservation de B, agent de l’hôtel 1 sur l’hôtel 2, client envoyant `\"prix\": 1`. Tous doivent échouer et laisser une trace."
        }
      ]
    },
    "journal": {
      "blocks": [
        {
          "t": "p",
          "text": "On groupe par identité, puis on compare l’organisation de l’appelant à celle du propriétaire de chaque objet servi avec un code 200."
        },
        {
          "t": "p",
          "text": "Les 404 ne sont pas des fuites ; les 200 sur un autre propriétaire le sont. Le confinement coupe le jeton, la correction ajoute le filtre de propriétaire."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "C’est l’abus d’un parcours métier sensible : chaque requête est valide, mais l’ensemble détourne l’intention."
        },
        {
          "t": "p",
          "text": "Un bon par client vérifié, ancienneté minimale du compte, limite par moyen de paiement ou adresse de livraison. On mesure le nombre de clients légitimes bloqués et les réclamations, puis on ajuste."
        }
      ]
    }
  }
};
