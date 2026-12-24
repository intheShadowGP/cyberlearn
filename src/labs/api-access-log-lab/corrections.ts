import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "api-access-log-lab",
  "questions": {
    "apil-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Les 200 sur un propriétaire différent : 5003, 5004, 5006 et le PDF de 5008. La 5005 est refusée en 403.",
      "whyWrong": {
        "a": "Le refus 403 sur 5005 ne livre rien.",
        "b": "Ce total inclut la facture de sa propre organisation et des échecs.",
        "c": "Deux ne compte qu’une partie des réponses 200."
      }
    },
    "apil-q2": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La même route sert 5004, qui appartient aussi à cirrus. Le contrôle est incohérent : un autre facteur a dû bloquer 5005."
    },
    "apil-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Le contrat n’autorise que nom et téléphone. Le champ role est accepté, puis la route d’administration répond 200 au même compte.",
      "whyWrong": {
        "c": "La même identité u-77 agit tout au long.",
        "d": "Aucune charge d’injection n’apparaît.",
        "a": "Aucune limite n’est en cause ici."
      }
    },
    "apil-q4": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Couper l’accès et préserver les preuves. La suite est la correction du contrôle et l’évaluation de la violation.",
      "whyWrong": {
        "a": "Cela détruit la preuve nécessaire pour mesurer la fuite.",
        "b": "Une publication aggraverait la divulgation."
      }
    },
    "apil-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Un test croisé à deux identités échoue dès qu’une route sert l’objet d’un autre.",
      "whyWrong": {
        "a": "La performance ne teste pas l’autorisation.",
        "b": "Le certificat ne dit rien des droits.",
        "c": "Sans effet sur les contrôles d’accès."
      }
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Ce qu’il fallait voir"
    },
    {
      "t": "list",
      "items": [
        "Énumération d’identifiants consécutifs par u-77, avec quatre objets d’autrui servis.",
        "Champ `role` accepté par PATCH, puis export d’administration obtenu.",
        "Contrôle d’appartenance incohérent d’un objet à l’autre."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Corrections",
      "text": "Filtrer par organisation dans la requête, liste blanche des champs modifiables, politique de fonction refusée par défaut, test croisé en intégration continue, puis évaluation de la notification de violation."
    }
  ]
};
