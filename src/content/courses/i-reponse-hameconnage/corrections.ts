// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "i-reponse-hameconnage",
  questions: {
    "i-phish-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Un signalement rapide permet d’agir ; la peur du blâme fait taire les suivants.",
      "whyWrong": {
        "a": "Les autres n’oseront plus signaler.",
        "b": "L’équipe perdrait un temps précieux.",
        "c": "Le dommage aurait tout le temps de s’étendre."
      }
    },
    "i-phish-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Les en-têtes de l’original sont nécessaires pour analyser le trajet et l’authentification.",
      "whyWrong": {
        "b": "L’image ne contient aucun en-tête.",
        "d": "Rien ne pourrait être vérifié.",
        "c": "Le trajet et les liens réels seraient perdus."
      }
    },
    "i-phish-q3": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Actions réalisées, appareil et heure déterminent quoi faire et dans quel délai.",
      "whyWrong": {
        "c": "Aucun effet sur la réponse.",
        "b": "Aucune information utile à l’incident."
      }
    },
    "i-phish-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un retour montre que l’alerte a été traitée et qu’elle valait la peine. Un bref message suffit, sans détails sensibles."
    },
    "i-phish-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "L’isolement protège le poste et évite de propager la menace.",
      "whyWrong": {
        "d": "Le poste serait exposé au piège.",
        "a": "Le risque se multiplierait.",
        "b": "La diffusion toucherait encore plus de monde."
      }
    },
    "i-phish-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "La visite confirme que l’adresse est active et que la personne réagit.",
      "whyWrong": {
        "a": "Un lien seul n’a pas forcément cet effet.",
        "c": "Visiter une page ne change pas ce mot de passe.",
        "d": "Le message reste dans la boîte."
      }
    },
    "i-phish-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "L’écriture neutralisée reste lisible par un humain sans devenir un lien.",
      "whyWrong": {
        "d": "L’adresse reste parfaitement lisible.",
        "a": "Écrire autrement ne bloque rien.",
        "b": "Elle doit au contraire rester comprise."
      }
    },
    "i-phish-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ce nom se choisit librement ; seule l’adresse et les contrôles renseignent."
    },
    "i-phish-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "La soumission peut partager le contenu : on demande un accord ou on analyse en interne.",
      "whyWrong": {
        "a": "Beaucoup partagent les fichiers soumis.",
        "c": "Le nom ne change pas le contenu.",
        "b": "Les données qu’il contient restent sensibles."
      }
    },
    "i-phish-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Chaque relais ajoute sa ligne au-dessus des précédentes. Les dates de chaque ligne aident à vérifier cet ordre.",
      "whyWrong": {
        "d": "La ligne du haut est la plus récente.",
        "c": "L’ordre reflète le trajet, pas les noms.",
        "b": "Toutes les étapes renseignent."
      }
    },
    "i-phish-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Une réponse détournée vers un autre domaine est un signe d’alerte. Comparez-la toujours avec l’adresse affichée.",
      "whyWrong": {
        "c": "Ce rôle revient aux lignes Received.",
        "a": "La date a son propre en-tête.",
        "d": "Ce résultat figure dans Authentication-Results."
      }
    },
    "i-phish-q12": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un domaine d’attaquant bien configuré ou un compte compromis réussissent aussi ces contrôles."
    },
    "i-phish-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "DMARC exige que le domaine authentifié corresponde à celui que la personne voit.",
      "whyWrong": {
        "c": "La taille n’intervient pas ici.",
        "a": "SPF contribue à DMARC quand il est aligné.",
        "b": "Ces contrôles portent sur l’expéditeur."
      }
    },
    "i-phish-q14": {
      "type": "short",
      "accepted": [
        "DMARC"
      ],
      "explanation": "DMARC s’appuie sur SPF et DKIM et demande un domaine aligné avec From."
    },
    "i-phish-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "D’autres ont pu cliquer sans rien dire. Interrogez les journaux dès le premier signalement.",
      "whyWrong": {
        "d": "La capacité des boîtes n’est pas en jeu.",
        "a": "Recevoir un message n’est pas une faute.",
        "b": "Chercher un coupable freine les signalements."
      }
    },
    "i-phish-q16": {
      "type": "multi",
      "correct": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Ils montrent qui a reçu, visité et ce qui s’est passé ensuite sur les comptes.",
      "whyWrong": {
        "c": "Il ne trace aucun message.",
        "b": "Ils ne tracent ni messages ni clics."
      }
    },
    "i-phish-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Il permet de chercher la même menace dans d’autres journaux et de la bloquer.",
      "whyWrong": {
        "d": "Elle ne se cherche pas dans des journaux.",
        "b": "Elle n’identifie aucune menace.",
        "c": "Trop général pour rechercher automatiquement."
      }
    },
    "i-phish-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "La réponse se proportionne aux actions réellement effectuées.",
      "whyWrong": {
        "c": "Aucun élément ne le justifie.",
        "d": "La personne perdrait son outil sans raison.",
        "a": "La mesure paralyserait le travail."
      }
    },
    "i-phish-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Le mot de passe et les sessions ouvertes sont deux accès distincts à couper.",
      "whyWrong": {
        "a": "L’attaquant aurait tout son temps.",
        "c": "Cela détruit des preuves et le travail.",
        "b": "L’accès resterait intact."
      }
    },
    "i-phish-q20": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Ces trois éléments permettent à un attaquant de revenir après le changement de mot de passe.",
      "whyWrong": {
        "e": "Elle ne révèle aucun accès persistant.",
        "b": "Elle ne donne aucun accès à l’attaquant."
      }
    },
    "i-phish-q21": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des sessions et jetons peuvent rester valides : il faut les révoquer explicitement."
    },
    "i-phish-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "Un canal indépendant du message empêche l’attaquant de confirmer sa propre fraude.",
      "whyWrong": {
        "c": "La réponse irait à l’attaquant.",
        "a": "Ce numéro appartient peut-être à l’escroc.",
        "d": "La relance ne prouve rien."
      }
    },
    "i-phish-q23": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il faut prévenir les responsables de la protection des données, qui évaluent les obligations."
    },
    "i-phish-q24": {
      "type": "single",
      "correct": "c",
      "explanation": "Écrite à froid, elle évite d’hésiter au moment où le temps compte. Testez-la par un exercice de temps en temps.",
      "whyWrong": {
        "a": "Des mots de passe ne s’écrivent jamais là.",
        "b": "Elle décrit des actions, pas des coupables.",
        "d": "La fiche sert à répondre, pas à piéger."
      }
    },
    "i-phish-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "La règle agit côté serveur, sans que l’attaquant ait besoin de se reconnecter.",
      "whyWrong": {
        "b": "La longueur n’envoie pas de courrier.",
        "c": "Retirer un message n’en transfère aucun.",
        "d": "L’heure ne choisit pas de destinataire."
      }
    },
    "i-phish-q26": {
      "type": "open",
      "model": "Remercier et recueillir les faits, réinitialiser, fermer sessions et jetons, vérifier règles et méthodes ajoutées, examiner les connexions, chercher les autres destinataires, retirer le message, bloquer le domaine et consigner.",
      "criteria": [
        "Coupe tous les accès",
        "Cherche la persistance et l’étendue",
        "Consigne et informe sans blâmer"
      ],
      "explanation": "La priorité est de couper l’accès, puis de vérifier ce que l’attaquant a laissé."
    },
    "i-phish-q27": {
      "type": "open",
      "model": "Les contrôles confirment le domaine, pas l’intention : vérifier si le domaine est le bon ou un sosie, envisager un compte compromis, confirmer par un canal connu, chercher des règles ou connexions anormales, bloquer le paiement en attendant.",
      "criteria": [
        "Distingue authentification et légitimité",
        "Envisage sosie ou compte compromis",
        "Vérifie par un canal indépendant"
      ],
      "explanation": "La demande inhabituelle se juge sur le fond, même si la technique est conforme."
    },
    "i-phish-q28": {
      "type": "short",
      "accepted": [
        "hameçonnage",
        "phishing",
        "hameconnage"
      ],
      "explanation": "L’hameçonnage imite un interlocuteur de confiance pour obtenir une action. Elle reste la porte d’entrée la plus courante."
    },
    "i-phish-q29": {
      "type": "single",
      "correct": "d",
      "explanation": "Des échanges ont pu avoir lieu avant le blocage. Vérifiez aussi les messages envoyés vers ce domaine.",
      "whyWrong": {
        "a": "La mesure serait absurde.",
        "b": "Le travail serait paralysé.",
        "c": "Cela créerait une faille majeure."
      }
    },
    "i-phish-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La confiance fait remonter les alertes tôt, ce qui réduit les dégâts. On mesure ainsi la confiance autant que la vigilance."
    },
    "i-phish-q31": {
      "type": "single",
      "correct": "a",
      "explanation": "C’est la période pendant laquelle l’attaquant peut continuer d’agir. Suivez ce chiffre d’un incident à l’autre.",
      "whyWrong": {
        "c": "Ce délai ne dépend pas de votre équipe.",
        "b": "Il mesure un calendrier, pas une réaction.",
        "d": "La pause déjeuner ne borne aucune action de l’attaquant."
      }
    },
    "i-phish-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "Le signalement permet de retirer l’affiche et de chercher qui l’a utilisée.",
      "whyWrong": {
        "b": "Vous iriez sur la page piégée.",
        "a": "D’autres risqueraient de le suivre.",
        "d": "Le secret serait livré à l’attaquant."
      }
    },
    "i-phish-q33": {
      "type": "single",
      "correct": "b",
      "explanation": "Il faut refuser la demande, la signaler et changer le mot de passe sans attendre.",
      "whyWrong": {
        "a": "Une mise à jour ne demande pas d’approuver une connexion.",
        "c": "Une horloge ne sollicite personne.",
        "d": "Un envoi de fichier ne passe pas par là."
      }
    },
    "i-phish-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’approbation ouvre la session à la personne qui envoie les demandes."
    },
    "i-phish-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "La personne doit savoir où alerter quel que soit le moyen employé.",
      "whyWrong": {
        "d": "La facturation n’est pas le sujet.",
        "b": "Le courrier électronique demeure.",
        "c": "Aucune écoute n’est impliquée."
      }
    },
    "i-phish-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une résolution de ce nom indique un contact probable à vérifier."
    },
    "i-phish-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Le texte est libre : seule la destination dit où l’on irait.",
      "whyWrong": {
        "b": "L’apparence d’un lien s’imite facilement.",
        "a": "Le poids ne révèle pas le lien.",
        "c": "Cela n’indique pas où mène le lien."
      }
    },
    "i-phish-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "L’action réalisée et la valeur du compte déterminent le risque immédiat.",
      "whyWrong": {
        "b": "Le nom ne dit rien du danger.",
        "d": "L’ancienneté ne mesure pas l’exposition.",
        "a": "L’attente laisse l’attaquant agir."
      }
    },
    "i-phish-q39": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le message part réellement du domaine et avec ses signatures."
    },
    "i-phish-q40": {
      "type": "single",
      "correct": "b",
      "explanation": "La chronologie sert à mesurer le délai, l’étendue et à expliquer les décisions.",
      "whyWrong": {
        "a": "Un jugement n’aide pas l’enquête.",
        "c": "Un secret ne se consigne jamais.",
        "d": "Intrusion inutile dans la vie privée."
      }
    },
    "i-phish-q41": {
      "type": "single",
      "correct": "a",
      "explanation": "Le blocage protège ceux qui liront le message plus tard, depuis le réseau couvert.",
      "whyWrong": {
        "d": "Le message reste dans les boîtes.",
        "b": "Les comptes ne sont pas modifiés.",
        "c": "Le site reste en ligne ailleurs."
      }
    }
  },
};
