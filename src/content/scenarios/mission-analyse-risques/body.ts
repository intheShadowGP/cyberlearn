import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-analyse-risques",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, personnes, adresses et journaux sont inventés pour l’exercice. N’appliquez ces gestes que sur des systèmes que vous êtes autorisé à examiner."
    },
    {
      "t": "table",
      "head": [
        "Élément",
        "Description"
      ],
      "rows": [
        [
          "Données",
          "Identité, motif de consultation, horaire"
        ],
        [
          "Hébergement",
          "Prestataire externe, administration par un seul compte partagé"
        ],
        [
          "Accès patient",
          "Lien reçu par SMS, sans expiration"
        ],
        [
          "Sauvegarde",
          "Quotidienne, sur le même compte, jamais restaurée"
        ]
      ]
    },
    {
      "t": "table",
      "head": [
        "Source de risque",
        "Objectif visé"
      ],
      "rows": [
        [
          "Cybercriminel",
          "Extorsion"
        ],
        [
          "Proche indiscret",
          "Connaître un motif de consultation"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "Budget limité : au plus quatre mesures avant l’ouverture.",
      "Le service doit rester utilisable par des patients peu à l’aise avec le numérique.",
      "Les données de santé exigent une attention particulière."
    ],
    "deliverables": [
      "Trois événements redoutés avec leur gravité.",
      "Deux scénarios complets, de la source à l’impact.",
      "Quatre mesures priorisées et le risque résiduel."
    ],
    "rubric": [
      {
        "criterion": "Les événements redoutés décrivent un impact métier sur des personnes.",
        "points": 20
      },
      {
        "criterion": "Chaque scénario relie source, chemin et conséquence aux éléments fournis.",
        "points": 30
      },
      {
        "criterion": "Les mesures réduisent un scénario identifié et tiennent les contraintes.",
        "points": 30
      },
      {
        "criterion": "Le risque résiduel est énoncé et soumis à une décision.",
        "points": 20
      }
    ]
  },
  "questions": [
    {
      "id": "misr-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "m-ebp-cadrage"
      ],
      "prompt": "Quel énoncé est un événement redouté ?",
      "options": [
        {
          "id": "a",
          "text": "L’hébergeur utilise un système d’exploitation libre"
        },
        {
          "id": "b",
          "text": "Le centre envoie des SMS aux patients"
        },
        {
          "id": "c",
          "text": "Le budget de l’année est limité"
        },
        {
          "id": "d",
          "text": "Un tiers prend connaissance d’un motif de consultation"
        }
      ]
    },
    {
      "id": "misr-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "m-ebp-operationnel"
      ],
      "prompt": "Quel élément rend une extorsion la plus destructrice ?",
      "options": [
        {
          "id": "a",
          "text": "Sauvegarde sur le même compte et jamais restaurée"
        },
        {
          "id": "b",
          "text": "Horaires des rendez-vous visibles par le patient"
        },
        {
          "id": "c",
          "text": "Envoi du lien au numéro du patient"
        },
        {
          "id": "d",
          "text": "Usage d’un prestataire externe"
        }
      ]
    },
    {
      "id": "misr-q3",
      "type": "multi",
      "difficulty": 2,
      "skills": [
        "m-ebp-traitement"
      ],
      "prompt": "Quelles mesures agissent sur le compte d’administration partagé ?",
      "options": [
        {
          "id": "a",
          "text": "Envoi du mot de passe à toute l’équipe"
        },
        {
          "id": "b",
          "text": "Comptes individuels avec authentification multifacteur"
        },
        {
          "id": "c",
          "text": "Journalisation des actions d’administration"
        },
        {
          "id": "d",
          "text": "Changement de la couleur du portail"
        }
      ]
    },
    {
      "id": "misr-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "m-ebp-traitement"
      ],
      "prompt": "Après les quatre mesures, le risque résiduel peut être considéré comme nul."
    },
    {
      "id": "misr-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "m-ebp-pilotage"
      ],
      "prompt": "Quand revoir cette analyse ?",
      "options": [
        {
          "id": "a",
          "text": "Seulement après un incident grave et confirmé"
        },
        {
          "id": "b",
          "text": "Jamais, le document est définitif"
        },
        {
          "id": "c",
          "text": "Chaque fois qu’un patient prend rendez-vous"
        },
        {
          "id": "d",
          "text": "À tout changement important et à échéance prévue"
        }
      ]
    }
  ]
};
