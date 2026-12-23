// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "scp-q1",
    "prompt": "Qu’est-ce qu’une attaque sur la chaîne d’approvisionnement logicielle ?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Compromettre un élément en amont"
      },
      {
        "id": "b",
        "text": "Voler un ordinateur portable dans un train de nuit"
      },
      {
        "id": "c",
        "text": "Envoyer un courriel de hameçonnage à un salarié"
      },
      {
        "id": "d",
        "text": "Saturer un site web avec un flot de requêtes"
      }
    ]
  },
  {
    "id": "scp-q2",
    "prompt": "Que doit permettre de savoir la provenance d’un artefact ?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur de l’interface du produit"
      },
      {
        "id": "b",
        "text": "Le prix de la licence du produit"
      },
      {
        "id": "c",
        "text": "Où, quand et comment il a été produit"
      },
      {
        "id": "d",
        "text": "Le nombre d’utilisateurs du produit"
      }
    ]
  },
  {
    "id": "scp-q3",
    "prompt": "Que désigne une dépendance transitive dans un projet logiciel ?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une dépendance supprimée du projet"
      },
      {
        "id": "b",
        "text": "Une dépendance installée une seule fois par jour"
      },
      {
        "id": "c",
        "text": "Une dépendance écrite par votre équipe"
      },
      {
        "id": "d",
        "text": "Une dépendance de l’une de vos dépendances"
      }
    ]
  },
  {
    "id": "scp-q4",
    "prompt": "Quel outil de Sigstore signe et vérifie des artefacts ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rekor"
      },
      {
        "id": "b",
        "text": "Cosign"
      },
      {
        "id": "c",
        "text": "Spdx"
      },
      {
        "id": "d",
        "text": "Fulcio"
      }
    ]
  },
  {
    "id": "scp-q5",
    "prompt": "Que désigne le sigle SBOM ?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Standard de bureautique pour mobiles"
      },
      {
        "id": "b",
        "text": "Système de base d’opérations des serveurs"
      },
      {
        "id": "c",
        "text": "Service de sauvegarde des bases de données"
      },
      {
        "id": "d",
        "text": "Nomenclature logicielle"
      }
    ]
  },
  {
    "id": "scp-q6",
    "prompt": "Qu’est-ce que la confusion de dépendance ?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un serveur de construction tombe en panne"
      },
      {
        "id": "b",
        "text": "Un développeur oublie son mot de passe habituel"
      },
      {
        "id": "c",
        "text": "Un paquet public prend le nom d’un paquet interne"
      },
      {
        "id": "d",
        "text": "Deux équipes écrivent exactement le même code"
      }
    ]
  },
  {
    "id": "scp-q7",
    "prompt": "Pourquoi épingler une dépendance par empreinte plutôt que par numéro de version ?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un numéro peut désigner un autre contenu"
      },
      {
        "id": "b",
        "text": "Parce que les empreintes sont gardées secrètes"
      },
      {
        "id": "c",
        "text": "Parce que les empreintes sont plus courtes à écrire"
      },
      {
        "id": "d",
        "text": "Parce que les numéros de version n’existent plus"
      }
    ]
  },
  {
    "id": "scp-q8",
    "prompt": "Quelle pratique réduit le risque d’un script d’installation malveillant ?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désactiver toute journalisation"
      },
      {
        "id": "b",
        "text": "Installer dans un environnement sans secrets"
      },
      {
        "id": "c",
        "text": "Exécuter l’installation avec les droits administrateur"
      },
      {
        "id": "d",
        "text": "Installer depuis un poste personnel"
      }
    ]
  },
  {
    "id": "scp-q9",
    "prompt": "Quelle garantie apporte le niveau Build L2 de SLSA ?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une construction reproductible dans tous les cas"
      },
      {
        "id": "b",
        "text": "Une provenance signée par la plateforme"
      },
      {
        "id": "c",
        "text": "Aucune garantie particulière n’est apportée"
      },
      {
        "id": "d",
        "text": "Une protection contre toute vulnérabilité du code"
      }
    ]
  },
  {
    "id": "scp-q10",
    "prompt": "Que protège le niveau Build L3 en plus de L2 ?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La falsification uniquement après le déploiement"
      },
      {
        "id": "b",
        "text": "Les fautes de frappe dans la documentation"
      },
      {
        "id": "c",
        "text": "La falsification pendant la construction"
      },
      {
        "id": "d",
        "text": "La couleur de l’interface"
      }
    ]
  },
  {
    "id": "scp-q11",
    "prompt": "Où faut-il de préférence construire un artefact de production ?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Sur une plateforme dédiée et éphémère"
      },
      {
        "id": "b",
        "text": "Sur un téléphone personnel"
      },
      {
        "id": "c",
        "text": "Sur un serveur persistant partagé avec des secrets"
      },
      {
        "id": "d",
        "text": "Sur le poste de n’importe quel développeur"
      }
    ]
  },
  {
    "id": "scp-q12",
    "prompt": "À quoi sert Rekor ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À compresser les images de conteneurs publiées"
      },
      {
        "id": "b",
        "text": "À émettre des certificats de très longue durée"
      },
      {
        "id": "c",
        "text": "À remplacer entièrement les gestionnaires de paquets"
      },
      {
        "id": "d",
        "text": "À enregistrer les signatures dans un journal"
      }
    ]
  },
  {
    "id": "scp-q13",
    "prompt": "Quel est l’avantage d’un certificat de signature éphémère ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il supprime le besoin de politique de vérification"
      },
      {
        "id": "b",
        "text": "La signature ne peut jamais être vérifiée"
      },
      {
        "id": "c",
        "text": "Il rend l’artefact reproductible"
      },
      {
        "id": "d",
        "text": "Pas de clé durable à protéger ni à voler"
      }
    ]
  },
  {
    "id": "scp-q14",
    "prompt": "Un artefact est signé par un pipeline compromis. Que peut-on dire ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucun contrôle d’identité n’est jamais nécessaire"
      },
      {
        "id": "b",
        "text": "Signé mais malveillant : contrôler l’identité"
      },
      {
        "id": "c",
        "text": "Il est forcément sûr du fait de sa signature"
      },
      {
        "id": "d",
        "text": "La signature rend le pipeline totalement infaillible"
      }
    ]
  },
  {
    "id": "scp-q15",
    "prompt": "Quels sont deux formats courants de SBOM ?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "CycloneDX et SPDX"
      },
      {
        "id": "b",
        "text": "ZIP et TAR"
      },
      {
        "id": "c",
        "text": "HTML et CSS"
      },
      {
        "id": "d",
        "text": "PDF accompagné de JPEG"
      }
    ]
  },
  {
    "id": "scp-q16",
    "prompt": "À quoi sert un VEX ?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À signer le code source du produit livré"
      },
      {
        "id": "b",
        "text": "À remplacer la SBOM par un simple schéma"
      },
      {
        "id": "c",
        "text": "À dire si la vulnérabilité s’applique"
      },
      {
        "id": "d",
        "text": "À supprimer les vulnérabilités automatiquement"
      }
    ]
  },
  {
    "id": "scp-q17",
    "prompt": "Qu’est-ce qu’une construction reproductible ?",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une construction réalisée une seule fois"
      },
      {
        "id": "b",
        "text": "Une construction réalisée sans aucun test"
      },
      {
        "id": "c",
        "text": "Deux constructions donnent le même artefact"
      },
      {
        "id": "d",
        "text": "Une construction qui échoue à chaque exécution"
      }
    ]
  },
  {
    "id": "scp-q18",
    "prompt": "Quelle est la première information à rechercher après l’annonce d’une bibliothèque piégée ?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La couleur du logo de la bibliothèque"
      },
      {
        "id": "b",
        "text": "Quels produits et versions l’embarquent"
      },
      {
        "id": "c",
        "text": "Le prénom du mainteneur de la bibliothèque"
      },
      {
        "id": "d",
        "text": "La date d’anniversaire du projet concerné"
      }
    ]
  },
  {
    "id": "scp-q19",
    "prompt": "Pourquoi révoquer et renouveler des secrets après une bibliothèque piégée ?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Parce que cela accélère toutes les compilations"
      },
      {
        "id": "b",
        "text": "Parce que les secrets sont devenus publics sans raison"
      },
      {
        "id": "c",
        "text": "Parce que les secrets expirent toujours la veille"
      },
      {
        "id": "d",
        "text": "Elles ont pu les exposer au code piégé"
      }
    ]
  },
  {
    "id": "scp-q20",
    "prompt": "Quel ordre est le plus sain pour répondre à une dépendance compromise ?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Identifier, contenir, révoquer, reconstruire"
      },
      {
        "id": "b",
        "text": "Attendre, ignorer, patienter, reporter la décision"
      },
      {
        "id": "c",
        "text": "Communiquer, oublier, attendre, recommencer plus tard"
      },
      {
        "id": "d",
        "text": "Reconstruire, ignorer, supprimer, réinstaller aussitôt"
      }
    ]
  },
  {
    "id": "scp-q21",
    "prompt": "Une organisation affirme atteindre SLSA Build L3. Que doit-elle pouvoir montrer ?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un simple logo affiché sur son site internet"
      },
      {
        "id": "b",
        "text": "Une déclaration orale de son responsable"
      },
      {
        "id": "c",
        "text": "Des attestations vérifiables"
      },
      {
        "id": "d",
        "text": "Un graphique de présentation sans aucune donnée"
      }
    ]
  },
  {
    "id": "scp-q22",
    "prompt": "Une SBOM générée une fois il y a un an est-elle encore utile telle quelle ?",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, à condition d’être bien présentée"
      },
      {
        "id": "b",
        "text": "Non, la régénérer et la rapprocher"
      },
      {
        "id": "c",
        "text": "Oui, une SBOM n’a jamais besoin de mise à jour"
      },
      {
        "id": "d",
        "text": "Oui, car les composants ne changent jamais"
      }
    ]
  },
  {
    "id": "scp-q23",
    "prompt": "Quelles sources de variation faut-il éliminer pour rendre une construction reproductible ?",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Horodatages, ordre des fichiers et chemins"
      },
      {
        "id": "b",
        "text": "Le prénom du développeur principal"
      },
      {
        "id": "c",
        "text": "Le nom du dépôt de code source"
      },
      {
        "id": "d",
        "text": "La couleur de l’interface de la plateforme"
      }
    ]
  },
  {
    "id": "scp-q24",
    "prompt": "Quels maillons de la chaîne sont des surfaces d’attaque ?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Le registre d’artefacts"
      },
      {
        "id": "b",
        "text": "Les dépôts de paquets"
      },
      {
        "id": "c",
        "text": "Les serveurs de construction"
      },
      {
        "id": "d",
        "text": "La fête annuelle de l’entreprise"
      }
    ]
  },
  {
    "id": "scp-q25",
    "prompt": "Quelles pratiques protègent contre des dépendances malveillantes ?",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Verrouillage par empreinte"
      },
      {
        "id": "b",
        "text": "Adoption automatique de la dernière version"
      },
      {
        "id": "c",
        "text": "Revue des nouvelles dépendances"
      },
      {
        "id": "d",
        "text": "Dépôt interne de contrôle"
      }
    ]
  },
  {
    "id": "scp-q26",
    "prompt": "Que doit préciser une politique de vérification de signatures ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Que toute signature est acceptée"
      },
      {
        "id": "b",
        "text": "Quelle identité peut signer quoi"
      },
      {
        "id": "c",
        "text": "Où la vérification est appliquée"
      },
      {
        "id": "d",
        "text": "Quelle provenance est attendue"
      }
    ]
  },
  {
    "id": "scp-q27",
    "prompt": "Quelles mesures renforcent la construction d’un artefact ?",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Définition de construction revue comme du code"
      },
      {
        "id": "b",
        "text": "Environnement éphémère"
      },
      {
        "id": "c",
        "text": "Construction sur le poste d’un développeur"
      },
      {
        "id": "d",
        "text": "Secrets de signature inaccessibles au code non fiable"
      }
    ]
  },
  {
    "id": "scp-q28",
    "prompt": "Quels éléments facilitent la réponse à une compromission de dépendance ?",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "L’absence de journaux de construction"
      },
      {
        "id": "b",
        "text": "L’absence de provenance"
      },
      {
        "id": "c",
        "text": "La capacité de reconstruire et redéployer"
      },
      {
        "id": "d",
        "text": "Des SBOM à jour"
      }
    ]
  },
  {
    "id": "scp-q29",
    "prompt": "Le numéro de version garantit toujours l’identité du contenu installé.",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "scp-q30",
    "prompt": "Un artefact signé est forcément sûr.",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "scp-q31",
    "prompt": "Un VEX complète une SBOM pour indiquer l’exploitabilité d’une vulnérabilité.",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q32",
    "prompt": "La provenance permet de remonter un artefact jusqu’à son origine.",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q33",
    "prompt": "Une construction reproductible permet de vérifier l’artefact sans faire confiance au serveur de construction.",
    "skills": [
      "sp-repro"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "scp-q34",
    "prompt": "Figer une dépendance sans jamais la mettre à jour est sans risque.",
    "skills": [
      "sp-deps"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "scp-q35",
    "prompt": "On peut répondre efficacement à une bibliothèque piégée sans inventaire des composants.",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "scp-q36",
    "prompt": "Quel format de SBOM est une norme ISO/IEC 5962:2021 ? (quatre lettres)",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "quatre lettres"
  },
  {
    "id": "scp-q37",
    "prompt": "Quel composant de Sigstore émet des certificats de signature éphémères ? (un mot)",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un mot"
  },
  {
    "id": "scp-q38",
    "prompt": "Que désigne l’acronyme SLSA ? (en anglais, quatre mots abrégés)",
    "skills": [
      "sp-slsa"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "quatre mots"
  },
  {
    "id": "scp-q39",
    "prompt": "Quel document indique si une vulnérabilité affecte réellement un produit ? (trois lettres)",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "short",
    "placeholder": "trois lettres"
  },
  {
    "id": "scp-q40",
    "prompt": "Une équipe construit ses images sur le poste d’un développeur, accepte la dernière version de toutes ses dépendances, ne signe rien et n’a pas de SBOM. Quels risques et quelle remédiation priorisée ?",
    "skills": [
      "sp-menaces"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "scp-q41",
    "prompt": "Une bibliothèque de journalisation est annoncée comme piégée. Vous avez des SBOM pour 25 services sur 40. Décrivez la réponse.",
    "skills": [
      "sp-reponse"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "scp-q42",
    "prompt": "Faut-il déployer cette image ?",
    "skills": [
      "sp-signature"
    ],
    "difficulty": 3,
    "context": {
      "lang": "text",
      "code": "cosign verify : signature valide\nIdentité du signataire : build@fork-inconnu"
    },
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Oui, si l’image est de petite taille"
      },
      {
        "id": "b",
        "text": "Oui, après l’avoir simplement renommée"
      },
      {
        "id": "c",
        "text": "Oui, toute signature valide suffit"
      },
      {
        "id": "d",
        "text": "Non, le signataire n’est pas celui attendu"
      }
    ]
  },
  {
    "id": "scp-q43",
    "prompt": "Cet inventaire permet de savoir si la version actuelle est touchée.",
    "skills": [
      "sp-sbom"
    ],
    "difficulty": 2,
    "context": {
      "lang": "text",
      "code": "SBOM générée il y a 14 mois, application livrée chaque semaine"
    },
    "type": "truefalse"
  }
];
