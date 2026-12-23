import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "mailauth-q1",
    "d": 1,
    "s": [
      "mail-spf"
    ],
    "p": "What does an SPF record publish?",
    "t": "single",
    "o": [
      "The servers allowed to send for the domain",
      "La clé publique servant à vérifier les signatures des messages",
      "Le traitement demandé pour les messages qui échouent",
      "La liste des destinataires autorisés à répondre au domaine"
    ],
    "e": "SPF lists the addresses and servers authorised for the envelope domain.",
    "w": {
      "1": "The public key used to verify the signatures on messages",
      "2": "The handling requested for messages that fail the checks",
      "3": "The list of recipients allowed to reply to the domain"
    }
  },
  {
    "id": "mailauth-q2",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "On which domain is SPF normally evaluated?",
    "t": "single",
    "o": [
      "The envelope address domain",
      "Celui de l’adresse affichée dans l’en-tête From",
      "Celui de l’adresse de réponse indiquée par l’auteur",
      "Celui du serveur DNS qui héberge la zone du destinataire"
    ],
    "e": "SPF concerns the envelope (or HELO) identity, not what the reader sees.",
    "w": {
      "1": "The domain of the address shown in the From header",
      "2": "The domain of the reply address chosen by the author",
      "3": "The domain of the DNS server hosting the recipient zone"
    }
  },
  {
    "id": "mailauth-q3",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "What is the effect of two SPF records on one domain?",
    "t": "single",
    "o": [
      "A permanent evaluation error",
      "La fusion automatique des deux listes par le destinataire",
      "L’usage du seul enregistrement le plus récent dans la zone",
      "Un doublement de la limite des dix requêtes autorisées"
    ],
    "e": "RFC 7208 forbids a check selecting more than one record. The two identities may differ.",
    "w": {
      "1": "Automatic merging of both lists by the recipient",
      "2": "Use of only the most recent record in the zone",
      "3": "A doubling of the ten-lookup limit that applies"
    }
  },
  {
    "id": "mailauth-q4",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "How many DNS-querying terms does an SPF evaluation allow at most?",
    "t": "single",
    "o": [
      "Ten",
      "Deux",
      "Cinquante",
      "Aucune limite"
    ],
    "e": "Beyond ten, includes counted, the result is a permanent error.",
    "w": {
      "1": "Two",
      "2": "Fifty",
      "3": "No limit"
    }
  },
  {
    "id": "mailauth-q5",
    "d": 1,
    "s": [
      "mail-spf"
    ],
    "p": "Publishing `+all` at the end of an SPF record strengthens the domain’s protection.",
    "t": "truefalse",
    "v": false,
    "e": "`+all` allows any server to send: the protection disappears."
  },
  {
    "id": "mailauth-q6",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Plain forwarding by a third-party server can make SPF fail for a legitimate message.",
    "t": "truefalse",
    "v": true,
    "e": "The relaying server is not in the original domain’s list. The mail concerned is then no longer authenticated by SPF."
  },
  {
    "id": "mailauth-q7",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "With which string does an SPF record start?",
    "t": "short",
    "a": [
      "v=spf1"
    ],
    "ph": "v=...",
    "e": "The version `v=spf1` identifies the record among the domain’s TXT records."
  },
  {
    "id": "mailauth-q8",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Which practices reduce the risk of an SPF record?",
    "t": "multi",
    "o": [
      "Checking how much each include authorises",
      "Removing abandoned providers",
      "Watching the number of DNS lookups",
      "Ajouter `+all` pour éviter les rejets",
      "Publier un second enregistrement de secours"
    ],
    "k": 3,
    "e": "A short, checked list within the lookup limit stays reliable.",
    "w": {
      "3": "Adding `+all` to avoid rejections",
      "4": "Publishing a second backup record"
    }
  },
  {
    "id": "mailauth-q9",
    "d": 1,
    "s": [
      "mail-dkim"
    ],
    "p": "What does a DKIM signature let you verify?",
    "t": "single",
    "o": [
      "That the signed parts have not changed",
      "Que l’auteur du message est une personne digne de confiance",
      "Que le message a été chiffré de bout en bout jusqu’au lecteur",
      "Que les pièces jointes ne contiennent aucun logiciel malveillant"
    ],
    "e": "Verification confirms the integrity of the parts signed by the key holder.",
    "w": {
      "1": "That the author of the message is a trustworthy person",
      "2": "That the message was encrypted end to end to the reader",
      "3": "That the attachments contain no malicious software at all"
    }
  },
  {
    "id": "mailauth-q10",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Where does the recipient find the DKIM public key?",
    "t": "single",
    "o": [
      "In DNS, under the selector and `_domainkey`",
      "Dans un certificat joint en clair à chaque message envoyé",
      "Dans l’en-tête Authentication-Results ajouté par l’expéditeur",
      "Dans un annuaire central géré par les fournisseurs de courrier"
    ],
    "e": "The `s=` and `d=` tags build the key’s DNS name. A missing or different key makes verification fail.",
    "w": {
      "1": "In a certificate attached in clear to every message sent",
      "2": "In the Authentication-Results header added by the sender",
      "3": "In a central directory run by the mail providers"
    }
  },
  {
    "id": "mailauth-q11",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "What is the DKIM selector for?",
    "t": "single",
    "o": [
      "To publish several keys and rotate them",
      "À choisir les destinataires qui recevront un message signé",
      "À définir la politique appliquée aux messages en échec",
      "À dresser la liste des adresses IP autorisées à envoyer"
    ],
    "e": "The selector allows one key per service and rotation without disruption.",
    "w": {
      "1": "To choose which recipients receive a signed message",
      "2": "To define the policy applied to failing messages",
      "3": "To list the IP addresses authorised to send mail"
    }
  },
  {
    "id": "mailauth-q12",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Which RSA key size does RFC 8301 recommend for signing?",
    "t": "single",
    "o": [
      "2048 bits or more",
      "512 bits",
      "768 bits",
      "1024 bits exactement"
    ],
    "e": "At least 1024 bits are required and 2048 recommended; `rsa-sha1` is banned.",
    "w": {
      "1": "512 bits",
      "2": "768 bits",
      "3": "Exactly 1024 bits"
    }
  },
  {
    "id": "mailauth-q13",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "A mailing list adding a footer can invalidate a DKIM signature.",
    "t": "truefalse",
    "v": true,
    "e": "Modifying the signed body changes the hash and verification fails."
  },
  {
    "id": "mailauth-q14",
    "d": 3,
    "s": [
      "mail-dkim"
    ],
    "p": "The `l=` tag is recommended because it strengthens body integrity.",
    "t": "truefalse",
    "v": false,
    "e": "It signs only the start of the body and lets unsigned content be added."
  },
  {
    "id": "mailauth-q15",
    "d": 1,
    "s": [
      "mail-dkim"
    ],
    "p": "Which signature tag gives the signing domain?",
    "t": "short",
    "a": [
      "d=",
      "d"
    ],
    "ph": "a letter",
    "e": "The `d=` tag names the domain claiming the signature. The old selector stays published during the transition."
  },
  {
    "id": "mailauth-q16",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Describe rotating a DKIM key without losing mail.",
    "t": "open",
    "m": "Publish the new key under a new selector, wait for propagation, sign with it, keep the old one while in-transit messages are delivered, then remove it.",
    "c": [
      "Publishes the new key before using it",
      "Removes the old one after a delay"
    ],
    "e": "Temporary coexistence of both keys avoids verification failures."
  },
  {
    "id": "mailauth-q17",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Which condition is enough for a message to pass DMARC?",
    "t": "single",
    "o": [
      "SPF or DKIM passing and aligned with From",
      "SPF et DKIM réussis, quel que soit le domaine concerné",
      "Une adresse d’enveloppe valide et une adresse de réponse identique",
      "Une signature valide de n’importe quel domaine présent dans le DNS"
    ],
    "e": "One of the two mechanisms aligned with the displayed domain is enough.",
    "w": {
      "1": "SPF and DKIM both passing, whatever domain is concerned",
      "2": "A valid envelope address and an identical reply address",
      "3": "A valid signature from any domain that exists in the DNS"
    }
  },
  {
    "id": "mailauth-q18",
    "d": 1,
    "s": [
      "mail-dmarc"
    ],
    "p": "Which RFC has defined DMARC since 2026?",
    "t": "single",
    "o": [
      "RFC 9989",
      "La RFC 7489",
      "La RFC 7208",
      "La RFC 6376"
    ],
    "e": "RFC 9989, published in May 2026, obsoletes RFC 7489 and 9091.",
    "w": {
      "1": "RFC 7489",
      "2": "RFC 7208",
      "3": "RFC 6376"
    }
  },
  {
    "id": "mailauth-q19",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "What does the `p=none` policy ask for?",
    "t": "single",
    "o": [
      "No special handling, for observation",
      "Le rejet immédiat de tout message qui échoue à DMARC",
      "La mise en quarantaine des messages non signés par DKIM",
      "La désactivation des rapports envoyés au domaine"
    ],
    "e": "`p=none` lets you receive reports without changing mail handling.",
    "w": {
      "1": "Immediate rejection of every message failing DMARC",
      "2": "Quarantine of the messages that are not DKIM signed",
      "3": "Disabling the reports that are sent to the domain"
    }
  },
  {
    "id": "mailauth-q20",
    "d": 3,
    "s": [
      "mail-dmarc"
    ],
    "p": "What does `p=reject; t=y` ask for under RFC 9989?",
    "t": "single",
    "o": [
      "Apply quarantine to failures",
      "Rejeter deux fois plus de messages que sans la balise de test",
      "Ignorer entièrement l’enregistrement et ne produire aucun rapport",
      "Rejeter uniquement les messages des sous-domaines inexistants"
    ],
    "e": "In test mode the applied policy is one level below the published one.",
    "w": {
      "1": "Reject twice as many messages as without the test tag",
      "2": "Ignore the record entirely and produce no report at all",
      "3": "Reject only the messages from non-existent subdomains"
    }
  },
  {
    "id": "mailauth-q21",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "RFC 9989 removed the DMARC `pct` tag.",
    "t": "truefalse",
    "v": true,
    "e": "Partial application by percentage was removed in favour of test mode."
  },
  {
    "id": "mailauth-q22",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "A DMARC policy obliges every recipient to reject failing messages.",
    "t": "truefalse",
    "v": false,
    "e": "It is a request from the domain owner; the recipient decides."
  },
  {
    "id": "mailauth-q23",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "What do DMARC aggregate reports contain?",
    "t": "single",
    "o": [
      "Volumes and results per source",
      "La copie intégrale du texte de chaque message en échec",
      "Les mots de passe des comptes ayant envoyé les messages",
      "La liste des destinataires qui ont ouvert les courriels"
    ],
    "e": "The XML reports summarise message counts and results per IP address.",
    "w": {
      "1": "A full copy of the text of every failing message",
      "2": "The passwords of the accounts that sent the messages",
      "3": "The list of recipients who opened the emails"
    }
  },
  {
    "id": "mailauth-q24",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Under which name is a domain’s DMARC record published? (prefix)",
    "t": "short",
    "a": [
      "_dmarc"
    ],
    "ph": "_...",
    "e": "The name is `_dmarc` followed by the domain, with a TXT record."
  },
  {
    "id": "mailauth-q25",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "What precaution comes before publishing `p=reject`?",
    "t": "single",
    "o": [
      "Read reports and align every sender",
      "Supprimer la signature DKIM des applications pour simplifier",
      "Publier un second enregistrement SPF pour les sauvegardes",
      "Demander aux destinataires de désactiver leurs filtres"
    ],
    "e": "Without a sender inventory, legitimate messages would be refused.",
    "w": {
      "1": "Remove DKIM signing from applications to simplify",
      "2": "Publish a second SPF record to serve as a backup",
      "3": "Ask recipients to switch off their mail filtering"
    }
  },
  {
    "id": "mailauth-q26",
    "d": 3,
    "s": [
      "mail-dmarc"
    ],
    "p": "Which actions protect a domain that never sends mail?",
    "t": "multi",
    "o": [
      "Publishing `v=spf1 -all`",
      "Publishing a DMARC `p=reject` policy",
      "Ne rien publier pour rester discret",
      "Ajouter `+all` au SPF du domaine"
    ],
    "k": 2,
    "e": "Declaring that no sending is legitimate makes spoofing easier to refuse.",
    "w": {
      "2": "Publishing nothing to stay discreet",
      "3": "Adding `+all` to the domain’s SPF"
    }
  },
  {
    "id": "mailauth-q27",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Which Authentication-Results header can you trust?",
    "t": "single",
    "o": [
      "The one added by your receiving server",
      "Le premier trouvé en bas du message, quel qu’en soit l’auteur",
      "Celui que l’expéditeur a recopié dans le corps du courriel",
      "N’importe lequel s’il contient au moins un résultat positif"
    ],
    "e": "Only the header added by trusted infrastructure is usable. Full vigilance is still needed.",
    "w": {
      "1": "The first one found at the bottom of the message, from anyone",
      "2": "The one the sender copied into the body of the email",
      "3": "Any of them as long as it holds at least one pass"
    }
  },
  {
    "id": "mailauth-q28",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "A message passes DMARC but comes from `exernple.com`. What to conclude?",
    "t": "single",
    "o": [
      "It is a lookalike domain, to treat as suspicious",
      "Le message est sûr puisque toutes les vérifications ont réussi",
      "DMARC est mal configuré chez le destinataire et doit être refait",
      "La signature DKIM a été copiée depuis le domaine d’origine"
    ],
    "e": "Authentication covers the domain actually used, however misleading.",
    "w": {
      "1": "The message is safe since all the checks have passed",
      "2": "DMARC is misconfigured at the recipient and needs redoing",
      "3": "The DKIM signature was copied from the original domain"
    }
  },
  {
    "id": "mailauth-q29",
    "d": 1,
    "s": [
      "mail-analyse"
    ],
    "p": "A message sent from a compromised legitimate mailbox can pass SPF, DKIM and DMARC.",
    "t": "truefalse",
    "v": true,
    "e": "It uses authorised infrastructure: detection must look for other signs."
  },
  {
    "id": "mailauth-q30",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "What to examine in a suspicious report?",
    "t": "multi",
    "o": [
      "The envelope domain and the From",
      "The reply address",
      "The authentication results and domains",
      "La couleur de la signature affichée",
      "La longueur de l’objet du message"
    ],
    "k": 3,
    "e": "Addresses and results show where the message really comes from.",
    "w": {
      "3": "The colour of the displayed signature",
      "4": "The length of the subject line"
    }
  },
  {
    "id": "mailauth-q31",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "A supplier asks by authenticated email for payment to a new account. What do you do?",
    "t": "open",
    "m": "Verify through a known independent channel without using contact details from the message; follow the account-change procedure; report the doubt; authentication does not cover a compromised mailbox.",
    "c": [
      "Verifies through an independent channel",
      "Does not conclude safety from DMARC alone"
    ],
    "e": "A human procedure complements technical checks. Human verification remains essential."
  },
  {
    "id": "mailauth-q32",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Why is `spf=pass` not enough to validate a sender?",
    "t": "single",
    "o": [
      "It may concern a domain other than From",
      "SPF ne fonctionne qu’entre deux serveurs de la même entreprise",
      "Le résultat expire avant que le lecteur ouvre son message",
      "Il est toujours écrit par l’expéditeur et non par le serveur"
    ],
    "e": "Without alignment, the validated domain may be the attacker’s.",
    "w": {
      "1": "SPF only works between two servers of the same company",
      "2": "The result expires before the reader opens the message",
      "3": "It is always written by the sender and not the server"
    }
  },
  {
    "id": "mailauth-q33",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Why prefer explicit addresses to the `a` mechanism when you control your servers?",
    "t": "single",
    "o": [
      "The list cannot change behind the policy’s back",
      "Le mécanisme `a` est interdit par la spécification actuelle de SPF",
      "Les adresses explicites chiffrent les échanges entre les serveurs",
      "Les destinataires ignorent systématiquement le mécanisme `a` publié"
    ],
    "e": "A changed A record would authorise a new server without any review of the SPF policy.",
    "w": {
      "1": "The `a` mechanism is banned by the current SPF specification",
      "2": "Explicit addresses encrypt the exchanges between the servers",
      "3": "Recipients systematically ignore a published `a` mechanism"
    }
  },
  {
    "id": "mailauth-q34",
    "d": 3,
    "s": [
      "mail-dkim"
    ],
    "p": "A provider signs with its own domain. What is the effect on DMARC?",
    "t": "single",
    "o": [
      "The valid signature does not count, lacking alignment",
      "Le message réussit DMARC puisque la signature est cryptographiquement valide",
      "Le destinataire remplace la signature par celle du domaine affiché",
      "La politique DMARC du prestataire s’applique à votre domaine"
    ],
    "e": "Signing must be set up with your domain for DKIM to contribute to DMARC.",
    "w": {
      "1": "The message passes DMARC since the signature is cryptographically valid",
      "2": "The recipient replaces the signature with one of the displayed domain",
      "3": "The provider’s DMARC policy applies to your own domain"
    }
  },
  {
    "id": "mailauth-q35",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "With relaxed alignment, which case is accepted?",
    "t": "single",
    "o": [
      "A signature from a subdomain of the displayed domain",
      "Une signature d’un domaine ressemblant au domaine affiché",
      "Une signature de n’importe quel prestataire inscrit dans le SPF",
      "Aucune signature, si l’adresse de réponse appartient au domaine"
    ],
    "e": "Relaxed mode compares organisational domains and therefore accepts subdomains.",
    "w": {
      "1": "A signature from a domain that looks like the displayed one",
      "2": "A signature from any provider listed in the SPF record",
      "3": "No signature, if the reply address belongs to the domain"
    }
  },
  {
    "id": "mailauth-q36",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Strict alignment requires the authenticated domain to be exactly the From header domain.",
    "t": "truefalse",
    "v": true,
    "e": "A subdomain is no longer enough when `adkim=s` or `aspf=s` is published."
  },
  {
    "id": "mailauth-q37",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "In which order should Received lines be read to follow a message’s path?",
    "t": "single",
    "o": [
      "From bottom to top",
      "De haut en bas, chaque serveur écrivant à la fin",
      "Par ordre alphabétique des noms de serveurs",
      "Uniquement la ligne du milieu, qui est signée"
    ],
    "e": "Servers add their line above the earlier ones. Other sources of information do not replace it.",
    "w": {
      "1": "From top to bottom, each server writing at the end",
      "2": "In alphabetical order of the server names",
      "3": "Only the middle line, which is the signed one"
    }
  },
  {
    "id": "mailauth-q38",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Fraudulent messages pass DMARC with your exact domain. Which hypothesis comes first?",
    "t": "single",
    "o": [
      "A compromised account, application or provider",
      "Une simple usurpation de l’en-tête From depuis un serveur inconnu",
      "Un domaine ressemblant enregistré par un fraudeur la veille",
      "Une erreur d’affichage du logiciel de lecture des destinataires"
    ],
    "e": "Successful authentication shows authorised infrastructure was used.",
    "w": {
      "1": "Plain spoofing of the From header from an unknown server",
      "2": "A lookalike domain registered by a fraudster the day before",
      "3": "A display error in the recipients’ mail reading software"
    }
  },
  {
    "id": "mailauth-q39",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "A screenshot of a message is enough to verify its authentication results.",
    "t": "truefalse",
    "v": false,
    "e": "The original message with its full headers is required. Reading therefore reverses the display order."
  },
  {
    "id": "mailauth-q40",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Which conditions justify tightening the DMARC policy?",
    "t": "multi",
    "o": [
      "Known sources have been compliant for weeks",
      "No legitimate source remains unexplained",
      "Une grande campagne part le lendemain",
      "Les rapports n’ont jamais été ouverts"
    ],
    "k": 2,
    "e": "The decision relies on reports and a prepared rollback. The reports help identify the exact source.",
    "w": {
      "2": "A big mailing goes out tomorrow",
      "3": "Reports were never opened"
    }
  },
  {
    "id": "mailauth-q41",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Which tag gives the aggregate report address?",
    "t": "short",
    "a": [
      "rua",
      "rua="
    ],
    "ph": "three letters",
    "e": "The `rua` tag says where aggregate reports are sent. A picture does not contain that information."
  },
  {
    "id": "mailauth-q42",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Customers receive invoices that seem to come from you. Describe your approach.",
    "t": "open",
    "m": "Obtain the originals, read the exact domain and results, tell spoofing, lookalike and compromise apart, act accordingly, warn customers and track fixes.",
    "c": [
      "Asks for original headers",
      "Tells the three cases apart and adapts"
    ],
    "e": "The domain and the results direct the response. You must also be able to roll back quickly."
  }
];
