import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "l-kubernetes-cluster-avance",
  "practice": {
    "revue-cluster-mal-configure": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Défaut",
            "Impact",
            "Correction"
          ],
          "rows": [
            [
              "Serveur d’API accessible depuis internet",
              "Cible directe, contrôle du cluster en cas d’identifiants compromis",
              "Restreindre l’accès réseau, authentification forte, filtrage"
            ],
            [
              "Compte de service lié à l’administration du cluster",
              "La compromission d’un pod donne tout le cluster",
              "Rôle limité à l’espace de noms et aux ressources utiles"
            ],
            [
              "Pod privilégié avec volume racine de l’hôte",
              "Évasion vers le nœud",
              "Interdire par admission, profil Restricted"
            ],
            [
              "Aucune politique réseau",
              "Mouvement latéral et exfiltration libres",
              "Refus par défaut, autorisations explicites, DNS"
            ],
            [
              "Secrets non chiffrés au repos",
              "Lecture de tous les secrets en cas d’accès au magasin",
              "Chiffrement au repos, gestionnaire de secrets"
            ],
            [
              "Aucun journal d’audit",
              "Aucune détection ni enquête possible",
              "Activer l’audit, exporter hors du cluster"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Ordre** : (1) exposition de l’API et droits du compte de service, (2) pods privilégiés et profils, (3) politiques réseau, (4) secrets, (5) audit. **Vérification** : rejouer les tests (un pod non autorisé ne joint plus la base, la création d’un pod privilégié est refusée, le jeton du compte de service ne permet pas de lire les secrets d’un autre espace de noms) et vérifier la présence du journal d’audit."
        }
      ]
    },
    "revue-rbac": {
      "blocks": [
        {
          "t": "table",
          "head": [
            "Liaison",
            "Risque",
            "Correction"
          ],
          "rows": [
            [
              "A — tous verbes, toutes ressources",
              "Critique : équivalent d’administrateur du cluster pour un compte de pipeline",
              "Rôle limité aux espaces de noms et ressources déployés ; jetons courts"
            ],
            [
              "C — création de pods partout",
              "Élevé : le droit de créer des pods permet souvent d’accéder aux secrets et jetons",
              "Limiter aux espaces de noms concernés, imposer des profils de sécurité par admission"
            ],
            [
              "B — lecture des secrets d’un espace de noms",
              "Moyen : lecture globale des secrets de l’espace",
              "Limiter à des secrets nommés ; vérifier la nécessité"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Audit** : créations de liaisons, usages de rôles d’administration, lectures massives de secrets, créations de pods privilégiés, accès depuis des adresses inhabituelles."
        }
      ]
    },
    "politique-reseau": {
      "blocks": [
        {
          "t": "list",
          "ordered": true,
          "items": [
            "Refus par défaut de l’entrée et de la sortie pour tous les pods de l’espace de noms.",
            "Autoriser le DNS vers le service de résolution.",
            "Autoriser l’entrée du front depuis le contrôleur d’entrée sur le port 8080.",
            "Autoriser le front vers l’API sur le port 3000.",
            "Autoriser l’API vers la base sur le port 5432, et la base à n’accepter que l’API.",
            "Autoriser la sortie de l’API vers les adresses du service de paiement, et rien d’autre."
          ]
        },
        {
          "t": "p",
          "text": "**Tests** : (1) depuis un pod du front, la connexion directe à la base est refusée ; (2) depuis l’API, la connexion à une adresse internet quelconque est refusée sauf le service de paiement ; (3) un pod d’un autre espace de noms ne joint pas la base. Vérifier aussi que le module réseau applique bien les politiques."
        }
      ]
    }
  }
};
