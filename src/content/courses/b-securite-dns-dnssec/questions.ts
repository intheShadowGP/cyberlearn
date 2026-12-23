// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "dnssec-q1",
    "prompt": "Quel serveur effectue la recherche complète pour le compte d’un poste ?",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le serveur racine, qui connaît toutes les adresses"
      },
      {
        "id": "b",
        "text": "Le bureau d’enregistrement du nom de domaine"
      },
      {
        "id": "c",
        "text": "Le résolveur récursif"
      },
      {
        "id": "d",
        "text": "Le serveur faisant autorité pour le domaine demandé"
      }
    ]
  },
  {
    "id": "dnssec-q2",
    "prompt": "Que désigne le TTL d’un enregistrement DNS ?",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le nombre de routeurs que la requête peut traverser avant d’être jetée"
      },
      {
        "id": "b",
        "text": "La durée de validité de la signature DNSSEC de la zone"
      },
      {
        "id": "c",
        "text": "La date d’expiration du nom de domaine chez le registre"
      },
      {
        "id": "d",
        "text": "La durée de conservation en cache"
      }
    ]
  },
  {
    "id": "dnssec-q3",
    "prompt": "Séparer les rôles de résolveur et de serveur faisant autorité réduit les risques.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q4",
    "prompt": "Que garantit DNSSEC ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’honnêteté du site web auquel le nom donne accès"
      },
      {
        "id": "b",
        "text": "L’authenticité et l’intégrité des données"
      },
      {
        "id": "c",
        "text": "La disponibilité permanente des serveurs de la zone signée"
      },
      {
        "id": "d",
        "text": "La confidentialité des noms demandés par chaque utilisateur"
      }
    ]
  },
  {
    "id": "dnssec-q5",
    "prompt": "Quel enregistrement de la zone parente désigne la clé de la zone enfant ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "DS"
      },
      {
        "id": "b",
        "text": "NSEC"
      },
      {
        "id": "c",
        "text": "RRSIG"
      },
      {
        "id": "d",
        "text": "CNAME"
      }
    ]
  },
  {
    "id": "dnssec-q6",
    "prompt": "À quoi sert l’enregistrement RRSIG ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À prouver qu’un nom demandé n’existe pas dans la zone"
      },
      {
        "id": "b",
        "text": "À porter la signature d’un ensemble de données"
      },
      {
        "id": "c",
        "text": "À déclarer les serveurs de messagerie autorisés du domaine"
      },
      {
        "id": "d",
        "text": "À publier la clé publique utilisée par la zone enfant"
      }
    ]
  },
  {
    "id": "dnssec-q7",
    "prompt": "Un domaine signé change d’hébergeur sans mettre à jour le DS. Que se passe-t-il ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La zone parente resigne automatiquement la zone enfant à sa place"
      },
      {
        "id": "b",
        "text": "Tous les résolveurs, validants ou non, deviennent injoignables"
      },
      {
        "id": "c",
        "text": "Les résolveurs validants ignorent le DS et acceptent la nouvelle zone"
      },
      {
        "id": "d",
        "text": "Les résolveurs validants rejettent les réponses"
      }
    ]
  },
  {
    "id": "dnssec-q8",
    "prompt": "DNSSEC empêche un observateur de lire les noms demandés sur le réseau.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q9",
    "prompt": "La RFC 9276 recommande zéro itération supplémentaire et aucun sel pour NSEC3.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q10",
    "prompt": "Quelle référence fait foi pour les algorithmes DNSSEC depuis la RFC 9904 ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les registres d’algorithmes de l’IANA"
      },
      {
        "id": "b",
        "text": "La documentation de chaque bureau d’enregistrement"
      },
      {
        "id": "c",
        "text": "Le tableau figé contenu dans la RFC 8624 de 2019"
      },
      {
        "id": "d",
        "text": "La liste des algorithmes acceptés par les navigateurs"
      }
    ]
  },
  {
    "id": "dnssec-q11",
    "prompt": "Quel drapeau de la réponse `dig` indique une validation par le résolveur ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "deux lettres"
  },
  {
    "id": "dnssec-q12",
    "prompt": "Décrivez le renouvellement d’une KSK sans rompre la validation.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dnssec-q13",
    "prompt": "Quel port utilise DNS sur TLS ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "443"
      },
      {
        "id": "b",
        "text": "53"
      },
      {
        "id": "c",
        "text": "853"
      },
      {
        "id": "d",
        "text": "993"
      }
    ]
  },
  {
    "id": "dnssec-q14",
    "prompt": "Pourquoi DoH est-il difficile à distinguer du trafic web ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il circule en HTTPS sur le port 443"
      },
      {
        "id": "b",
        "text": "Il passe par le protocole ICMP, rarement surveillé"
      },
      {
        "id": "c",
        "text": "Il utilise une signature DNSSEC qui masque les noms"
      },
      {
        "id": "d",
        "text": "Il remplace les noms par des adresses avant l’envoi"
      }
    ]
  },
  {
    "id": "dnssec-q15",
    "prompt": "Le résolveur chiffré auquel vous parlez voit toujours les noms que vous demandez.",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q16",
    "prompt": "Utiliser DoT rend DNSSEC inutile.",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q17",
    "prompt": "Sur quel protocole de transport repose DoQ (RFC 9250) ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un protocole"
  },
  {
    "id": "dnssec-q18",
    "prompt": "Une application utilise son propre DoH en entreprise. Quel est le principal effet ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Elle chiffre aussi le trafic applicatif qui suit la requête"
      },
      {
        "id": "b",
        "text": "Elle échappe au filtrage et aux journaux internes"
      },
      {
        "id": "c",
        "text": "Elle rend toutes les zones internes signées par DNSSEC"
      },
      {
        "id": "d",
        "text": "Elle empêche le résolveur externe de voir les noms demandés"
      }
    ]
  },
  {
    "id": "dnssec-q19",
    "prompt": "Quels éléments composent une politique raisonnable de DNS chiffré en entreprise ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Laisser chaque application choisir seule"
      },
      {
        "id": "b",
        "text": "Couper tout chiffrement sans alternative"
      },
      {
        "id": "c",
        "text": "Le configurer par la gestion de parc"
      },
      {
        "id": "d",
        "text": "Fournir un résolveur chiffré interne"
      },
      {
        "id": "e",
        "text": "Encadrer les résolveurs externes"
      }
    ]
  },
  {
    "id": "dnssec-q20",
    "prompt": "Pourquoi un résolveur ouvert à Internet est-il dangereux ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Il signe de faux enregistrements avec les clés de la racine"
      },
      {
        "id": "b",
        "text": "Il force tous les clients à utiliser le port 53 en TCP"
      },
      {
        "id": "c",
        "text": "Il publie automatiquement les mots de passe des utilisateurs"
      },
      {
        "id": "d",
        "text": "Il peut servir à amplifier une attaque"
      }
    ]
  },
  {
    "id": "dnssec-q21",
    "prompt": "Un transfert de zone ouvert à tous révèle la liste des noms d’une zone.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q22",
    "prompt": "Quel mécanisme à clé partagée authentifie les transferts de zone ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "un sigle"
  },
  {
    "id": "dnssec-q23",
    "prompt": "Qu’est-ce qu’une prise de contrôle de sous-domaine ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un attaquant devine le mot de passe d’un serveur de noms secondaire"
      },
      {
        "id": "b",
        "text": "Une zone signée expire faute de renouvellement des signatures"
      },
      {
        "id": "c",
        "text": "Un tiers réutilise une cible de CNAME abandonnée"
      },
      {
        "id": "d",
        "text": "Un résolveur garde trop longtemps une ancienne adresse en cache"
      }
    ]
  },
  {
    "id": "dnssec-q24",
    "prompt": "Quel signe peut suggérer une exfiltration par DNS ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De nombreux sous-domaines longs vers un même domaine"
      },
      {
        "id": "b",
        "text": "Une seule requête A vers le site officiel de l’entreprise"
      },
      {
        "id": "c",
        "text": "Des réponses mises en cache avec un TTL d’une journée"
      },
      {
        "id": "d",
        "text": "Un résolveur qui valide correctement les signatures"
      }
    ]
  },
  {
    "id": "dnssec-q25",
    "prompt": "Un grand nombre de noms longs prouve à lui seul une attaque.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q26",
    "prompt": "Quelles mesures protègent le domaine chez le bureau d’enregistrement ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La suppression de la date de renouvellement"
      },
      {
        "id": "b",
        "text": "Une authentification forte du compte"
      },
      {
        "id": "c",
        "text": "Un mot de passe partagé entre toute l’équipe"
      },
      {
        "id": "d",
        "text": "La surveillance des changements de serveurs de noms"
      },
      {
        "id": "e",
        "text": "Un verrouillage des transferts"
      }
    ]
  },
  {
    "id": "dnssec-q27",
    "prompt": "Proposez un plan en quatre étapes pour protéger la résolution de noms d’une PME.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dnssec-q28",
    "prompt": "Quel code de réponse indique qu’un nom n’existe pas ?",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "NOERROR"
      },
      {
        "id": "b",
        "text": "SERVFAIL"
      },
      {
        "id": "c",
        "text": "NXDOMAIN"
      },
      {
        "id": "d",
        "text": "REFUSED"
      }
    ]
  },
  {
    "id": "dnssec-q29",
    "prompt": "`dig` retourne SERVFAIL, mais la réponse arrive avec `+cd`. Que conclure ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le résolveur est ouvert à Internet et refuse par mesure de protection"
      },
      {
        "id": "b",
        "text": "La validation DNSSEC échoue"
      },
      {
        "id": "c",
        "text": "Le transport chiffré est cassé entre le poste et le serveur faisant autorité"
      },
      {
        "id": "d",
        "text": "Le nom n’existe pas et la réponse affichée vient du cache local du poste"
      }
    ]
  },
  {
    "id": "dnssec-q30",
    "prompt": "Le résolveur met les réponses en cache et les réutilise pendant leur durée de vie.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q31",
    "prompt": "Avant une migration d’adresse, que faire du TTL ?",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’augmenter fortement la veille pour stabiliser la résolution"
      },
      {
        "id": "b",
        "text": "Le laisser tel quel, les résolveurs ignorant ce paramètre"
      },
      {
        "id": "c",
        "text": "Le supprimer de tous les enregistrements de la zone concernée"
      },
      {
        "id": "d",
        "text": "L’abaisser suffisamment tôt, puis le remonter"
      }
    ]
  },
  {
    "id": "dnssec-q32",
    "prompt": "Le serveur d’autorité répond bien mais le résolveur habituel échoue. Où chercher ?",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le compte du bureau d’enregistrement, obligatoirement compromis"
      },
      {
        "id": "b",
        "text": "Le navigateur des utilisateurs, qui ne sait pas lire la réponse"
      },
      {
        "id": "c",
        "text": "Cache, validation ou filtrage du résolveur"
      },
      {
        "id": "d",
        "text": "Le contenu de la zone, puisque le résolveur la recopie telle quelle"
      }
    ]
  },
  {
    "id": "dnssec-q33",
    "prompt": "L’inexistence d’un nom peut être mise en cache par un résolveur.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q34",
    "prompt": "Quelle différence entre NSEC et NSEC3 concerne l’énumération des noms ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "NSEC3 chiffre toute la zone avec la clé du domaine parent"
      },
      {
        "id": "b",
        "text": "NSEC3 publie des empreintes et non les noms voisins"
      },
      {
        "id": "c",
        "text": "NSEC3 interdit à quiconque de deviner un nom prévisible"
      },
      {
        "id": "d",
        "text": "NSEC3 supprime la preuve que le nom demandé n’existe pas"
      }
    ]
  },
  {
    "id": "dnssec-q35",
    "prompt": "Pour arrêter de signer une zone, quelle est la bonne séquence ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Retirer le DS, attendre, puis cesser de signer"
      },
      {
        "id": "b",
        "text": "Changer d’hébergeur sans toucher à rien dans la zone parente"
      },
      {
        "id": "c",
        "text": "Cesser de signer immédiatement, puis retirer le DS dans le mois"
      },
      {
        "id": "d",
        "text": "Supprimer les DNSKEY en conservant le DS comme sauvegarde"
      }
    ]
  },
  {
    "id": "dnssec-q36",
    "prompt": "Le drapeau de validation reçu sur un réseau non maîtrisé suffit à prouver l’authenticité.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q37",
    "prompt": "Que limite la limitation du débit de réponses sur un serveur exposé ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La taille des clés de signature utilisées par la zone"
      },
      {
        "id": "b",
        "text": "Le nombre de zones que le serveur est capable d’héberger"
      },
      {
        "id": "c",
        "text": "La durée pendant laquelle les résolveurs gardent les réponses"
      },
      {
        "id": "d",
        "text": "Son utilité pour une attaque par amplification"
      }
    ]
  },
  {
    "id": "dnssec-q38",
    "prompt": "Avant de conclure à un tunnel DNS, quelle vérification est prioritaire ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Désactiver la journalisation du résolveur pour alléger sa charge"
      },
      {
        "id": "b",
        "text": "Réinstaller immédiatement le poste pour éviter toute propagation"
      },
      {
        "id": "c",
        "text": "Identifier le processus qui émet les requêtes"
      },
      {
        "id": "d",
        "text": "Envoyer au domaine suspect une requête contenant des données internes"
      }
    ]
  },
  {
    "id": "dnssec-q39",
    "prompt": "Bloquer le domaine sur le résolveur suffit à clore l’incident.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q40",
    "prompt": "Quelle durée indique pendant combien de temps une réponse peut rester en cache ? (sigle)",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "trois lettres"
  },
  {
    "id": "dnssec-q41",
    "prompt": "Quelles alertes surveiller pour une zone signée ?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Des échecs de validation vus de l’extérieur"
      },
      {
        "id": "b",
        "text": "Un écart entre le DS publié et les clés actives"
      },
      {
        "id": "c",
        "text": "Le nombre d’employés de l’entreprise"
      },
      {
        "id": "d",
        "text": "La couleur de la page d’accueil du site"
      },
      {
        "id": "e",
        "text": "Des signatures proches de l’expiration"
      }
    ]
  },
  {
    "id": "dnssec-q42",
    "prompt": "Pourquoi proposer un résolveur chiffré interne plutôt que seulement bloquer les externes ?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Pour éviter les contournements et garder la visibilité"
      },
      {
        "id": "b",
        "text": "Parce que les navigateurs refusent tout résolveur non chiffré"
      },
      {
        "id": "c",
        "text": "Parce que le blocage des résolveurs externes rend DNSSEC inopérant"
      },
      {
        "id": "d",
        "text": "Parce qu’un résolveur interne supprime le besoin de journaliser"
      }
    ]
  },
  {
    "id": "dnssec-q43",
    "prompt": "Pourquoi justifier la durée de conservation des journaux DNS ?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Ils perdent leur exactitude au bout de quelques heures seulement"
      },
      {
        "id": "b",
        "text": "Ils empêchent la validation DNSSEC quand ils deviennent gros"
      },
      {
        "id": "c",
        "text": "Ils contiennent obligatoirement les mots de passe des utilisateurs"
      },
      {
        "id": "d",
        "text": "Ils révèlent des habitudes de personnes"
      }
    ]
  }
];
