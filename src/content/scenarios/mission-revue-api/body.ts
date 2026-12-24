import type { ScenarioBody } from '../../scenarios';

export const body: ScenarioBody = {
  "scenarioId": "mission-revue-api",
  "dossier": [
    {
      "t": "callout",
      "kind": "legal",
      "title": "Données fictives",
      "text": "Organisation, personnes, adresses et journaux sont inventés pour l’exercice. N’appliquez ces gestes que sur des systèmes que vous êtes autorisé à examiner."
    },
    {
      "t": "code",
      "lang": "javascript",
      "code": "app.get(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id });\n  res.json(doc);\n});",
      "caption": "Route de lecture"
    },
    {
      "t": "code",
      "lang": "javascript",
      "code": "app.patch(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id, ownerId: req.auth.userId });\n  if (!doc) return res.status(404).end();\n  Object.assign(doc, req.body);\n  await db.documents.save(doc);\n  res.json(doc);\n});",
      "caption": "Route de modification"
    },
    {
      "t": "table",
      "head": [
        "Champ du document",
        "Modifiable par le propriétaire"
      ],
      "rows": [
        [
          "title, content",
          "oui"
        ],
        [
          "ownerId, status, internalNote",
          "non (internalNote jamais visible)"
        ]
      ]
    }
  ],
  "mission": {
    "constraints": [
      "Ne proposez pas de réécrire tout le service.",
      "Chaque constat doit être vérifiable par un test."
    ],
    "deliverables": [
      "Les constats avec impact et gravité.",
      "Le code corrigé des deux routes.",
      "Les tests qui échouent avant et passent après."
    ],
    "rubric": [
      {
        "criterion": "La lecture sans contrôle d’appartenance est identifiée et corrigée.",
        "points": 30
      },
      {
        "criterion": "La modification n’accepte qu’une liste de champs.",
        "points": 30
      },
      {
        "criterion": "`internalNote` n’est jamais renvoyée.",
        "points": 20
      },
      {
        "criterion": "Des tests à deux utilisateurs sont écrits.",
        "points": 20
      }
    ]
  },
  "questions": [
    {
      "id": "misc-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Quel défaut touche la route de lecture ?",
      "options": [
        {
          "id": "a",
          "text": "Un visiteur anonyme lit tout document"
        },
        {
          "id": "b",
          "text": "La route efface le document après lecture"
        },
        {
          "id": "c",
          "text": "Le serveur exécute le contenu du document"
        },
        {
          "id": "d",
          "text": "Tout utilisateur connecté lit tout document"
        }
      ]
    },
    {
      "id": "misc-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Que permet `Object.assign(doc, req.body)` ?",
      "options": [
        {
          "id": "a",
          "text": "Changer le propriétaire ou le statut du document"
        },
        {
          "id": "b",
          "text": "Lire les documents des autres sans les modifier"
        },
        {
          "id": "c",
          "text": "Contourner l’exigence de connexion"
        },
        {
          "id": "d",
          "text": "Injecter une commande dans le système"
        }
      ]
    },
    {
      "id": "misc-q3",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "Quelles corrections sont nécessaires ?",
      "options": [
        {
          "id": "a",
          "text": "Augmenter la taille maximale des requêtes"
        },
        {
          "id": "b",
          "text": "Filtrer la lecture par propriétaire"
        },
        {
          "id": "c",
          "text": "Recopier seulement title et content"
        },
        {
          "id": "d",
          "text": "Ajouter un commentaire dans le code"
        }
      ]
    },
    {
      "id": "misc-q4",
      "type": "truefalse",
      "difficulty": 2,
      "skills": [
        "api-autorisation"
      ],
      "prompt": "La route de modification renvoie aussi `internalNote`, qu’il faut exclure de la réponse."
    },
    {
      "id": "misc-q5",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "api-inventaire"
      ],
      "prompt": "Quel test protège durablement contre le défaut de lecture ?",
      "options": [
        {
          "id": "a",
          "text": "L’utilisateur A lit son document et obtient 200"
        },
        {
          "id": "b",
          "text": "La route répond en moins d’une seconde"
        },
        {
          "id": "c",
          "text": "Le serveur démarre sans erreur"
        },
        {
          "id": "d",
          "text": "L’utilisateur B demande le document de A et obtient 404"
        }
      ]
    }
  ]
};
