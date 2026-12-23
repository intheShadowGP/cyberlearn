// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-normes-management",
  questions: {
    "nrm-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Une norme de management décrit un système : politique, risques, mesures, audits, amélioration. Elle ne prescrit pas de technologie particulière.",
      "whyWrong": {
        "d": "Elle ne désigne pas de produit à acheter : elle décrit l’organisation.",
        "a": "Une norme est volontaire ; ce n’est pas une loi européenne.",
        "c": "Elle ne porte pas sur un langage de programmation."
      }
    },
    "nrm-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "L’ISO/IEC 27001 fixe les exigences d’un SMSI et fait l’objet d’une certification. L’ISO/IEC 27002 est un guide de mesures, non certifiable.",
      "whyWrong": {
        "d": "L’ISO/IEC 27002 est un guide de mesures qui ne se certifie pas.",
        "c": "L’ISO/IEC 27005 est un guide de gestion des risques.",
        "b": "L’ISO 22301 traite de la continuité d’activité."
      }
    },
    "nrm-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "L’édition 2022 compte 93 mesures réparties en quatre thèmes : organisationnelles, personnes, physiques, technologiques.",
      "whyWrong": {
        "b": "114 est le nombre de mesures de l’ancienne édition 2013.",
        "d": "27 est le numéro de la série, pas un nombre de mesures.",
        "a": "150 ne correspond pas au catalogue publié."
      }
    },
    "nrm-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "L’ISO 22301 spécifie un système de management de la continuité d’activité : poursuivre ou reprendre les activités critiques après une perturbation.",
      "whyWrong": {
        "c": "La protection des données personnelles relève du RGPD.",
        "b": "Les tests d’intrusion ne sont pas l’objet de cette norme.",
        "a": "La qualification des hébergeurs relève de référentiels comme SecNumCloud."
      }
    },
    "nrm-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Le certificat est délivré pour un cycle de trois ans, avec des audits de surveillance annuels et un audit de renouvellement en fin de cycle.",
      "whyWrong": {
        "d": "Un mois est trop court pour un cycle de certification.",
        "a": "Dix ans sans audit intermédiaire ne respecterait pas le suivi exigé.",
        "c": "Un cycle de six mois ne correspond pas au schéma de certification."
      }
    },
    "nrm-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "La déclaration d’applicabilité liste chaque mesure, indique si elle est applicable ou exclue et justifie la décision.",
      "whyWrong": {
        "d": "Le rapport de l’organisme de certification rend compte des audits, pas des choix de l’organisation.",
        "a": "Le registre RGPD décrit les traitements de données personnelles.",
        "b": "Une charte d’utilisation ne justifie pas les mesures de l’annexe A."
      }
    },
    "nrm-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Toute exclusion doit être justifiée dans la déclaration d’applicabilité. L’absence de justification est un écart par rapport à la norme.",
      "whyWrong": {
        "b": "Une exclusion sans justification n’est pas une bonne pratique.",
        "c": "L’auditeur peut évaluer l’écart, qui est constaté sur la base des documents.",
        "d": "Il n’existe pas d’exemption automatique."
      }
    },
    "nrm-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Le thème organisationnel compte 37 mesures, devant le thème technologique (34), physique (14) et personnes (8).",
      "whyWrong": {
        "b": "Le thème « personnes » est le plus petit, avec 8 mesures.",
        "c": "Le thème physique compte 14 mesures.",
        "a": "Le thème technologique compte 34 mesures, juste moins que l’organisationnel."
      }
    },
    "nrm-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "L’ISO/IEC 27002 fournit des recommandations de mise en œuvre. Ce sont les exigences de l’ISO/IEC 27001 qui sont auditées et certifiées.",
      "whyWrong": {
        "d": "Elle n’est pas réservée aux administrations.",
        "a": "Elle n’est pas abrogée : elle accompagne l’ISO/IEC 27001.",
        "c": "Elle contient bien des mesures de sécurité, avec leurs recommandations."
      }
    },
    "nrm-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "La norme impose d’apprécier et de traiter les risques avec une méthode définie et reproductible, sans désigner une méthode unique.",
      "whyWrong": {
        "b": "EBIOS Risk Manager est une méthode possible, pas la seule.",
        "d": "Une méthode interne documentée est admise.",
        "a": "L’appréciation des risques est au cœur de la norme."
      }
    },
    "nrm-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "Les quatre options classiques sont réduire, accepter, éviter et transférer le risque, avec validation du risque résiduel par son propriétaire.",
      "whyWrong": {
        "a": "Ignorer ou masquer un risque n’est pas un traitement reconnu.",
        "b": "Auditer et certifier sont des contrôles, pas des options de traitement.",
        "c": "Chiffrer ou sauvegarder sont des mesures, pas des options de traitement."
      }
    },
    "nrm-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Le RPO (recovery point objective) fixe la perte de données maximale acceptable. Le RTO fixe la durée maximale d’interruption admissible.",
      "whyWrong": {
        "d": "La durée maximale d’interruption est le RTO.",
        "c": "Le coût horaire alimente l’analyse d’impact, ce n’est pas le RPO.",
        "b": "Le nombre de sauvegardes n’est pas un objectif de reprise."
      }
    },
    "nrm-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "Le BIA mesure les conséquences d’une interruption sur chaque activité et fixe les priorités et les objectifs de reprise.",
      "whyWrong": {
        "c": "L’AIPD du RGPD mesure les risques pour les personnes, pas la continuité.",
        "b": "L’audit de certification vérifie le système, il ne mesure pas l’impact métier.",
        "a": "Une revue de code concerne la qualité du logiciel."
      }
    },
    "nrm-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "Le COFRAC est l’instance nationale d’accréditation : il évalue la compétence des organismes qui délivrent les certificats.",
      "whyWrong": {
        "d": "La CNIL contrôle la protection des données personnelles.",
        "a": "L’ENISA est une agence d’appui de l’Union.",
        "c": "Le CERT-FR assiste les victimes d’incidents."
      }
    },
    "nrm-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "L’étape 1 examine la documentation et décide si l’organisation est prête pour l’étape 2, qui vérifie la mise en œuvre sur site.",
      "whyWrong": {
        "b": "La satisfaction des clients n’est pas l’objet de cet audit.",
        "a": "L’audit couvre le système de management, pas seulement un équipement.",
        "d": "Le chiffre d’affaires n’est pas un critère de certification."
      }
    },
    "nrm-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Un certificat vaut pour son périmètre. Celui d’un site ne prouve rien sur une application hébergée ailleurs.",
      "whyWrong": {
        "d": "Le certificat ne s’étend pas à tout ce que fait l’entreprise.",
        "b": "Aucun certificat ISO ne vaut conformité automatique au RGPD.",
        "c": "Le certificat peut être valide pour son périmètre ; il ne couvre simplement pas ce service."
      }
    },
    "nrm-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Le SMSI apporte de nombreuses preuves utiles, mais NIS2 a des exigences propres : qualification d’entité, délais de notification, responsabilité de la direction.",
      "whyWrong": {
        "a": "Aucun certificat ne vaut conformité automatique à un texte légal.",
        "c": "La certification n’est pas interdite : elle peut aider à démontrer des mesures.",
        "d": "L’ancienneté du certificat n’établit pas la conformité."
      }
    },
    "nrm-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Le lien se démontre par la trilogie article, mesure, preuve. Un logo ou un titre n’établit aucune correspondance vérifiable.",
      "whyWrong": {
        "c": "Un logo n’est pas une preuve de mise en œuvre.",
        "a": "Recopier un titre ne démontre aucune mesure.",
        "b": "Documenter après le contrôle est trop tard."
      }
    },
    "nrm-q19": {
      "type": "single",
      "correct": "c",
      "explanation": "La clause 9 couvre l’évaluation des performances : suivi, audit interne et revue de direction.",
      "whyWrong": {
        "a": "Le périmètre relève de la clause 4.",
        "b": "La politique relève de la clause 5 (leadership).",
        "d": "Les actions correctives relèvent de la clause 10 (amélioration)."
      }
    },
    "nrm-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "Le risque résiduel est celui qui subsiste après traitement ; le propriétaire du risque l’accepte formellement.",
      "whyWrong": {
        "b": "La facture du certificateur n’est pas un élément du risque.",
        "c": "Le choix d’un fournisseur est une décision d’achat, non la validation du risque.",
        "d": "La charte graphique n’a pas de lien avec le risque."
      }
    },
    "nrm-q21": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Les quatre thèmes sont organisationnelles, personnes, physiques et technologiques. Un thème financier n’existe pas.",
      "whyWrong": {
        "b": "Il n’y a pas de thème financier dans le catalogue."
      }
    },
    "nrm-q22": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Les clauses 4 à 10 couvrent contexte, leadership, planification, support, fonctionnement, évaluation et amélioration. Une clause commerciale n’existe pas.",
      "whyWrong": {
        "d": "La norme ne comporte pas de clause commerciale."
      }
    },
    "nrm-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "BIA, plans et exercices sont attendus. Supprimer les tests ôte la preuve que les plans fonctionnent.",
      "whyWrong": {
        "d": "Sans exercice, rien ne prouve que le plan fonctionne."
      }
    },
    "nrm-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Périmètre, dates et organisme déterminent la valeur du certificat. L’aspect graphique n’a aucune portée.",
      "whyWrong": {
        "b": "L’apparence du certificat n’établit rien."
      }
    },
    "nrm-q25": {
      "type": "multi",
      "correct": [
        "c",
        "d"
      ],
      "explanation": "DORA et NIS2 contiennent des exigences de continuité et de reprise. Un bandeau de cookies ou un contrat de téléphonie n’en créent pas.",
      "whyWrong": {
        "b": "Un bandeau de cookies concerne le consentement.",
        "a": "Un contrat de téléphonie est sans rapport avec ces exigences."
      }
    },
    "nrm-q26": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est une norme volontaire, exigible seulement si un contrat, un client ou un texte la rend obligatoire."
    },
    "nrm-q27": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle atteste qu’un système de management respecte la norme sur un périmètre. Aucune certification ne garantit l’absence d’incident."
    },
    "nrm-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’édition 2022 a remplacé l’édition 2013. Les certificats devaient avoir migré avant le 31 octobre 2025 ; il faut vérifier l’édition en vigueur."
    },
    "nrm-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’annexe A n’est pas limitative : l’organisation peut ajouter des mesures justifiées par ses risques."
    },
    "nrm-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La cohérence permet de comparer les évaluations dans le temps et de justifier le plan de traitement."
    },
    "nrm-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle ne devient exigible que par un contrat, une exigence de client ou un texte qui la rend obligatoire."
    },
    "nrm-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le périmètre figure sur le certificat. Il faut le lire pour savoir ce qui est réellement couvert."
    },
    "nrm-q33": {
      "type": "short",
      "accepted": [
        "SMSI",
        "smsi",
        "ISMS",
        "isms"
      ],
      "explanation": "Le SMSI (ISMS en anglais) est le système dont l’ISO/IEC 27001 définit les exigences."
    },
    "nrm-q34": {
      "type": "short",
      "accepted": [
        "RTO",
        "rto"
      ],
      "explanation": "Le RTO (recovery time objective) fixe la durée maximale d’interruption admissible avant reprise."
    },
    "nrm-q35": {
      "type": "short",
      "accepted": [
        "DdA",
        "dda",
        "SoA",
        "soa"
      ],
      "explanation": "La déclaration d’applicabilité (DdA, SoA en anglais) justifie chaque inclusion ou exclusion de mesure."
    },
    "nrm-q36": {
      "type": "short",
      "accepted": [
        "COFRAC",
        "cofrac",
        "le cofrac"
      ],
      "explanation": "Le COFRAC accrédite les organismes d’évaluation de la conformité, dont les organismes de certification."
    },
    "nrm-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "Le cycle planifier, faire, vérifier, agir structure le système : définir, mettre en œuvre, contrôler puis corriger et améliorer.",
      "whyWrong": {
        "d": "Acheter et remplacer ne décrit pas une démarche d’amélioration.",
        "b": "Archiver ou détruire ne constitue pas un cycle de pilotage.",
        "a": "Détecter et restaurer décrivent plutôt la réponse à incident."
      }
    },
    "nrm-q38": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La clause de leadership impose l’engagement de la direction, une politique et l’attribution des rôles."
    },
    "nrm-q39": {
      "type": "open",
      "model": "Non, pas automatiquement. La certification atteste qu’un SMSI sur un périmètre donné respecte la norme. Elle apporte des preuves utiles : politiques, analyse de risques, gestion des incidents, fournisseurs. Mais le RGPD a des exigences propres (bases légales, droits, registre, notification) et NIS2 aussi (qualification d’entité, délais, responsabilité de la direction). Il faut cartographier chaque exigence, relier l’article, la mesure et la preuve, vérifier le périmètre et dater l’analyse d’écart.",
      "criteria": [
        "La certification est présentée comme utile mais non suffisante.",
        "Au moins une exigence propre au RGPD ou à NIS2 est citée.",
        "La question du périmètre est soulevée.",
        "Une cartographie article–mesure–preuve est recommandée."
      ],
      "explanation": "Une norme est un moyen ; la conformité légale se démontre exigence par exigence."
    },
    "nrm-q40": {
      "type": "open",
      "model": "Les objectifs sont un RPO de 15 minutes et un RTO de 4 heures. Une sauvegarde nocturne implique un RPO proche de 24 heures, donc un écart important. Je proposerais une réplication continue et la conservation des journaux de transactions pour tenir un RPO de quelques minutes, ainsi qu’un exercice de bascule documenté pour mesurer le RTO réel. Le rapport d’exercice, daté, avec temps mesurés et actions correctives, constitue la preuve attendue par un auditeur.",
      "criteria": [
        "Le RPO et le RTO cibles sont correctement déduits.",
        "L’écart de la sauvegarde nocturne est identifié.",
        "Une action technique de réduction de l’écart est proposée.",
        "Un exercice et une preuve datée sont mentionnés."
      ],
      "explanation": "Les objectifs de reprise se démontrent par des exercices mesurés, pas par des déclarations."
    },
    "nrm-q41": {
      "type": "single",
      "correct": "d",
      "explanation": "L’absence totale d’une exigence est généralement majeure et doit être traitée avant la certification.",
      "whyWrong": {
        "b": "Une exigence absente dépasse la suggestion.",
        "a": "Rien n’est ici à saluer.",
        "c": "Les exigences font partie de l’audit."
      }
    },
    "nrm-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La déclaration justifie inclusions et exclusions à partir des risques ; l’auditeur en vérifie la cohérence."
    }
  },
};
