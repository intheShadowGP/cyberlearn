import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "h-osint-q1",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-scope"
    ],
    "p": "Qu’est-ce qui rend une reconnaissance légitime ?",
    "o": [
      "Un accord écrit sur un périmètre défini",
      "Le simple fait que les données soient visibles",
      "Une intention sincère de rendre service",
      "L’usage d’outils gratuits et répandus"
    ],
    "e": "Le mandat dit qui autorise, quoi et quand ; rien d’autre ne le remplace.",
    "w": {
      "1": "La visibilité ne donne aucun droit d’exploration.",
      "2": "Une bonne intention n’est pas une autorisation.",
      "3": "L’outil ne change pas le cadre légal."
    }
  },
  {
    "id": "h-osint-q2",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "Vous découvrez un serveur d’un tiers hébergé à côté de la cible. Que faire ?",
    "o": [
      "Le signaler au commanditaire sans le toucher",
      "L’inclure d’office dans le prochain balayage",
      "Essayer ses mots de passe par défaut",
      "Publier son adresse sur un forum"
    ],
    "e": "Une découverte n’élargit pas l’autorisation ; le commanditaire décide des démarches.",
    "w": {
      "1": "Ce tiers n’a donné aucun accord.",
      "2": "Ce serait une intrusion caractérisée.",
      "3": "Cela nuirait sans rien résoudre."
    }
  },
  {
    "id": "h-osint-q3",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "Que précisent des règles d’engagement ? (plusieurs réponses)",
    "o": [
      "Le périmètre autorisé",
      "Les horaires des essais",
      "Les conditions d’arrêt",
      "La recette préférée du testeur",
      "Le score attendu des failles"
    ],
    "k": 3,
    "e": "Périmètre, horaires et arrêt encadrent l’intervention et protègent les deux parties.",
    "w": {
      "3": "Aucun intérêt pour encadrer un test.",
      "4": "On ne fixe pas un résultat avant l’essai."
    }
  },
  {
    "id": "h-osint-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-scope"
    ],
    "p": "Des données personnelles trouvées publiquement peuvent être conservées sans limite.",
    "v": false,
    "e": "La loi sur les données personnelles s’applique toujours : finalité, minimisation et durée."
  },
  {
    "id": "h-osint-q5",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-scope"
    ],
    "p": "Les règles d’engagement doivent désigner une personne à prévenir en cas de problème.",
    "v": true,
    "e": "Un incident pendant le test doit pouvoir être stoppé et expliqué sans délai."
  },
  {
    "id": "h-osint-q6",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive"
    ],
    "p": "Quelle action est passive ?",
    "o": [
      "Consulter un journal public de certificats",
      "Balayer l’ensemble des ports d’un serveur cible",
      "Envoyer des requêtes d’authentification",
      "Deviner des milliers d’adresses du site"
    ],
    "e": "La consultation d’une source tierce n’envoie aucun trafic vers la cible.",
    "w": {
      "1": "Le balayage touche directement la cible.",
      "2": "Les tentatives apparaissent dans ses journaux.",
      "3": "L’énumération massive est une exploration."
    }
  },
  {
    "id": "h-osint-q7",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive"
    ],
    "p": "Que signifie le sigle OSINT ?",
    "o": [
      "Renseignement de sources ouvertes",
      "Outil système d’intrusion réseau",
      "Organisme de signalement des incidents",
      "Ordonnancement des services internes"
    ],
    "e": "Il désigne la collecte et l’analyse d’informations accessibles sans contourner de protection.",
    "w": {
      "1": "OSINT n’est pas un logiciel précis.",
      "2": "Aucun organisme ne porte ce sens.",
      "3": "Ce terme désigne du renseignement."
    }
  },
  {
    "id": "h-osint-q8",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-passive"
    ],
    "p": "La reconnaissance passive laisse en principe peu de traces chez la cible.",
    "v": true,
    "e": "Les requêtes vont vers des tiers ; la cible ne les voit pas dans ses journaux."
  },
  {
    "id": "h-osint-q9",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-passive"
    ],
    "p": "Pourquoi noter la date et la source de chaque résultat ?",
    "o": [
      "Les informations vieillissent et se vérifient",
      "Pour donner au rapport final une longueur plus sérieuse",
      "Pour éviter de recouper plus tard",
      "Pour chiffrer les données collectées"
    ],
    "e": "Le lecteur doit pouvoir juger la fraîcheur et la fiabilité de l’information. Une donnée sans date ne peut pas être évaluée.",
    "w": {
      "1": "La longueur n’est pas un objectif.",
      "2": "La date aide justement à recouper.",
      "3": "La note d’une date ne chiffre rien."
    }
  },
  {
    "id": "h-osint-q10",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-passive",
      "h-osint-scope"
    ],
    "p": "Le mandat autorise le passif uniquement. Quelle action faut-il refuser ?",
    "o": [
      "Interroger en masse le serveur web cible",
      "Lire tranquillement les offres d’emploi publiées",
      "Chercher dans un registre de noms",
      "Consulter les certificats publics"
    ],
    "e": "Des requêtes en masse vers la cible sont de la reconnaissance active. Le volume et la cible font la différence.",
    "w": {
      "1": "C’est une source tierce publique.",
      "2": "La consultation d’un registre est passive.",
      "3": "Ces journaux sont externes à la cible."
    }
  },
  {
    "id": "h-osint-q11",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-technical"
    ],
    "p": "Quel enregistrement DNS désigne les serveurs de messagerie ?",
    "o": [
      "MX",
      "A",
      "NS",
      "CNAME"
    ],
    "e": "MX (Mail eXchanger) indique les serveurs qui reçoivent le courrier du domaine.",
    "w": {
      "1": "A donne une adresse IPv4.",
      "2": "NS désigne les serveurs de noms.",
      "3": "CNAME est un alias vers un autre nom."
    }
  },
  {
    "id": "h-osint-q12",
    "t": "short",
    "d": 1,
    "s": [
      "h-osint-technical"
    ],
    "p": "Quel sigle désigne le système qui traduit les noms de domaine en adresses ?",
    "a": [
      "DNS"
    ],
    "e": "Le DNS, Domain Name System, publie aussi des informations sur les services."
  },
  {
    "id": "h-osint-q13",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Que révèlent les journaux de transparence des certificats ?",
    "o": [
      "Des noms pour lesquels un certificat a été émis",
      "Les mots de passe choisis par les administrateurs",
      "Le contenu des courriels échangés",
      "La liste des employés en congé"
    ],
    "e": "On y trouve des sous-domaines jamais annoncés, parfois oubliés. C’est une source précieuse aussi pour les défenseurs.",
    "w": {
      "1": "Un certificat ne contient aucun mot de passe.",
      "2": "Les journaux ne voient aucun message.",
      "3": "Ils ne portent aucune information de personnel."
    }
  },
  {
    "id": "h-osint-q14",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Un enregistrement DNS pointant vers un service abandonné peut présenter un risque de reprise.",
    "v": true,
    "e": "Un tiers peut parfois réclamer la ressource chez l’hébergeur et répondre sous votre nom."
  },
  {
    "id": "h-osint-q15",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Quel enregistrement renseigne sur le traitement du courrier non authentifié ?",
    "o": [
      "La politique DMARC en TXT",
      "L’enregistrement A du site",
      "La durée de vie de la zone",
      "Le nom du registraire"
    ],
    "e": "DMARC indique la politique souhaitée quand SPF et DKIM ne valident pas l’expéditeur.",
    "w": {
      "1": "Il donne seulement une adresse.",
      "2": "Elle règle la mise en cache.",
      "3": "Il identifie un prestataire."
    }
  },
  {
    "id": "h-osint-q16",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-technical"
    ],
    "p": "Quels enregistrements concernent la protection du courrier ? (plusieurs réponses)",
    "o": [
      "SPF",
      "DKIM",
      "DMARC",
      "CNAME",
      "PTR"
    ],
    "k": 3,
    "e": "SPF, DKIM et DMARC aident à vérifier l’expéditeur et à traiter l’usurpation.",
    "w": {
      "3": "C’est un alias de nom.",
      "4": "C’est la résolution inverse d’une adresse."
    }
  },
  {
    "id": "h-osint-q17",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "p": "Un nom trouvé dans un certificat d’il y a trois ans ne répond plus. Que dire ?",
    "o": [
      "Trace ancienne, à confirmer avec le responsable",
      "Le serveur est certainement compromis depuis longtemps",
      "Faille critique exploitable",
      "Domaine volé par un tiers"
    ],
    "e": "L’absence de réponse ne prouve rien : on signale l’incertitude et on vérifie l’enregistrement.",
    "w": {
      "1": "Rien ne montre une compromission.",
      "2": "Aucune faille n’a été observée.",
      "3": "Aucun élément ne l’indique."
    }
  },
  {
    "id": "h-osint-q18",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Qu’appelle-t-on les métadonnées d’un document ?",
    "o": [
      "Des informations qui décrivent le fichier",
      "Le texte principal tel qu’il s’affiche à l’écran",
      "Le chiffrement appliqué au disque",
      "La somme de contrôle du réseau"
    ],
    "e": "Auteur, logiciel ou dates peuvent révéler des détails internes. On les consulte dans les propriétés du fichier.",
    "w": {
      "1": "C’est le contenu lui-même.",
      "2": "Il ne décrit pas un fichier.",
      "3": "Elle concerne la transmission, pas le document."
    }
  },
  {
    "id": "h-osint-q19",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Vous trouvez une clé d’accès dans un dépôt public. Quelle réaction ?",
    "o": [
      "La signaler pour qu’elle soit révoquée",
      "La tester pour mesurer ses droits",
      "La conserver pour une prochaine mission",
      "La recopier dans le rapport en clair"
    ],
    "e": "Un secret exposé est compromis ; l’essayer serait un accès non autorisé sans mandat. Prévenez le contact prévu sans attendre.",
    "w": {
      "1": "Cela utilise un accès sans accord.",
      "2": "Aucune finalité ne le justifie.",
      "3": "Le rapport deviendrait une nouvelle fuite."
    }
  },
  {
    "id": "h-osint-q20",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Une offre d’emploi peut révéler les technologies utilisées par une organisation.",
    "v": true,
    "e": "Les compétences demandées indiquent souvent produits et versions. Relisez les annonces avant publication pour limiter les détails."
  },
  {
    "id": "h-osint-q21",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Que collecter pour évaluer le risque d’hameçonnage ?",
    "o": [
      "Le format des adresses et les rôles exposés",
      "Toute la vie familiale de chaque personne salariée",
      "Les relevés bancaires des dirigeants",
      "L’historique médical du personnel"
    ],
    "e": "Ces éléments suffisent à évaluer le risque sans intrusion dans la vie privée.",
    "w": {
      "1": "Intrusion sans rapport avec le besoin.",
      "2": "Collecte illégale et inutile.",
      "3": "Donnée très sensible, jamais justifiée."
    }
  },
  {
    "id": "h-osint-q22",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Où des informations internes peuvent-elles fuiter ? (plusieurs réponses)",
    "o": [
      "Les métadonnées de documents",
      "Les dépôts de code publics",
      "Les photos de bureaux publiées",
      "La mémoire vive d’un poste éteint",
      "Un câble réseau débranché"
    ],
    "k": 3,
    "e": "Documents, code et images publiés sont des sources fréquentes de détails internes.",
    "w": {
      "3": "Rien n’y est publié vers l’extérieur.",
      "4": "Un câble débranché ne diffuse rien."
    }
  },
  {
    "id": "h-osint-q23",
    "t": "short",
    "d": 2,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Comment nomme-t-on les informations qui décrivent un fichier (auteur, dates) ?",
    "a": [
      "métadonnées",
      "les métadonnées",
      "metadonnees"
    ],
    "e": "On nettoie les métadonnées avant de publier un document. Nettoyez-les avant toute mise en ligne."
  },
  {
    "id": "h-osint-q24",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-report"
    ],
    "p": "Que signifie recouper une information ?",
    "o": [
      "La confirmer par une source indépendante",
      "La recopier deux fois de suite dans le rapport",
      "La supprimer si elle dérange",
      "La traduire dans une autre langue"
    ],
    "e": "Deux sources indépendantes augmentent la confiance dans le fait. Une copie d’une même source ne compte pas.",
    "w": {
      "1": "La répétition ne confirme rien.",
      "2": "On ne choisit pas les faits.",
      "3": "La langue ne change pas la fiabilité."
    }
  },
  {
    "id": "h-osint-q25",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "Comment présenter un élément déduit mais non observé ?",
    "o": [
      "Comme une hypothèse avec son degré de confiance",
      "Comme un fait établi, certain et déjà entièrement vérifié",
      "En l’omettant de toute manière",
      "En l’attribuant au commanditaire"
    ],
    "e": "Le lecteur doit savoir ce qui est prouvé et ce qui reste à vérifier.",
    "w": {
      "1": "Cela tromperait le lecteur.",
      "2": "Une piste utile serait perdue.",
      "3": "Ce serait une fausse attribution."
    }
  },
  {
    "id": "h-osint-q26",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "L’exposition publique d’une organisation reste stable d’une année à l’autre.",
    "v": false,
    "e": "Chaque mise en ligne la modifie : la recherche se répète. Une surveillance continue complète les recherches ponctuelles."
  },
  {
    "id": "h-osint-q27",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "Quelle action suit la découverte d’un sous-domaine oublié ?",
    "o": [
      "Retirer le service et son enregistrement",
      "Le dissimuler simplement dans le rapport suivant",
      "L’utiliser comme environnement de test",
      "Attendre qu’il expire tout seul"
    ],
    "e": "Supprimer ce qui ne sert plus réduit la surface exposée. Vérifiez ensuite que le nom ne répond plus.",
    "w": {
      "1": "Le risque resterait intact.",
      "2": "Un service oublié et non corrigé ferait un bien mauvais banc d’essai.",
      "3": "Un enregistrement ne disparaît pas seul."
    }
  },
  {
    "id": "h-osint-q28",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-report",
      "h-osint-technical"
    ],
    "p": "Comment être averti rapidement d’un nouveau nom exposé sur son domaine ?",
    "o": [
      "Surveiller les certificats nouvellement émis",
      "Attendre patiemment l’audit annuel qui suivra",
      "Redémarrer le serveur DNS chaque nuit",
      "Désactiver le chiffrement des sites"
    ],
    "e": "Les journaux publics signalent les émissions au fil de l’eau. Une alerte automatique suffit pour commencer.",
    "w": {
      "1": "Le délai serait beaucoup trop long.",
      "2": "Cela ne montre aucun nouveau nom.",
      "3": "Cela affaiblirait la sécurité."
    }
  },
  {
    "id": "h-osint-q29",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-report"
    ],
    "p": "Que note-t-on pour chaque constat d’OSINT ? (plusieurs réponses)",
    "o": [
      "La source",
      "La date d’observation",
      "Le degré de confiance",
      "Le mot de passe supposé",
      "Le nom du fournisseur d’énergie"
    ],
    "k": 3,
    "e": "Source, date et confiance permettent de vérifier et de décider.",
    "w": {
      "3": "Deviner un secret sort de la reconnaissance.",
      "4": "Information étrangère au constat."
    }
  },
  {
    "id": "h-osint-q30",
    "t": "open",
    "d": 2,
    "s": [
      "h-osint-scope",
      "h-osint-passive"
    ],
    "p": "On vous demande d’évaluer l’exposition publique d’une association. Décrivez vos premières étapes.",
    "m": "Obtenir un accord écrit et le périmètre, désigner un contact, commencer par des sources passives (DNS, certificats, sites, documents, dépôts), noter source et date, recouper, limiter les données personnelles, puis proposer des actions.",
    "c": [
      "Autorisation et périmètre d’abord",
      "Sources passives et traçabilité",
      "Protection des données personnelles et actions"
    ],
    "e": "Le mandat précède la technique, et le résultat doit servir à protéger."
  },
  {
    "id": "h-osint-q31",
    "t": "open",
    "d": 3,
    "s": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "p": "Vous trouvez un secret valide dans l’historique d’un dépôt de l’organisation. Que faites-vous ?",
    "m": "Ne pas l’essayer, prévenir aussitôt le contact, recommander la révocation puis le nettoyage de l’historique, vérifier les journaux d’usage, masquer la valeur dans le rapport et proposer une détection des secrets avant publication.",
    "c": [
      "N’essaie pas le secret",
      "Révocation prioritaire et signalement immédiat",
      "Prévention et masquage"
    ],
    "e": "Retirer le fichier ne suffit pas : l’historique et les copies gardent la valeur."
  },
  {
    "id": "h-osint-q32",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-passive",
      "h-osint-technical"
    ],
    "p": "Que consulter pour connaître le titulaire d’un nom de domaine ?",
    "o": [
      "Le registre via whois ou RDAP",
      "Le fichier de mots de passe local",
      "La table de routage du poste",
      "Le cache du navigateur"
    ],
    "e": "Les registres publient des données d’enregistrement, parfois partiellement masquées.",
    "w": {
      "1": "Il concerne les comptes de la machine.",
      "2": "Elle dit où envoyer des paquets.",
      "3": "Il ne décrit pas la propriété d’un nom."
    }
  },
  {
    "id": "h-osint-q33",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-leaks",
      "h-osint-scope"
    ],
    "p": "Essayer un mot de passe trouvé en ligne est acceptable si c’est pour prévenir l’organisation.",
    "v": false,
    "e": "C’est une authentification non autorisée : signaler suffit pour agir."
  },
  {
    "id": "h-osint-q34",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical",
      "h-osint-leaks"
    ],
    "p": "Pourquoi les environnements de test méritent-ils une attention particulière ?",
    "o": [
      "Ils sont souvent moins protégés et oubliés",
      "Ils sont toujours totalement coupés de tout réseau",
      "Ils ne contiennent jamais de données",
      "Ils sont interdits d’accès par la loi"
    ],
    "e": "Des copies de données réelles et des réglages de débogage s’y trouvent parfois. Traitez-les avec les mêmes exigences que la production.",
    "w": {
      "1": "Beaucoup sont exposés sur Internet.",
      "2": "Ils reçoivent souvent des copies réelles.",
      "3": "Aucune loi ne les protège par nature."
    }
  },
  {
    "id": "h-osint-q35",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "p": "Quel est le but final d’une reconnaissance menée par les défenseurs ?",
    "o": [
      "Réduire ce qui est exposé inutilement",
      "Collecter le plus de données possible",
      "Impressionner la direction",
      "Remplacer les correctifs"
    ],
    "e": "Chaque découverte doit déboucher sur une décision : retirer, protéger ou accepter.",
    "w": {
      "1": "La quantité n’est pas un but.",
      "2": "L’effet n’est pas une protection.",
      "3": "Les correctifs restent nécessaires."
    }
  },
  {
    "id": "h-osint-q36",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-report",
      "h-osint-scope"
    ],
    "p": "Comment protéger les résultats d’une reconnaissance ?",
    "o": [
      "Accès limité, chiffrement et date de suppression",
      "Publication sur un partage ouvert à tous",
      "Envoi à toute l’entreprise par courriel",
      "Conservation définitive sur un poste personnel"
    ],
    "e": "Réunies, des informations publiques décrivent un chemin d’attaque et contiennent des données personnelles.",
    "w": {
      "1": "N’importe qui pourrait les exploiter.",
      "2": "La diffusion dépasse très largement le besoin.",
      "3": "La maîtrise et l’effacement seraient perdus."
    }
  },
  {
    "id": "h-osint-q37",
    "t": "single",
    "d": 2,
    "s": [
      "h-osint-technical",
      "h-osint-report"
    ],
    "p": "Que vaut une donnée issue d’un service d’indexation d’Internet ?",
    "o": [
      "Une piste à vérifier, pas une conclusion",
      "Une preuve définitive et toujours à jour",
      "Une autorisation de tester le serveur",
      "Une information sans aucun intérêt"
    ],
    "e": "La collecte a pu avoir lieu des mois plus tôt et l’adresse changer de titulaire.",
    "w": {
      "1": "Les données vieillissent et contiennent des erreurs.",
      "2": "Un index tiers ne donne aucun mandat.",
      "3": "Elle oriente utilement la vérification."
    }
  },
  {
    "id": "h-osint-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-osint-leaks"
    ],
    "p": "Un fichier inconnu trouvé pendant une recherche peut s’ouvrir sans précaution sur son poste de travail.",
    "v": false,
    "e": "Il peut être piégé : on l’examine dans un environnement isolé."
  },
  {
    "id": "h-osint-q39",
    "t": "single",
    "d": 1,
    "s": [
      "h-osint-passive",
      "h-osint-report"
    ],
    "p": "Par quoi commencer une collecte ?",
    "o": [
      "Par des questions précises à résoudre",
      "Par le téléchargement de tout ce qui existe",
      "Par un balayage complet de la cible",
      "Par la rédaction de la conclusion"
    ],
    "e": "Des questions guident le choix des sources et disent quand s’arrêter.",
    "w": {
      "1": "On se noierait dans des données inutiles.",
      "2": "C’est actif et demande un accord.",
      "3": "On conclurait avant d’avoir observé."
    }
  },
  {
    "id": "h-osint-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-osint-scope",
      "h-osint-report"
    ],
    "p": "Des informations banales réunies peuvent constituer un risque sérieux.",
    "v": true,
    "e": "Format d’adresses, rôle et calendrier permettent par exemple un message crédible."
  },
  {
    "id": "h-osint-q41",
    "t": "single",
    "d": 3,
    "s": [
      "h-osint-scope",
      "h-osint-technical"
    ],
    "p": "Le mandat couvre example.org. Un certificat révèle un nom chez une filiale non listée. Que faire ?",
    "o": [
      "Demander si elle entre dans le périmètre",
      "La balayer car elle appartient au groupe",
      "La retirer du rapport sans rien dire",
      "La tester la nuit pour rester discret"
    ],
    "e": "L’appartenance au groupe ne vaut pas autorisation : seul le commanditaire étend le périmètre, par écrit.",
    "w": {
      "1": "Le lien de capital n’autorise aucun essai.",
      "2": "Le commanditaire doit le savoir.",
      "3": "La discrétion ne remplace pas le mandat."
    }
  },
  {
    "id": "h-osint-q42",
    "t": "multi",
    "d": 2,
    "s": [
      "h-osint-leaks",
      "h-osint-report"
    ],
    "p": "Quelles mesures réduisent les fuites par les documents publiés ? (plusieurs réponses)",
    "o": [
      "Nettoyer les métadonnées avant publication",
      "Relire les images et captures publiées",
      "Augmenter la taille des fichiers",
      "Convertir tout document en image"
    ],
    "k": 2,
    "e": "Ce qui est retiré avant la mise en ligne ne pourra jamais être collecté par un tiers.",
    "w": {
      "2": "La taille ne retire aucune information.",
      "3": "Une image peut garder métadonnées et détails visibles."
    }
  }
];
