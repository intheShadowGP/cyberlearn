// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "i-phish-q1",
    "prompt": "Une personne avoue avoir cliqué sur un lien suspect. Quelle réaction favorise la sécurité ?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La réprimander devant tous ses collègues de bureau"
      },
      {
        "id": "b",
        "text": "Lui demander de ne rien dire"
      },
      {
        "id": "c",
        "text": "Attendre qu’un problème apparaisse"
      },
      {
        "id": "d",
        "text": "La remercier et recueillir les faits"
      }
    ]
  },
  {
    "id": "i-phish-q2",
    "prompt": "Sous quelle forme demander le message suspect ?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Transmis en pièce jointe, avec ses en-têtes"
      },
      {
        "id": "b",
        "text": "Une capture d’écran prise rapidement au téléphone"
      },
      {
        "id": "c",
        "text": "Une copie du seul texte collé"
      },
      {
        "id": "d",
        "text": "Un résumé oral de quelques mots"
      }
    ]
  },
  {
    "id": "i-phish-q3",
    "prompt": "Quelles questions fixent l’urgence d’un signalement ? (plusieurs réponses)",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Une pièce jointe a-t-elle été exécutée ?"
      },
      {
        "id": "b",
        "text": "Quel est le plat préféré ?"
      },
      {
        "id": "c",
        "text": "Quelle est la marque de la chaise ?"
      },
      {
        "id": "d",
        "text": "Depuis quel appareil et à quelle heure ?"
      },
      {
        "id": "e",
        "text": "Un mot de passe a-t-il été saisi ?"
      }
    ]
  },
  {
    "id": "i-phish-q4",
    "prompt": "Répondre à la personne qui a signalé encourage les futurs signalements.",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q5",
    "prompt": "Comment examiner un lien suspect ?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En l’envoyant à des collègues pour avis"
      },
      {
        "id": "b",
        "text": "En le publiant sur un réseau social"
      },
      {
        "id": "c",
        "text": "Dans un environnement isolé, sans l’ouvrir ailleurs"
      },
      {
        "id": "d",
        "text": "En cliquant simplement sur son poste de travail habituel"
      }
    ]
  },
  {
    "id": "i-phish-q6",
    "prompt": "Pourquoi visiter un lien peut-il renseigner l’attaquant ?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il chiffre aussitôt tout le disque dur du visiteur"
      },
      {
        "id": "b",
        "text": "Il peut contenir un identifiant du destinataire"
      },
      {
        "id": "c",
        "text": "Il change le mot de passe de l’analyste"
      },
      {
        "id": "d",
        "text": "Il supprime le message d’origine"
      }
    ]
  },
  {
    "id": "i-phish-q7",
    "prompt": "À quoi sert d’écrire « hxxps://site[.]invalid » dans un rapport ?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À rendre le site inaccessible"
      },
      {
        "id": "b",
        "text": "À cacher l’adresse à l’équipe"
      },
      {
        "id": "c",
        "text": "À empêcher un clic accidentel"
      },
      {
        "id": "d",
        "text": "À chiffrer l’adresse du site"
      }
    ]
  },
  {
    "id": "i-phish-q8",
    "prompt": "Le nom affiché d’un expéditeur garantit son identité.",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q9",
    "prompt": "Un document suspect contient la liste des salaires. Peut-on l’envoyer à un service d’analyse public ?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, car ces services restent toujours strictement privés"
      },
      {
        "id": "b",
        "text": "Oui, car un fichier infecté est sans valeur"
      },
      {
        "id": "c",
        "text": "Oui, si on le renomme avant l’envoi"
      },
      {
        "id": "d",
        "text": "Non, il pourrait devenir consultable par d’autres"
      }
    ]
  },
  {
    "id": "i-phish-q10",
    "prompt": "Dans quel sens lire les lignes Received ?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De bas en haut, depuis l’origine"
      },
      {
        "id": "b",
        "text": "Seule la première ligne compte"
      },
      {
        "id": "c",
        "text": "Par ordre alphabétique des serveurs"
      },
      {
        "id": "d",
        "text": "De haut en bas, depuis l’origine"
      }
    ]
  },
  {
    "id": "i-phish-q11",
    "prompt": "Que désigne l’en-tête Reply-To ?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La date d’envoi réelle du message"
      },
      {
        "id": "b",
        "text": "L’adresse qui recevra la réponse"
      },
      {
        "id": "c",
        "text": "Le premier serveur qui a relayé le message"
      },
      {
        "id": "d",
        "text": "Le résultat du contrôle DMARC"
      }
    ]
  },
  {
    "id": "i-phish-q12",
    "prompt": "Un message qui réussit SPF, DKIM et DMARC est forcément légitime.",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q13",
    "prompt": "SPF réussit pour envoi.invalid mais DMARC échoue pour l’adresse affichée. Pourquoi ?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SPF annule toujours DMARC"
      },
      {
        "id": "b",
        "text": "Le destinataire a changé de mot de passe"
      },
      {
        "id": "c",
        "text": "Le message reçu est simplement beaucoup trop volumineux"
      },
      {
        "id": "d",
        "text": "Le domaine vérifié n’est pas aligné avec From"
      }
    ]
  },
  {
    "id": "i-phish-q14",
    "prompt": "Quel sigle désigne la politique qui exige l’alignement avec le domaine affiché ?",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "i-phish-q15",
    "prompt": "Après un signalement, pourquoi chercher d’autres destinataires ?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour supprimer leurs comptes"
      },
      {
        "id": "b",
        "text": "Pour désigner la personne fautive"
      },
      {
        "id": "c",
        "text": "La campagne vise souvent plusieurs personnes"
      },
      {
        "id": "d",
        "text": "Pour compter précisément les boîtes aux lettres pleines"
      }
    ]
  },
  {
    "id": "i-phish-q16",
    "prompt": "Où chercher les victimes d’une campagne ? (plusieurs réponses)",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Journaux de messagerie"
      },
      {
        "id": "b",
        "text": "Journaux de l’imprimante réseau"
      },
      {
        "id": "c",
        "text": "Registre des clés de bureau"
      },
      {
        "id": "d",
        "text": "Journaux proxy et DNS"
      },
      {
        "id": "e",
        "text": "Connexions dans l’annuaire"
      }
    ]
  },
  {
    "id": "i-phish-q17",
    "prompt": "Quel élément est un indicateur de compromission réutilisable ?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le domaine du faux site"
      },
      {
        "id": "b",
        "text": "La longueur de la réunion"
      },
      {
        "id": "c",
        "text": "Le ton urgent du message"
      },
      {
        "id": "d",
        "text": "L’inquiétude de la personne"
      }
    ]
  },
  {
    "id": "i-phish-q18",
    "prompt": "Une personne a ouvert le message sans cliquer ni saisir quoi que ce soit. Quelle suite est proportionnée ?",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Couper Internet à toute l’équipe"
      },
      {
        "id": "b",
        "text": "Retirer le message et remercier"
      },
      {
        "id": "c",
        "text": "Réinstaller entièrement tous les postes de l’équipe"
      },
      {
        "id": "d",
        "text": "Fermer le compte définitivement"
      }
    ]
  },
  {
    "id": "i-phish-q19",
    "prompt": "Des identifiants ont été saisis. Que faire en premier sur le compte ?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre tranquillement la prochaine revue des comptes"
      },
      {
        "id": "b",
        "text": "Changer seulement la signature"
      },
      {
        "id": "c",
        "text": "Supprimer toute la messagerie"
      },
      {
        "id": "d",
        "text": "Réinitialiser et fermer les sessions"
      }
    ]
  },
  {
    "id": "i-phish-q20",
    "prompt": "Que vérifier sur un compte compromis ? (plusieurs réponses)",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les méthodes d’authentification ajoutées"
      },
      {
        "id": "b",
        "text": "La signature en bas des messages"
      },
      {
        "id": "c",
        "text": "Les règles de transfert du courrier"
      },
      {
        "id": "d",
        "text": "Les applications autorisées"
      },
      {
        "id": "e",
        "text": "La taille totale de la boîte"
      }
    ]
  },
  {
    "id": "i-phish-q21",
    "prompt": "Changer le mot de passe suffit à fermer toutes les sessions déjà ouvertes.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q22",
    "prompt": "Comment vérifier une demande de virement inhabituelle ?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En appelant le numéro du message"
      },
      {
        "id": "b",
        "text": "Par un numéro déjà connu, hors du message"
      },
      {
        "id": "c",
        "text": "En répondant directement au courriel qui a été reçu"
      },
      {
        "id": "d",
        "text": "En attendant une relance"
      }
    ]
  },
  {
    "id": "i-phish-q23",
    "prompt": "Un incident d’hameçonnage touchant des données personnelles peut entraîner des obligations de notification.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q24",
    "prompt": "Que contient utilement une fiche réflexe d’hameçonnage ?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La liste complète des mots de passe des comptes"
      },
      {
        "id": "b",
        "text": "Les noms des personnes à blâmer"
      },
      {
        "id": "c",
        "text": "Qui agit, comment les joindre et dans quel ordre"
      },
      {
        "id": "d",
        "text": "Un piège prêt à envoyer aux salariés"
      }
    ]
  },
  {
    "id": "i-phish-q25",
    "prompt": "Deux heures après une réinitialisation, du courrier continue de partir vers une adresse inconnue. Cause probable ?",
    "skills": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une règle de transfert est restée en place"
      },
      {
        "id": "b",
        "text": "Le nouveau mot de passe choisi est trop long"
      },
      {
        "id": "c",
        "text": "Le filtrage a retiré le message"
      },
      {
        "id": "d",
        "text": "L’horloge du serveur est décalée"
      }
    ]
  },
  {
    "id": "i-phish-q26",
    "prompt": "Une personne a saisi son mot de passe sur une fausse page. Décrivez votre réponse de la première heure.",
    "skills": [
      "i-phish-intake",
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "i-phish-q27",
    "prompt": "Un message réussit DMARC mais demande un paiement inhabituel. Comment raisonnez-vous ?",
    "skills": [
      "i-phish-headers",
      "i-phish-examine"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "i-phish-q28",
    "prompt": "Comment appelle-t-on un message trompeur visant à voler des identifiants ? (un mot, ou « phishing »)",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-phish-q29",
    "prompt": "Un domaine « entrepríse.invalid » avec un accent imite le vôtre. Quelle mesure en plus du blocage ?",
    "skills": [
      "i-phish-scope",
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Changer sans attendre le nom de toute votre entreprise"
      },
      {
        "id": "b",
        "text": "Désactiver toute la messagerie"
      },
      {
        "id": "c",
        "text": "Publier un mot de passe commun"
      },
      {
        "id": "d",
        "text": "Chercher dans les journaux qui l’a contacté"
      }
    ]
  },
  {
    "id": "i-phish-q30",
    "prompt": "Une sensibilisation centrée sur le signalement est plus utile qu’une campagne destinée à humilier.",
    "skills": [
      "i-phish-respond",
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q31",
    "prompt": "Quel délai mesure la qualité de votre réaction ?",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Entre le signalement et le confinement"
      },
      {
        "id": "b",
        "text": "Entre deux campagnes de sensibilisation"
      },
      {
        "id": "c",
        "text": "Entre l’envoi du piège et sa rédaction"
      },
      {
        "id": "d",
        "text": "Entre deux pauses déjeuner"
      }
    ]
  },
  {
    "id": "i-phish-q32",
    "prompt": "Un code QR sur une affiche demande de se reconnecter à la messagerie. Que faire ?",
    "skills": [
      "i-phish-intake",
      "i-phish-examine"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le partager avec toute l’équipe"
      },
      {
        "id": "b",
        "text": "Le scanner pour vérifier à quoi ressemble la page"
      },
      {
        "id": "c",
        "text": "Ne pas le scanner et le signaler"
      },
      {
        "id": "d",
        "text": "Saisir un faux mot de passe réel"
      }
    ]
  },
  {
    "id": "i-phish-q33",
    "prompt": "Vous recevez une demande d’approbation de connexion que vous n’avez pas initiée. Que signifie-t-elle probablement ?",
    "skills": [
      "i-phish-respond",
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Votre téléphone fête sa mise à jour"
      },
      {
        "id": "b",
        "text": "Quelqu’un connaît déjà votre mot de passe"
      },
      {
        "id": "c",
        "text": "Le serveur vérifie sa propre horloge"
      },
      {
        "id": "d",
        "text": "Un collègue vous envoie un fichier"
      }
    ]
  },
  {
    "id": "i-phish-q34",
    "prompt": "Approuver une notification répétée pour la faire cesser est sans conséquence.",
    "skills": [
      "i-phish-respond"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q35",
    "prompt": "Pourquoi prévoir un signalement pour les SMS et les appels ?",
    "skills": [
      "i-phish-intake"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’hameçonnage passe aussi par ces canaux"
      },
      {
        "id": "b",
        "text": "Pour remplacer la messagerie"
      },
      {
        "id": "c",
        "text": "Pour écouter les conversations"
      },
      {
        "id": "d",
        "text": "Pour compter le nombre de forfaits réellement utilisés"
      }
    ]
  },
  {
    "id": "i-phish-q36",
    "prompt": "Les journaux du DNS peuvent montrer quels appareils ont cherché le domaine frauduleux.",
    "skills": [
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q37",
    "prompt": "Le texte du lien affiche l’adresse de l’intranet. Que vérifier ?",
    "skills": [
      "i-phish-examine"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La taille du message reçu"
      },
      {
        "id": "b",
        "text": "La mise en forme du lien"
      },
      {
        "id": "c",
        "text": "Le nombre de destinataires visibles"
      },
      {
        "id": "d",
        "text": "La destination réelle sans cliquer"
      }
    ]
  },
  {
    "id": "i-phish-q38",
    "prompt": "La recherche montre que douze personnes ont visité le faux site. Comment prioriser ?",
    "skills": [
      "i-phish-scope",
      "i-phish-respond"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune priorité, attendre demain"
      },
      {
        "id": "b",
        "text": "Par ordre alphabétique des noms"
      },
      {
        "id": "c",
        "text": "Celles qui ont saisi ou exécuté, puis les comptes sensibles"
      },
      {
        "id": "d",
        "text": "Uniquement selon leur ancienneté dans l’entreprise concernée"
      }
    ]
  },
  {
    "id": "i-phish-q39",
    "prompt": "Un compte légitime compromis peut envoyer un hameçonnage qui réussit tous les contrôles d’authentification.",
    "skills": [
      "i-phish-headers"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-phish-q40",
    "prompt": "Que consigner dès le premier signalement ?",
    "skills": [
      "i-phish-intake",
      "i-phish-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une opinion personnelle sur la personne concernée"
      },
      {
        "id": "b",
        "text": "Les heures, les actions et les éléments observés"
      },
      {
        "id": "c",
        "text": "Le mot de passe qu’elle avait choisi"
      },
      {
        "id": "d",
        "text": "La liste de ses amis personnels"
      }
    ]
  },
  {
    "id": "i-phish-q41",
    "prompt": "Pourquoi bloquer le domaine au niveau du DNS ou du proxy ?",
    "skills": [
      "i-phish-respond",
      "i-phish-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Empêcher d’autres visites depuis le réseau"
      },
      {
        "id": "b",
        "text": "Réinitialiser sans exception tous les mots de passe de l’entreprise"
      },
      {
        "id": "c",
        "text": "Retirer le site d’Internet"
      },
      {
        "id": "d",
        "text": "Supprimer le message déjà reçu"
      }
    ]
  }
];
