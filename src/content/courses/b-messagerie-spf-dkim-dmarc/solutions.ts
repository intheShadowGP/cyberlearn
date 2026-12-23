import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-messagerie-spf-dkim-dmarc",
  "practice": {
    "enregistrements": {
      "blocks": [
        {
          "t": "p",
          "text": "Deux enregistrements donnent une erreur permanente : SPF ne peut pas réussir."
        },
        {
          "t": "p",
          "text": "`v=spf1 ip4:192.0.2.10 include:_spf.fournisseur.example -all`"
        },
        {
          "t": "p",
          "text": "`v=DMARC1; p=none; rua=mailto:dmarc@exemple.com` sous `_dmarc.exemple.com`, puis renforcement après lecture des rapports."
        }
      ]
    },
    "entetes": {
      "blocks": [
        {
          "t": "p",
          "text": "Un résultat positif pour un domaine tiers ne valide pas l’adresse affichée : l’alignement est le point décisif."
        },
        {
          "t": "p",
          "text": "Les actions portent sur le blocage, la recherche des autres destinataires et la vérification des réponses envoyées."
        }
      ]
    },
    "cas-migration-emetteur": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Les clés DKIM sur votre domaine et l’autorisation d’envoi sont publiées avant la bascule, puis testées sur un message réel avec alignement.",
            "L’ancien include et ses clés sont retirés après le dernier envoi, avec contrôle dans les rapports."
          ]
        }
      ]
    }
  }
};
