// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "l-secure-sdlc-menaces",
  questions: {
    "sds-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Plus un défaut est trouvé tôt, moins il coûte à corriger et moins il atteint la production.",
      "whyWrong": {
        "b": "La production a au contraire besoin de sécurité et de surveillance.",
        "a": "Les tests tardifs restent utiles mais ne suffisent pas.",
        "c": "Un défaut de conception ne disparaît jamais sans correction."
      }
    },
    "sds-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Les quatre questions du Threat Modeling Manifesto : sur quoi travaille-t-on, qu’est-ce qui peut mal tourner, que fait-on pour y remédier, a-t-on fait un travail suffisant.",
      "whyWrong": {
        "b": "Un coût de projet n’est pas la première question du manifeste.",
        "d": "Le choix d’un outil vient après l’analyse, non avant.",
        "c": "Les congés n’ont aucun lien avec la modélisation."
      }
    },
    "sds-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "Les flux qui franchissent une frontière de confiance (internet vers réseau interne, utilisateur vers service) sont les premiers à examiner.",
      "whyWrong": {
        "a": "Il s’agit d’une limite dans le schéma du système, pas d’un mur physique.",
        "c": "Un contrat entre fournisseurs n’est pas une frontière de confiance.",
        "d": "Une règle de nommage n’a aucun lien avec la confiance."
      }
    },
    "sds-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Spoofing désigne l’usurpation d’identité ; la propriété visée est l’authenticité.",
      "whyWrong": {
        "a": "Le stockage de sauvegardes n’est pas une catégorie de STRIDE.",
        "d": "La sécurité des serveurs n’est pas la signification de cette lettre.",
        "b": "La signature de documents n’est pas la signification de cette lettre."
      }
    },
    "sds-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "La SCA inventorie les composants et rapproche leurs versions des vulnérabilités connues.",
      "whyWrong": {
        "b": "Le DAST teste l’application en fonctionnement, non les dépendances.",
        "d": "La couleur de l’interface n’a aucun lien avec les dépendances.",
        "a": "Un test de charge mesure la performance, pas les vulnérabilités des dépendances."
      }
    },
    "sds-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "La conception produit le modèle de menaces et les décisions d’architecture ; les tests d’intrusion suivent plus tard.",
      "whyWrong": {
        "d": "Un rapport d’intrusion final relève de la vérification.",
        "c": "Un plan commercial n’appartient pas au cycle de sécurité.",
        "b": "Un contrat de maintenance relève de l’exploitation."
      }
    },
    "sds-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "Si la conception omet une authentification, le code qui l’implémente fidèlement ne présente aucun défaut détectable.",
      "whyWrong": {
        "c": "Les outils d’analyse ne traitent pas de schémas, ce qui n’explique pas le défaut.",
        "d": "Le code source n’est pas chiffré pour les outils d’analyse.",
        "a": "Rien n’interdit la conception en entreprise."
      }
    },
    "sds-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Chaque menace reçoit une décision explicite, puis devient une exigence ou un test.",
      "whyWrong": {
        "a": "Supprimer une menace du schéma ne la traite pas.",
        "c": "Remettre à plus tard sans décision laisse le risque ouvert.",
        "b": "Confier à un inconnu n’est pas un traitement."
      }
    },
    "sds-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "La répudiation se traite par une journalisation fiable, horodatée et protégée.",
      "whyWrong": {
        "a": "L’usurpation concerne l’authenticité d’une identité.",
        "d": "La divulgation concerne la confidentialité.",
        "b": "Le déni de service concerne la disponibilité."
      }
    },
    "sds-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "La réponse type est un contrôle d’accès côté serveur et le moindre privilège.",
      "whyWrong": {
        "a": "L’altération concerne l’intégrité d’une donnée.",
        "c": "La répudiation concerne la preuve d’une action.",
        "b": "Le déni de service concerne la disponibilité."
      }
    },
    "sds-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Une exigence vérifiable décrit un comportement qu’un test peut confirmer ou infirmer.",
      "whyWrong": {
        "d": "« Très sûr » ne peut pas être testé.",
        "c": "Une promesse future ne se vérifie pas.",
        "b": "La bonne volonté ne se teste pas."
      }
    },
    "sds-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Un cas d’abus traduit une menace en scénario d’attaque, base d’un test.",
      "whyWrong": {
        "c": "Un cas d’abus ne remplace aucun contrôle d’authentification.",
        "a": "Il ne prouve pas l’absence de menace.",
        "d": "Il ne mesure pas la vitesse du réseau."
      }
    },
    "sds-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Le DAST voit ce qu’un attaquant verrait et détecte des erreurs de configuration.",
      "whyWrong": {
        "b": "Le SAST analyse le code sans l’exécuter.",
        "d": "La SCA inventorie les dépendances.",
        "c": "La revue d’architecture est une activité de conception."
      }
    },
    "sds-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "L’analyse interactive observe le flux de données pendant des tests ; elle dépend de la couverture de ces tests.",
      "whyWrong": {
        "d": "L’IAST s’appuie sur des tests, il ne les supprime pas.",
        "a": "Il ne remplace pas le modèle de menaces.",
        "b": "Il nécessite au contraire une instrumentation."
      }
    },
    "sds-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "Une porte efficace bloque sur les constats critiques et exploitables, et avertit sur le reste.",
      "whyWrong": {
        "b": "Le nombre d’alertes mesure le bruit des outils.",
        "a": "L’humeur n’est pas un critère de sécurité.",
        "c": "La longueur d’un message ne mesure aucun risque."
      }
    },
    "sds-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "Une exception sans expiration devient une décision de ne pas corriger, non assumée.",
      "whyWrong": {
        "c": "Un accord oral sans date ne se suit pas.",
        "d": "Une exception permanente masque un risque non traité.",
        "a": "Sans justification écrite, aucune revue n’est possible."
      }
    },
    "sds-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Le délai de correction reflète la réactivité sur les risques, à condition de ne pas mélanger les criticités.",
      "whyWrong": {
        "a": "Le nombre de pages ne mesure pas le risque.",
        "c": "Le nombre d’outils ne mesure pas le risque.",
        "d": "La durée des réunions ne mesure pas le risque."
      }
    },
    "sds-q18": {
      "type": "single",
      "correct": "a",
      "explanation": "C’est un défaut de conception : il se repère en examinant les flux et les frontières de confiance.",
      "whyWrong": {
        "b": "La couleur du site n’a rien à voir avec ce défaut.",
        "d": "Un test de charge mesure la performance, pas l’authentification.",
        "c": "Une recherche de secrets détecte des clés, pas l’absence d’authentification."
      }
    },
    "sds-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "L’accès à des données non autorisées combine divulgation et élévation (accès hors de ses droits).",
      "whyWrong": {
        "a": "La répudiation concerne la preuve d’une action.",
        "b": "Un déni de service ne fait pas lire de données.",
        "c": "L’usurpation n’est pas en cause : l’utilisateur est authentique."
      }
    },
    "sds-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "La porte se module selon le risque du changement : revue humaine, modèle de menaces mis à jour et tests d’autorisation.",
      "whyWrong": {
        "d": "Toutes les portes ne sont pas identiques : elles dépendent du risque.",
        "b": "Les changements sensibles existent.",
        "a": "Les outils s’appliquent à tous les changements."
      }
    },
    "sds-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "Une exception échue non revue montre un processus qui ne s’applique pas.",
      "whyWrong": {
        "c": "Un modèle de menaces à jour est un objectif à maximiser.",
        "b": "La couverture des tests est un objectif à augmenter.",
        "a": "Le nombre de référents formés est un objectif à augmenter."
      }
    },
    "sds-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "Le lien entre menace, exigence, test et ticket assure que chaque décision de traitement est suivie jusqu’à une vérification.",
      "whyWrong": {
        "c": "La revue de code reste utile en complément des tests.",
        "b": "Les exigences doivent rester documentées pour être vérifiables.",
        "d": "Le suivi ne vise pas à retarder les livraisons."
      }
    },
    "sds-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Tests, analyse dynamique et tests ciblés vérifient la sécurité. La politique tarifaire n’en fait pas partie.",
      "whyWrong": {
        "d": "La politique tarifaire n’est pas une activité de vérification de sécurité."
      }
    },
    "sds-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Entités, processus, magasins, flux et frontières constituent le schéma. Un catalogue de fournitures n’en fait pas partie.",
      "whyWrong": {
        "d": "Le catalogue des fournitures n’est pas un élément du schéma de flux."
      }
    },
    "sds-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Validation, intégrité et chiffrement limitent l’altération. Faire confiance au client est la source du problème.",
      "whyWrong": {
        "a": "Faire confiance aux paramètres du client permet précisément l’altération."
      }
    },
    "sds-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "SAST, SCA et recherche de secrets trouvent des défauts de réalisation. Un défaut de conception échappe aux outils.",
      "whyWrong": {
        "b": "Un défaut de conception sans erreur de code échappe aux outils."
      }
    },
    "sds-q27": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Référents et retours d’expérience ancrent la sécurité dans les équipes ; compter les alertes ou éviter la formation l’affaiblit.",
      "whyWrong": {
        "a": "Compter uniquement les alertes récompense les outils bruyants.",
        "d": "Éviter la formation prive les équipes des compétences nécessaires."
      }
    },
    "sds-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle se fait tôt, en équipe, et se refait quand l’architecture change."
    },
    "sds-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les outils trouvent des défauts de réalisation ; la conception se vérifie par le modèle de menaces."
    },
    "sds-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle revient à décider de ne pas corriger sans que personne ne l’assume ni ne la revoie."
    },
    "sds-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sinon le modèle de menaces reste un document sans effet sur le logiciel."
    },
    "sds-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les six catégories forcent à examiner chaque élément du schéma de façon méthodique."
    },
    "sds-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il récompense les outils bruyants ; on préfère des délais de correction, des exceptions échues et des vulnérabilités échappées."
    },
    "sds-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les flux internes franchissent souvent des frontières de confiance et méritent le même examen."
    },
    "sds-q35": {
      "type": "short",
      "accepted": [
        "STRIDE",
        "stride"
      ],
      "explanation": "STRIDE : usurpation, altération, répudiation, divulgation, déni de service, élévation de privilèges."
    },
    "sds-q36": {
      "type": "short",
      "accepted": [
        "SAST",
        "sast"
      ],
      "explanation": "Le SAST analyse le code source sans l’exécuter ; il localise la ligne mais produit des faux positifs."
    },
    "sds-q37": {
      "type": "short",
      "accepted": [
        "frontière de confiance",
        "trust boundary",
        "la frontière de confiance"
      ],
      "explanation": "Les flux qui franchissent une frontière de confiance sont les premiers à examiner."
    },
    "sds-q38": {
      "type": "short",
      "accepted": [
        "porte de sécurité",
        "security gate",
        "gate de sécurité",
        "porte"
      ],
      "explanation": "Une porte de sécurité se fonde sur le risque exploitable et non sur le nombre d’alertes."
    },
    "sds-q39": {
      "type": "open",
      "model": "Je cadre le service et les données sensibles, puis je dessine le schéma de flux avec les entités, les processus, les magasins et les frontières de confiance (internet vers API, API vers paiement, réseau applicatif vers console d’administration). J’examine chaque flux qui franchit une frontière avec STRIDE, je décide pour chaque menace d’éliminer, réduire, transférer ou accepter, puis je rédige des exigences, des cas d’abus et des tests reliés au backlog. Je choisis ensuite les outils d’analyse selon les menaces et je révise le modèle à chaque évolution.",
      "criteria": [
        "Le schéma de flux et les frontières sont décrits.",
        "STRIDE est appliqué aux flux franchissant une frontière.",
        "Une décision est prise par menace.",
        "Exigences, cas d’abus et tests sont reliés au backlog."
      ],
      "explanation": "La modélisation produit des exigences et des tests, pas seulement un document."
    },
    "sds-q40": {
      "type": "open",
      "model": "La règle mesure le bruit, pas le risque. Je propose de bloquer sur un secret détecté ou une vulnérabilité critique exploitable, d’avertir sur le reste avec un délai de correction, et de renforcer les changements sensibles (authentification, paiement, droits) avec un modèle de menaces mis à jour, des tests d’autorisation et une revue humaine. Les exceptions deviennent écrites, avec propriétaire, mesures compensatoires et expiration courte, suivies dans un registre revu chaque mois, avec un indicateur d’exceptions échues qui doit tendre vers zéro.",
      "criteria": [
        "La critique de la règle fondée sur le nombre d’alertes est faite.",
        "Une règle fondée sur le risque est proposée.",
        "Les changements sensibles sont renforcés.",
        "La gestion des exceptions est décrite."
      ],
      "explanation": "Une porte efficace est fondée sur le risque exploitable et sur des exceptions maîtrisées."
    },
    "sds-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Sans trace fiable, un auteur peut nier son action : journalisez identité, action et heure de façon protégée.",
      "whyWrong": {
        "c": "Le service répond normalement ici.",
        "d": "Aucune donnée ne fuit dans ce cas.",
        "a": "Aucun droit supplémentaire n’est obtenu."
      }
    },
    "sds-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Tout serait bloqué : bloquez les nouveaux défauts graves et traitez l’existant avec un plan."
    }
  },
};
