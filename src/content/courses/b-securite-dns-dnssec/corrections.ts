// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-securite-dns-dnssec",
  questions: {
    "dnssec-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "Le résolveur récursif interroge la hiérarchie et met les réponses en cache pour ses clients.",
      "whyWrong": {
        "d": "Il répond seulement pour sa zone.",
        "a": "La racine oriente vers les domaines de premier niveau.",
        "b": "Il gère l’enregistrement, pas les requêtes."
      }
    },
    "dnssec-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Le TTL fixe combien de temps un résolveur peut réutiliser la réponse sans la redemander.",
      "whyWrong": {
        "a": "C’est le TTL d’IP, un autre champ.",
        "c": "Elle relève de l’enregistrement.",
        "b": "La signature a ses propres dates."
      }
    },
    "dnssec-q3": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La récursion ouverte sur un serveur d’autorité expose son cache et permet des abus."
    },
    "dnssec-q4": {
      "type": "single",
      "correct": "b",
      "explanation": "DNSSEC signe les données de zone pour que la réponse puisse être vérifiée. Aucune autre machine n’est consultée par le poste lui-même.",
      "whyWrong": {
        "d": "DNSSEC ne chiffre rien.",
        "c": "Il n’empêche pas les pannes.",
        "a": "Il ne juge pas le contenu."
      }
    },
    "dnssec-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "Le DS contient une empreinte de la clé de l’enfant et relie la chaîne de confiance.",
      "whyWrong": {
        "c": "Il porte la signature d’un ensemble.",
        "b": "Il prouve l’inexistence.",
        "d": "C’est un alias de nom."
      }
    },
    "dnssec-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Chaque ensemble d’enregistrements signé possède sa signature RRSIG avec des dates. Un changement reste ainsi invisible pendant un temps.",
      "whyWrong": {
        "c": "C’est le rôle de MX ou de SPF.",
        "a": "C’est NSEC ou NSEC3.",
        "d": "C’est DNSKEY."
      }
    },
    "dnssec-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "La chaîne de confiance est rompue pour ceux qui valident, d’où une panne partielle.",
      "whyWrong": {
        "c": "La validation échoue au contraire.",
        "a": "Le parent ne signe pas l’enfant.",
        "b": "Les non validants continuent."
      }
    },
    "dnssec-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les données sont signées, pas chiffrées : les requêtes restent visibles. Les requêtes restent en revanche lisibles."
    },
    "dnssec-q9": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les itérations coûtent du calcul sans protéger réellement les noms prévisibles."
    },
    "dnssec-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "La RFC 9904 déplace la source des exigences vers les registres IANA, plus faciles à tenir à jour.",
      "whyWrong": {
        "c": "Elle est rendue obsolète.",
        "b": "Elle n’est pas normative.",
        "d": "Les navigateurs ne la fixent pas."
      }
    },
    "dnssec-q11": {
      "type": "short",
      "accepted": [
        "ad",
        "AD"
      ],
      "explanation": "Le drapeau `ad` (données authentifiées) n’est fiable que si le lien vers le résolveur l’est."
    },
    "dnssec-q12": {
      "type": "open",
      "model": "Publier la nouvelle clé, ajouter son DS dans la zone parente, attendre l’expiration des caches, puis retirer l’ancien DS et l’ancienne clé, en surveillant la validation.",
      "criteria": [
        "Introduit la nouvelle clé avant de retirer l’ancienne",
        "Tient compte des caches et du DS parent"
      ],
      "explanation": "La coexistence et l’attente des caches évitent une rupture de la chaîne."
    },
    "dnssec-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "La RFC 7858 attribue le port 853 à DNS sur TLS. Le résolveur validant s’en sert pour descendre la chaîne.",
      "whyWrong": {
        "b": "C’est le port du DNS non chiffré.",
        "a": "C’est le port utilisé par DoH.",
        "d": "C’est le port d’IMAP sécurisé."
      }
    },
    "dnssec-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "DoH transporte des requêtes DNS dans HTTPS, ce qui les mêle au reste du trafic web.",
      "whyWrong": {
        "c": "DNSSEC ne masque rien.",
        "d": "Il envoie bien des requêtes DNS.",
        "b": "DoH n’utilise pas ICMP."
      }
    },
    "dnssec-q15": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le chiffrement protège le trajet jusqu’au résolveur, qui déchiffre la requête."
    },
    "dnssec-q16": {
      "type": "truefalse",
      "correct": false,
      "explanation": "DoT protège le lien avec le résolveur ; DNSSEC atteste l’origine des données de zone."
    },
    "dnssec-q17": {
      "type": "short",
      "accepted": [
        "quic"
      ],
      "explanation": "DoQ transporte le DNS sur QUIC, lui-même au-dessus d’UDP, au port 853."
    },
    "dnssec-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "La résolution passe par un tiers, hors des contrôles prévus par l’organisation.",
      "whyWrong": {
        "c": "Aucun lien avec la signature.",
        "a": "Seule la requête DNS est concernée.",
        "d": "Il les voit."
      }
    },
    "dnssec-q19": {
      "type": "multi",
      "correct": [
        "c",
        "d",
        "e"
      ],
      "explanation": "Proposer une voie chiffrée maîtrisée évite les contournements et conserve la visibilité.",
      "whyWrong": {
        "a": "Les contrôles deviennent aléatoires.",
        "b": "Cela encourage les contournements."
      }
    },
    "dnssec-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "Une petite requête à source falsifiée provoque une réponse bien plus grosse vers la victime.",
      "whyWrong": {
        "c": "Le DNS n’en transporte pas.",
        "a": "Il ne détient pas ces clés.",
        "b": "Ce n’est pas un effet de l’ouverture."
      }
    },
    "dnssec-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le transfert copie toute la zone : limitez-le aux secondaires authentifiés."
    },
    "dnssec-q22": {
      "type": "short",
      "accepted": [
        "TSIG"
      ],
      "explanation": "TSIG signe les messages entre serveurs avec un secret partagé. Il protège le trajet et non les données à la source."
    },
    "dnssec-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "L’enregistrement pointe vers une ressource libre qu’un autre peut recréer sous votre nom.",
      "whyWrong": {
        "a": "C’est une compromission de serveur.",
        "d": "C’est un effet du TTL.",
        "b": "C’est une panne DNSSEC."
      }
    },
    "dnssec-q24": {
      "type": "single",
      "correct": "a",
      "explanation": "Des données peuvent être encodées dans les noms demandés ; il faut recouper avec le processus.",
      "whyWrong": {
        "b": "Trafic normal.",
        "c": "Comportement courant.",
        "d": "C’est attendu."
      }
    },
    "dnssec-q25": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des logiciels légitimes en produisent aussi : il faut recouper avant de conclure."
    },
    "dnssec-q26": {
      "type": "multi",
      "correct": [
        "b",
        "d",
        "e"
      ],
      "explanation": "Compte protégé, verrou et surveillance réduisent la prise de contrôle. Les deux mécanismes se complètent donc.",
      "whyWrong": {
        "c": "Il empêche l’attribution des actions.",
        "a": "Elle ne peut pas être supprimée."
      }
    },
    "dnssec-q27": {
      "type": "open",
      "model": "Inventorier domaines et serveurs, protéger les comptes d’administration, fermer les résolveurs et activer la validation, journaliser et revoir les enregistrements.",
      "criteria": [
        "Commence par un inventaire",
        "Protège les comptes et le service, puis surveille"
      ],
      "explanation": "Les étapes à faible risque et à fort effet viennent d’abord. Il évite les délais d’établissement de TCP."
    },
    "dnssec-q28": {
      "type": "single",
      "correct": "c",
      "explanation": "NXDOMAIN signifie que le nom demandé n’existe pas dans la zone.",
      "whyWrong": {
        "b": "Il signale un échec du serveur, parfois de validation.",
        "d": "Le serveur refuse de répondre.",
        "a": "La requête a réussi."
      }
    },
    "dnssec-q29": {
      "type": "single",
      "correct": "b",
      "explanation": "`+cd` demande de ne pas valider : si la réponse arrive ainsi, l’échec vient de la validation.",
      "whyWrong": {
        "d": "Un nom inexistant donne NXDOMAIN.",
        "a": "Un refus donne REFUSED.",
        "c": "`+cd` ne change pas le transport."
      }
    },
    "dnssec-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Cela accélère la résolution et explique le délai avant qu’un changement soit visible partout."
    },
    "dnssec-q31": {
      "type": "single",
      "correct": "d",
      "explanation": "Un TTL court avant le changement limite la durée pendant laquelle l’ancienne adresse est servie.",
      "whyWrong": {
        "a": "Les anciennes valeurs resteraient plus longtemps.",
        "c": "Un enregistrement a toujours un TTL.",
        "b": "Ils le respectent pour leur cache."
      }
    },
    "dnssec-q32": {
      "type": "single",
      "correct": "c",
      "explanation": "La différence entre les deux réponses localise le problème dans le résolveur.",
      "whyWrong": {
        "d": "L’autorité répond correctement.",
        "a": "Rien ne l’indique ici.",
        "b": "Le résolveur échoue avant lui."
      }
    },
    "dnssec-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une requête trop précoce peut continuer d’échouer après la création de l’enregistrement."
    },
    "dnssec-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Les empreintes rendent l’énumération moins directe sans la rendre impossible.",
      "whyWrong": {
        "a": "Il ne chiffre pas la zone.",
        "d": "Il la fournit toujours.",
        "c": "La devinette reste possible."
      }
    },
    "dnssec-q35": {
      "type": "single",
      "correct": "a",
      "explanation": "Le parent doit cesser d’annoncer une chaîne signée avant que les signatures disparaissent.",
      "whyWrong": {
        "c": "Les validants rejetteraient la zone.",
        "d": "Le DS désignerait une clé absente.",
        "b": "C’est la panne classique."
      }
    },
    "dnssec-q36": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Un intermédiaire peut fabriquer la réponse et le drapeau : le lien doit être protégé."
    },
    "dnssec-q37": {
      "type": "single",
      "correct": "d",
      "explanation": "Réduire le volume renvoyé à une même cible diminue l’effet d’amplification.",
      "whyWrong": {
        "c": "C’est le TTL.",
        "b": "Le nombre de zones hébergées ne dépend pas du débit des réponses.",
        "a": "Elle est choisie à la signature."
      }
    },
    "dnssec-q38": {
      "type": "single",
      "correct": "c",
      "explanation": "Un logiciel légitime peut produire un comportement ressemblant ; le processus tranche souvent.",
      "whyWrong": {
        "b": "Les preuves seraient perdues.",
        "d": "Cela les divulguerait.",
        "a": "La visibilité disparaîtrait."
      }
    },
    "dnssec-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La cause reste sur la machine : il faut l’identifier et la traiter."
    },
    "dnssec-q40": {
      "type": "short",
      "accepted": [
        "ttl"
      ],
      "explanation": "Le TTL (time to live) accompagne chaque enregistrement servi. Le reste de la hiérarchie n’est pas en cause."
    },
    "dnssec-q41": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Ces trois signaux annoncent ou révèlent une rupture de la chaîne de confiance.",
      "whyWrong": {
        "d": "Elle ne concerne pas la zone.",
        "c": "Sans effet sur la validation."
      }
    },
    "dnssec-q42": {
      "type": "single",
      "correct": "a",
      "explanation": "Une alternative utilisable réduit la tentation de contourner la politique.",
      "whyWrong": {
        "c": "Ce sont deux sujets distincts.",
        "d": "La journalisation reste utile.",
        "b": "Ce n’est pas le cas en général."
      }
    },
    "dnssec-q43": {
      "type": "single",
      "correct": "d",
      "explanation": "Les noms consultés sont des données personnelles potentielles : limitez leur conservation.",
      "whyWrong": {
        "c": "Le DNS n’en transporte pas.",
        "a": "Leur contenu ne change pas.",
        "b": "Aucun lien entre les deux."
      }
    }
  },
};
