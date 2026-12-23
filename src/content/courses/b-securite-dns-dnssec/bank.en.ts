import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "dnssec-q1",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Which server performs the full lookup on behalf of a host?",
    "t": "single",
    "o": [
      "The recursive resolver",
      "Le serveur faisant autorité pour le domaine demandé",
      "Le serveur racine, qui connaît toutes les adresses",
      "Le bureau d’enregistrement du nom de domaine"
    ],
    "e": "The recursive resolver walks the hierarchy and caches answers for its clients.",
    "w": {
      "1": "The server authoritative for the requested domain",
      "2": "The root server, which knows every address",
      "3": "The registrar of the domain name"
    }
  },
  {
    "id": "dnssec-q2",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "What does the TTL of a DNS record denote?",
    "t": "single",
    "o": [
      "How long it may be cached",
      "Le nombre de routeurs que la requête peut traverser avant d’être jetée",
      "La date d’expiration du nom de domaine chez le registre",
      "La durée de validité de la signature DNSSEC de la zone"
    ],
    "e": "The TTL sets how long a resolver may reuse an answer without asking again.",
    "w": {
      "1": "The number of routers the query may cross before being dropped",
      "2": "The expiry date of the domain name at the registry",
      "3": "The validity period of the zone’s DNSSEC signature"
    }
  },
  {
    "id": "dnssec-q3",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Separating resolver and authoritative roles reduces risk.",
    "t": "truefalse",
    "v": true,
    "e": "Open recursion on an authoritative server exposes its cache and enables abuse."
  },
  {
    "id": "dnssec-q4",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "What does DNSSEC guarantee?",
    "t": "single",
    "o": [
      "Authenticity and integrity of the data",
      "La confidentialité des noms demandés par chaque utilisateur",
      "La disponibilité permanente des serveurs de la zone signée",
      "L’honnêteté du site web auquel le nom donne accès"
    ],
    "e": "DNSSEC signs zone data so the answer can be verified. The host itself consults no other machine.",
    "w": {
      "1": "Confidentiality of the names each user requests",
      "2": "Permanent availability of the signed zone’s servers",
      "3": "The honesty of the website the name leads to"
    }
  },
  {
    "id": "dnssec-q5",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "Which record in the parent zone designates the child zone key?",
    "t": "single",
    "o": [
      "DS",
      "RRSIG",
      "NSEC",
      "CNAME"
    ],
    "e": "The DS holds a digest of the child key and links the chain of trust.",
    "w": {
      "1": "RRSIG",
      "2": "NSEC",
      "3": "CNAME"
    }
  },
  {
    "id": "dnssec-q6",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "What is the RRSIG record for?",
    "t": "single",
    "o": [
      "To carry the signature of a record set",
      "À déclarer les serveurs de messagerie autorisés du domaine",
      "À prouver qu’un nom demandé n’existe pas dans la zone",
      "À publier la clé publique utilisée par la zone enfant"
    ],
    "e": "Each signed record set has its RRSIG signature with dates. A change therefore stays invisible for a while.",
    "w": {
      "1": "To declare the authorised mail servers of the domain",
      "2": "To prove that a requested name does not exist in the zone",
      "3": "To publish the public key used by the child zone"
    }
  },
  {
    "id": "dnssec-q7",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "A signed domain changes host without updating the DS. What happens?",
    "t": "single",
    "o": [
      "Validating resolvers reject the answers",
      "Les résolveurs validants ignorent le DS et acceptent la nouvelle zone",
      "La zone parente resigne automatiquement la zone enfant à sa place",
      "Tous les résolveurs, validants ou non, deviennent injoignables"
    ],
    "e": "The chain of trust is broken for those that validate, hence a partial outage.",
    "w": {
      "1": "Validating resolvers ignore the DS and accept the new zone",
      "2": "The parent zone re-signs the child zone by itself",
      "3": "All resolvers, validating or not, become unreachable"
    }
  },
  {
    "id": "dnssec-q8",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "DNSSEC prevents an observer from reading requested names on the network.",
    "t": "truefalse",
    "v": false,
    "e": "The data is signed, not encrypted: queries remain visible. The queries, however, remain readable."
  },
  {
    "id": "dnssec-q9",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "RFC 9276 recommends zero extra iterations and no salt for NSEC3.",
    "t": "truefalse",
    "v": true,
    "e": "Iterations cost computation without really protecting guessable names."
  },
  {
    "id": "dnssec-q10",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Which reference is authoritative for DNSSEC algorithms since RFC 9904?",
    "t": "single",
    "o": [
      "The IANA algorithm registries",
      "Le tableau figé contenu dans la RFC 8624 de 2019",
      "La documentation de chaque bureau d’enregistrement",
      "La liste des algorithmes acceptés par les navigateurs"
    ],
    "e": "RFC 9904 moves the requirement source to IANA registries, easier to keep current.",
    "w": {
      "1": "The fixed table contained in RFC 8624 of 2019",
      "2": "The documentation of each individual registrar",
      "3": "The list of algorithms accepted by web browsers"
    }
  },
  {
    "id": "dnssec-q11",
    "d": 1,
    "s": [
      "dns-dnssec"
    ],
    "p": "Which flag in a `dig` answer shows validation by the resolver?",
    "t": "short",
    "a": [
      "ad",
      "AD"
    ],
    "ph": "two letters",
    "e": "The `ad` flag (authenticated data) is only trustworthy if the link to the resolver is."
  },
  {
    "id": "dnssec-q12",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Describe rolling a KSK without breaking validation.",
    "t": "open",
    "m": "Publish the new key, add its DS in the parent zone, wait for caches to expire, then remove the old DS and key, monitoring validation.",
    "c": [
      "Introduces the new key before removing the old one",
      "Accounts for caches and the parent DS"
    ],
    "e": "Coexistence and waiting for caches avoid breaking the chain."
  },
  {
    "id": "dnssec-q13",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Which port does DNS over TLS use?",
    "t": "single",
    "o": [
      "853",
      "53",
      "443",
      "993"
    ],
    "e": "RFC 7858 assigns port 853 to DNS over TLS. A validating resolver uses it to walk down the chain.",
    "w": {
      "1": "53",
      "2": "443",
      "3": "993"
    }
  },
  {
    "id": "dnssec-q14",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Why is DoH hard to tell apart from web traffic?",
    "t": "single",
    "o": [
      "It travels as HTTPS on port 443",
      "Il utilise une signature DNSSEC qui masque les noms",
      "Il remplace les noms par des adresses avant l’envoi",
      "Il passe par le protocole ICMP, rarement surveillé"
    ],
    "e": "DoH carries DNS queries inside HTTPS, mixing them with other web traffic.",
    "w": {
      "1": "It uses a DNSSEC signature that hides the names",
      "2": "It replaces names with addresses before sending",
      "3": "It travels over ICMP, which is seldom monitored"
    }
  },
  {
    "id": "dnssec-q15",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "The encrypted resolver you talk to still sees the names you request.",
    "t": "truefalse",
    "v": true,
    "e": "Encryption protects the path to the resolver, which decrypts the query."
  },
  {
    "id": "dnssec-q16",
    "d": 1,
    "s": [
      "dns-chiffre"
    ],
    "p": "Using DoT makes DNSSEC unnecessary.",
    "t": "truefalse",
    "v": false,
    "e": "DoT protects the link to the resolver; DNSSEC attests the origin of zone data."
  },
  {
    "id": "dnssec-q17",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Which transport protocol does DoQ (RFC 9250) rely on?",
    "t": "short",
    "a": [
      "quic"
    ],
    "ph": "a protocol",
    "e": "DoQ carries DNS over QUIC, itself on top of UDP, on port 853."
  },
  {
    "id": "dnssec-q18",
    "d": 3,
    "s": [
      "dns-chiffre"
    ],
    "p": "An application uses its own DoH in a company. What is the main effect?",
    "t": "single",
    "o": [
      "It escapes internal filtering and logging",
      "Elle rend toutes les zones internes signées par DNSSEC",
      "Elle chiffre aussi le trafic applicatif qui suit la requête",
      "Elle empêche le résolveur externe de voir les noms demandés"
    ],
    "e": "Resolution goes through a third party, outside the organisation’s controls.",
    "w": {
      "1": "It makes every internal zone signed with DNSSEC",
      "2": "It also encrypts the application traffic after the query",
      "3": "It stops the external resolver from seeing the requested names"
    }
  },
  {
    "id": "dnssec-q19",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Which elements make a reasonable encrypted DNS policy in a company?",
    "t": "multi",
    "o": [
      "Providing an internal encrypted resolver",
      "Configuring it through device management",
      "Framing external resolvers",
      "Laisser chaque application choisir seule",
      "Couper tout chiffrement sans alternative"
    ],
    "k": 3,
    "e": "Offering a controlled encrypted path avoids workarounds and keeps visibility.",
    "w": {
      "3": "Letting each application choose alone",
      "4": "Cutting all encryption with no alternative"
    }
  },
  {
    "id": "dnssec-q20",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Why is a resolver open to the Internet dangerous?",
    "t": "single",
    "o": [
      "It can be used to amplify an attack",
      "Il publie automatiquement les mots de passe des utilisateurs",
      "Il signe de faux enregistrements avec les clés de la racine",
      "Il force tous les clients à utiliser le port 53 en TCP"
    ],
    "e": "A small query with a spoofed source triggers a much larger answer to the victim.",
    "w": {
      "1": "It automatically publishes its users’ passwords",
      "2": "It signs false records with the keys of the root",
      "3": "It forces all clients to use port 53 over TCP"
    }
  },
  {
    "id": "dnssec-q21",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "A zone transfer open to everyone discloses the list of names in a zone.",
    "t": "truefalse",
    "v": true,
    "e": "A transfer copies the whole zone: restrict it to authenticated secondaries."
  },
  {
    "id": "dnssec-q22",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Which shared-key mechanism authenticates zone transfers?",
    "t": "short",
    "a": [
      "TSIG"
    ],
    "ph": "an acronym",
    "e": "TSIG signs messages between servers with a shared secret. It protects the path, not the data at its source."
  },
  {
    "id": "dnssec-q23",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "What is a subdomain takeover?",
    "t": "single",
    "o": [
      "A third party reuses an abandoned CNAME target",
      "Un attaquant devine le mot de passe d’un serveur de noms secondaire",
      "Un résolveur garde trop longtemps une ancienne adresse en cache",
      "Une zone signée expire faute de renouvellement des signatures"
    ],
    "e": "The record points to a free resource that someone else can recreate under your name.",
    "w": {
      "1": "An attacker guesses the password of a secondary name server",
      "2": "A resolver keeps an old address in its cache for too long",
      "3": "A signed zone expires because signatures were not renewed"
    }
  },
  {
    "id": "dnssec-q24",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Which sign may suggest exfiltration over DNS?",
    "t": "single",
    "o": [
      "Many long subdomains under one domain",
      "Une seule requête A vers le site officiel de l’entreprise",
      "Des réponses mises en cache avec un TTL d’une journée",
      "Un résolveur qui valide correctement les signatures"
    ],
    "e": "Data can be encoded in the queried names; correlate with the process.",
    "w": {
      "1": "A single A query to the company’s official website",
      "2": "Answers cached with a time to live of one day",
      "3": "A resolver that correctly validates the signatures"
    }
  },
  {
    "id": "dnssec-q25",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "A large number of long names alone proves an attack.",
    "t": "truefalse",
    "v": false,
    "e": "Legitimate software produces them too: correlate before concluding."
  },
  {
    "id": "dnssec-q26",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Which measures protect the domain at the registrar?",
    "t": "multi",
    "o": [
      "Strong authentication on the account",
      "A transfer lock",
      "Monitoring name server changes",
      "Un mot de passe partagé entre toute l’équipe",
      "La suppression de la date de renouvellement"
    ],
    "k": 3,
    "e": "A protected account, lock and monitoring reduce takeover. The two mechanisms therefore complement each other.",
    "w": {
      "3": "A password shared by the whole team",
      "4": "Removing the renewal date"
    }
  },
  {
    "id": "dnssec-q27",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "Propose a four-step plan to protect a small company’s name resolution.",
    "t": "open",
    "m": "Inventory domains and servers, protect admin accounts, close resolvers and enable validation, log and review records.",
    "c": [
      "Starts with an inventory",
      "Protects accounts and service, then monitors"
    ],
    "e": "Low-risk, high-effect steps come first. It avoids TCP’s connection set-up delays."
  },
  {
    "id": "dnssec-q28",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Which response code says a name does not exist?",
    "t": "single",
    "o": [
      "NXDOMAIN",
      "SERVFAIL",
      "REFUSED",
      "NOERROR"
    ],
    "e": "NXDOMAIN means the requested name does not exist in the zone.",
    "w": {
      "1": "SERVFAIL",
      "2": "REFUSED",
      "3": "NOERROR"
    }
  },
  {
    "id": "dnssec-q29",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "`dig` returns SERVFAIL but the answer arrives with `+cd`. What to conclude?",
    "t": "single",
    "o": [
      "DNSSEC validation is failing",
      "Le nom n’existe pas et la réponse affichée vient du cache local du poste",
      "Le résolveur est ouvert à Internet et refuse par mesure de protection",
      "Le transport chiffré est cassé entre le poste et le serveur faisant autorité"
    ],
    "e": "`+cd` asks to skip validation: if the answer then arrives, validation is what fails.",
    "w": {
      "1": "The name does not exist and the answer comes from the host’s local cache",
      "2": "The resolver is open to the Internet and refuses as a protective measure",
      "3": "The encrypted transport is broken between the host and the authoritative server"
    }
  },
  {
    "id": "dnssec-q30",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "A resolver caches answers and reuses them during their lifetime.",
    "t": "truefalse",
    "v": true,
    "e": "This speeds up resolution and explains the delay before a change is visible everywhere."
  },
  {
    "id": "dnssec-q31",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Before an address migration, what should be done with the TTL?",
    "t": "single",
    "o": [
      "Lower it early enough, then raise it",
      "L’augmenter fortement la veille pour stabiliser la résolution",
      "Le supprimer de tous les enregistrements de la zone concernée",
      "Le laisser tel quel, les résolveurs ignorant ce paramètre"
    ],
    "e": "A short TTL before the change limits how long the old address is served.",
    "w": {
      "1": "Raise it sharply the day before to stabilise resolution",
      "2": "Remove it from all the records of the zone concerned",
      "3": "Leave it as is, since resolvers ignore that parameter"
    }
  },
  {
    "id": "dnssec-q32",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "The authoritative server answers well but the usual resolver fails. Where to look?",
    "t": "single",
    "o": [
      "The resolver’s cache, validation or filtering",
      "Le contenu de la zone, puisque le résolveur la recopie telle quelle",
      "Le compte du bureau d’enregistrement, obligatoirement compromis",
      "Le navigateur des utilisateurs, qui ne sait pas lire la réponse"
    ],
    "e": "The difference between the two answers places the problem in the resolver.",
    "w": {
      "1": "The zone content, since the resolver copies it as it is",
      "2": "The registrar account, which has necessarily been compromised",
      "3": "The users’ web browser, which cannot read the answer"
    }
  },
  {
    "id": "dnssec-q33",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "The non-existence of a name can be cached by a resolver.",
    "t": "truefalse",
    "v": true,
    "e": "A query made too early may keep failing after the record is created."
  },
  {
    "id": "dnssec-q34",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "What difference between NSEC and NSEC3 concerns name enumeration?",
    "t": "single",
    "o": [
      "NSEC3 publishes hashes, not neighbouring names",
      "NSEC3 chiffre toute la zone avec la clé du domaine parent",
      "NSEC3 supprime la preuve que le nom demandé n’existe pas",
      "NSEC3 interdit à quiconque de deviner un nom prévisible"
    ],
    "e": "Hashes make enumeration less direct without making it impossible.",
    "w": {
      "1": "NSEC3 encrypts the whole zone with the parent domain’s key",
      "2": "NSEC3 removes the proof that the requested name does not exist",
      "3": "NSEC3 prevents anyone from guessing a predictable name"
    }
  },
  {
    "id": "dnssec-q35",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "To stop signing a zone, what is the right sequence?",
    "t": "single",
    "o": [
      "Remove the DS, wait, then stop signing",
      "Cesser de signer immédiatement, puis retirer le DS dans le mois",
      "Supprimer les DNSKEY en conservant le DS comme sauvegarde",
      "Changer d’hébergeur sans toucher à rien dans la zone parente"
    ],
    "e": "The parent must stop announcing a signed chain before signatures disappear.",
    "w": {
      "1": "Stop signing at once, then remove the DS within the month",
      "2": "Delete the DNSKEYs while keeping the DS as a backup",
      "3": "Change host without touching anything in the parent zone"
    }
  },
  {
    "id": "dnssec-q36",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "The validation flag received over an uncontrolled network is enough to prove authenticity.",
    "t": "truefalse",
    "v": false,
    "e": "An intermediary can forge both answer and flag: the link must be protected."
  },
  {
    "id": "dnssec-q37",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "What does response rate limiting on an exposed server limit?",
    "t": "single",
    "o": [
      "Its usefulness for an amplification attack",
      "La durée pendant laquelle les résolveurs gardent les réponses",
      "Le nombre de zones que le serveur est capable d’héberger",
      "La taille des clés de signature utilisées par la zone"
    ],
    "e": "Reducing the volume sent back to one target lowers amplification.",
    "w": {
      "1": "The time during which resolvers keep the answers in cache",
      "2": "The number of zones that the server is able to host",
      "3": "The size of the signing keys used by the zone"
    }
  },
  {
    "id": "dnssec-q38",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Before concluding there is a DNS tunnel, which check comes first?",
    "t": "single",
    "o": [
      "Identify the process sending the queries",
      "Réinstaller immédiatement le poste pour éviter toute propagation",
      "Envoyer au domaine suspect une requête contenant des données internes",
      "Désactiver la journalisation du résolveur pour alléger sa charge"
    ],
    "e": "Legitimate software can behave similarly; the process often settles it.",
    "w": {
      "1": "Reinstall the host at once to prevent any spread",
      "2": "Send the suspicious domain a query containing internal data",
      "3": "Turn off resolver logging in order to lighten its load"
    }
  },
  {
    "id": "dnssec-q39",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Blocking the domain at the resolver is enough to close the incident.",
    "t": "truefalse",
    "v": false,
    "e": "The cause stays on the machine: it must be found and treated."
  },
  {
    "id": "dnssec-q40",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Which value says how long an answer may stay cached? (acronym)",
    "t": "short",
    "a": [
      "ttl"
    ],
    "ph": "three letters",
    "e": "The TTL (time to live) comes with every record served. The rest of the hierarchy is not involved."
  },
  {
    "id": "dnssec-q41",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Which alerts to monitor for a signed zone?",
    "t": "multi",
    "o": [
      "Signatures close to expiry",
      "A mismatch between the published DS and active keys",
      "Validation failures seen from outside",
      "La couleur de la page d’accueil du site",
      "Le nombre d’employés de l’entreprise"
    ],
    "k": 3,
    "e": "These three signals announce or reveal a broken chain of trust.",
    "w": {
      "3": "The colour of the website home page",
      "4": "The number of employees of the company"
    }
  },
  {
    "id": "dnssec-q42",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Why offer an internal encrypted resolver rather than only blocking external ones?",
    "t": "single",
    "o": [
      "To avoid workarounds and keep visibility",
      "Parce que le blocage des résolveurs externes rend DNSSEC inopérant",
      "Parce qu’un résolveur interne supprime le besoin de journaliser",
      "Parce que les navigateurs refusent tout résolveur non chiffré"
    ],
    "e": "A usable alternative reduces the temptation to bypass the policy.",
    "w": {
      "1": "Because blocking external resolvers makes DNSSEC stop working",
      "2": "Because an internal resolver removes the need for logging",
      "3": "Because browsers refuse any resolver that is not encrypted"
    }
  },
  {
    "id": "dnssec-q43",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "Why justify the retention period of DNS logs?",
    "t": "single",
    "o": [
      "They reveal people’s habits",
      "Ils contiennent obligatoirement les mots de passe des utilisateurs",
      "Ils perdent leur exactitude au bout de quelques heures seulement",
      "Ils empêchent la validation DNSSEC quand ils deviennent gros"
    ],
    "e": "Queried names are potentially personal data: limit retention.",
    "w": {
      "1": "They necessarily contain the users’ passwords",
      "2": "They lose their accuracy after only a few hours",
      "3": "They stop DNSSEC validation when they grow large"
    }
  }
];
