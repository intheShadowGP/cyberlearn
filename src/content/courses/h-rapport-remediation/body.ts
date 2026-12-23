import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "h-rapport-remediation",
  "lesson": {
    "intro": "La valeur d’un test d’intrusion ne tient pas à ce que le testeur a réussi à faire, mais à ce que l’organisation corrige ensuite. Un rapport confus laisse les failles en place. Ce cours montre comment écrire des constats que l’on comprend, que l’on peut vérifier et que l’on peut traiter, dans le cadre d’une mission autorisée par écrit.",
    "sections": [
      {
        "id": "lecteurs",
        "title": "Un rapport, plusieurs lecteurs",
        "blocks": [
          {
            "t": "p",
            "text": "La direction veut savoir quel est le risque et quoi décider. L’équipe technique veut savoir où, comment et quoi changer. Un seul bloc de texte ne sert ni l’une ni l’autre : on sépare la **synthèse** et le **détail technique**."
          },
          {
            "t": "table",
            "caption": "Structure courante",
            "head": [
              "Partie",
              "Contenu"
            ],
            "rows": [
              [
                "Synthèse",
                "Risques majeurs, tendance, décisions attendues"
              ],
              [
                "Périmètre et méthode",
                "Ce qui a été testé, quand, avec quelles limites"
              ],
              [
                "Constats",
                "Un par un, avec preuve et correction"
              ],
              [
                "Annexes",
                "Outils, journaux, actions à annuler"
              ]
            ]
          },
          {
            "t": "def",
            "term": "Synthèse",
            "text": "Résumé court, sans jargon, qui permet à un décideur de comprendre le risque et d’arbitrer."
          },
          {
            "t": "p",
            "text": "Écrivez aussi **ce qui n’a pas été testé** : un système exclu, un manque de temps, un accès indisponible. L’absence de constat sur une partie non examinée ne signifie pas qu’elle est saine."
          }
        ]
      },
      {
        "id": "constat",
        "title": "Un constat que l’on peut vérifier",
        "blocks": [
          {
            "t": "p",
            "text": "Un bon constat répond à : quoi, où, comment le reproduire, qu’est-ce que cela permet, comment corriger. Une personne qui n’a pas assisté au test doit pouvoir le refaire."
          },
          {
            "t": "example",
            "title": "Constat rédigé",
            "blocks": [
              {
                "t": "p",
                "text": "**Titre** : un client peut lire la facture d’un autre. **Où** : page de téléchargement des factures de l’application de test. **Étapes** : se connecter avec le compte client A, remplacer le numéro de facture par celui du compte B. **Résultat** : la facture de B s’affiche. **Impact** : divulgation de données personnelles de tous les clients. **Correction** : vérifier côté serveur que la facture appartient à la personne connectée."
              }
            ]
          },
          {
            "t": "def",
            "term": "Preuve",
            "text": "Élément daté montrant le comportement observé : requête et réponse, capture, extrait de journal."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "La preuve ne doit pas devenir une fuite",
            "text": "Masquez mots de passe, jetons et données personnelles, prenez le minimum nécessaire pour démontrer, et protégez le rapport comme un document sensible."
          }
        ]
      },
      {
        "id": "gravite",
        "title": "Gravité : un score et un contexte",
        "blocks": [
          {
            "t": "p",
            "text": "**CVSS** décrit les caractéristiques d’une vulnérabilité et donne un score de 0 à 10. C’est un langage commun utile, mais le score de base ne connaît pas votre organisation : la valeur de la donnée, l’exposition réelle, les protections en place."
          },
          {
            "t": "def",
            "term": "Score de base",
            "text": "Note CVSS calculée sur les propriétés intrinsèques de la faille, sans tenir compte du contexte particulier."
          },
          {
            "t": "p",
            "text": "Annoncez la **priorité** avec sa raison : « score moyen, mais priorité haute car la page est publique et contient des données de santé ». Signalez aussi les **enchaînements** : deux faiblesses modestes peuvent ensemble donner un accès complet."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Signaler sans attendre",
            "text": "Une faille critique activement exploitable ou des traces d’une intrusion réelle se signalent immédiatement au contact prévu, sans attendre le rapport final."
          }
        ]
      },
      {
        "id": "corriger",
        "title": "Recommander ce qui peut être fait",
        "blocks": [
          {
            "t": "p",
            "text": "« Renforcer la sécurité » n’aide personne. Une recommandation dit **quoi changer**, **où**, et comment **vérifier** que c’est fait. Distinguez la mesure immédiate qui réduit le risque et la correction de fond qui traite la cause."
          },
          {
            "t": "def",
            "term": "Cause racine",
            "text": "Raison profonde d’une faille, dont la correction évite qu’elle réapparaisse ailleurs."
          },
          {
            "t": "p",
            "text": "Si la même erreur apparaît dans dix pages, dix constats séparés masquent le vrai problème : il manque un contrôle d’autorisation commun. Regroupez et traitez la cause."
          },
          {
            "t": "p",
            "text": "Demandez aux équipes ce qui est réalisable. Une correction parfaite mais impossible avant un an doit être accompagnée d’une **mesure compensatoire** applicable maintenant."
          }
        ]
      },
      {
        "id": "suivre",
        "title": "Suivre jusqu’à la preuve de correction",
        "blocks": [
          {
            "t": "p",
            "text": "Chaque constat reçoit un **responsable**, une **échéance** et un état. Les délais dépendent de la priorité et sont décidés avec l’organisation, pas imposés par le testeur."
          },
          {
            "t": "def",
            "term": "Contre-test",
            "text": "Nouvelle vérification, après correction, que le comportement fautif n’est plus reproductible et que rien d’équivalent ne reste possible."
          },
          {
            "t": "p",
            "text": "Un ticket fermé n’est pas une preuve. Le contre-test rejoue les étapes, puis essaie des variantes : une autre valeur, une autre méthode, une autre page partageant la même logique."
          },
          {
            "t": "p",
            "text": "Quand une organisation décide de ne pas corriger, elle **accepte le risque** par écrit : qui, pourquoi, jusqu’à quand. Un risque accepté se réexamine à la date prévue."
          },
          {
            "t": "callout",
            "kind": "tip",
            "title": "Nettoyer",
            "text": "Listez les comptes, fichiers et changements créés pendant le test et confirmez leur suppression."
          }
        ]
      },
      {
        "id": "restituer",
        "title": "Présenter les résultats et obtenir des décisions",
        "blocks": [
          {
            "t": "p",
            "text": "Le rapport se lit mieux après une **restitution** : une réunion courte où le testeur explique les principaux constats, répond aux questions et corrige ses propres erreurs. Envoyez un brouillon à l’équipe technique avant la version finale : elle signale un environnement mal compris ou une protection qui n’avait pas été vue."
          },
          {
            "t": "def",
            "term": "Restitution",
            "text": "Réunion de présentation des résultats, où les constats sont expliqués et les suites décidées."
          },
          {
            "t": "p",
            "text": "Le ton compte. Un constat vise un système, pas une personne. « La vérification d’autorisation est absente » permet d’avancer ; « le développeur a mal fait son travail » ferme la discussion et pousse à cacher les problèmes la fois suivante."
          },
          {
            "t": "p",
            "text": "Commencez par ce qui exige une décision, mentionnez aussi ce qui a bien résisté, et terminez par des suites datées, chacune attribuée à une personne nommée. Consignez les désaccords au lieu de les effacer : une équipe peut contester une gravité, et le rapport garde alors les deux points de vue avec leurs arguments, pour que le lecteur puisse juger. Une direction retient trois priorités, rarement quarante."
          },
          {
            "t": "example",
            "title": "Une synthèse utile",
            "blocks": [
              {
                "t": "p",
                "text": "« Un client peut consulter les factures de tous les autres. Nous recommandons de fermer le téléchargement jusqu’au correctif, prévu sous deux semaines. Les accès administrateur ont, eux, résisté à nos essais. Décision demandée : autoriser la coupure temporaire. »"
              }
            ]
          }
        ]
      },
      {
        "id": "synthese",
        "title": "Écrire la synthèse pour les décideurs",
        "blocks": [
          {
            "t": "p",
            "text": "La synthèse est souvent la seule partie lue par la direction. Elle répond en une page à quatre questions : que risque-t-on, à quel point, que faut-il faire d’abord, et qu’est-ce que le test n’a pas couvert. Elle parle de conséquences sur l’activité, pas de noms de vulnérabilités."
          },
          {
            "t": "example",
            "title": "Deux formulations",
            "blocks": [
              {
                "t": "p",
                "text": "« Présence d’une IDOR sur l’API de facturation. »"
              },
              {
                "t": "p",
                "text": "« Tout client connecté peut consulter les factures des autres clients, y compris leurs coordonnées bancaires ; la correction tient à un contrôle côté serveur, à traiter cette semaine. »"
              }
            ]
          },
          {
            "t": "p",
            "text": "Les **limites** doivent être écrites sans détour : périmètre testé, durée, comptes fournis, éléments exclus. Un rapport sans constat grave ne prouve pas qu’un système est sûr ; il indique ce qui n’a pas été trouvé, dans ces conditions."
          }
        ]
      },
      {
        "id": "cvss-contexte",
        "title": "Du score à la priorité",
        "blocks": [
          {
            "t": "p",
            "text": "Le **CVSS** décrit les caractéristiques techniques d’une vulnérabilité : vecteur d’accès, complexité, privilèges et interaction requis, impacts sur la confidentialité, l’intégrité et la disponibilité. Il ne connaît pas votre organisation. Deux failles de même score peuvent avoir des urgences opposées."
          },
          {
            "t": "p",
            "text": "La priorité ajoute le contexte : le service est-il exposé à Internet, l’exploitation est-elle observée dans la nature, les données touchées sont-elles sensibles, existe-t-il une protection compensatoire vérifiée ? Des listes de vulnérabilités activement exploitées, comme le catalogue KEV de la CISA, et des estimations de probabilité comme EPSS apportent des indices complémentaires, sans remplacer le jugement."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Un score seul ne se négocie pas",
            "text": "conservez le vecteur complet et expliquez tout écart entre la gravité technique et la priorité retenue, afin qu’un lecteur puisse contester le raisonnement."
          },
          {"t":"p","text":"Documentez la date de l’évaluation : l’apparition d’un code d’exploitation public peut changer la priorité en quelques jours."}
        ]
      },
      {
        "id": "plan-remediation",
        "title": "Construire un plan de remédiation suivi",
        "blocks": [
          {
            "t": "p",
            "text": "Un constat sans responsable ni date reste ouvert. Le plan associe à chacun une action, un propriétaire, une échéance liée à la priorité, et un **critère de vérification**. On distingue la correction immédiate, qui réduit le risque (désactiver une fonction, filtrer), de la correction de fond, qui supprime la cause."
          },
          {
            "t": "list",
            "items": [
              "Regrouper les constats qui partagent une cause : une bibliothèque d’autorisation manquante en explique souvent plusieurs.",
              "Chercher le même défaut ailleurs, au-delà des cas trouvés par le test.",
              "Ajouter un test automatisé qui échoue si le défaut revient.",
              "Faire accepter par écrit, avec une date de revue, tout risque non corrigé."
            ]
          },
          {
            "t": "p",
            "text": "Le retest rejoue la démonstration d’origine et quelques variantes. Un blocage de la seule requête citée dans le rapport n’est pas une correction. Le statut passe alors à « corrigé et vérifié », « partiellement corrigé » ou « ouvert », avec la preuve correspondante."
          },
          {"t":"p","text":"Suivez le plan dans l’outil déjà utilisé par les équipes plutôt que dans un document à part : un constat absent de leur file de travail est rarement traité. Un point régulier, court, examine les échéances dépassées et les blocages, et remonte à la direction ceux qu’aucune équipe ne peut lever seule."},
          {"t":"p","text":"Clôturez le plan par un bilan : constats corrigés, acceptés et restants, et causes communes à traiter dans les prochains développements."}
        ]
      },
      {
        "id": "restitution-orale",
        "title": "La réunion de restitution",
        "blocks": [
          {
            "t": "p",
            "text": "Le rapport se présente autant qu’il se lit. La réunion de restitution réunit ceux qui décident et ceux qui corrigent. On y commence par les conséquences, puis les trois actions prioritaires, avant d’entrer dans le détail technique avec les équipes concernées."
          },
          {
            "t": "p",
            "text": "Le testeur répond aux objections avec des faits : la preuve, les conditions nécessaires, ce qui a été tenté. Il accepte de revoir une gravité si un élément nouveau apparaît, comme un filtrage que le test n’avait pas vu, et consigne ce changement. Il ne transforme pas la réunion en recherche de coupables : la plupart des défauts viennent de délais, d’héritages ou d’une responsabilité mal définie."
          },
          {
            "t": "example",
            "title": "Objection fréquente",
            "blocks": [
              {
                "t": "p",
                "text": "« Il faut déjà être connecté pour exploiter la faille. » Réponse utile : préciser que n’importe quel client peut ouvrir un compte, ce qui ramène la condition à une simple inscription."
              }
            ]
          },
          {
            "t": "p",
            "text": "La réunion se termine par des engagements écrits : qui corrige quoi, pour quand, et à quelle date a lieu le retest."
          },
          {"t":"p","text":"Prévoyez un support d’une page distinct du rapport complet, que les participants peuvent emporter sans diffuser les détails d’exploitation. La version détaillée reste réservée aux personnes chargées de corriger, avec un canal de transmission protégé."},
          {"t":"p","text":"Envoyez le relevé des décisions dans les jours qui suivent, pendant que les engagements sont encore frais, et indiquez la personne à contacter en cas de question sur un constat. Le testeur reste disponible pendant la correction pour préciser une preuve ou confirmer qu’une solution envisagée traite bien la cause."},
          {"t":"p","text":"Gardez enfin un ton factuel, y compris devant une faille grossière : l’objectif est que les équipes aient envie de corriger et de vous rappeler. Soulignez aussi ce qui était bien protégé, pour que ces mesures soient maintenues."},
          {"t":"p","text":"Proposez enfin une date de vérification des corrections, avec la méthode qui sera employée, pour que la clôture de chaque constat repose sur une preuve."}
        ]
      }
    ],
    "useCases": [
      "Présenter à une direction les trois décisions à prendre après un audit.",
      "Rédiger un constat qu’un développeur peut reproduire seul.",
      "Organiser le suivi et le contre-test des corrections."
    ],
    "commonMistakes": [
      "Coller la sortie brute d’un outil en guise de rapport.",
      "Classer la priorité sur le seul score.",
      "Inclure des mots de passe ou des données réelles dans les preuves.",
      "Considérer un ticket fermé comme une faille corrigée."
    ],
    "bestPractices": [
      "Séparer synthèse et détail.",
      "Donner des étapes de reproduction et une preuve datée.",
      "Justifier la priorité par le contexte.",
      "Contre-tester et consigner les risques acceptés."
    ],
    "keyPoints": [
      "Un rapport sert à décider et à corriger.",
      "Ce qui n’a pas été testé doit être dit.",
      "Le score CVSS ne remplace pas le contexte.",
      "Traiter la cause évite la récidive.",
      "Seul le contre-test confirme la correction."
    ]
  },
  "practice": [
    {
      "id": "reecrire",
      "kind": "guided",
      "title": "Réécrire un constat inutilisable",
      "context": [
        {
          "t": "p",
          "text": "Un brouillon indique : « Faille XSS sur le site. Critique. À corriger. »"
        }
      ],
      "steps": [
        "Listez ce qui manque.",
        "Proposez la structure complète.",
        "Justifiez la gravité."
      ]
    },
    {
      "id": "prioriser",
      "kind": "case",
      "title": "Prioriser trois constats",
      "context": [
        {
          "t": "p",
          "text": "A : bannière serveur révélant la version. B : lecture des dossiers d’autres patients par modification d’un numéro. C : absence d’en-tête de sécurité sur une page d’aide statique."
        }
      ],
      "steps": [
        "Classez-les.",
        "Justifiez en une phrase chacun.",
        "Dites lequel signaler immédiatement."
      ]
    },
      {
        "id": "labo-report-review",
        "kind": "analysis",
        "title": "Relire un constat de test avant envoi",
        "labId": "report-review-lab",
        "context": [
          {
            "t": "p",
            "text": "Réécrivez un constat faible."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et listez les défauts du brouillon.",
          "Rédigez la version corrigée."
        ]
      }
  ],
  "resources": [
    {
      "title": "FIRST — spécification CVSS 4.0",
      "source": "FIRST",
      "url": "https://www.first.org/cvss/v4-0/specification-document"
    },
    {
      "title": "NIST SP 800-115 — guide des tests de sécurité",
      "source": "NIST",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
    },
    {
      "title": "OWASP Web Security Testing Guide — rapports",
      "source": "OWASP",
      "url": "https://owasp.org/www-project-web-security-testing-guide/"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
