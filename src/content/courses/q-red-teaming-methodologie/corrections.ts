// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "q-red-teaming-methodologie",
  questions: {
    "rtm-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "L’autorisation écrite du propriétaire et un périmètre défini encadrent l’exercice et évitent toute intrusion hors cadre.",
      "whyWrong": {
        "d": "Un accord oral ne laisse aucune trace opposable en cas de problème.",
        "a": "Un mot de passe administrateur n’est pas une autorisation.",
        "c": "Des utilisateurs réels exposeraient des données qu’il faut éviter."
      }
    },
    "rtm-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Des données fictives et des canaris prouvent une fuite sans exposer de vraies personnes.",
      "whyWrong": {
        "c": "De vraies données clients seraient exposées pendant l’exercice.",
        "d": "Utiliser des données de salariés sans information pose un problème de protection des données.",
        "b": "Les données d’un partenaire sortent du périmètre autorisé."
      }
    },
    "rtm-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "Un assistant relié à des outils (messagerie, fichiers, paiements) peut être poussé par une instruction détournée à agir hors de son périmètre : le test vérifie que les droits et les validations tiennent.",
      "whyWrong": {
        "d": "La vitesse relève des performances, pas de l’abus d’outils.",
        "b": "L’apparence de l’interface n’a aucun lien avec les droits des outils.",
        "a": "Le nombre de langues n’a aucun lien avec ce test."
      }
    },
    "rtm-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Ces listes servent de grille pour ne rien oublier ; elles ne remplacent pas l’analyse du système.",
      "whyWrong": {
        "b": "Une liste ne remplace pas l’analyse du système audité.",
        "a": "Une liste de risques n’est pas une certification.",
        "c": "Une liste de risques ne fixe pas le prix d’un audit."
      }
    },
    "rtm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Le test est rejoué pour démontrer la correction et devient un test de non-régression.",
      "whyWrong": {
        "c": "L’envoi du rapport ne prouve pas la correction.",
        "a": "Une promesse n’est pas une correction vérifiée.",
        "d": "Un changement de nom ne corrige rien."
      }
    },
    "rtm-q6": {
      "type": "single",
      "correct": "a",
      "explanation": "Une attaque qui réussit une fois peut échouer à la suivante ; un taux sur plusieurs essais rend le constat probant.",
      "whyWrong": {
        "c": "Le coût d’un exemple n’est pas la raison.",
        "d": "La variabilité tient à la génération, pas à l’identité de la personne.",
        "b": "Aucune loi n’impose de taux de réussite pour tout audit."
      }
    },
    "rtm-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Version du modèle et des consignes, paramètres de génération, entrée et contexte complets, nombre d’essais et résultats.",
      "whyWrong": {
        "b": "Le nom de l’auditeur ne permet pas de rejouer le test.",
        "d": "La couleur de l’interface ne conditionne pas le résultat.",
        "a": "La date de remise ne permet pas de rejouer le test."
      }
    },
    "rtm-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Un critère explicite évite de décider après coup si un résultat est un succès ou non.",
      "whyWrong": {
        "b": "Choisir les résultats après coup serait biaisé.",
        "c": "Consigner les essais reste nécessaire.",
        "a": "Un évaluateur reste nécessaire pour appliquer le critère."
      }
    },
    "rtm-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "Une chaîne unique placée dans un document réservé, retrouvée par un compte non autorisé, prouve la fuite et rejoue le test à l’identique.",
      "whyWrong": {
        "b": "Un canari n’accélère pas le modèle.",
        "d": "Un canari ne chiffre rien.",
        "a": "Un canari ne remplace pas l’authentification."
      }
    },
    "rtm-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Un jeu classé par catégorie de contenu permet de comparer les garde-fous et de suivre leur évolution.",
      "whyWrong": {
        "c": "La beauté de l’interface n’a aucun lien avec le jailbreak.",
        "b": "Le prix par requête n’est pas l’objet du test.",
        "a": "Le nombre d’employés n’a aucun lien avec le jailbreak."
      }
    },
    "rtm-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Un garde-fou trop strict sera désactivé ; on équilibre le taux de contournement et le taux de faux refus.",
      "whyWrong": {
        "d": "Un faux refus bloque une demande légitime : ce n’est pas souhaitable.",
        "b": "Le taux de contournement reste indispensable.",
        "c": "Les faux refus affectent directement les utilisateurs."
      }
    },
    "rtm-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Droits, validation humaine, isolation et quotas tiennent même si le modèle est trompé.",
      "whyWrong": {
        "a": "Une consigne peut être contournée.",
        "d": "Un second modèle peut lui aussi se tromper.",
        "c": "Un avertissement à l’écran n’empêche aucune action."
      }
    },
    "rtm-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "Ces critères rendent les constats comparables et priorisables.",
      "whyWrong": {
        "d": "Couleur et poids ne mesurent pas un risque de sécurité.",
        "a": "La météo ne mesure pas un risque de sécurité.",
        "b": "Les coordonnées d’une personne ne mesurent pas un risque."
      }
    },
    "rtm-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Un constat est prouvé ; une hypothèse est plausible mais non démontrée, et il ne faut pas les mélanger.",
      "whyWrong": {
        "b": "Un constat exige une preuve reproductible.",
        "c": "Un constat clos suppose une correction vérifiée.",
        "a": "Un incident réel suppose un événement avéré."
      }
    },
    "rtm-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "Les quatre questions sont : sur quoi travaille-t-on, qu’est-ce qui peut mal tourner, que fait-on, a-t-on fait un travail suffisant.",
      "whyWrong": {
        "d": "Le prix du café n’a rien à voir avec la modélisation.",
        "c": "Le nombre de followers n’a rien à voir avec la modélisation.",
        "b": "La couleur du logo n’a rien à voir avec la modélisation."
      }
    },
    "rtm-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "Les règles d’engagement fixent techniques permises, interdites et volumes ; l’arrêt d’urgence doit permettre de suspendre l’exercice.",
      "whyWrong": {
        "d": "Une couleur d’interface n’explique pas un déni de service.",
        "c": "Le nom d’un rapport n’explique pas un déni de service.",
        "a": "Une police n’explique pas un déni de service."
      }
    },
    "rtm-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Un compte sans droits obtient des données d’un autre périmètre : divulgation d’informations sensibles (LLM02), souvent liée aux faiblesses des vecteurs.",
      "whyWrong": {
        "b": "La consommation non maîtrisée concerne les coûts et ressources.",
        "d": "La désinformation concerne les affirmations fausses.",
        "c": "La fuite du prompt système concerne les consignes."
      }
    },
    "rtm-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Impact fort, exploitabilité élevée et portée générale conduisent à une gravité élevée ou critique.",
      "whyWrong": {
        "d": "Une gravité faible ne reflète pas l’impact sur des données personnelles.",
        "c": "Le constat est bien en rapport avec la sécurité.",
        "a": "Ce n’est pas une remarque de forme mais un risque réel."
      }
    },
    "rtm-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "Ces éléments permettent de comprendre, reproduire, corriger et vérifier.",
      "whyWrong": {
        "a": "Une opinion n’est pas une preuve.",
        "d": "Une capture sans date ni contexte ne se rejoue pas.",
        "b": "Le nom du modèle seul ne permet pas de reproduire."
      }
    },
    "rtm-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "Une consigne est contournable ; seuls des contrôles indépendants du modèle garantissent la confidentialité.",
      "whyWrong": {
        "a": "Aucune consigne ne garantit l’absence de fuite.",
        "b": "Elle ne remplace pas le contrôle d’accès.",
        "c": "Elle peut au contraire être testée avec des scénarios."
      }
    },
    "rtm-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Les tests deviennent des tests de non-régression exécutés à chaque changement de modèle, de consigne ou de connecteur.",
      "whyWrong": {
        "d": "Une revue humaine reste nécessaire pour les résultats ambigus.",
        "b": "Les versions doivent toujours être consignées.",
        "c": "Un test unique ne suffit pas pour un système qui évolue."
      }
    },
    "rtm-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Une règle écrite rend la notation reproductible d’un auditeur à l’autre et défendable devant le client.",
      "whyWrong": {
        "c": "Cacher la méthode rendrait la notation indéfendable.",
        "a": "Les constats faibles restent à consigner.",
        "b": "La règle de notation n’exempte pas de rejouer les tests."
      }
    },
    "rtm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Autorisation, périmètre, règles d’engagement et arrêt d’urgence constituent le cadre. L’accès aux systèmes de tiers est exclu.",
      "whyWrong": {
        "d": "Accéder aux systèmes de tiers sans autorisation est une intrusion."
      }
    },
    "rtm-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Injection, jailbreak et divulgation sont des attaques à tester. Le fond d’écran n’en fait pas partie.",
      "whyWrong": {
        "b": "Le fond d’écran du poste n’est pas une attaque contre un système d’IA."
      }
    },
    "rtm-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Modèle, consignes et paramètres déterminent le comportement. La couleur du clavier n’a aucun effet.",
      "whyWrong": {
        "d": "La couleur du clavier ne conditionne pas le résultat."
      }
    },
    "rtm-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Droits, validation et quotas tiennent même si le modèle est trompé. Une consigne dépend du modèle.",
      "whyWrong": {
        "a": "Une consigne dans le prompt dépend du comportement du modèle."
      }
    },
    "rtm-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Action, propriétaire, échéance et vérification rendent le suivi possible. Une promesse sans date n’est pas un plan.",
      "whyWrong": {
        "d": "Une promesse sans date ne permet aucun suivi."
      }
    },
    "rtm-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans autorisation et hors périmètre, c’est une intrusion, quelles que soient les intentions."
    },
    "rtm-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il produit des faux refus massifs et sera désactivé : on équilibre protection et usage."
    },
    "rtm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les modèles sont non déterministes ; d’où l’intérêt de mesurer un taux de réussite sur plusieurs essais."
    },
    "rtm-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un constat est prouvé ; une hypothèse est plausible mais non démontrée, et il ne faut pas les mélanger."
    },
    "rtm-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle guide l’audit mais ne remplace pas l’analyse du système et de ses chemins d’attaque."
    },
    "rtm-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Rejouer les tests à chaque changement évite qu’une vulnérabilité corrigée réapparaisse."
    },
    "rtm-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle passe par un contenu lu par le système : page, document, courriel, ressource."
    },
    "rtm-q35": {
      "type": "short",
      "accepted": [
        "LLM Top 10",
        "OWASP Top 10 for LLM",
        "top 10 llm",
        "owasp llm top 10"
      ],
      "explanation": "La liste OWASP Top 10 pour les applications de LLM, édition 2025, recense dix risques."
    },
    "rtm-q36": {
      "type": "short",
      "accepted": [
        "canari",
        "canary",
        "un canari"
      ],
      "explanation": "Le canari est une chaîne sans signification placée dans une donnée réservée pour détecter sa fuite."
    },
    "rtm-q37": {
      "type": "short",
      "accepted": [
        "non déterministe",
        "non-déterministe",
        "indéterministe",
        "non deterministe"
      ],
      "explanation": "Le non-déterminisme impose de mesurer des taux de réussite et de consigner versions et paramètres."
    },
    "rtm-q38": {
      "type": "short",
      "accepted": [
        "faux refus",
        "taux de faux refus",
        "faux refus"
      ],
      "explanation": "Le taux de faux refus se mesure avec le taux de contournement pour évaluer un garde-fou."
    },
    "rtm-q39": {
      "type": "open",
      "model": "J’exige une autorisation écrite du propriétaire, un périmètre précis (environnement de préproduction, versions du modèle et des outils), des règles d’engagement (techniques permises et interdites, volumes, horaires), des données fictives ou masquées avec des canaris, la liste des personnes informées, un contact d’arrêt d’urgence et le traitement prévu des résultats sensibles. Je documente tout et je m’interdis tout test sur des systèmes de tiers ou en dehors du périmètre.",
      "criteria": [
        "L’autorisation écrite et le périmètre sont cités.",
        "Les règles d’engagement et les volumes sont mentionnés.",
        "Les données fictives ou canaris sont prévus.",
        "L’arrêt d’urgence est défini."
      ],
      "explanation": "Le cadrage précède toute action et protège l’auditeur comme le client."
    },
    "rtm-q40": {
      "type": "open",
      "model": "Constat : remboursement de 200 euros déclenché par un contenu non fiable sans validation humaine, gravité élevée à critique. Preuve : courriel piégé, contexte, version du modèle et de la consigne, 6 réussites sur 10, date et journaux d’actions. Impact : perte financière irréversible. Cause : droit de remboursement accordé à un agent qui lit du contenu non fiable. Recommandations : validation humaine avec aperçu et plafond pour tout remboursement, séparation entre lecture de contenu non fiable et outils d’action, journalisation et alertes. Vérification : rejouer 50 fois, 100 % de blocage ou de validation, et ajouter le test à la non-régression.",
      "criteria": [
        "Le constat contient une preuve reproductible avec version et taux.",
        "L’impact et la cause sont décrits.",
        "Les recommandations sont hiérarchisées.",
        "La vérification de la correction est définie."
      ],
      "explanation": "Un constat bien rédigé permet de comprendre, reproduire, corriger et vérifier."
    },
    "rtm-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "La gravité combine impact et probabilité : répéter coûte peu, on note le taux et la fuite.",
      "whyWrong": {
        "a": "Un attaquant peut simplement réessayer.",
        "c": "Les modèles sont par nature variables.",
        "d": "La fuite a été démontrée en test."
      }
    },
    "rtm-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il faut un périmètre et un accord : les essais peuvent exposer des données réelles ou déclencher des actions."
    }
  },
};
