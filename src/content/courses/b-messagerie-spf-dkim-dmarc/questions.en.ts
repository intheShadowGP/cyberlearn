// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.en.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.en.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "mailauth-q1",
    "prompt": "What does an SPF record publish?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The servers allowed to send for the domain"
      },
      {
        "id": "b",
        "text": "La clé publique servant à vérifier les signatures des messages"
      },
      {
        "id": "c",
        "text": "La liste des destinataires autorisés à répondre au domaine"
      },
      {
        "id": "d",
        "text": "Le traitement demandé pour les messages qui échouent"
      }
    ]
  },
  {
    "id": "mailauth-q2",
    "prompt": "On which domain is SPF normally evaluated?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Celui du serveur DNS qui héberge la zone du destinataire"
      },
      {
        "id": "b",
        "text": "The envelope address domain"
      },
      {
        "id": "c",
        "text": "Celui de l’adresse de réponse indiquée par l’auteur"
      },
      {
        "id": "d",
        "text": "Celui de l’adresse affichée dans l’en-tête From"
      }
    ]
  },
  {
    "id": "mailauth-q3",
    "prompt": "What is the effect of two SPF records on one domain?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "L’usage du seul enregistrement le plus récent dans la zone"
      },
      {
        "id": "b",
        "text": "Un doublement de la limite des dix requêtes autorisées"
      },
      {
        "id": "c",
        "text": "A permanent evaluation error"
      },
      {
        "id": "d",
        "text": "La fusion automatique des deux listes par le destinataire"
      }
    ]
  },
  {
    "id": "mailauth-q4",
    "prompt": "How many DNS-querying terms does an SPF evaluation allow at most?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Cinquante"
      },
      {
        "id": "b",
        "text": "Deux"
      },
      {
        "id": "c",
        "text": "Aucune limite"
      },
      {
        "id": "d",
        "text": "Ten"
      }
    ]
  },
  {
    "id": "mailauth-q5",
    "prompt": "Publishing `+all` at the end of an SPF record strengthens the domain’s protection.",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q6",
    "prompt": "Plain forwarding by a third-party server can make SPF fail for a legitimate message.",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q7",
    "prompt": "With which string does an SPF record start?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "v=..."
  },
  {
    "id": "mailauth-q8",
    "prompt": "Which practices reduce the risk of an SPF record?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Removing abandoned providers"
      },
      {
        "id": "b",
        "text": "Publier un second enregistrement de secours"
      },
      {
        "id": "c",
        "text": "Watching the number of DNS lookups"
      },
      {
        "id": "d",
        "text": "Checking how much each include authorises"
      },
      {
        "id": "e",
        "text": "Ajouter `+all` pour éviter les rejets"
      }
    ]
  },
  {
    "id": "mailauth-q9",
    "prompt": "What does a DKIM signature let you verify?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Que les pièces jointes ne contiennent aucun logiciel malveillant"
      },
      {
        "id": "b",
        "text": "Que l’auteur du message est une personne digne de confiance"
      },
      {
        "id": "c",
        "text": "Que le message a été chiffré de bout en bout jusqu’au lecteur"
      },
      {
        "id": "d",
        "text": "That the signed parts have not changed"
      }
    ]
  },
  {
    "id": "mailauth-q10",
    "prompt": "Where does the recipient find the DKIM public key?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "In DNS, under the selector and `_domainkey`"
      },
      {
        "id": "b",
        "text": "Dans un certificat joint en clair à chaque message envoyé"
      },
      {
        "id": "c",
        "text": "Dans un annuaire central géré par les fournisseurs de courrier"
      },
      {
        "id": "d",
        "text": "Dans l’en-tête Authentication-Results ajouté par l’expéditeur"
      }
    ]
  },
  {
    "id": "mailauth-q11",
    "prompt": "What is the DKIM selector for?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "À dresser la liste des adresses IP autorisées à envoyer"
      },
      {
        "id": "b",
        "text": "To publish several keys and rotate them"
      },
      {
        "id": "c",
        "text": "À définir la politique appliquée aux messages en échec"
      },
      {
        "id": "d",
        "text": "À choisir les destinataires qui recevront un message signé"
      }
    ]
  },
  {
    "id": "mailauth-q12",
    "prompt": "Which RSA key size does RFC 8301 recommend for signing?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "768 bits"
      },
      {
        "id": "b",
        "text": "1024 bits exactement"
      },
      {
        "id": "c",
        "text": "2048 bits or more"
      },
      {
        "id": "d",
        "text": "512 bits"
      }
    ]
  },
  {
    "id": "mailauth-q13",
    "prompt": "A mailing list adding a footer can invalidate a DKIM signature.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q14",
    "prompt": "The `l=` tag is recommended because it strengthens body integrity.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q15",
    "prompt": "Which signature tag gives the signing domain?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "a letter"
  },
  {
    "id": "mailauth-q16",
    "prompt": "Describe rotating a DKIM key without losing mail.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "mailauth-q17",
    "prompt": "Which condition is enough for a message to pass DMARC?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une adresse d’enveloppe valide et une adresse de réponse identique"
      },
      {
        "id": "b",
        "text": "Une signature valide de n’importe quel domaine présent dans le DNS"
      },
      {
        "id": "c",
        "text": "SPF or DKIM passing and aligned with From"
      },
      {
        "id": "d",
        "text": "SPF et DKIM réussis, quel que soit le domaine concerné"
      }
    ]
  },
  {
    "id": "mailauth-q18",
    "prompt": "Which RFC has defined DMARC since 2026?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La RFC 7208"
      },
      {
        "id": "b",
        "text": "RFC 9989"
      },
      {
        "id": "c",
        "text": "La RFC 7489"
      },
      {
        "id": "d",
        "text": "La RFC 6376"
      }
    ]
  },
  {
    "id": "mailauth-q19",
    "prompt": "What does the `p=none` policy ask for?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "No special handling, for observation"
      },
      {
        "id": "b",
        "text": "La mise en quarantaine des messages non signés par DKIM"
      },
      {
        "id": "c",
        "text": "La désactivation des rapports envoyés au domaine"
      },
      {
        "id": "d",
        "text": "Le rejet immédiat de tout message qui échoue à DMARC"
      }
    ]
  },
  {
    "id": "mailauth-q20",
    "prompt": "What does `p=reject; t=y` ask for under RFC 9989?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Rejeter uniquement les messages des sous-domaines inexistants"
      },
      {
        "id": "b",
        "text": "Rejeter deux fois plus de messages que sans la balise de test"
      },
      {
        "id": "c",
        "text": "Ignorer entièrement l’enregistrement et ne produire aucun rapport"
      },
      {
        "id": "d",
        "text": "Apply quarantine to failures"
      }
    ]
  },
  {
    "id": "mailauth-q21",
    "prompt": "RFC 9989 removed the DMARC `pct` tag.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q22",
    "prompt": "A DMARC policy obliges every recipient to reject failing messages.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q23",
    "prompt": "What do DMARC aggregate reports contain?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La copie intégrale du texte de chaque message en échec"
      },
      {
        "id": "b",
        "text": "La liste des destinataires qui ont ouvert les courriels"
      },
      {
        "id": "c",
        "text": "Volumes and results per source"
      },
      {
        "id": "d",
        "text": "Les mots de passe des comptes ayant envoyé les messages"
      }
    ]
  },
  {
    "id": "mailauth-q24",
    "prompt": "Under which name is a domain’s DMARC record published? (prefix)",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "_..."
  },
  {
    "id": "mailauth-q25",
    "prompt": "What precaution comes before publishing `p=reject`?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Read reports and align every sender"
      },
      {
        "id": "b",
        "text": "Publier un second enregistrement SPF pour les sauvegardes"
      },
      {
        "id": "c",
        "text": "Demander aux destinataires de désactiver leurs filtres"
      },
      {
        "id": "d",
        "text": "Supprimer la signature DKIM des applications pour simplifier"
      }
    ]
  },
  {
    "id": "mailauth-q26",
    "prompt": "Which actions protect a domain that never sends mail?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 3,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Ne rien publier pour rester discret"
      },
      {
        "id": "b",
        "text": "Publishing `v=spf1 -all`"
      },
      {
        "id": "c",
        "text": "Ajouter `+all` au SPF du domaine"
      },
      {
        "id": "d",
        "text": "Publishing a DMARC `p=reject` policy"
      }
    ]
  },
  {
    "id": "mailauth-q27",
    "prompt": "Which Authentication-Results header can you trust?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Celui que l’expéditeur a recopié dans le corps du courriel"
      },
      {
        "id": "b",
        "text": "The one added by your receiving server"
      },
      {
        "id": "c",
        "text": "N’importe lequel s’il contient au moins un résultat positif"
      },
      {
        "id": "d",
        "text": "Le premier trouvé en bas du message, quel qu’en soit l’auteur"
      }
    ]
  },
  {
    "id": "mailauth-q28",
    "prompt": "A message passes DMARC but comes from `exernple.com`. What to conclude?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "DMARC est mal configuré chez le destinataire et doit être refait"
      },
      {
        "id": "b",
        "text": "La signature DKIM a été copiée depuis le domaine d’origine"
      },
      {
        "id": "c",
        "text": "Le message est sûr puisque toutes les vérifications ont réussi"
      },
      {
        "id": "d",
        "text": "It is a lookalike domain, to treat as suspicious"
      }
    ]
  },
  {
    "id": "mailauth-q29",
    "prompt": "A message sent from a compromised legitimate mailbox can pass SPF, DKIM and DMARC.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q30",
    "prompt": "What to examine in a suspicious report?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "La couleur de la signature affichée"
      },
      {
        "id": "b",
        "text": "The envelope domain and the From"
      },
      {
        "id": "c",
        "text": "The reply address"
      },
      {
        "id": "d",
        "text": "The authentication results and domains"
      },
      {
        "id": "e",
        "text": "La longueur de l’objet du message"
      }
    ]
  },
  {
    "id": "mailauth-q31",
    "prompt": "A supplier asks by authenticated email for payment to a new account. What do you do?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mailauth-q32",
    "prompt": "Why is `spf=pass` not enough to validate a sender?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "SPF ne fonctionne qu’entre deux serveurs de la même entreprise"
      },
      {
        "id": "b",
        "text": "Il est toujours écrit par l’expéditeur et non par le serveur"
      },
      {
        "id": "c",
        "text": "Le résultat expire avant que le lecteur ouvre son message"
      },
      {
        "id": "d",
        "text": "It may concern a domain other than From"
      }
    ]
  },
  {
    "id": "mailauth-q33",
    "prompt": "Why prefer explicit addresses to the `a` mechanism when you control your servers?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "The list cannot change behind the policy’s back"
      },
      {
        "id": "b",
        "text": "Les destinataires ignorent systématiquement le mécanisme `a` publié"
      },
      {
        "id": "c",
        "text": "Le mécanisme `a` est interdit par la spécification actuelle de SPF"
      },
      {
        "id": "d",
        "text": "Les adresses explicites chiffrent les échanges entre les serveurs"
      }
    ]
  },
  {
    "id": "mailauth-q34",
    "prompt": "A provider signs with its own domain. What is the effect on DMARC?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Le message réussit DMARC puisque la signature est cryptographiquement valide"
      },
      {
        "id": "b",
        "text": "The valid signature does not count, lacking alignment"
      },
      {
        "id": "c",
        "text": "La politique DMARC du prestataire s’applique à votre domaine"
      },
      {
        "id": "d",
        "text": "Le destinataire remplace la signature par celle du domaine affiché"
      }
    ]
  },
  {
    "id": "mailauth-q35",
    "prompt": "With relaxed alignment, which case is accepted?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Une signature d’un domaine ressemblant au domaine affiché"
      },
      {
        "id": "b",
        "text": "Une signature de n’importe quel prestataire inscrit dans le SPF"
      },
      {
        "id": "c",
        "text": "A signature from a subdomain of the displayed domain"
      },
      {
        "id": "d",
        "text": "Aucune signature, si l’adresse de réponse appartient au domaine"
      }
    ]
  },
  {
    "id": "mailauth-q36",
    "prompt": "Strict alignment requires the authenticated domain to be exactly the From header domain.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q37",
    "prompt": "In which order should Received lines be read to follow a message’s path?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "De haut en bas, chaque serveur écrivant à la fin"
      },
      {
        "id": "b",
        "text": "Uniquement la ligne du milieu, qui est signée"
      },
      {
        "id": "c",
        "text": "From bottom to top"
      },
      {
        "id": "d",
        "text": "Par ordre alphabétique des noms de serveurs"
      }
    ]
  },
  {
    "id": "mailauth-q38",
    "prompt": "Fraudulent messages pass DMARC with your exact domain. Which hypothesis comes first?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Un domaine ressemblant enregistré par un fraudeur la veille"
      },
      {
        "id": "b",
        "text": "A compromised account, application or provider"
      },
      {
        "id": "c",
        "text": "Une erreur d’affichage du logiciel de lecture des destinataires"
      },
      {
        "id": "d",
        "text": "Une simple usurpation de l’en-tête From depuis un serveur inconnu"
      }
    ]
  },
  {
    "id": "mailauth-q39",
    "prompt": "A screenshot of a message is enough to verify its authentication results.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q40",
    "prompt": "Which conditions justify tightening the DMARC policy?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "No legitimate source remains unexplained"
      },
      {
        "id": "b",
        "text": "Les rapports n’ont jamais été ouverts"
      },
      {
        "id": "c",
        "text": "Une grande campagne part le lendemain"
      },
      {
        "id": "d",
        "text": "Known sources have been compliant for weeks"
      }
    ]
  },
  {
    "id": "mailauth-q41",
    "prompt": "Which tag gives the aggregate report address?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "three letters"
  },
  {
    "id": "mailauth-q42",
    "prompt": "Customers receive invoices that seem to come from you. Describe your approach.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "open"
  }
];
