import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "crisis-simulation-lab",
  "questions": {
    "crisim-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Isoler limite la propagation sans détruire les traces utiles à l’enquête et à la restauration. Réinstaller tout de suite efface les preuves, attendre laisse l’attaque progresser.",
      "whyWrong": {
        "b": "Réinstaller sans copie détruit les preuves et ne règle pas la cause.",
        "c": "Attendre laisse l’attaque se propager.",
        "d": "Payer n’est pas une décision à prendre à chaud, ni une action de première intention."
      }
    },
    "crisim-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Une cellule structurée (décideur, coordination, technique, juridique, communication) évite les ordres contradictoires et fournit une traçabilité utile au retour d’expérience.",
      "whyWrong": {
        "b": "La crise concerne aussi les métiers, le juridique et la communication.",
        "c": "La direction doit au contraire être informée et décider.",
        "d": "Le rôle d’un décideur est de trancher à temps."
      }
    },
    "crisim-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Une affirmation démentie plus tard détruit la confiance et peut engager la responsabilité. On communique sur le certain, on nomme l’incertain et on annonce la prochaine échéance.",
      "whyWrong": {
        "b": "Rassurer par une affirmation non vérifiée est risqué si elle est démentie.",
        "c": "Le silence laisse place aux rumeurs et aux fuites.",
        "d": "Désigner un coupable sans éléments est contre-productif et risqué."
      }
    },
    "crisim-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "On restaure dans l’ordre des priorités métier, depuis des sauvegardes vérifiées, après avoir éradiqué la cause. Tout relancer sans contrôle expose à une réinfection.",
      "whyWrong": {
        "d": "Relancer sans contrôle expose à une réinfection et à un second arrêt."
      }
    },
    "crisim-q5": {
      "type": "open",
      "model": "Ce matin, nous avons détecté une attaque informatique de type rançongiciel qui chiffre une partie de nos serveurs. À ce stade, l’analyse est en cours : nous ne savons pas encore si des données ont été consultées ou copiées. Nous avons isolé les systèmes touchés, activé la cellule de crise et prévenu les autorités compétentes. Merci de ne pas ouvrir de pièce jointe suspecte, de ne pas rallumer un poste éteint et de signaler tout comportement inhabituel au numéro dédié. Prochain point à 14 h, ou plus tôt en cas de nouvelle information.",
      "criteria": [
        "Les faits établis sont annoncés sans détail technique inutile.",
        "L’inconnu est reconnu explicitement, sans promesse non vérifiée.",
        "Les mesures prises sont indiquées.",
        "Des consignes claires sont données aux collaborateurs.",
        "La prochaine communication et un point de contact sont annoncés."
      ],
      "explanation": "Un message de crise est factuel, honnête sur l’incertain, actionnable et daté."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "Une crise cyber se gagne par la **préparation** et par la **qualité des décisions sous incertitude** : isoler sans détruire les preuves, structurer la cellule, évaluer sans attendre la certitude, ne rien décider seul sur la rançon, restaurer par priorités depuis des sauvegardes vérifiées."
    },
    {
      "t": "list",
      "items": [
        "**Communication** : faits établis, inconnus, mesures, consignes, prochaine échéance.",
        "**Notification** : le délai court à partir de la prise de connaissance. Vérifiez les obligations applicables à votre organisation (RGPD, NIS2, secteur).",
        "**RETEX** : enseignements concrets, actions avec responsable et échéance.",
        "**Paiement d’une rançon** : décision collective et encadrée juridiquement, jamais à chaud."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limites du laboratoire",
      "text": "Scénario fictif et jauges simplifiées. Le barème du message repose sur des critères lexicaux : il ne remplace pas la relecture par une personne compétente. Les obligations de notification sont à vérifier dans les textes officiels."
    }
  ]
};
