// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
// Aucune réponse ici : les corrections sont dans corrections.ts (chunk séparé).
import type { Question } from '../../types';

export const questions: Question[] = [
  {
    "id": "mailauth-q1",
    "prompt": "Que publie un enregistrement SPF ?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 1,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Les serveurs autorisés à envoyer pour le domaine"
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
    "prompt": "Sur quel domaine SPF est-il normalement évalué ?",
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
        "text": "Celui de l’adresse d’enveloppe"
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
    "prompt": "Quel est l’effet de deux enregistrements SPF sur le même domaine ?",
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
        "text": "Une erreur permanente à l’évaluation"
      },
      {
        "id": "d",
        "text": "La fusion automatique des deux listes par le destinataire"
      }
    ]
  },
  {
    "id": "mailauth-q4",
    "prompt": "Combien de termes provoquant une requête DNS une évaluation SPF admet-elle au maximum ?",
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
        "text": "Dix"
      }
    ]
  },
  {
    "id": "mailauth-q5",
    "prompt": "Publier `+all` à la fin d’un enregistrement SPF renforce la protection du domaine.",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q6",
    "prompt": "Un transfert simple par un serveur tiers peut faire échouer SPF pour un message légitime.",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q7",
    "prompt": "Par quelle chaîne commence un enregistrement SPF ?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "v=..."
  },
  {
    "id": "mailauth-q8",
    "prompt": "Quelles pratiques réduisent le risque lié à un enregistrement SPF ?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Retirer les prestataires abandonnés"
      },
      {
        "id": "b",
        "text": "Publier un second enregistrement de secours"
      },
      {
        "id": "c",
        "text": "Surveiller le nombre de requêtes DNS"
      },
      {
        "id": "d",
        "text": "Vérifier l’étendue de chaque include"
      },
      {
        "id": "e",
        "text": "Ajouter `+all` pour éviter les rejets"
      }
    ]
  },
  {
    "id": "mailauth-q9",
    "prompt": "Que permet de vérifier une signature DKIM ?",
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
        "text": "Que les éléments signés n’ont pas changé"
      }
    ]
  },
  {
    "id": "mailauth-q10",
    "prompt": "Où le destinataire trouve-t-il la clé publique DKIM ?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Dans le DNS, sous sélecteur et `_domainkey`"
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
    "prompt": "À quoi sert le sélecteur DKIM ?",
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
        "text": "À publier plusieurs clés et les renouveler"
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
    "prompt": "Quelle taille de clé RSA la RFC 8301 recommande-t-elle pour signer ?",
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
        "text": "2048 bits ou plus"
      },
      {
        "id": "d",
        "text": "512 bits"
      }
    ]
  },
  {
    "id": "mailauth-q13",
    "prompt": "Une liste de diffusion qui ajoute un pied de page peut invalider une signature DKIM.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q14",
    "prompt": "La balise `l=` est recommandée car elle renforce l’intégrité du corps du message.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 3,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q15",
    "prompt": "Quelle balise de la signature indique le domaine signataire ?",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 1,
    "type": "short",
    "placeholder": "une lettre"
  },
  {
    "id": "mailauth-q16",
    "prompt": "Décrivez le renouvellement d’une clé DKIM sans perte de courrier.",
    "skills": [
      "mail-dkim"
    ],
    "difficulty": 2,
    "type": "open"
  },
  {
    "id": "mailauth-q17",
    "prompt": "Quelle condition suffit pour qu’un message réussisse DMARC ?",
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
        "text": "SPF ou DKIM réussi et aligné avec From"
      },
      {
        "id": "d",
        "text": "SPF et DKIM réussis, quel que soit le domaine concerné"
      }
    ]
  },
  {
    "id": "mailauth-q18",
    "prompt": "Quelle RFC définit DMARC depuis 2026 ?",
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
        "text": "La RFC 9989"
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
    "prompt": "Que demande la politique `p=none` ?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Aucun traitement particulier, avec observation"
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
    "prompt": "Quel est l’effet demandé par `p=reject; t=y` selon la RFC 9989 ?",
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
        "text": "Appliquer la quarantaine aux échecs"
      }
    ]
  },
  {
    "id": "mailauth-q21",
    "prompt": "La RFC 9989 a supprimé la balise `pct` de DMARC.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q22",
    "prompt": "La politique DMARC oblige tout destinataire à rejeter les messages en échec.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q23",
    "prompt": "Que contiennent les rapports agrégés DMARC ?",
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
        "text": "Des volumes et résultats par source"
      },
      {
        "id": "d",
        "text": "Les mots de passe des comptes ayant envoyé les messages"
      }
    ]
  },
  {
    "id": "mailauth-q24",
    "prompt": "Sous quel nom est publié l’enregistrement DMARC d’un domaine ? (préfixe)",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "_..."
  },
  {
    "id": "mailauth-q25",
    "prompt": "Quelle précaution prendre avant de publier `p=reject` ?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "Lire les rapports et aligner chaque émetteur"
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
    "prompt": "Quelles actions protègent un domaine qui n’envoie jamais de courrier ?",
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
        "text": "Publier `v=spf1 -all`"
      },
      {
        "id": "c",
        "text": "Ajouter `+all` au SPF du domaine"
      },
      {
        "id": "d",
        "text": "Publier une politique DMARC `p=reject`"
      }
    ]
  },
  {
    "id": "mailauth-q27",
    "prompt": "Quel en-tête Authentication-Results peut-on croire ?",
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
        "text": "Celui ajouté par votre serveur de réception"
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
    "prompt": "Un message réussit DMARC mais vient de `exernple.com`. Que conclure ?",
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
        "text": "C’est un domaine ressemblant, à traiter comme suspect"
      }
    ]
  },
  {
    "id": "mailauth-q29",
    "prompt": "Un message envoyé depuis une boîte légitime compromise peut réussir SPF, DKIM et DMARC.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 1,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q30",
    "prompt": "Quels éléments examiner dans un signalement suspect ?",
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
        "text": "Le domaine d’enveloppe et le From"
      },
      {
        "id": "c",
        "text": "L’adresse de réponse"
      },
      {
        "id": "d",
        "text": "Les résultats et domaines d’authentification"
      },
      {
        "id": "e",
        "text": "La longueur de l’objet du message"
      }
    ]
  },
  {
    "id": "mailauth-q31",
    "prompt": "Un fournisseur vous demande un paiement vers un nouveau compte par courriel authentifié. Que faites-vous ?",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "open"
  },
  {
    "id": "mailauth-q32",
    "prompt": "Pourquoi un résultat `spf=pass` ne suffit-il pas à valider un expéditeur ?",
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
        "text": "Il peut concerner un autre domaine que From"
      }
    ]
  },
  {
    "id": "mailauth-q33",
    "prompt": "Pourquoi préférer des adresses explicites au mécanisme `a` quand on maîtrise ses serveurs ?",
    "skills": [
      "mail-spf"
    ],
    "difficulty": 2,
    "type": "single",
    "options": [
      {
        "id": "a",
        "text": "La liste ne change pas à l’insu de la politique"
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
    "prompt": "Un prestataire signe avec son propre domaine. Quel est l’effet sur DMARC ?",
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
        "text": "La signature valide ne compte pas, faute d’alignement"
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
    "prompt": "Avec l’alignement souple, quel cas est accepté ?",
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
        "text": "Une signature d’un sous-domaine du domaine affiché"
      },
      {
        "id": "d",
        "text": "Aucune signature, si l’adresse de réponse appartient au domaine"
      }
    ]
  },
  {
    "id": "mailauth-q36",
    "prompt": "L’alignement strict exige que le domaine authentifié soit exactement celui de l’en-tête From.",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q37",
    "prompt": "Dans quel ordre lire les lignes Received pour suivre le trajet d’un message ?",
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
        "text": "De bas en haut"
      },
      {
        "id": "d",
        "text": "Par ordre alphabétique des noms de serveurs"
      }
    ]
  },
  {
    "id": "mailauth-q38",
    "prompt": "Des messages frauduleux réussissent DMARC avec votre domaine exact. Quelle hypothèse traiter d’abord ?",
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
        "text": "Un compte, une application ou un prestataire compromis"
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
    "prompt": "Une capture d’écran d’un message suffit à vérifier ses résultats d’authentification.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 2,
    "type": "truefalse"
  },
  {
    "id": "mailauth-q40",
    "prompt": "Quelles conditions justifient de durcir la politique DMARC ?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "multi",
    "options": [
      {
        "id": "a",
        "text": "Aucune source légitime ne reste inexpliquée"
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
        "text": "Les sources connues sont conformes depuis des semaines"
      }
    ]
  },
  {
    "id": "mailauth-q41",
    "prompt": "Quelle balise indique l’adresse des rapports agrégés ?",
    "skills": [
      "mail-dmarc"
    ],
    "difficulty": 2,
    "type": "short",
    "placeholder": "trois lettres"
  },
  {
    "id": "mailauth-q42",
    "prompt": "Des clients reçoivent des factures qui semblent venir de vous. Décrivez votre démarche.",
    "skills": [
      "mail-analyse"
    ],
    "difficulty": 3,
    "type": "open"
  }
];
