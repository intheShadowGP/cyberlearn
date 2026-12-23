import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "i-phish-q1",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Une personne avoue avoir cliqué sur un lien suspect. Quelle réaction favorise la sécurité ?",
    "o": [
      "La remercier et recueillir les faits",
      "La réprimander devant tous ses collègues de bureau",
      "Lui demander de ne rien dire",
      "Attendre qu’un problème apparaisse"
    ],
    "e": "Un signalement rapide permet d’agir ; la peur du blâme fait taire les suivants.",
    "w": {
      "1": "Les autres n’oseront plus signaler.",
      "2": "L’équipe perdrait un temps précieux.",
      "3": "Le dommage aurait tout le temps de s’étendre."
    }
  },
  {
    "id": "i-phish-q2",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Sous quelle forme demander le message suspect ?",
    "o": [
      "Transmis en pièce jointe, avec ses en-têtes",
      "Une capture d’écran prise rapidement au téléphone",
      "Un résumé oral de quelques mots",
      "Une copie du seul texte collé"
    ],
    "e": "Les en-têtes de l’original sont nécessaires pour analyser le trajet et l’authentification.",
    "w": {
      "1": "L’image ne contient aucun en-tête.",
      "2": "Rien ne pourrait être vérifié.",
      "3": "Le trajet et les liens réels seraient perdus."
    }
  },
  {
    "id": "i-phish-q3",
    "t": "multi",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Quelles questions fixent l’urgence d’un signalement ? (plusieurs réponses)",
    "o": [
      "Un mot de passe a-t-il été saisi ?",
      "Une pièce jointe a-t-elle été exécutée ?",
      "Depuis quel appareil et à quelle heure ?",
      "Quelle est la marque de la chaise ?",
      "Quel est le plat préféré ?"
    ],
    "k": 3,
    "e": "Actions réalisées, appareil et heure déterminent quoi faire et dans quel délai.",
    "w": {
      "3": "Aucun effet sur la réponse.",
      "4": "Aucune information utile à l’incident."
    }
  },
  {
    "id": "i-phish-q4",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Répondre à la personne qui a signalé encourage les futurs signalements.",
    "v": true,
    "e": "Un retour montre que l’alerte a été traitée et qu’elle valait la peine. Un bref message suffit, sans détails sensibles."
  },
  {
    "id": "i-phish-q5",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-examine"
    ],
    "p": "Comment examiner un lien suspect ?",
    "o": [
      "Dans un environnement isolé, sans l’ouvrir ailleurs",
      "En cliquant simplement sur son poste de travail habituel",
      "En l’envoyant à des collègues pour avis",
      "En le publiant sur un réseau social"
    ],
    "e": "L’isolement protège le poste et évite de propager la menace.",
    "w": {
      "1": "Le poste serait exposé au piège.",
      "2": "Le risque se multiplierait.",
      "3": "La diffusion toucherait encore plus de monde."
    }
  },
  {
    "id": "i-phish-q6",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "Pourquoi visiter un lien peut-il renseigner l’attaquant ?",
    "o": [
      "Il peut contenir un identifiant du destinataire",
      "Il chiffre aussitôt tout le disque dur du visiteur",
      "Il change le mot de passe de l’analyste",
      "Il supprime le message d’origine"
    ],
    "e": "La visite confirme que l’adresse est active et que la personne réagit.",
    "w": {
      "1": "Un lien seul n’a pas forcément cet effet.",
      "2": "Visiter une page ne change pas ce mot de passe.",
      "3": "Le message reste dans la boîte."
    }
  },
  {
    "id": "i-phish-q7",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-examine"
    ],
    "p": "À quoi sert d’écrire « hxxps://site[.]invalid » dans un rapport ?",
    "o": [
      "À empêcher un clic accidentel",
      "À chiffrer l’adresse du site",
      "À rendre le site inaccessible",
      "À cacher l’adresse à l’équipe"
    ],
    "e": "L’écriture neutralisée reste lisible par un humain sans devenir un lien.",
    "w": {
      "1": "L’adresse reste parfaitement lisible.",
      "2": "Écrire autrement ne bloque rien.",
      "3": "Elle doit au contraire rester comprise."
    }
  },
  {
    "id": "i-phish-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "Le nom affiché d’un expéditeur garantit son identité.",
    "v": false,
    "e": "Ce nom se choisit librement ; seule l’adresse et les contrôles renseignent."
  },
  {
    "id": "i-phish-q9",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-examine"
    ],
    "p": "Un document suspect contient la liste des salaires. Peut-on l’envoyer à un service d’analyse public ?",
    "o": [
      "Non, il pourrait devenir consultable par d’autres",
      "Oui, car ces services restent toujours strictement privés",
      "Oui, si on le renomme avant l’envoi",
      "Oui, car un fichier infecté est sans valeur"
    ],
    "e": "La soumission peut partager le contenu : on demande un accord ou on analyse en interne.",
    "w": {
      "1": "Beaucoup partagent les fichiers soumis.",
      "2": "Le nom ne change pas le contenu.",
      "3": "Les données qu’il contient restent sensibles."
    }
  },
  {
    "id": "i-phish-q10",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Dans quel sens lire les lignes Received ?",
    "o": [
      "De bas en haut, depuis l’origine",
      "De haut en bas, depuis l’origine",
      "Par ordre alphabétique des serveurs",
      "Seule la première ligne compte"
    ],
    "e": "Chaque relais ajoute sa ligne au-dessus des précédentes. Les dates de chaque ligne aident à vérifier cet ordre.",
    "w": {
      "1": "La ligne du haut est la plus récente.",
      "2": "L’ordre reflète le trajet, pas les noms.",
      "3": "Toutes les étapes renseignent."
    }
  },
  {
    "id": "i-phish-q11",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Que désigne l’en-tête Reply-To ?",
    "o": [
      "L’adresse qui recevra la réponse",
      "Le premier serveur qui a relayé le message",
      "La date d’envoi réelle du message",
      "Le résultat du contrôle DMARC"
    ],
    "e": "Une réponse détournée vers un autre domaine est un signe d’alerte. Comparez-la toujours avec l’adresse affichée.",
    "w": {
      "1": "Ce rôle revient aux lignes Received.",
      "2": "La date a son propre en-tête.",
      "3": "Ce résultat figure dans Authentication-Results."
    }
  },
  {
    "id": "i-phish-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Un message qui réussit SPF, DKIM et DMARC est forcément légitime.",
    "v": false,
    "e": "Un domaine d’attaquant bien configuré ou un compte compromis réussissent aussi ces contrôles."
  },
  {
    "id": "i-phish-q13",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-headers"
    ],
    "p": "SPF réussit pour envoi.invalid mais DMARC échoue pour l’adresse affichée. Pourquoi ?",
    "o": [
      "Le domaine vérifié n’est pas aligné avec From",
      "Le message reçu est simplement beaucoup trop volumineux",
      "SPF annule toujours DMARC",
      "Le destinataire a changé de mot de passe"
    ],
    "e": "DMARC exige que le domaine authentifié corresponde à celui que la personne voit.",
    "w": {
      "1": "La taille n’intervient pas ici.",
      "2": "SPF contribue à DMARC quand il est aligné.",
      "3": "Ces contrôles portent sur l’expéditeur."
    }
  },
  {
    "id": "i-phish-q14",
    "t": "short",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Quel sigle désigne la politique qui exige l’alignement avec le domaine affiché ?",
    "a": [
      "DMARC"
    ],
    "e": "DMARC s’appuie sur SPF et DKIM et demande un domaine aligné avec From."
  },
  {
    "id": "i-phish-q15",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-scope"
    ],
    "p": "Après un signalement, pourquoi chercher d’autres destinataires ?",
    "o": [
      "La campagne vise souvent plusieurs personnes",
      "Pour compter précisément les boîtes aux lettres pleines",
      "Pour supprimer leurs comptes",
      "Pour désigner la personne fautive"
    ],
    "e": "D’autres ont pu cliquer sans rien dire. Interrogez les journaux dès le premier signalement.",
    "w": {
      "1": "La capacité des boîtes n’est pas en jeu.",
      "2": "Recevoir un message n’est pas une faute.",
      "3": "Chercher un coupable freine les signalements."
    }
  },
  {
    "id": "i-phish-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Où chercher les victimes d’une campagne ? (plusieurs réponses)",
    "o": [
      "Journaux de messagerie",
      "Journaux proxy et DNS",
      "Connexions dans l’annuaire",
      "Registre des clés de bureau",
      "Journaux de l’imprimante réseau"
    ],
    "k": 3,
    "e": "Ils montrent qui a reçu, visité et ce qui s’est passé ensuite sur les comptes.",
    "w": {
      "3": "Il ne trace aucun message.",
      "4": "Ils ne tracent ni messages ni clics."
    }
  },
  {
    "id": "i-phish-q17",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Quel élément est un indicateur de compromission réutilisable ?",
    "o": [
      "Le domaine du faux site",
      "L’inquiétude de la personne",
      "La longueur de la réunion",
      "Le ton urgent du message"
    ],
    "e": "Il permet de chercher la même menace dans d’autres journaux et de la bloquer.",
    "w": {
      "1": "Elle ne se cherche pas dans des journaux.",
      "2": "Elle n’identifie aucune menace.",
      "3": "Trop général pour rechercher automatiquement."
    }
  },
  {
    "id": "i-phish-q18",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope"
    ],
    "p": "Une personne a ouvert le message sans cliquer ni saisir quoi que ce soit. Quelle suite est proportionnée ?",
    "o": [
      "Retirer le message et remercier",
      "Réinstaller entièrement tous les postes de l’équipe",
      "Fermer le compte définitivement",
      "Couper Internet à toute l’équipe"
    ],
    "e": "La réponse se proportionne aux actions réellement effectuées.",
    "w": {
      "1": "Aucun élément ne le justifie.",
      "2": "La personne perdrait son outil sans raison.",
      "3": "La mesure paralyserait le travail."
    }
  },
  {
    "id": "i-phish-q19",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-respond"
    ],
    "p": "Des identifiants ont été saisis. Que faire en premier sur le compte ?",
    "o": [
      "Réinitialiser et fermer les sessions",
      "Attendre tranquillement la prochaine revue des comptes",
      "Supprimer toute la messagerie",
      "Changer seulement la signature"
    ],
    "e": "Le mot de passe et les sessions ouvertes sont deux accès distincts à couper.",
    "w": {
      "1": "L’attaquant aurait tout son temps.",
      "2": "Cela détruit des preuves et le travail.",
      "3": "L’accès resterait intact."
    }
  },
  {
    "id": "i-phish-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Que vérifier sur un compte compromis ? (plusieurs réponses)",
    "o": [
      "Les règles de transfert du courrier",
      "Les méthodes d’authentification ajoutées",
      "Les applications autorisées",
      "La taille totale de la boîte",
      "La signature en bas des messages"
    ],
    "k": 3,
    "e": "Ces trois éléments permettent à un attaquant de revenir après le changement de mot de passe.",
    "w": {
      "3": "Elle ne révèle aucun accès persistant.",
      "4": "Elle ne donne aucun accès à l’attaquant."
    }
  },
  {
    "id": "i-phish-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Changer le mot de passe suffit à fermer toutes les sessions déjà ouvertes.",
    "v": false,
    "e": "Des sessions et jetons peuvent rester valides : il faut les révoquer explicitement."
  },
  {
    "id": "i-phish-q22",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Comment vérifier une demande de virement inhabituelle ?",
    "o": [
      "Par un numéro déjà connu, hors du message",
      "En répondant directement au courriel qui a été reçu",
      "En appelant le numéro du message",
      "En attendant une relance"
    ],
    "e": "Un canal indépendant du message empêche l’attaquant de confirmer sa propre fraude.",
    "w": {
      "1": "La réponse irait à l’attaquant.",
      "2": "Ce numéro appartient peut-être à l’escroc.",
      "3": "La relance ne prouve rien."
    }
  },
  {
    "id": "i-phish-q23",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Un incident d’hameçonnage touchant des données personnelles peut entraîner des obligations de notification.",
    "v": true,
    "e": "Il faut prévenir les responsables de la protection des données, qui évaluent les obligations."
  },
  {
    "id": "i-phish-q24",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Que contient utilement une fiche réflexe d’hameçonnage ?",
    "o": [
      "Qui agit, comment les joindre et dans quel ordre",
      "La liste complète des mots de passe des comptes",
      "Les noms des personnes à blâmer",
      "Un piège prêt à envoyer aux salariés"
    ],
    "e": "Écrite à froid, elle évite d’hésiter au moment où le temps compte. Testez-la par un exercice de temps en temps.",
    "w": {
      "1": "Des mots de passe ne s’écrivent jamais là.",
      "2": "Elle décrit des actions, pas des coupables.",
      "3": "La fiche sert à répondre, pas à piéger."
    }
  },
  {
    "id": "i-phish-q25",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "p": "Deux heures après une réinitialisation, du courrier continue de partir vers une adresse inconnue. Cause probable ?",
    "o": [
      "Une règle de transfert est restée en place",
      "Le nouveau mot de passe choisi est trop long",
      "Le filtrage a retiré le message",
      "L’horloge du serveur est décalée"
    ],
    "e": "La règle agit côté serveur, sans que l’attaquant ait besoin de se reconnecter.",
    "w": {
      "1": "La longueur n’envoie pas de courrier.",
      "2": "Retirer un message n’en transfère aucun.",
      "3": "L’heure ne choisit pas de destinataire."
    }
  },
  {
    "id": "i-phish-q26",
    "t": "open",
    "d": 2,
    "s": [
      "i-phish-intake",
      "i-phish-respond"
    ],
    "p": "Une personne a saisi son mot de passe sur une fausse page. Décrivez votre réponse de la première heure.",
    "m": "Remercier et recueillir les faits, réinitialiser, fermer sessions et jetons, vérifier règles et méthodes ajoutées, examiner les connexions, chercher les autres destinataires, retirer le message, bloquer le domaine et consigner.",
    "c": [
      "Coupe tous les accès",
      "Cherche la persistance et l’étendue",
      "Consigne et informe sans blâmer"
    ],
    "e": "La priorité est de couper l’accès, puis de vérifier ce que l’attaquant a laissé."
  },
  {
    "id": "i-phish-q27",
    "t": "open",
    "d": 3,
    "s": [
      "i-phish-headers",
      "i-phish-examine"
    ],
    "p": "Un message réussit DMARC mais demande un paiement inhabituel. Comment raisonnez-vous ?",
    "m": "Les contrôles confirment le domaine, pas l’intention : vérifier si le domaine est le bon ou un sosie, envisager un compte compromis, confirmer par un canal connu, chercher des règles ou connexions anormales, bloquer le paiement en attendant.",
    "c": [
      "Distingue authentification et légitimité",
      "Envisage sosie ou compte compromis",
      "Vérifie par un canal indépendant"
    ],
    "e": "La demande inhabituelle se juge sur le fond, même si la technique est conforme."
  },
  {
    "id": "i-phish-q28",
    "t": "short",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Comment appelle-t-on un message trompeur visant à voler des identifiants ? (un mot, ou « phishing »)",
    "a": [
      "hameçonnage",
      "phishing",
      "hameconnage"
    ],
    "e": "L’hameçonnage imite un interlocuteur de confiance pour obtenir une action. Elle reste la porte d’entrée la plus courante."
  },
  {
    "id": "i-phish-q29",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-scope",
      "i-phish-examine"
    ],
    "p": "Un domaine « entrepríse.invalid » avec un accent imite le vôtre. Quelle mesure en plus du blocage ?",
    "o": [
      "Chercher dans les journaux qui l’a contacté",
      "Changer sans attendre le nom de toute votre entreprise",
      "Désactiver toute la messagerie",
      "Publier un mot de passe commun"
    ],
    "e": "Des échanges ont pu avoir lieu avant le blocage. Vérifiez aussi les messages envoyés vers ce domaine.",
    "w": {
      "1": "La mesure serait absurde.",
      "2": "Le travail serait paralysé.",
      "3": "Cela créerait une faille majeure."
    }
  },
  {
    "id": "i-phish-q30",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-respond",
      "i-phish-intake"
    ],
    "p": "Une sensibilisation centrée sur le signalement est plus utile qu’une campagne destinée à humilier.",
    "v": true,
    "e": "La confiance fait remonter les alertes tôt, ce qui réduit les dégâts. On mesure ainsi la confiance autant que la vigilance."
  },
  {
    "id": "i-phish-q31",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Quel délai mesure la qualité de votre réaction ?",
    "o": [
      "Entre le signalement et le confinement",
      "Entre l’envoi du piège et sa rédaction",
      "Entre deux campagnes de sensibilisation",
      "Entre deux pauses déjeuner"
    ],
    "e": "C’est la période pendant laquelle l’attaquant peut continuer d’agir. Suivez ce chiffre d’un incident à l’autre.",
    "w": {
      "1": "Ce délai ne dépend pas de votre équipe.",
      "2": "Il mesure un calendrier, pas une réaction.",
      "3": "La pause déjeuner ne borne aucune action de l’attaquant."
    }
  },
  {
    "id": "i-phish-q32",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake",
      "i-phish-examine"
    ],
    "p": "Un code QR sur une affiche demande de se reconnecter à la messagerie. Que faire ?",
    "o": [
      "Ne pas le scanner et le signaler",
      "Le scanner pour vérifier à quoi ressemble la page",
      "Le partager avec toute l’équipe",
      "Saisir un faux mot de passe réel"
    ],
    "e": "Le signalement permet de retirer l’affiche et de chercher qui l’a utilisée.",
    "w": {
      "1": "Vous iriez sur la page piégée.",
      "2": "D’autres risqueraient de le suivre.",
      "3": "Le secret serait livré à l’attaquant."
    }
  },
  {
    "id": "i-phish-q33",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-respond",
      "i-phish-headers"
    ],
    "p": "Vous recevez une demande d’approbation de connexion que vous n’avez pas initiée. Que signifie-t-elle probablement ?",
    "o": [
      "Quelqu’un connaît déjà votre mot de passe",
      "Votre téléphone fête sa mise à jour",
      "Le serveur vérifie sa propre horloge",
      "Un collègue vous envoie un fichier"
    ],
    "e": "Il faut refuser la demande, la signaler et changer le mot de passe sans attendre.",
    "w": {
      "1": "Une mise à jour ne demande pas d’approuver une connexion.",
      "2": "Une horloge ne sollicite personne.",
      "3": "Un envoi de fichier ne passe pas par là."
    }
  },
  {
    "id": "i-phish-q34",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-respond"
    ],
    "p": "Approuver une notification répétée pour la faire cesser est sans conséquence.",
    "v": false,
    "e": "L’approbation ouvre la session à la personne qui envoie les demandes."
  },
  {
    "id": "i-phish-q35",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-intake"
    ],
    "p": "Pourquoi prévoir un signalement pour les SMS et les appels ?",
    "o": [
      "L’hameçonnage passe aussi par ces canaux",
      "Pour compter le nombre de forfaits réellement utilisés",
      "Pour remplacer la messagerie",
      "Pour écouter les conversations"
    ],
    "e": "La personne doit savoir où alerter quel que soit le moyen employé.",
    "w": {
      "1": "La facturation n’est pas le sujet.",
      "2": "Le courrier électronique demeure.",
      "3": "Aucune écoute n’est impliquée."
    }
  },
  {
    "id": "i-phish-q36",
    "t": "truefalse",
    "d": 1,
    "s": [
      "i-phish-scope"
    ],
    "p": "Les journaux du DNS peuvent montrer quels appareils ont cherché le domaine frauduleux.",
    "v": true,
    "e": "Une résolution de ce nom indique un contact probable à vérifier."
  },
  {
    "id": "i-phish-q37",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-examine"
    ],
    "p": "Le texte du lien affiche l’adresse de l’intranet. Que vérifier ?",
    "o": [
      "La destination réelle sans cliquer",
      "La mise en forme du lien",
      "La taille du message reçu",
      "Le nombre de destinataires visibles"
    ],
    "e": "Le texte est libre : seule la destination dit où l’on irait.",
    "w": {
      "1": "L’apparence d’un lien s’imite facilement.",
      "2": "Le poids ne révèle pas le lien.",
      "3": "Cela n’indique pas où mène le lien."
    }
  },
  {
    "id": "i-phish-q38",
    "t": "single",
    "d": 3,
    "s": [
      "i-phish-scope",
      "i-phish-respond"
    ],
    "p": "La recherche montre que douze personnes ont visité le faux site. Comment prioriser ?",
    "o": [
      "Celles qui ont saisi ou exécuté, puis les comptes sensibles",
      "Par ordre alphabétique des noms",
      "Uniquement selon leur ancienneté dans l’entreprise concernée",
      "Aucune priorité, attendre demain"
    ],
    "e": "L’action réalisée et la valeur du compte déterminent le risque immédiat.",
    "w": {
      "1": "Le nom ne dit rien du danger.",
      "2": "L’ancienneté ne mesure pas l’exposition.",
      "3": "L’attente laisse l’attaquant agir."
    }
  },
  {
    "id": "i-phish-q39",
    "t": "truefalse",
    "d": 2,
    "s": [
      "i-phish-headers"
    ],
    "p": "Un compte légitime compromis peut envoyer un hameçonnage qui réussit tous les contrôles d’authentification.",
    "v": true,
    "e": "Le message part réellement du domaine et avec ses signatures."
  },
  {
    "id": "i-phish-q40",
    "t": "single",
    "d": 2,
    "s": [
      "i-phish-intake",
      "i-phish-scope"
    ],
    "p": "Que consigner dès le premier signalement ?",
    "o": [
      "Les heures, les actions et les éléments observés",
      "Une opinion personnelle sur la personne concernée",
      "Le mot de passe qu’elle avait choisi",
      "La liste de ses amis personnels"
    ],
    "e": "La chronologie sert à mesurer le délai, l’étendue et à expliquer les décisions.",
    "w": {
      "1": "Un jugement n’aide pas l’enquête.",
      "2": "Un secret ne se consigne jamais.",
      "3": "Intrusion inutile dans la vie privée."
    }
  },
  {
    "id": "i-phish-q41",
    "t": "single",
    "d": 1,
    "s": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "p": "Pourquoi bloquer le domaine au niveau du DNS ou du proxy ?",
    "o": [
      "Empêcher d’autres visites depuis le réseau",
      "Supprimer le message déjà reçu",
      "Réinitialiser sans exception tous les mots de passe de l’entreprise",
      "Retirer le site d’Internet"
    ],
    "e": "Le blocage protège ceux qui liront le message plus tard, depuis le réseau couvert.",
    "w": {
      "1": "Le message reste dans les boîtes.",
      "2": "Les comptes ne sont pas modifiés.",
      "3": "Le site reste en ligne ailleurs."
    }
  }
];
