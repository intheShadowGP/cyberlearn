import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "dnssec-q1",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Quel serveur effectue la recherche complète pour le compte d’un poste ?",
    "t": "single",
    "o": [
      "Le résolveur récursif",
      "Le serveur faisant autorité pour le domaine demandé",
      "Le serveur racine, qui connaît toutes les adresses",
      "Le bureau d’enregistrement du nom de domaine"
    ],
    "e": "Le résolveur récursif interroge la hiérarchie et met les réponses en cache pour ses clients.",
    "w": {
      "1": "Il répond seulement pour sa zone.",
      "2": "La racine oriente vers les domaines de premier niveau.",
      "3": "Il gère l’enregistrement, pas les requêtes."
    }
  },
  {
    "id": "dnssec-q2",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Que désigne le TTL d’un enregistrement DNS ?",
    "t": "single",
    "o": [
      "La durée de conservation en cache",
      "Le nombre de routeurs que la requête peut traverser avant d’être jetée",
      "La date d’expiration du nom de domaine chez le registre",
      "La durée de validité de la signature DNSSEC de la zone"
    ],
    "e": "Le TTL fixe combien de temps un résolveur peut réutiliser la réponse sans la redemander.",
    "w": {
      "1": "C’est le TTL d’IP, un autre champ.",
      "2": "Elle relève de l’enregistrement.",
      "3": "La signature a ses propres dates."
    }
  },
  {
    "id": "dnssec-q3",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Séparer les rôles de résolveur et de serveur faisant autorité réduit les risques.",
    "t": "truefalse",
    "v": true,
    "e": "La récursion ouverte sur un serveur d’autorité expose son cache et permet des abus."
  },
  {
    "id": "dnssec-q4",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "Que garantit DNSSEC ?",
    "t": "single",
    "o": [
      "L’authenticité et l’intégrité des données",
      "La confidentialité des noms demandés par chaque utilisateur",
      "La disponibilité permanente des serveurs de la zone signée",
      "L’honnêteté du site web auquel le nom donne accès"
    ],
    "e": "DNSSEC signe les données de zone pour que la réponse puisse être vérifiée. Aucune autre machine n’est consultée par le poste lui-même.",
    "w": {
      "1": "DNSSEC ne chiffre rien.",
      "2": "Il n’empêche pas les pannes.",
      "3": "Il ne juge pas le contenu."
    }
  },
  {
    "id": "dnssec-q5",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "Quel enregistrement de la zone parente désigne la clé de la zone enfant ?",
    "t": "single",
    "o": [
      "DS",
      "RRSIG",
      "NSEC",
      "CNAME"
    ],
    "e": "Le DS contient une empreinte de la clé de l’enfant et relie la chaîne de confiance.",
    "w": {
      "1": "Il porte la signature d’un ensemble.",
      "2": "Il prouve l’inexistence.",
      "3": "C’est un alias de nom."
    }
  },
  {
    "id": "dnssec-q6",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "À quoi sert l’enregistrement RRSIG ?",
    "t": "single",
    "o": [
      "À porter la signature d’un ensemble de données",
      "À déclarer les serveurs de messagerie autorisés du domaine",
      "À prouver qu’un nom demandé n’existe pas dans la zone",
      "À publier la clé publique utilisée par la zone enfant"
    ],
    "e": "Chaque ensemble d’enregistrements signé possède sa signature RRSIG avec des dates. Un changement reste ainsi invisible pendant un temps.",
    "w": {
      "1": "C’est le rôle de MX ou de SPF.",
      "2": "C’est NSEC ou NSEC3.",
      "3": "C’est DNSKEY."
    }
  },
  {
    "id": "dnssec-q7",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Un domaine signé change d’hébergeur sans mettre à jour le DS. Que se passe-t-il ?",
    "t": "single",
    "o": [
      "Les résolveurs validants rejettent les réponses",
      "Les résolveurs validants ignorent le DS et acceptent la nouvelle zone",
      "La zone parente resigne automatiquement la zone enfant à sa place",
      "Tous les résolveurs, validants ou non, deviennent injoignables"
    ],
    "e": "La chaîne de confiance est rompue pour ceux qui valident, d’où une panne partielle.",
    "w": {
      "1": "La validation échoue au contraire.",
      "2": "Le parent ne signe pas l’enfant.",
      "3": "Les non validants continuent."
    }
  },
  {
    "id": "dnssec-q8",
    "d": 2,
    "s": [
      "dns-dnssec"
    ],
    "p": "DNSSEC empêche un observateur de lire les noms demandés sur le réseau.",
    "t": "truefalse",
    "v": false,
    "e": "Les données sont signées, pas chiffrées : les requêtes restent visibles. Les requêtes restent en revanche lisibles."
  },
  {
    "id": "dnssec-q9",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "La RFC 9276 recommande zéro itération supplémentaire et aucun sel pour NSEC3.",
    "t": "truefalse",
    "v": true,
    "e": "Les itérations coûtent du calcul sans protéger réellement les noms prévisibles."
  },
  {
    "id": "dnssec-q10",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Quelle référence fait foi pour les algorithmes DNSSEC depuis la RFC 9904 ?",
    "t": "single",
    "o": [
      "Les registres d’algorithmes de l’IANA",
      "Le tableau figé contenu dans la RFC 8624 de 2019",
      "La documentation de chaque bureau d’enregistrement",
      "La liste des algorithmes acceptés par les navigateurs"
    ],
    "e": "La RFC 9904 déplace la source des exigences vers les registres IANA, plus faciles à tenir à jour.",
    "w": {
      "1": "Elle est rendue obsolète.",
      "2": "Elle n’est pas normative.",
      "3": "Les navigateurs ne la fixent pas."
    }
  },
  {
    "id": "dnssec-q11",
    "d": 1,
    "s": [
      "dns-dnssec"
    ],
    "p": "Quel drapeau de la réponse `dig` indique une validation par le résolveur ?",
    "t": "short",
    "a": [
      "ad",
      "AD"
    ],
    "ph": "deux lettres",
    "e": "Le drapeau `ad` (données authentifiées) n’est fiable que si le lien vers le résolveur l’est."
  },
  {
    "id": "dnssec-q12",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Décrivez le renouvellement d’une KSK sans rompre la validation.",
    "t": "open",
    "m": "Publier la nouvelle clé, ajouter son DS dans la zone parente, attendre l’expiration des caches, puis retirer l’ancien DS et l’ancienne clé, en surveillant la validation.",
    "c": [
      "Introduit la nouvelle clé avant de retirer l’ancienne",
      "Tient compte des caches et du DS parent"
    ],
    "e": "La coexistence et l’attente des caches évitent une rupture de la chaîne."
  },
  {
    "id": "dnssec-q13",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Quel port utilise DNS sur TLS ?",
    "t": "single",
    "o": [
      "853",
      "53",
      "443",
      "993"
    ],
    "e": "La RFC 7858 attribue le port 853 à DNS sur TLS. Le résolveur validant s’en sert pour descendre la chaîne.",
    "w": {
      "1": "C’est le port du DNS non chiffré.",
      "2": "C’est le port utilisé par DoH.",
      "3": "C’est le port d’IMAP sécurisé."
    }
  },
  {
    "id": "dnssec-q14",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Pourquoi DoH est-il difficile à distinguer du trafic web ?",
    "t": "single",
    "o": [
      "Il circule en HTTPS sur le port 443",
      "Il utilise une signature DNSSEC qui masque les noms",
      "Il remplace les noms par des adresses avant l’envoi",
      "Il passe par le protocole ICMP, rarement surveillé"
    ],
    "e": "DoH transporte des requêtes DNS dans HTTPS, ce qui les mêle au reste du trafic web.",
    "w": {
      "1": "DNSSEC ne masque rien.",
      "2": "Il envoie bien des requêtes DNS.",
      "3": "DoH n’utilise pas ICMP."
    }
  },
  {
    "id": "dnssec-q15",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Le résolveur chiffré auquel vous parlez voit toujours les noms que vous demandez.",
    "t": "truefalse",
    "v": true,
    "e": "Le chiffrement protège le trajet jusqu’au résolveur, qui déchiffre la requête."
  },
  {
    "id": "dnssec-q16",
    "d": 1,
    "s": [
      "dns-chiffre"
    ],
    "p": "Utiliser DoT rend DNSSEC inutile.",
    "t": "truefalse",
    "v": false,
    "e": "DoT protège le lien avec le résolveur ; DNSSEC atteste l’origine des données de zone."
  },
  {
    "id": "dnssec-q17",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Sur quel protocole de transport repose DoQ (RFC 9250) ?",
    "t": "short",
    "a": [
      "quic"
    ],
    "ph": "un protocole",
    "e": "DoQ transporte le DNS sur QUIC, lui-même au-dessus d’UDP, au port 853."
  },
  {
    "id": "dnssec-q18",
    "d": 3,
    "s": [
      "dns-chiffre"
    ],
    "p": "Une application utilise son propre DoH en entreprise. Quel est le principal effet ?",
    "t": "single",
    "o": [
      "Elle échappe au filtrage et aux journaux internes",
      "Elle rend toutes les zones internes signées par DNSSEC",
      "Elle chiffre aussi le trafic applicatif qui suit la requête",
      "Elle empêche le résolveur externe de voir les noms demandés"
    ],
    "e": "La résolution passe par un tiers, hors des contrôles prévus par l’organisation.",
    "w": {
      "1": "Aucun lien avec la signature.",
      "2": "Seule la requête DNS est concernée.",
      "3": "Il les voit."
    }
  },
  {
    "id": "dnssec-q19",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Quels éléments composent une politique raisonnable de DNS chiffré en entreprise ?",
    "t": "multi",
    "o": [
      "Fournir un résolveur chiffré interne",
      "Le configurer par la gestion de parc",
      "Encadrer les résolveurs externes",
      "Laisser chaque application choisir seule",
      "Couper tout chiffrement sans alternative"
    ],
    "k": 3,
    "e": "Proposer une voie chiffrée maîtrisée évite les contournements et conserve la visibilité.",
    "w": {
      "3": "Les contrôles deviennent aléatoires.",
      "4": "Cela encourage les contournements."
    }
  },
  {
    "id": "dnssec-q20",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Pourquoi un résolveur ouvert à Internet est-il dangereux ?",
    "t": "single",
    "o": [
      "Il peut servir à amplifier une attaque",
      "Il publie automatiquement les mots de passe des utilisateurs",
      "Il signe de faux enregistrements avec les clés de la racine",
      "Il force tous les clients à utiliser le port 53 en TCP"
    ],
    "e": "Une petite requête à source falsifiée provoque une réponse bien plus grosse vers la victime.",
    "w": {
      "1": "Le DNS n’en transporte pas.",
      "2": "Il ne détient pas ces clés.",
      "3": "Ce n’est pas un effet de l’ouverture."
    }
  },
  {
    "id": "dnssec-q21",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Un transfert de zone ouvert à tous révèle la liste des noms d’une zone.",
    "t": "truefalse",
    "v": true,
    "e": "Le transfert copie toute la zone : limitez-le aux secondaires authentifiés."
  },
  {
    "id": "dnssec-q22",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Quel mécanisme à clé partagée authentifie les transferts de zone ?",
    "t": "short",
    "a": [
      "TSIG"
    ],
    "ph": "un sigle",
    "e": "TSIG signe les messages entre serveurs avec un secret partagé. Il protège le trajet et non les données à la source."
  },
  {
    "id": "dnssec-q23",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "Qu’est-ce qu’une prise de contrôle de sous-domaine ?",
    "t": "single",
    "o": [
      "Un tiers réutilise une cible de CNAME abandonnée",
      "Un attaquant devine le mot de passe d’un serveur de noms secondaire",
      "Un résolveur garde trop longtemps une ancienne adresse en cache",
      "Une zone signée expire faute de renouvellement des signatures"
    ],
    "e": "L’enregistrement pointe vers une ressource libre qu’un autre peut recréer sous votre nom.",
    "w": {
      "1": "C’est une compromission de serveur.",
      "2": "C’est un effet du TTL.",
      "3": "C’est une panne DNSSEC."
    }
  },
  {
    "id": "dnssec-q24",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Quel signe peut suggérer une exfiltration par DNS ?",
    "t": "single",
    "o": [
      "De nombreux sous-domaines longs vers un même domaine",
      "Une seule requête A vers le site officiel de l’entreprise",
      "Des réponses mises en cache avec un TTL d’une journée",
      "Un résolveur qui valide correctement les signatures"
    ],
    "e": "Des données peuvent être encodées dans les noms demandés ; il faut recouper avec le processus.",
    "w": {
      "1": "Trafic normal.",
      "2": "Comportement courant.",
      "3": "C’est attendu."
    }
  },
  {
    "id": "dnssec-q25",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Un grand nombre de noms longs prouve à lui seul une attaque.",
    "t": "truefalse",
    "v": false,
    "e": "Des logiciels légitimes en produisent aussi : il faut recouper avant de conclure."
  },
  {
    "id": "dnssec-q26",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Quelles mesures protègent le domaine chez le bureau d’enregistrement ?",
    "t": "multi",
    "o": [
      "Une authentification forte du compte",
      "Un verrouillage des transferts",
      "La surveillance des changements de serveurs de noms",
      "Un mot de passe partagé entre toute l’équipe",
      "La suppression de la date de renouvellement"
    ],
    "k": 3,
    "e": "Compte protégé, verrou et surveillance réduisent la prise de contrôle. Les deux mécanismes se complètent donc.",
    "w": {
      "3": "Il empêche l’attribution des actions.",
      "4": "Elle ne peut pas être supprimée."
    }
  },
  {
    "id": "dnssec-q27",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "Proposez un plan en quatre étapes pour protéger la résolution de noms d’une PME.",
    "t": "open",
    "m": "Inventorier domaines et serveurs, protéger les comptes d’administration, fermer les résolveurs et activer la validation, journaliser et revoir les enregistrements.",
    "c": [
      "Commence par un inventaire",
      "Protège les comptes et le service, puis surveille"
    ],
    "e": "Les étapes à faible risque et à fort effet viennent d’abord. Il évite les délais d’établissement de TCP."
  },
  {
    "id": "dnssec-q28",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Quel code de réponse indique qu’un nom n’existe pas ?",
    "t": "single",
    "o": [
      "NXDOMAIN",
      "SERVFAIL",
      "REFUSED",
      "NOERROR"
    ],
    "e": "NXDOMAIN signifie que le nom demandé n’existe pas dans la zone.",
    "w": {
      "1": "Il signale un échec du serveur, parfois de validation.",
      "2": "Le serveur refuse de répondre.",
      "3": "La requête a réussi."
    }
  },
  {
    "id": "dnssec-q29",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "`dig` retourne SERVFAIL, mais la réponse arrive avec `+cd`. Que conclure ?",
    "t": "single",
    "o": [
      "La validation DNSSEC échoue",
      "Le nom n’existe pas et la réponse affichée vient du cache local du poste",
      "Le résolveur est ouvert à Internet et refuse par mesure de protection",
      "Le transport chiffré est cassé entre le poste et le serveur faisant autorité"
    ],
    "e": "`+cd` demande de ne pas valider : si la réponse arrive ainsi, l’échec vient de la validation.",
    "w": {
      "1": "Un nom inexistant donne NXDOMAIN.",
      "2": "Un refus donne REFUSED.",
      "3": "`+cd` ne change pas le transport."
    }
  },
  {
    "id": "dnssec-q30",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Le résolveur met les réponses en cache et les réutilise pendant leur durée de vie.",
    "t": "truefalse",
    "v": true,
    "e": "Cela accélère la résolution et explique le délai avant qu’un changement soit visible partout."
  },
  {
    "id": "dnssec-q31",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Avant une migration d’adresse, que faire du TTL ?",
    "t": "single",
    "o": [
      "L’abaisser suffisamment tôt, puis le remonter",
      "L’augmenter fortement la veille pour stabiliser la résolution",
      "Le supprimer de tous les enregistrements de la zone concernée",
      "Le laisser tel quel, les résolveurs ignorant ce paramètre"
    ],
    "e": "Un TTL court avant le changement limite la durée pendant laquelle l’ancienne adresse est servie.",
    "w": {
      "1": "Les anciennes valeurs resteraient plus longtemps.",
      "2": "Un enregistrement a toujours un TTL.",
      "3": "Ils le respectent pour leur cache."
    }
  },
  {
    "id": "dnssec-q32",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "Le serveur d’autorité répond bien mais le résolveur habituel échoue. Où chercher ?",
    "t": "single",
    "o": [
      "Cache, validation ou filtrage du résolveur",
      "Le contenu de la zone, puisque le résolveur la recopie telle quelle",
      "Le compte du bureau d’enregistrement, obligatoirement compromis",
      "Le navigateur des utilisateurs, qui ne sait pas lire la réponse"
    ],
    "e": "La différence entre les deux réponses localise le problème dans le résolveur.",
    "w": {
      "1": "L’autorité répond correctement.",
      "2": "Rien ne l’indique ici.",
      "3": "Le résolveur échoue avant lui."
    }
  },
  {
    "id": "dnssec-q33",
    "d": 2,
    "s": [
      "dns-arch"
    ],
    "p": "L’inexistence d’un nom peut être mise en cache par un résolveur.",
    "t": "truefalse",
    "v": true,
    "e": "Une requête trop précoce peut continuer d’échouer après la création de l’enregistrement."
  },
  {
    "id": "dnssec-q34",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Quelle différence entre NSEC et NSEC3 concerne l’énumération des noms ?",
    "t": "single",
    "o": [
      "NSEC3 publie des empreintes et non les noms voisins",
      "NSEC3 chiffre toute la zone avec la clé du domaine parent",
      "NSEC3 supprime la preuve que le nom demandé n’existe pas",
      "NSEC3 interdit à quiconque de deviner un nom prévisible"
    ],
    "e": "Les empreintes rendent l’énumération moins directe sans la rendre impossible.",
    "w": {
      "1": "Il ne chiffre pas la zone.",
      "2": "Il la fournit toujours.",
      "3": "La devinette reste possible."
    }
  },
  {
    "id": "dnssec-q35",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Pour arrêter de signer une zone, quelle est la bonne séquence ?",
    "t": "single",
    "o": [
      "Retirer le DS, attendre, puis cesser de signer",
      "Cesser de signer immédiatement, puis retirer le DS dans le mois",
      "Supprimer les DNSKEY en conservant le DS comme sauvegarde",
      "Changer d’hébergeur sans toucher à rien dans la zone parente"
    ],
    "e": "Le parent doit cesser d’annoncer une chaîne signée avant que les signatures disparaissent.",
    "w": {
      "1": "Les validants rejetteraient la zone.",
      "2": "Le DS désignerait une clé absente.",
      "3": "C’est la panne classique."
    }
  },
  {
    "id": "dnssec-q36",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Le drapeau de validation reçu sur un réseau non maîtrisé suffit à prouver l’authenticité.",
    "t": "truefalse",
    "v": false,
    "e": "Un intermédiaire peut fabriquer la réponse et le drapeau : le lien doit être protégé."
  },
  {
    "id": "dnssec-q37",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Que limite la limitation du débit de réponses sur un serveur exposé ?",
    "t": "single",
    "o": [
      "Son utilité pour une attaque par amplification",
      "La durée pendant laquelle les résolveurs gardent les réponses",
      "Le nombre de zones que le serveur est capable d’héberger",
      "La taille des clés de signature utilisées par la zone"
    ],
    "e": "Réduire le volume renvoyé à une même cible diminue l’effet d’amplification.",
    "w": {
      "1": "C’est le TTL.",
      "2": "Le nombre de zones hébergées ne dépend pas du débit des réponses.",
      "3": "Elle est choisie à la signature."
    }
  },
  {
    "id": "dnssec-q38",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Avant de conclure à un tunnel DNS, quelle vérification est prioritaire ?",
    "t": "single",
    "o": [
      "Identifier le processus qui émet les requêtes",
      "Réinstaller immédiatement le poste pour éviter toute propagation",
      "Envoyer au domaine suspect une requête contenant des données internes",
      "Désactiver la journalisation du résolveur pour alléger sa charge"
    ],
    "e": "Un logiciel légitime peut produire un comportement ressemblant ; le processus tranche souvent.",
    "w": {
      "1": "Les preuves seraient perdues.",
      "2": "Cela les divulguerait.",
      "3": "La visibilité disparaîtrait."
    }
  },
  {
    "id": "dnssec-q39",
    "d": 2,
    "s": [
      "dns-defense"
    ],
    "p": "Bloquer le domaine sur le résolveur suffit à clore l’incident.",
    "t": "truefalse",
    "v": false,
    "e": "La cause reste sur la machine : il faut l’identifier et la traiter."
  },
  {
    "id": "dnssec-q40",
    "d": 1,
    "s": [
      "dns-arch"
    ],
    "p": "Quelle durée indique pendant combien de temps une réponse peut rester en cache ? (sigle)",
    "t": "short",
    "a": [
      "ttl"
    ],
    "ph": "trois lettres",
    "e": "Le TTL (time to live) accompagne chaque enregistrement servi. Le reste de la hiérarchie n’est pas en cause."
  },
  {
    "id": "dnssec-q41",
    "d": 3,
    "s": [
      "dns-dnssec"
    ],
    "p": "Quelles alertes surveiller pour une zone signée ?",
    "t": "multi",
    "o": [
      "Des signatures proches de l’expiration",
      "Un écart entre le DS publié et les clés actives",
      "Des échecs de validation vus de l’extérieur",
      "La couleur de la page d’accueil du site",
      "Le nombre d’employés de l’entreprise"
    ],
    "k": 3,
    "e": "Ces trois signaux annoncent ou révèlent une rupture de la chaîne de confiance.",
    "w": {
      "3": "Elle ne concerne pas la zone.",
      "4": "Sans effet sur la validation."
    }
  },
  {
    "id": "dnssec-q42",
    "d": 2,
    "s": [
      "dns-chiffre"
    ],
    "p": "Pourquoi proposer un résolveur chiffré interne plutôt que seulement bloquer les externes ?",
    "t": "single",
    "o": [
      "Pour éviter les contournements et garder la visibilité",
      "Parce que le blocage des résolveurs externes rend DNSSEC inopérant",
      "Parce qu’un résolveur interne supprime le besoin de journaliser",
      "Parce que les navigateurs refusent tout résolveur non chiffré"
    ],
    "e": "Une alternative utilisable réduit la tentation de contourner la politique.",
    "w": {
      "1": "Ce sont deux sujets distincts.",
      "2": "La journalisation reste utile.",
      "3": "Ce n’est pas le cas en général."
    }
  },
  {
    "id": "dnssec-q43",
    "d": 3,
    "s": [
      "dns-defense"
    ],
    "p": "Pourquoi justifier la durée de conservation des journaux DNS ?",
    "t": "single",
    "o": [
      "Ils révèlent des habitudes de personnes",
      "Ils contiennent obligatoirement les mots de passe des utilisateurs",
      "Ils perdent leur exactitude au bout de quelques heures seulement",
      "Ils empêchent la validation DNSSEC quand ils deviennent gros"
    ],
    "e": "Les noms consultés sont des données personnelles potentielles : limitez leur conservation.",
    "w": {
      "1": "Le DNS n’en transporte pas.",
      "2": "Leur contenu ne change pas.",
      "3": "Aucun lien entre les deux."
    }
  }
];
