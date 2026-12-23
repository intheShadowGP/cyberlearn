// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "i-siem-q1",
    "prompt": "Par quoi commencer pour choisir les journaux à collecter ?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par les formats les plus faciles à lire"
      },
      {
        "id": "b",
        "text": "Par les scénarios que l’on veut détecter"
      },
      {
        "id": "c",
        "text": "Par le prix du disque disponible"
      },
      {
        "id": "d",
        "text": "Par la source la plus volumineuse de tout le réseau"
      }
    ]
  },
  {
    "id": "i-siem-q2",
    "prompt": "Quelle source montre le mieux une devinette de mot de passe contre un accès distant ?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les journaux d’accès du site public"
      },
      {
        "id": "b",
        "text": "Le catalogue des logiciels achetés"
      },
      {
        "id": "c",
        "text": "Les journaux d’authentification du VPN"
      },
      {
        "id": "d",
        "text": "La température de la salle serveur"
      }
    ]
  },
  {
    "id": "i-siem-q3",
    "prompt": "Une règle peut rester silencieuse parce que l’événement attendu n’est jamais journalisé.",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q4",
    "prompt": "Quelles sources aident à repérer une fuite de données ? (plusieurs réponses)",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La liste des congés"
      },
      {
        "id": "b",
        "text": "Les journaux du proxy"
      },
      {
        "id": "c",
        "text": "Les accès aux partages"
      },
      {
        "id": "d",
        "text": "Les requêtes DNS"
      },
      {
        "id": "e",
        "text": "Le plan des bureaux"
      }
    ]
  },
  {
    "id": "i-siem-q5",
    "prompt": "Que signifie le sigle SIEM dans son usage courant ?",
    "skills": [
      "i-siem-sources"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un format de fichier de sauvegarde"
      },
      {
        "id": "b",
        "text": "Un antivirus installé séparément sur chacun des téléphones"
      },
      {
        "id": "c",
        "text": "Un protocole de chiffrement des disques"
      },
      {
        "id": "d",
        "text": "Une plateforme qui centralise et analyse les événements"
      }
    ]
  },
  {
    "id": "i-siem-q6",
    "prompt": "Le budget impose de choisir entre deux sources. Quel critère est le plus pertinent ?",
    "skills": [
      "i-siem-sources",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les scénarios prioritaires qu’elle permet de voir"
      },
      {
        "id": "b",
        "text": "L’ordre alphabétique des noms"
      },
      {
        "id": "c",
        "text": "La longueur des lignes produites"
      },
      {
        "id": "d",
        "text": "L’ancienneté du fournisseur qui commercialise le produit"
      }
    ]
  },
  {
    "id": "i-siem-q7",
    "prompt": "À quoi sert la normalisation des journaux ?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Donner les mêmes noms aux mêmes informations"
      },
      {
        "id": "b",
        "text": "Supprimer d’un coup tous les événements jugés trop anciens"
      },
      {
        "id": "c",
        "text": "Chiffrer les disques des sources"
      },
      {
        "id": "d",
        "text": "Accélérer les horloges en retard"
      }
    ]
  },
  {
    "id": "i-siem-q8",
    "prompt": "Après une mise à jour d’un pare-feu, le champ « adresse source » est vide. Cause probable ?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le SIEM a effacé les adresses IP"
      },
      {
        "id": "b",
        "text": "Le format a changé et l’analyse échoue"
      },
      {
        "id": "c",
        "text": "Les attaquants ont entièrement cessé toute leur activité"
      },
      {
        "id": "d",
        "text": "L’heure d’été a été appliquée"
      }
    ]
  },
  {
    "id": "i-siem-q9",
    "prompt": "Quel terme désigne l’extraction de champs à partir d’une ligne brute ? (mot anglais courant : …ing)",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-siem-q10",
    "prompt": "Les journaux centralisés peuvent contenir des données sensibles à protéger.",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q11",
    "prompt": "Où masquer de préférence un jeton qui apparaît dans des journaux ?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Après dix ans de conservation"
      },
      {
        "id": "b",
        "text": "Uniquement sur l’écran de l’analyste qui consulte"
      },
      {
        "id": "c",
        "text": "Dans le rapport annuel seulement"
      },
      {
        "id": "d",
        "text": "À la source ou à la collecte"
      }
    ]
  },
  {
    "id": "i-siem-q12",
    "prompt": "Quelles étapes font partie de la chaîne de traitement ? (plusieurs réponses)",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La défragmentation de l’écran"
      },
      {
        "id": "b",
        "text": "L’indexation"
      },
      {
        "id": "c",
        "text": "La normalisation"
      },
      {
        "id": "d",
        "text": "La mise sous tension manuelle de chaque ligne"
      },
      {
        "id": "e",
        "text": "La collecte"
      }
    ]
  },
  {
    "id": "i-siem-q13",
    "prompt": "Avant de corréler, quel bénéfice apporte une heure commune à toutes les sources ?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour chiffrer les communications"
      },
      {
        "id": "b",
        "text": "La réduction de la taille totale des journaux conservés"
      },
      {
        "id": "c",
        "text": "Pour ordonner correctement les événements"
      },
      {
        "id": "d",
        "text": "Pour éviter de stocker les alertes"
      }
    ]
  },
  {
    "id": "i-siem-q14",
    "prompt": "Quel protocole synchronise les horloges sur un réseau ? (sigle)",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "short"
  },
  {
    "id": "i-siem-q15",
    "prompt": "Quel fuseau privilégier pour stocker les horodatages de sources réparties ?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucune heure, seulement la date"
      },
      {
        "id": "b",
        "text": "L’heure locale de chaque site, sans précision"
      },
      {
        "id": "c",
        "text": "L’heure du poste de l’analyste"
      },
      {
        "id": "d",
        "text": "Le temps universel UTC"
      }
    ]
  },
  {
    "id": "i-siem-q16",
    "prompt": "Des événements arrivent avec trois heures de retard. Quel effet sur une règle observant les dix dernières minutes ?",
    "skills": [
      "i-siem-health",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle corrige seule l’horodatage"
      },
      {
        "id": "b",
        "text": "Elle les compte trois fois de suite"
      },
      {
        "id": "c",
        "text": "Elle peut ne jamais les prendre en compte"
      },
      {
        "id": "d",
        "text": "Elle devient automatiquement plus précise"
      }
    ]
  },
  {
    "id": "i-siem-q17",
    "prompt": "L’arrêt des événements d’une source critique mérite une alerte.",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q18",
    "prompt": "Quel indicateur révèle des événements mal interprétés ?",
    "skills": [
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La longueur des mots de passe"
      },
      {
        "id": "b",
        "text": "La part d’événements non analysés"
      },
      {
        "id": "c",
        "text": "Le nombre total d’alertes émises"
      },
      {
        "id": "d",
        "text": "Le nombre de fenêtres ouvertes sur le poste de l’analyste"
      }
    ]
  },
  {
    "id": "i-siem-q19",
    "prompt": "Que fait une règle de seuil ?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle alerte au-delà d’un nombre dans une fenêtre"
      },
      {
        "id": "b",
        "text": "Elle bloque en permanence tout le trafic de la source"
      },
      {
        "id": "c",
        "text": "Elle efface les événements répétés"
      },
      {
        "id": "d",
        "text": "Elle change le mot de passe visé"
      }
    ]
  },
  {
    "id": "i-siem-q20",
    "prompt": "Qu’est-ce qu’une corrélation ?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La mise en relation de plusieurs événements"
      },
      {
        "id": "b",
        "text": "La mise à jour d’un agent de collecte"
      },
      {
        "id": "c",
        "text": "La compression d’un fichier de journal avant son archivage"
      },
      {
        "id": "d",
        "text": "La suppression des doublons de comptes"
      }
    ]
  },
  {
    "id": "i-siem-q21",
    "prompt": "Une source essaie un seul mot de passe sur 500 comptes. Quelle règle la détecte ?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compter les échecs de chaque compte séparément"
      },
      {
        "id": "b",
        "text": "Surveiller la taille des fichiers reçus"
      },
      {
        "id": "c",
        "text": "Compter les comptes distincts visés par source"
      },
      {
        "id": "d",
        "text": "Alerter seulement après une sauvegarde"
      }
    ]
  },
  {
    "id": "i-siem-q22",
    "prompt": "Quel format ouvert décrit des règles de détection indépendamment du produit ?",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "short"
  },
  {
    "id": "i-siem-q23",
    "prompt": "Tester une règle avec des événements qui ne doivent pas la déclencher est utile.",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q24",
    "prompt": "Qu’est-ce qui permet de relier deux événements ? (plusieurs réponses)",
    "skills": [
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Un champ commun comme le compte"
      },
      {
        "id": "b",
        "text": "Une proximité dans le temps"
      },
      {
        "id": "c",
        "text": "Un fichier de même taille"
      },
      {
        "id": "d",
        "text": "Le même niveau de gravité"
      }
    ]
  },
  {
    "id": "i-siem-q25",
    "prompt": "Qu’est-ce qu’un faux positif ?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un journal arrivé en retard"
      },
      {
        "id": "b",
        "text": "Un compte sans mot de passe"
      },
      {
        "id": "c",
        "text": "Une attaque réelle qui n’a déclenché aucune règle"
      },
      {
        "id": "d",
        "text": "Une alerte sans activité malveillante"
      }
    ]
  },
  {
    "id": "i-siem-q26",
    "prompt": "Comment réduire le bruit d’une alerte causée par une sauvegarde nocturne ?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’exclusion de tous les serveurs"
      },
      {
        "id": "b",
        "text": "Une exception étroite, datée et justifiée"
      },
      {
        "id": "c",
        "text": "La suppression des journaux de nuit"
      },
      {
        "id": "d",
        "text": "La désactivation complète de la règle concernée"
      }
    ]
  },
  {
    "id": "i-siem-q27",
    "prompt": "Que doit contenir une alerte exploitable ?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les faits, la cible et quoi vérifier"
      },
      {
        "id": "b",
        "text": "La liste de toutes les règles"
      },
      {
        "id": "c",
        "text": "Seulement l’heure de génération"
      },
      {
        "id": "d",
        "text": "Un simple code d’erreur sans aucune explication"
      }
    ]
  },
  {
    "id": "i-siem-q28",
    "prompt": "Plus une plateforme produit d’alertes, mieux elle protège.",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q29",
    "prompt": "Deux alertes identiques visent un compte de test et un compte administrateur. Comment les traiter ?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Toujours traiter la plus ancienne en premier"
      },
      {
        "id": "b",
        "text": "Fusionner les deux sans les lire"
      },
      {
        "id": "c",
        "text": "Prioriser selon la valeur de la cible"
      },
      {
        "id": "d",
        "text": "Ignorer celle de l’administrateur"
      }
    ]
  },
  {
    "id": "i-siem-q30",
    "prompt": "Quelles mesures suivent la qualité des règles ? (plusieurs réponses)",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Taille totale des journaux"
      },
      {
        "id": "b",
        "text": "Volume d’alertes par jour"
      },
      {
        "id": "c",
        "text": "Nombre de règles écrites"
      },
      {
        "id": "d",
        "text": "Part de faux positifs par règle"
      },
      {
        "id": "e",
        "text": "Délai de prise en charge"
      }
    ]
  },
  {
    "id": "i-siem-q31",
    "prompt": "Concevez une détection de prise de compte à partir de l’annuaire et du VPN, puis expliquez comment limiter les faux positifs.",
    "skills": [
      "i-siem-rules",
      "i-siem-noise"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "i-siem-q32",
    "prompt": "Comment vérifier régulièrement que le SIEM voit encore ce qu’il est censé voir ?",
    "skills": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "i-siem-q33",
    "prompt": "Pourquoi versionner les règles de détection ?",
    "skills": [
      "i-siem-rules",
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour augmenter la vitesse générale de tout le réseau"
      },
      {
        "id": "b",
        "text": "Pour savoir qui a changé quoi et revenir en arrière"
      },
      {
        "id": "c",
        "text": "Pour éviter de synchroniser l’heure"
      },
      {
        "id": "d",
        "text": "Pour supprimer les anciens journaux"
      }
    ]
  },
  {
    "id": "i-siem-q34",
    "prompt": "Exclure entièrement un compte de service d’une règle est préférable à une exception limitée à son serveur.",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q35",
    "prompt": "Comment un serveur transmet-il souvent ses journaux à la plateforme ?",
    "skills": [
      "i-siem-pipeline"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Par impression puis numérisation"
      },
      {
        "id": "b",
        "text": "Par un courriel mensuel rédigé entièrement à la main"
      },
      {
        "id": "c",
        "text": "Par une clé USB quotidienne uniquement"
      },
      {
        "id": "d",
        "text": "Par un agent ou un envoi réseau"
      }
    ]
  },
  {
    "id": "i-siem-q36",
    "prompt": "Qu’est-ce que le tri d’une alerte ?",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le classement des alertes par ordre alphabétique"
      },
      {
        "id": "b",
        "text": "La traduction des journaux dans une autre langue"
      },
      {
        "id": "c",
        "text": "Une première évaluation pour décider de la suite"
      },
      {
        "id": "d",
        "text": "La suppression automatique des alertes anciennes"
      }
    ]
  },
  {
    "id": "i-siem-q37",
    "prompt": "Le même outil d’inventaire est signalé chaque jour comme un balayage. Que faire ?",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ajuster la règle avec une exception précise"
      },
      {
        "id": "b",
        "text": "Ignorer désormais tous les balayages"
      },
      {
        "id": "c",
        "text": "Fermer l’alerte à la main indéfiniment"
      },
      {
        "id": "d",
        "text": "Arrêter la collecte des journaux réseau"
      }
    ]
  },
  {
    "id": "i-siem-q38",
    "prompt": "Clore une alerte sans noter la raison facilite le travail du collègue suivant.",
    "skills": [
      "i-siem-noise"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q39",
    "prompt": "Une intrusion commencée il y a quatre mois est découverte. Les journaux sont gardés un mois. Conséquence ?",
    "skills": [
      "i-siem-health",
      "i-siem-sources"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’intrusion est automatiquement interrompue"
      },
      {
        "id": "b",
        "text": "Les journaux anciens reviennent à la demande"
      },
      {
        "id": "c",
        "text": "La corrélation devient plus précise qu’avant"
      },
      {
        "id": "d",
        "text": "Le point d’entrée ne peut plus être reconstitué"
      }
    ]
  },
  {
    "id": "i-siem-q40",
    "prompt": "Conserver tous les journaux sans limite est la solution la plus sûre et la moins coûteuse.",
    "skills": [
      "i-siem-pipeline",
      "i-siem-sources"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "i-siem-q41",
    "prompt": "Quel contexte aide à trier une alerte ? (plusieurs réponses)",
    "skills": [
      "i-siem-noise",
      "i-siem-rules"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La version du produit de collecte"
      },
      {
        "id": "b",
        "text": "Les alertes récentes sur la cible"
      },
      {
        "id": "c",
        "text": "La maintenance prévue ce jour-là"
      },
      {
        "id": "d",
        "text": "Le nombre total de règles actives"
      },
      {
        "id": "e",
        "text": "Le rôle du compte concerné"
      }
    ]
  },
  {
    "id": "i-siem-q42",
    "prompt": "Pourquoi revenir aux journaux d’origine pendant le tri ?",
    "skills": [
      "i-siem-pipeline",
      "i-siem-health"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Cela remet les horloges des sources à zéro"
      },
      {
        "id": "b",
        "text": "L’analyse automatique a pu déformer les faits"
      },
      {
        "id": "c",
        "text": "La plateforme efface l’alerte après lecture"
      },
      {
        "id": "d",
        "text": "Les règles exigent une copie imprimée signée"
      }
    ]
  }
];
