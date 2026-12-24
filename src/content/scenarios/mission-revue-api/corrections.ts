import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mission-revue-api",
  "questions": {
    "misc-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "La connexion est exigée, l’appartenance ne l’est pas.",
      "whyWrong": {
        "a": "`requireLogin` bloque les anonymes.",
        "b": "Aucune suppression n’apparaît.",
        "c": "Le contenu est seulement renvoyé."
      }
    },
    "misc-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Tous les champs envoyés sont recopiés, même interdits.",
      "whyWrong": {
        "b": "La recherche filtre déjà par propriétaire.",
        "c": "La connexion reste exigée.",
        "d": "Aucune commande n’est exécutée."
      }
    },
    "misc-q3": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Contrôle d’objet et liste blanche de champs.",
      "whyWrong": {
        "d": "Il n’impose rien.",
        "a": "Sans rapport avec les droits d’accès au document."
      }
    },
    "misc-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’objet complet est renvoyé : il faut construire une sortie dédiée."
    },
    "misc-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "C’est le refus attendu qui échoue si le filtre disparaît.",
      "whyWrong": {
        "a": "Il passe aussi avec le défaut.",
        "b": "Il mesure la performance.",
        "c": "Il ne teste aucun droit."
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
      "text": "La route correcte pour la recherche peut rester fautive en écriture. Chaque opération se relit séparément, entrée comme sortie."
    }
  ],
  "model": [
    {
      "t": "list",
      "items": [
        "Constat 1 (élevé) : lecture sans appartenance. Constat 2 (élevé) : affectation de masse. Constat 3 (moyen) : `internalNote` divulguée."
      ]
    },
    {
      "t": "code",
      "lang": "javascript",
      "caption": "Route de lecture corrigée",
      "code": "const view = (d) => ({ id: d.id, title: d.title, content: d.content });\n\napp.get(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id, ownerId: req.auth.userId });\n  if (!doc) return res.status(404).end();\n  res.json(view(doc));\n});"
    },
    {
      "t": "code",
      "lang": "javascript",
      "caption": "Route de modification corrigée",
      "code": "app.patch(\"/v1/documents/:id\", requireLogin, async (req, res) => {\n  const doc = await db.documents.findOne({ id: req.params.id, ownerId: req.auth.userId });\n  if (!doc) return res.status(404).end();\n  const { title, content } = req.body;\n  if (title !== undefined) doc.title = String(title);\n  if (content !== undefined) doc.content = String(content);\n  await db.documents.save(doc);\n  res.json(view(doc));\n});"
    },
    {
      "t": "p",
      "text": "Tests (ils échouent avant correction et passent après)"
    },
    {
      "t": "list",
      "items": [
        "lecture du document d’un autre utilisateur → 404",
        "modification de `ownerId` et `status` → champs inchangés",
        "la réponse ne contient jamais `internalNote`"
      ]
    }
  ]
};
