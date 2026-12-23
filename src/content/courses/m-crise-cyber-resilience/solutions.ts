import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "m-crise-cyber-resilience",
  "practice": {
    "bascule-crise": {
      "blocks": [
        {
          "t": "p",
          "text": "**Crise** : activité arrêtée (caisses, entrepôt), plusieurs serveurs chiffrés, demande de rançon, pression médiatique dès 9 h, possible fuite de données."
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Activer la cellule (directeur de crise, pilote technique, communication, juridique et protection des données, métiers).",
            "Confiner : isoler les segments, préserver les preuves, ne pas éteindre sans avis technique.",
            "Activer les modes dégradés des magasins et de l’entrepôt.",
            "Poser un porte-parole unique ; message prudent au journaliste (« enquête en cours »).",
            "Évaluer les obligations de notification et ouvrir la grille de suivi.",
            "Informer l’assureur et les prestataires de réponse selon le contrat."
          ]
        },
        {
          "t": "p",
          "text": "**Canaux** : outils hors du système touché (téléphones, messagerie indépendante, annuaire hors ligne), car la messagerie et l’annuaire peuvent être compromis."
        }
      ]
    },
    "ordre-reprise": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Annuaire d’identités, reconstruit sur un socle sain : tout en dépend.",
            "Encaissement et entrepôt : impact métier immédiat, dépendants de l’annuaire.",
            "Messagerie : coordination et communication, après assainissement.",
            "Comptabilité, puis site vitrine : impact plus différé."
          ]
        },
        {
          "t": "list",
          "items": [
            "**Contrôles** : intégrité et date des sauvegardes vérifiées sur un environnement isolé, analyse de compromission, tests fonctionnels, surveillance renforcée à la remise en service.",
            "**À renouveler** : mots de passe, secrets, clés, certificats et comptes à privilèges ; comptes de service."
          ]
        },
        {
          "t": "p",
          "text": "Ne pas restaurer une sauvegarde sans vérifier qu’elle est antérieure à la compromission et saine."
        }
      ]
    },
    "conception-exercice": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "**Objectifs** : tester le déclenchement de la cellule et la cadence ; tester la communication et les notifications ; tester l’arbitrage entre isolation et continuité."
          ]
        },
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Un journaliste demande si des données clients ont fuité.",
            "Un fournisseur critique signale une anomalie similaire.",
            "On découvre que les sauvegardes récentes sont chiffrées.",
            "Un salarié clé tombe malade, la relève est à organiser."
          ]
        },
        {
          "t": "p",
          "text": "**Restitution** : débriefing à chaud, grille d’observation (rôles, décisions, délais, communication), plan d’actions avec responsables et échéances, suivi en revue de direction. L’exercice reste fictif et n’agit sur aucun système réel."
        }
      ]
    },
    "labo-crise": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Une décision défendable indique ce qui était su à ce moment et ce qui sera revu.",
            "Les actions du retour d’expérience ont un responsable et une date."
          ]
        }
      ]
    }
  }
};
