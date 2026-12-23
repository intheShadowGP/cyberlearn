// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "h-osint-q1",
    "prompt": "Qu’est-ce qui rend une reconnaissance légitime ?",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le simple fait que les données soient visibles"
      },
      {
        "id": "b",
        "text": "L’usage d’outils gratuits et répandus"
      },
      {
        "id": "c",
        "text": "Une intention sincère de rendre service"
      },
      {
        "id": "d",
        "text": "Un accord écrit sur un périmètre défini"
      }
    ]
  },
  {
    "id": "h-osint-q2",
    "prompt": "Vous découvrez un serveur d’un tiers hébergé à côté de la cible. Que faire ?",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le signaler au commanditaire sans le toucher"
      },
      {
        "id": "b",
        "text": "Publier son adresse sur un forum"
      },
      {
        "id": "c",
        "text": "Essayer ses mots de passe par défaut"
      },
      {
        "id": "d",
        "text": "L’inclure d’office dans le prochain balayage"
      }
    ]
  },
  {
    "id": "h-osint-q3",
    "prompt": "Que précisent des règles d’engagement ? (plusieurs réponses)",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Les conditions d’arrêt"
      },
      {
        "id": "b",
        "text": "Le périmètre autorisé"
      },
      {
        "id": "c",
        "text": "Les horaires des essais"
      },
      {
        "id": "d",
        "text": "La recette préférée du testeur"
      },
      {
        "id": "e",
        "text": "Le score attendu des failles"
      }
    ]
  },
  {
    "id": "h-osint-q4",
    "prompt": "Des données personnelles trouvées publiquement peuvent être conservées sans limite.",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q5",
    "prompt": "Les règles d’engagement doivent désigner une personne à prévenir en cas de problème.",
    "skills": [
      "h-osint-scope"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q6",
    "prompt": "Quelle action est passive ?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Envoyer des requêtes d’authentification"
      },
      {
        "id": "b",
        "text": "Balayer l’ensemble des ports d’un serveur cible"
      },
      {
        "id": "c",
        "text": "Consulter un journal public de certificats"
      },
      {
        "id": "d",
        "text": "Deviner des milliers d’adresses du site"
      }
    ]
  },
  {
    "id": "h-osint-q7",
    "prompt": "Que signifie le sigle OSINT ?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Outil système d’intrusion réseau"
      },
      {
        "id": "b",
        "text": "Renseignement de sources ouvertes"
      },
      {
        "id": "c",
        "text": "Organisme de signalement des incidents"
      },
      {
        "id": "d",
        "text": "Ordonnancement des services internes"
      }
    ]
  },
  {
    "id": "h-osint-q8",
    "prompt": "La reconnaissance passive laisse en principe peu de traces chez la cible.",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q9",
    "prompt": "Pourquoi noter la date et la source de chaque résultat ?",
    "skills": [
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour chiffrer les données collectées"
      },
      {
        "id": "b",
        "text": "Les informations vieillissent et se vérifient"
      },
      {
        "id": "c",
        "text": "Pour donner au rapport final une longueur plus sérieuse"
      },
      {
        "id": "d",
        "text": "Pour éviter de recouper plus tard"
      }
    ]
  },
  {
    "id": "h-osint-q10",
    "prompt": "Le mandat autorise le passif uniquement. Quelle action faut-il refuser ?",
    "skills": [
      "h-osint-passive",
      "h-osint-scope"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Interroger en masse le serveur web cible"
      },
      {
        "id": "b",
        "text": "Chercher dans un registre de noms"
      },
      {
        "id": "c",
        "text": "Lire tranquillement les offres d’emploi publiées"
      },
      {
        "id": "d",
        "text": "Consulter les certificats publics"
      }
    ]
  },
  {
    "id": "h-osint-q11",
    "prompt": "Quel enregistrement DNS désigne les serveurs de messagerie ?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CNAME"
      },
      {
        "id": "b",
        "text": "A"
      },
      {
        "id": "c",
        "text": "NS"
      },
      {
        "id": "d",
        "text": "MX"
      }
    ]
  },
  {
    "id": "h-osint-q12",
    "prompt": "Quel sigle désigne le système qui traduit les noms de domaine en adresses ?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "h-osint-q13",
    "prompt": "Que révèlent les journaux de transparence des certificats ?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les mots de passe choisis par les administrateurs"
      },
      {
        "id": "b",
        "text": "La liste des employés en congé"
      },
      {
        "id": "c",
        "text": "Des noms pour lesquels un certificat a été émis"
      },
      {
        "id": "d",
        "text": "Le contenu des courriels échangés"
      }
    ]
  },
  {
    "id": "h-osint-q14",
    "prompt": "Un enregistrement DNS pointant vers un service abandonné peut présenter un risque de reprise.",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q15",
    "prompt": "Quel enregistrement renseigne sur le traitement du courrier non authentifié ?",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La durée de vie de la zone"
      },
      {
        "id": "b",
        "text": "La politique DMARC en TXT"
      },
      {
        "id": "c",
        "text": "Le nom du registraire"
      },
      {
        "id": "d",
        "text": "L’enregistrement A du site"
      }
    ]
  },
  {
    "id": "h-osint-q16",
    "prompt": "Quels enregistrements concernent la protection du courrier ? (plusieurs réponses)",
    "skills": [
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "SPF"
      },
      {
        "id": "b",
        "text": "PTR"
      },
      {
        "id": "c",
        "text": "DMARC"
      },
      {
        "id": "d",
        "text": "DKIM"
      },
      {
        "id": "e",
        "text": "CNAME"
      }
    ]
  },
  {
    "id": "h-osint-q17",
    "prompt": "Un nom trouvé dans un certificat d’il y a trois ans ne répond plus. Que dire ?",
    "skills": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Domaine volé par un tiers"
      },
      {
        "id": "b",
        "text": "Faille critique exploitable"
      },
      {
        "id": "c",
        "text": "Le serveur est certainement compromis depuis longtemps"
      },
      {
        "id": "d",
        "text": "Trace ancienne, à confirmer avec le responsable"
      }
    ]
  },
  {
    "id": "h-osint-q18",
    "prompt": "Qu’appelle-t-on les métadonnées d’un document ?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La somme de contrôle du réseau"
      },
      {
        "id": "b",
        "text": "Le chiffrement appliqué au disque"
      },
      {
        "id": "c",
        "text": "Des informations qui décrivent le fichier"
      },
      {
        "id": "d",
        "text": "Le texte principal tel qu’il s’affiche à l’écran"
      }
    ]
  },
  {
    "id": "h-osint-q19",
    "prompt": "Vous trouvez une clé d’accès dans un dépôt public. Quelle réaction ?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La signaler pour qu’elle soit révoquée"
      },
      {
        "id": "b",
        "text": "La tester pour mesurer ses droits"
      },
      {
        "id": "c",
        "text": "La conserver pour une prochaine mission"
      },
      {
        "id": "d",
        "text": "La recopier dans le rapport en clair"
      }
    ]
  },
  {
    "id": "h-osint-q20",
    "prompt": "Une offre d’emploi peut révéler les technologies utilisées par une organisation.",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q21",
    "prompt": "Que collecter pour évaluer le risque d’hameçonnage ?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le format des adresses et les rôles exposés"
      },
      {
        "id": "b",
        "text": "Toute la vie familiale de chaque personne salariée"
      },
      {
        "id": "c",
        "text": "Les relevés bancaires des dirigeants"
      },
      {
        "id": "d",
        "text": "L’historique médical du personnel"
      }
    ]
  },
  {
    "id": "h-osint-q22",
    "prompt": "Où des informations internes peuvent-elles fuiter ? (plusieurs réponses)",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La mémoire vive d’un poste éteint"
      },
      {
        "id": "b",
        "text": "Les métadonnées de documents"
      },
      {
        "id": "c",
        "text": "Les photos de bureaux publiées"
      },
      {
        "id": "d",
        "text": "Un câble réseau débranché"
      },
      {
        "id": "e",
        "text": "Les dépôts de code publics"
      }
    ]
  },
  {
    "id": "h-osint-q23",
    "prompt": "Comment nomme-t-on les informations qui décrivent un fichier (auteur, dates) ?",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "h-osint-q24",
    "prompt": "Que signifie recouper une information ?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La supprimer si elle dérange"
      },
      {
        "id": "b",
        "text": "La recopier deux fois de suite dans le rapport"
      },
      {
        "id": "c",
        "text": "La confirmer par une source indépendante"
      },
      {
        "id": "d",
        "text": "La traduire dans une autre langue"
      }
    ]
  },
  {
    "id": "h-osint-q25",
    "prompt": "Comment présenter un élément déduit mais non observé ?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "En l’attribuant au commanditaire"
      },
      {
        "id": "b",
        "text": "Comme une hypothèse avec son degré de confiance"
      },
      {
        "id": "c",
        "text": "Comme un fait établi, certain et déjà entièrement vérifié"
      },
      {
        "id": "d",
        "text": "En l’omettant de toute manière"
      }
    ]
  },
  {
    "id": "h-osint-q26",
    "prompt": "L’exposition publique d’une organisation reste stable d’une année à l’autre.",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q27",
    "prompt": "Quelle action suit la découverte d’un sous-domaine oublié ?",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Attendre qu’il expire tout seul"
      },
      {
        "id": "b",
        "text": "L’utiliser comme environnement de test"
      },
      {
        "id": "c",
        "text": "Le dissimuler simplement dans le rapport suivant"
      },
      {
        "id": "d",
        "text": "Retirer le service et son enregistrement"
      }
    ]
  },
  {
    "id": "h-osint-q28",
    "prompt": "Comment être averti rapidement d’un nouveau nom exposé sur son domaine ?",
    "skills": [
      "h-osint-report",
      "h-osint-technical"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Surveiller les certificats nouvellement émis"
      },
      {
        "id": "b",
        "text": "Désactiver le chiffrement des sites"
      },
      {
        "id": "c",
        "text": "Attendre patiemment l’audit annuel qui suivra"
      },
      {
        "id": "d",
        "text": "Redémarrer le serveur DNS chaque nuit"
      }
    ]
  },
  {
    "id": "h-osint-q29",
    "prompt": "Que note-t-on pour chaque constat d’OSINT ? (plusieurs réponses)",
    "skills": [
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La date d’observation"
      },
      {
        "id": "b",
        "text": "Le nom du fournisseur d’énergie"
      },
      {
        "id": "c",
        "text": "La source"
      },
      {
        "id": "d",
        "text": "Le degré de confiance"
      },
      {
        "id": "e",
        "text": "Le mot de passe supposé"
      }
    ]
  },
  {
    "id": "h-osint-q30",
    "prompt": "On vous demande d’évaluer l’exposition publique d’une association. Décrivez vos premières étapes.",
    "skills": [
      "h-osint-scope",
      "h-osint-passive"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "h-osint-q31",
    "prompt": "Vous trouvez un secret valide dans l’historique d’un dépôt de l’organisation. Que faites-vous ?",
    "skills": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "h-osint-q32",
    "prompt": "Que consulter pour connaître le titulaire d’un nom de domaine ?",
    "skills": [
      "h-osint-passive",
      "h-osint-technical"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le fichier de mots de passe local"
      },
      {
        "id": "b",
        "text": "La table de routage du poste"
      },
      {
        "id": "c",
        "text": "Le registre via whois ou RDAP"
      },
      {
        "id": "d",
        "text": "Le cache du navigateur"
      }
    ]
  },
  {
    "id": "h-osint-q33",
    "prompt": "Essayer un mot de passe trouvé en ligne est acceptable si c’est pour prévenir l’organisation.",
    "skills": [
      "h-osint-leaks",
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q34",
    "prompt": "Pourquoi les environnements de test méritent-ils une attention particulière ?",
    "skills": [
      "h-osint-technical",
      "h-osint-leaks"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils sont toujours totalement coupés de tout réseau"
      },
      {
        "id": "b",
        "text": "Ils sont souvent moins protégés et oubliés"
      },
      {
        "id": "c",
        "text": "Ils ne contiennent jamais de données"
      },
      {
        "id": "d",
        "text": "Ils sont interdits d’accès par la loi"
      }
    ]
  },
  {
    "id": "h-osint-q35",
    "prompt": "Quel est le but final d’une reconnaissance menée par les défenseurs ?",
    "skills": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Impressionner la direction"
      },
      {
        "id": "b",
        "text": "Collecter le plus de données possible"
      },
      {
        "id": "c",
        "text": "Remplacer les correctifs"
      },
      {
        "id": "d",
        "text": "Réduire ce qui est exposé inutilement"
      }
    ]
  },
  {
    "id": "h-osint-q36",
    "prompt": "Comment protéger les résultats d’une reconnaissance ?",
    "skills": [
      "h-osint-report",
      "h-osint-scope"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Envoi à toute l’entreprise par courriel"
      },
      {
        "id": "b",
        "text": "Accès limité, chiffrement et date de suppression"
      },
      {
        "id": "c",
        "text": "Publication sur un partage ouvert à tous"
      },
      {
        "id": "d",
        "text": "Conservation définitive sur un poste personnel"
      }
    ]
  },
  {
    "id": "h-osint-q37",
    "prompt": "Que vaut une donnée issue d’un service d’indexation d’Internet ?",
    "skills": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une piste à vérifier, pas une conclusion"
      },
      {
        "id": "b",
        "text": "Une autorisation de tester le serveur"
      },
      {
        "id": "c",
        "text": "Une information sans aucun intérêt"
      },
      {
        "id": "d",
        "text": "Une preuve définitive et toujours à jour"
      }
    ]
  },
  {
    "id": "h-osint-q38",
    "prompt": "Un fichier inconnu trouvé pendant une recherche peut s’ouvrir sans précaution sur son poste de travail.",
    "skills": [
      "h-osint-leaks"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q39",
    "prompt": "Par quoi commencer une collecte ?",
    "skills": [
      "h-osint-passive",
      "h-osint-report"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par un balayage complet de la cible"
      },
      {
        "id": "b",
        "text": "Par la rédaction de la conclusion"
      },
      {
        "id": "c",
        "text": "Par des questions précises à résoudre"
      },
      {
        "id": "d",
        "text": "Par le téléchargement de tout ce qui existe"
      }
    ]
  },
  {
    "id": "h-osint-q40",
    "prompt": "Des informations banales réunies peuvent constituer un risque sérieux.",
    "skills": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "h-osint-q41",
    "prompt": "Le mandat couvre example.org. Un certificat révèle un nom chez une filiale non listée. Que faire ?",
    "skills": [
      "h-osint-scope",
      "h-osint-technical"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La retirer du rapport sans rien dire"
      },
      {
        "id": "b",
        "text": "La balayer car elle appartient au groupe"
      },
      {
        "id": "c",
        "text": "La tester la nuit pour rester discret"
      },
      {
        "id": "d",
        "text": "Demander si elle entre dans le périmètre"
      }
    ]
  },
  {
    "id": "h-osint-q42",
    "prompt": "Quelles mesures réduisent les fuites par les documents publiés ? (plusieurs réponses)",
    "skills": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Relire les images et captures publiées"
      },
      {
        "id": "b",
        "text": "Augmenter la taille des fichiers"
      },
      {
        "id": "c",
        "text": "Nettoyer les métadonnées avant publication"
      },
      {
        "id": "d",
        "text": "Convertir tout document en image"
      }
    ]
  }
];
