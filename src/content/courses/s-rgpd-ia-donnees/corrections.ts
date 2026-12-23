// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-rgpd-ia-donnees",
  questions: {
    "rgi-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Constitution du jeu, entraînement, test, inférence et journalisation sont des traitements distincts, chacun avec sa finalité et sa base légale.",
      "whyWrong": {
        "a": "Un projet d’IA ne se limite pas à un seul traitement global.",
        "b": "Le RGPD s’applique à l’IA, sans régime d’exception.",
        "c": "Un fichier de configuration ne décrit pas un traitement."
      }
    },
    "rgi-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Les prompts, documents fournis et résultats relèvent de la phase de déploiement et d’inférence.",
      "whyWrong": {
        "a": "La fabrication du matériel n’a rien à voir avec les prompts.",
        "c": "La rédaction de licence n’a rien à voir avec les prompts.",
        "d": "La sauvegarde de serveurs de test n’a rien à voir avec les prompts."
      }
    },
    "rgi-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Le fournisseur traite des données pour le compte de son client ; il peut toutefois être responsable pour ses propres finalités.",
      "whyWrong": {
        "c": "L’utilisateur final n’est pas le sous-traitant du traitement.",
        "b": "Le comptable n’a pas de rôle dans ce traitement.",
        "d": "Le livreur n’a aucun rôle dans le traitement des données."
      }
    },
    "rgi-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "La base légale (article 6) et la finalité se choisissent avant le traitement et se documentent pour chaque phase.",
      "whyWrong": {
        "d": "Le nom du produit n’a pas de lien avec la licéité.",
        "b": "La couleur de l’interface n’a pas de lien avec la licéité.",
        "a": "Le nombre de serveurs n’a pas de lien avec la licéité."
      }
    },
    "rgi-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "L’AI Act fixe des exigences sur les systèmes ; la licéité d’un traitement de données personnelles reste soumise à l’article 6 du RGPD.",
      "whyWrong": {
        "a": "Aucun traitement ne devient licite du seul fait de l’AI Act.",
        "c": "La taille de l’entreprise n’a pas d’effet sur ce point.",
        "b": "L’entrée en vigueur ne change pas cette réponse."
      }
    },
    "rgi-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "La réutilisation suppose d’examiner la compatibilité avec la finalité d’origine et, au besoin, de trouver une nouvelle base.",
      "whyWrong": {
        "a": "Les modèles n’ont pas de règle propre sur les données clients.",
        "d": "Un contrat n’interdit pas tout traitement de données.",
        "c": "L’entraînement n’est pas illégal par principe."
      }
    },
    "rgi-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "En déterminant lui-même une finalité, il agit comme responsable de traitement pour celle-ci et doit disposer d’une base légale.",
      "whyWrong": {
        "d": "Un sous-traitant n’agit que sur instructions du client.",
        "b": "Un fournisseur n’est pas une autorité de contrôle.",
        "a": "Il traite bien des données personnelles."
      }
    },
    "rgi-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "Elles déterminent ensemble finalités et moyens : un accord de l’article 26 doit répartir leurs responsabilités.",
      "whyWrong": {
        "d": "Un sous-traitant n’agit que sur instructions.",
        "b": "Un traitement a toujours au moins un responsable.",
        "c": "Elles ne sont pas des autorités de contrôle."
      }
    },
    "rgi-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "Il faut documenter l’intérêt poursuivi, la nécessité et l’impact sur les personnes et leurs attentes raisonnables.",
      "whyWrong": {
        "b": "Le consentement est une autre base légale.",
        "c": "L’autorisation d’un éditeur n’est pas une condition légale.",
        "a": "L’intérêt légitime n’est pas un passe-droit."
      }
    },
    "rgi-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "L’accessibilité en ligne ne supprime pas l’obligation de base légale, d’information et de minimisation.",
      "whyWrong": {
        "b": "Une donnée publique reste une donnée personnelle.",
        "a": "La qualité de salarié n’est pas le critère.",
        "d": "Le volume n’exempte pas du règlement."
      }
    },
    "rgi-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Une offre approuvée avec contrat, lieu de traitement et durée de conservation rend la voie conforme plus simple que la voie sauvage.",
      "whyWrong": {
        "c": "Une interdiction sans alternative déplace le problème.",
        "d": "Sans règle, les usages dérivent.",
        "a": "Une sanction collective ne crée aucun contrôle."
      }
    },
    "rgi-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Le masquage réduit les données personnelles transmises ; il ne remplace ni le contrat ni l’information des personnes.",
      "whyWrong": {
        "b": "Le filtrage ne chiffre pas la conversation du modèle.",
        "c": "Le contrat de sous-traitance reste nécessaire.",
        "d": "L’information des personnes reste nécessaire."
      }
    },
    "rgi-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "L’analyse d’impact est préalable et se met à jour quand le traitement évolue.",
      "whyWrong": {
        "c": "Attendre une plainte est trop tard.",
        "d": "Elle ne se limite pas à un rythme annuel fixe.",
        "b": "Un fournisseur externe ne dispense pas le responsable de traitement."
      }
    },
    "rgi-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Biais, erreurs, inférences sensibles, mémorisation et extraction font partie des risques pour les personnes.",
      "whyWrong": {
        "a": "La couleur d’un logo n’est pas un risque pour les personnes.",
        "b": "Un nom commercial n’est pas un risque pour les personnes.",
        "d": "Un prix de licence n’est pas un risque pour les personnes."
      }
    },
    "rgi-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "Retirer une donnée d’un modèle entraîné est difficile : il faut l’anticiper (minimisation, tests de mémorisation, réentraînement).",
      "whyWrong": {
        "b": "L’accès aux journaux ne présente pas cette difficulté technique.",
        "a": "Le délai de réponse n’est pas la difficulté propre aux modèles.",
        "c": "L’information initiale se donne avant le traitement."
      }
    },
    "rgi-q16": {
      "type": "single",
      "correct": "b",
      "explanation": "Il protège contre les décisions fondées exclusivement sur un traitement automatisé, sauf exceptions encadrées avec garanties.",
      "whyWrong": {
        "a": "L’article 22 n’interdit pas tout usage de l’IA.",
        "c": "Il ne concerne pas toute collecte de données.",
        "d": "Il ne concerne pas le stockage dans l’Union."
      }
    },
    "rgi-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Ces attaques propres à l’IA relèvent de l’article 32 : mesures adaptées au risque et capacité de le démontrer.",
      "whyWrong": {
        "a": "Elles renforcent l’obligation de sécurité, elles ne l’éteignent pas.",
        "d": "Elles ne dispensent pas d’analyse d’impact.",
        "b": "Elles ne créent pas de transfert hors de l’Union par elles-mêmes."
      }
    },
    "rgi-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "Une supervision humaine de pure forme ne suffit pas à sortir du champ de l’article 22 : l’examen doit être réel.",
      "whyWrong": {
        "c": "Une validation sans examen n’est pas une décision humaine réelle.",
        "a": "L’article 22 reste applicable.",
        "d": "Le RGPD continue de s’appliquer."
      }
    },
    "rgi-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "Les deux analyses se recoupent partiellement : un dossier commun évite les doublons tout en gardant les exigences de chaque texte.",
      "whyWrong": {
        "d": "Chaque texte garde ses exigences propres.",
        "b": "Les rédiger sans lien crée des doublons et des contradictions.",
        "c": "Attendre un incident contredit le caractère préalable."
      }
    },
    "rgi-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "L’omnibus de 2026 a notamment reporté l’échéance de l’annexe III au 2 décembre 2027 : une date non vérifiée peut devenir fausse.",
      "whyWrong": {
        "c": "Le RGPD a des dates officielles.",
        "a": "Les dates sont publiées au Journal officiel de l’Union.",
        "b": "Les déployeurs doivent aussi connaître les échéances."
      }
    },
    "rgi-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Écarter des alternatives moins intrusives et appliquer minimisation et filtrage réduit l’impact sur les personnes.",
      "whyWrong": {
        "c": "Une conservation illimitée aggrave l’impact.",
        "d": "Supprimer le droit d’opposition aggrave l’impact.",
        "a": "L’absence d’information aggrave l’impact."
      }
    },
    "rgi-q22": {
      "type": "single",
      "correct": "a",
      "explanation": "Une formation tracée (contenu, dates, participants) prouve que les règles d’usage ont été communiquées et comprises.",
      "whyWrong": {
        "c": "Une formation ne remplace pas un contrat de sous-traitance.",
        "b": "Le filtrage reste utile en complément de la formation.",
        "d": "Le registre des traitements reste obligatoire."
      }
    },
    "rgi-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Chaque phase a ses finalités, ses données et ses acteurs. Une fête de fin d’année n’en fait pas partie.",
      "whyWrong": {
        "d": "La fête de fin d’année n’est pas une phase du projet d’IA."
      }
    },
    "rgi-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Intérêt, nécessité et impact sont les éléments centraux. Le chiffre d’affaires du fournisseur n’est pas un élément.",
      "whyWrong": {
        "a": "Le chiffre d’affaires du fournisseur n’entre pas dans la mise en balance."
      }
    },
    "rgi-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Outils approuvés, interdictions et durées limitées constituent la politique. Le droit de tout coller sans limite la contredit.",
      "whyWrong": {
        "c": "Autoriser tout sans limite supprime la maîtrise des données."
      }
    },
    "rgi-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Intervention humaine, expression du point de vue et contestation sont des garanties attendues. Interdire toute explication les contredit.",
      "whyWrong": {
        "a": "Interdire toute explication prive la personne de moyens de contestation."
      }
    },
    "rgi-q27": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "Les deux textes s’appliquent en parallèle ; l’AI Act n’est pas une base légale et ne dispense pas du RGPD.",
      "whyWrong": {
        "a": "Le respect d’un texte ne dispense pas de l’autre.",
        "b": "L’AI Act ne remplace pas l’AIPD du RGPD."
      }
    },
    "rgi-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Chaque phase a sa finalité et doit avoir sa base légale documentée."
    },
    "rgi-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il y a traitement et, si l’outil est externe, communication à un sous-traitant ou à un tiers."
    },
    "rgi-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les rôles dépendent des finalités : le contrat doit refléter cette réalité."
    },
    "rgi-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’examen doit être réel, avec capacité à contester ; sinon la décision peut rester exclusivement automatisée."
    },
    "rgi-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il exige une mise en balance documentée de l’intérêt, de la nécessité et de l’impact."
    },
    "rgi-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle est préalable et se met à jour lors des évolutions du traitement."
    },
    "rgi-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les deux textes s’appliquent en parallèle ; chacun garde ses obligations."
    },
    "rgi-q35": {
      "type": "short",
      "accepted": [
        "AIPD",
        "aipd",
        "DPIA",
        "dpia"
      ],
      "explanation": "L’AIPD (DPIA en anglais) évalue les risques pour les personnes avant un traitement à risque élevé."
    },
    "rgi-q36": {
      "type": "short",
      "accepted": [
        "22",
        "article 22",
        "l’article 22"
      ],
      "explanation": "L’article 22 protège contre les décisions fondées exclusivement sur un traitement automatisé à effets significatifs."
    },
    "rgi-q37": {
      "type": "short",
      "accepted": [
        "sous-traitant",
        "le sous-traitant"
      ],
      "explanation": "Le sous-traitant agit sur instructions du responsable de traitement et est lié par un contrat de l’article 28."
    },
    "rgi-q38": {
      "type": "short",
      "accepted": [
        "extraction",
        "inversion",
        "l’extraction"
      ],
      "explanation": "L’extraction et l’inversion de modèle sont des attaques propres à l’IA qui relèvent de l’article 32."
    },
    "rgi-q39": {
      "type": "open",
      "model": "Je décris les phases et les rôles : l’entreprise est sous-traitante des clients pour le service, mais devient responsable de traitement pour la finalité nouvelle d’entraînement. J’examine la compatibilité des finalités, puis je cherche une base légale adaptée, par exemple l’intérêt légitime avec mise en balance documentée, ou l’autorisation des clients, ou des données synthétiques ou anonymisées. J’applique la minimisation, le filtrage des identifiants, l’information des clients et un droit d’opposition simple. Je réalise une AIPD si le risque est élevé et je mets à jour le registre.",
      "criteria": [
        "Les phases et les rôles sont distingués.",
        "La compatibilité des finalités est examinée.",
        "Une base légale ou une alternative est proposée.",
        "Minimisation, information et AIPD sont mentionnées."
      ],
      "explanation": "Réutiliser des données de clients pour entraîner un modèle est une finalité nouvelle qui exige une base propre."
    },
    "rgi-q40": {
      "type": "open",
      "model": "J’identifie les risques : communication à un tiers sans contrat, perte de maîtrise de la conservation et de la réutilisation, transferts non encadrés. Je propose une liste d’outils approuvés sous contrat de sous-traitance avec lieu de traitement et conservation limitée, des règles d’usage qui interdisent les données sensibles dans les outils non validés, un masquage des identifiants, une formation des utilisateurs, une procédure de signalement et la mise à jour du registre des traitements. Je prévois des preuves : contrats, politique signée, journal de formation et tests de filtrage.",
      "criteria": [
        "Les risques RGPD sont identifiés.",
        "Une liste d’outils approuvés est proposée.",
        "Des règles d’usage et un masquage sont décrits.",
        "Les preuves sont listées."
      ],
      "explanation": "La réponse combine alternative légitime, règles, formation et preuves."
    },
    "rgi-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "La santé est une catégorie particulière : sans base et garanties adaptées, ne la transmettez pas.",
      "whyWrong": {
        "b": "La forme du texte ne pose aucun problème.",
        "a": "La nature de la tâche n’est pas en cause.",
        "c": "Envoyer des données est bien un traitement."
      }
    },
    "rgi-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La personne doit pouvoir obtenir une intervention humaine, exprimer son point de vue et contester."
    }
  },
};
