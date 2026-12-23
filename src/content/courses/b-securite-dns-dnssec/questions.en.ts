// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "dnssec-q1",
    "prompt": "Which server performs the full lookup on behalf of a host?",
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
        "text": "The recursive resolver"
      },
      {
        "id": "d",
        "text": "Le serveur faisant autorité pour le domaine demandé"
      }
    ]
  },
  {
    "id": "dnssec-q2",
    "prompt": "What does the TTL of a DNS record denote?",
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
        "text": "How long it may be cached"
      }
    ]
  },
  {
    "id": "dnssec-q3",
    "prompt": "Separating resolver and authoritative roles reduces risk.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q4",
    "prompt": "What does DNSSEC guarantee?",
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
        "text": "Authenticity and integrity of the data"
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
    "prompt": "Which record in the parent zone designates the child zone key?",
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
    "prompt": "What is the RRSIG record for?",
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
        "text": "To carry the signature of a record set"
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
    "prompt": "A signed domain changes host without updating the DS. What happens?",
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
        "text": "Validating resolvers reject the answers"
      }
    ]
  },
  {
    "id": "dnssec-q8",
    "prompt": "DNSSEC prevents an observer from reading requested names on the network.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q9",
    "prompt": "RFC 9276 recommends zero extra iterations and no salt for NSEC3.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q10",
    "prompt": "Which reference is authoritative for DNSSEC algorithms since RFC 9904?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The IANA algorithm registries"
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
    "prompt": "Which flag in a `dig` answer shows validation by the resolver?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "two letters"
  },
  {
    "id": "dnssec-q12",
    "prompt": "Describe rolling a KSK without breaking validation.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dnssec-q13",
    "prompt": "Which port does DNS over TLS use?",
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
    "prompt": "Why is DoH hard to tell apart from web traffic?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "It travels as HTTPS on port 443"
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
    "prompt": "The encrypted resolver you talk to still sees the names you request.",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q16",
    "prompt": "Using DoT makes DNSSEC unnecessary.",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q17",
    "prompt": "Which transport protocol does DoQ (RFC 9250) rely on?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "a protocol"
  },
  {
    "id": "dnssec-q18",
    "prompt": "An application uses its own DoH in a company. What is the main effect?",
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
        "text": "It escapes internal filtering and logging"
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
    "prompt": "Which elements make a reasonable encrypted DNS policy in a company?",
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
        "text": "Configuring it through device management"
      },
      {
        "id": "d",
        "text": "Providing an internal encrypted resolver"
      },
      {
        "id": "e",
        "text": "Framing external resolvers"
      }
    ]
  },
  {
    "id": "dnssec-q20",
    "prompt": "Why is a resolver open to the Internet dangerous?",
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
        "text": "It can be used to amplify an attack"
      }
    ]
  },
  {
    "id": "dnssec-q21",
    "prompt": "A zone transfer open to everyone discloses the list of names in a zone.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q22",
    "prompt": "Which shared-key mechanism authenticates zone transfers?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "an acronym"
  },
  {
    "id": "dnssec-q23",
    "prompt": "What is a subdomain takeover?",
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
        "text": "A third party reuses an abandoned CNAME target"
      },
      {
        "id": "d",
        "text": "Un résolveur garde trop longtemps une ancienne adresse en cache"
      }
    ]
  },
  {
    "id": "dnssec-q24",
    "prompt": "Which sign may suggest exfiltration over DNS?",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Many long subdomains under one domain"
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
    "prompt": "A large number of long names alone proves an attack.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q26",
    "prompt": "Which measures protect the domain at the registrar?",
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
        "text": "Strong authentication on the account"
      },
      {
        "id": "c",
        "text": "Un mot de passe partagé entre toute l’équipe"
      },
      {
        "id": "d",
        "text": "Monitoring name server changes"
      },
      {
        "id": "e",
        "text": "A transfer lock"
      }
    ]
  },
  {
    "id": "dnssec-q27",
    "prompt": "Propose a four-step plan to protect a small company’s name resolution.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "dnssec-q28",
    "prompt": "Which response code says a name does not exist?",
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
    "prompt": "`dig` returns SERVFAIL but the answer arrives with `+cd`. What to conclude?",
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
        "text": "DNSSEC validation is failing"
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
    "prompt": "A resolver caches answers and reuses them during their lifetime.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q31",
    "prompt": "Before an address migration, what should be done with the TTL?",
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
        "text": "Lower it early enough, then raise it"
      }
    ]
  },
  {
    "id": "dnssec-q32",
    "prompt": "The authoritative server answers well but the usual resolver fails. Where to look?",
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
        "text": "The resolver’s cache, validation or filtering"
      },
      {
        "id": "d",
        "text": "Le contenu de la zone, puisque le résolveur la recopie telle quelle"
      }
    ]
  },
  {
    "id": "dnssec-q33",
    "prompt": "The non-existence of a name can be cached by a resolver.",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q34",
    "prompt": "What difference between NSEC and NSEC3 concerns name enumeration?",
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
        "text": "NSEC3 publishes hashes, not neighbouring names"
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
    "prompt": "To stop signing a zone, what is the right sequence?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Remove the DS, wait, then stop signing"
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
    "prompt": "The validation flag received over an uncontrolled network is enough to prove authenticity.",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q37",
    "prompt": "What does response rate limiting on an exposed server limit?",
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
        "text": "Its usefulness for an amplification attack"
      }
    ]
  },
  {
    "id": "dnssec-q38",
    "prompt": "Before concluding there is a DNS tunnel, which check comes first?",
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
        "text": "Identify the process sending the queries"
      },
      {
        "id": "d",
        "text": "Envoyer au domaine suspect une requête contenant des données internes"
      }
    ]
  },
  {
    "id": "dnssec-q39",
    "prompt": "Blocking the domain at the resolver is enough to close the incident.",
    "skills": [
      "dns-defense"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "dnssec-q40",
    "prompt": "Which value says how long an answer may stay cached? (acronym)",
    "skills": [
      "dns-arch"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "three letters"
  },
  {
    "id": "dnssec-q41",
    "prompt": "Which alerts to monitor for a signed zone?",
    "skills": [
      "dns-dnssec"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Validation failures seen from outside"
      },
      {
        "id": "b",
        "text": "A mismatch between the published DS and active keys"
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
        "text": "Signatures close to expiry"
      }
    ]
  },
  {
    "id": "dnssec-q42",
    "prompt": "Why offer an internal encrypted resolver rather than only blocking external ones?",
    "skills": [
      "dns-chiffre"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "To avoid workarounds and keep visibility"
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
    "prompt": "Why justify the retention period of DNS logs?",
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
        "text": "They reveal people’s habits"
      }
    ]
  }
];
