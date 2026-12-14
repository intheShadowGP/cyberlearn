import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "iso-audit-lab",
  "questions": {
    "isoaud-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Une déclaration est un indice, pas une preuve. L’auditeur recherche une preuve objective et vérifiable (compte rendu, journal) avant de conclure, que ce soit pour valider ou pour constater un écart.",
      "whyWrong": {
        "b": "Se fier à la seule parole supprime l’indépendance du contrôle.",
        "c": "Conclure sans avoir cherché la preuve est aussi un défaut de méthode.",
        "d": "L’auditeur constate des faits, il ne les estime pas."
      }
    },
    "isoaud-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Un constat relie une exigence (PR-07, 24 heures) à un fait vérifiable (3 comptes sur 15, délais mesurés). Les formulations générales ou personnelles ne sont ni vérifiables ni exploitables.",
      "whyWrong": {
        "b": "Trop vague : aucun fait ni exigence cités.",
        "c": "Jugement de personnes, sans exigence ni preuve.",
        "d": "Aucune exigence, aucun fait, aucune action exploitable."
      }
    },
    "isoaud-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Réaliser des sauvegardes ne prouve pas que l’on sait restaurer. L’absence répétée du test exigé remet en cause l’atteinte de l’objectif. La majeure se justifie par la répétition et la portée, selon les critères de classement du programme d’audit.",
      "whyWrong": {
        "b": "Les sauvegardes réussies ne démontrent pas la restauration.",
        "c": "Trois cycles manqués dépassent une simple observation.",
        "d": "Le classement relève de l’auditeur selon les critères de l’audit, pas d’un accord de l’audité."
      }
    },
    "isoaud-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Une preuve est vérifiable, sourcée, datée et reliée à une exigence. Choisir les preuves qui arrangent l’audité ruine l’indépendance et l’impartialité de l’audit.",
      "whyWrong": {
        "d": "Une preuve choisie pour arranger l’audité est un biais, pas une preuve."
      }
    },
    "isoaud-q5": {
      "type": "open",
      "model": "Critère : la politique de sauvegarde exige un test de restauration tous les six mois. Preuve : aucun compte rendu de test depuis 18 mois, alors que le journal montre 365 sauvegardes réussies sur 12 mois. Écart : la capacité à restaurer n’est pas démontrée depuis trois cycles. Risque : indisponibilité prolongée ou perte de données lors d’un incident. Cause probable : test ni planifié ni attribué. Action : planifier un test, nommer un responsable, tracer les résultats et contrôler à l’échéance suivante. Classement : majeure, car l’exigence centrale n’est pas appliquée de façon répétée.",
      "criteria": [
        "Le critère cite l’exigence de référence (test de restauration semestriel).",
        "La preuve est un fait vérifiable et chiffré (18 mois, absence de compte rendu).",
        "Le risque est relié à une conséquence concrète pour l’organisation.",
        "Une cause probable et une action corrective avec responsable ou échéance sont proposées.",
        "Le classement est justifié par la répétition et la portée de l’écart."
      ],
      "explanation": "Un bon constat tient en cinq éléments liés : critère, preuve, écart, risque, action."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "Un constat d’audit **relie une exigence à une preuve vérifiable** et en tire un écart. Le classement (majeure, mineure, piste d’amélioration) dépend de la portée et de la répétition de l’écart, selon les critères définis par le programme d’audit."
    },
    {
      "t": "list",
      "items": [
        "**Preuve objective** : vérifiable, datée, sourcée, reliée à l’exigence.",
        "**Zone conforme** : on documente les preuves, on ne fabrique pas d’écart.",
        "**Cause et action** : sans elles, le constat ne permet pas de corriger durablement.",
        "**Indépendance** : l’auditeur ne choisit pas les preuves qui arrangent l’audité."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limites du laboratoire",
      "text": "La société, ses procédures et les constats sont fictifs. Le barème automatique ne juge pas la qualité rédactionnelle : comparez-vous au constat modèle. Les exigences de la norme ISO/IEC 27001 et de l’ISO 19011 doivent être lues dans les textes officiels."
    }
  ]
};
