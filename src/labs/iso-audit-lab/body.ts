import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "iso-audit-lab",
  "hints": [
    "Un constat s’appuie sur un fait vérifiable (chiffre, date, document), pas sur une impression.",
    "Distinguez l’absence de mise en œuvre répétée d’un écart ponctuel pour choisir entre majeure et mineure.",
    "Une zone conforme se documente (preuves retenues) mais ne donne pas lieu à un constat d’écart."
  ],
  "questions": [
    {
      "id": "isoaud-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-preuves"
      ],
      "prompt": "Un responsable affirme que les sauvegardes sont testées chaque semestre mais ne fournit aucun compte rendu. Comment l’auditeur doit-il traiter cette affirmation ?",
      "options": [
        {
          "id": "a",
          "text": "La considérer comme une déclaration non prouvée et demander une preuve objective"
        },
        {
          "id": "b",
          "text": "L’accepter, car le responsable connaît son domaine"
        },
        {
          "id": "c",
          "text": "La rejeter et conclure à une non-conformité majeure sans autre vérification"
        },
        {
          "id": "d",
          "text": "La remplacer par sa propre estimation"
        }
      ]
    },
    {
      "id": "isoaud-q2",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "au-constats"
      ],
      "prompt": "Quelle formulation constitue un constat d’écart correctement fondé ?",
      "options": [
        {
          "id": "a",
          "text": "« 3 comptes sur 15 départs ont été retirés après 9 à 14 jours alors que la procédure PR-07 impose 24 heures »"
        },
        {
          "id": "b",
          "text": "« La gestion des départs est insuffisante »"
        },
        {
          "id": "c",
          "text": "« Le service informatique manque de sérieux »"
        },
        {
          "id": "d",
          "text": "« Il faudrait tout revoir »"
        }
      ]
    },
    {
      "id": "isoaud-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "au-constats"
      ],
      "prompt": "Le test de restauration exigé tous les six mois n’a pas eu lieu depuis dix-huit mois, alors que les sauvegardes réussissent chaque jour. Quel classement est le plus défendable ?",
      "options": [
        {
          "id": "a",
          "text": "Non-conformité majeure : une exigence centrale n’est pas appliquée de façon répétée et la capacité de restauration n’est pas démontrée"
        },
        {
          "id": "b",
          "text": "Conforme, car les sauvegardes quotidiennes réussissent"
        },
        {
          "id": "c",
          "text": "Simple observation sans suite"
        },
        {
          "id": "d",
          "text": "Aucun classement possible sans l’accord de l’audité"
        }
      ]
    },
    {
      "id": "isoaud-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "au-preuves",
        "au-constats"
      ],
      "prompt": "Quelles qualités doit présenter une preuve d’audit ?",
      "options": [
        {
          "id": "a",
          "text": "Elle est vérifiable"
        },
        {
          "id": "b",
          "text": "Elle est datée et sa source est identifiée"
        },
        {
          "id": "c",
          "text": "Elle est rapprochée de l’exigence auditée"
        },
        {
          "id": "d",
          "text": "Elle est choisie parce qu’elle arrange l’audité"
        }
      ]
    },
    {
      "id": "isoaud-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "au-constats",
        "au-actions"
      ],
      "prompt": "Rédigez en 5 à 8 lignes le constat de la zone « sauvegardes » : critère, preuve, écart, risque, cause probable, action et classement."
    }
  ]
};
