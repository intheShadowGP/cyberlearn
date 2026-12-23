// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-cra-produits-numeriques",
  questions: {
    "cra-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Le règlement (UE) 2024/2847 impose des exigences de cybersécurité aux produits comportant des éléments numériques mis sur le marché de l’Union.",
      "whyWrong": {
        "b": "Les hôpitaux relèvent plutôt de NIS2 que de ce règlement.",
        "c": "Les banques et assurances relèvent plutôt de DORA.",
        "a": "Les services de messagerie ne sont pas l’objet principal du CRA."
      }
    },
    "cra-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "Le fabricant conçoit, développe, documente, évalue la conformité, appose le marquage CE et notifie ; importateurs et distributeurs ont des obligations propres.",
      "whyWrong": {
        "c": "L’acheteur final n’est pas un opérateur économique obligé par le CRA.",
        "d": "Le transporteur n’a pas d’obligation de conformité du produit.",
        "a": "Le comptable n’a aucun rôle défini dans le règlement."
      }
    },
    "cra-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Les obligations de notification des vulnérabilités activement exploitées et des incidents graves s’appliquent à partir du 11 septembre 2026.",
      "whyWrong": {
        "b": "Le 11 décembre 2027 est l’échéance de l’essentiel des autres obligations.",
        "c": "Le 17 janvier 2025 est la date d’application de DORA.",
        "d": "Le 2 août 2025 concerne les modèles d’IA à usage général."
      }
    },
    "cra-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "L’alerte précoce est due dans les 24 heures après avoir pris connaissance de l’exploitation active de la vulnérabilité.",
      "whyWrong": {
        "b": "72 heures est le délai de la notification détaillée.",
        "d": "Un mois n’est pas le délai de l’alerte précoce.",
        "a": "Un an est sans rapport avec les délais du règlement."
      }
    },
    "cra-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "La SBOM est un inventaire structuré et lisible par machine des composants logiciels et de leurs dépendances.",
      "whyWrong": {
        "d": "Un contrat de licence n’est pas une nomenclature de composants.",
        "a": "Un support ouvert en continu n’est pas ce que désigne ce sigle.",
        "b": "Une procédure budgétaire est sans rapport avec le sujet."
      }
    },
    "cra-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "Les logiciels libres développés ou fournis hors d’une activité commerciale sont en principe hors champ ; l’intégration dans un produit commercial change la situation.",
      "whyWrong": {
        "b": "Le marquage CE concerne les produits mis sur le marché dans le champ.",
        "c": "La catégorie critique est définie par le règlement, non par le fait d’être libre.",
        "a": "Rien n’interdit le logiciel libre sur le marché de l’Union."
      }
    },
    "cra-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "Le fabricant du produit final répond de sa conformité, y compris pour les composants qu’il intègre.",
      "whyWrong": {
        "d": "L’intégration d’un composant ne dégage pas le fabricant du produit final.",
        "c": "L’auteur du composant peut avoir des obligations propres, sans dégager le fabricant.",
        "a": "L’utilisateur final n’est pas chargé de vérifier la conformité."
      }
    },
    "cra-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "Les produits doivent être livrés avec une configuration sécurisée par défaut : pas de mot de passe universel, services inutiles désactivés.",
      "whyWrong": {
        "b": "Un mot de passe identique est une pratique à proscrire.",
        "d": "Activer des services inutiles étend la surface d’attaque.",
        "c": "Les mises à jour de sécurité sont une exigence, pas une option à désactiver."
      }
    },
    "cra-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "L’annexe I demande de limiter la surface d’attaque, de minimiser les données et de journaliser les événements de sécurité pertinents.",
      "whyWrong": {
        "c": "Ouvrir tous les ports augmente la surface d’attaque.",
        "a": "La minimisation des données va à l’encontre d’une conservation illimitée.",
        "d": "La journalisation fait partie des exigences."
      }
    },
    "cra-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Elle organise la réception et le traitement des signalements, avec un point de contact et un délai de correction avant divulgation.",
      "whyWrong": {
        "a": "Le règlement impose au contraire une divulgation des vulnérabilités corrigées.",
        "b": "Aucune obligation générale de publier le code source n’existe.",
        "c": "La politique encourage et encadre les signalements."
      }
    },
    "cra-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Les mises à jour de sécurité sont fournies sans frais pendant la période de support, séparément des mises à jour fonctionnelles lorsque c’est techniquement possible.",
      "whyWrong": {
        "c": "La facturation des correctifs contredit l’exigence de gratuité.",
        "b": "Les correctifs ne sont pas réservés à quelques clients.",
        "d": "Attendre une version majeure retarde la correction."
      }
    },
    "cra-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "L’article 14 vise les vulnérabilités activement exploitées et les incidents graves ayant un impact sur la sécurité du produit.",
      "whyWrong": {
        "a": "Une question de client n’est pas une notification réglementaire.",
        "b": "Les versions de documentation ne sont pas notifiées.",
        "d": "Un changement d’interface n’est pas un événement de sécurité."
      }
    },
    "cra-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Les notifications passent par un point de signalement unique vers le CSIRT désigné et l’ENISA.",
      "whyWrong": {
        "b": "Les concurrents ne sont pas destinataires des notifications.",
        "c": "La presse n’est pas un destinataire réglementaire.",
        "d": "Une agence de notation financière n’est pas concernée."
      }
    },
    "cra-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Le fabricant évalue la conformité, établit la documentation technique et la déclaration UE de conformité, puis appose le marquage CE.",
      "whyWrong": {
        "d": "Une déclaration orale ne constitue pas une preuve de conformité.",
        "b": "Un logo marketing n’a aucune valeur réglementaire.",
        "a": "Un courriel aux revendeurs ne remplace pas la déclaration de conformité."
      }
    },
    "cra-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "L’évaluation des risques de cybersécurité détermine les exigences applicables et leur justification dans la documentation technique.",
      "whyWrong": {
        "d": "Le prix de vente ne détermine pas les exigences de sécurité.",
        "a": "La couleur du boîtier n’a aucun lien avec la cybersécurité.",
        "c": "La taille du distributeur n’est pas le critère."
      }
    },
    "cra-q16": {
      "type": "single",
      "correct": "d",
      "explanation": "Un même incident peut relever de plusieurs textes avec des délais et destinataires distincts : un tableau de décision permet de les traiter ensemble.",
      "whyWrong": {
        "c": "La notification CRA ne remplace pas celle du RGPD pour les données personnelles.",
        "b": "Attendre le correctif dépasse les délais de l’alerte précoce.",
        "a": "Les revendeurs ne sont pas les destinataires de la notification réglementaire."
      }
    },
    "cra-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "L’obligation de notifier s’applique dès le 11 septembre 2026, y compris pour des produits déjà sur le marché.",
      "whyWrong": {
        "d": "Le calendrier du règlement ne renvoie pas à 2030.",
        "a": "Le fabricant porte l’obligation de notification.",
        "c": "La notification est une obligation, non une option."
      }
    },
    "cra-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "La SBOM permet de retrouver les produits et versions qui embarquent le composant vulnérable ; l’analyse d’exploitabilité et la correction restent nécessaires.",
      "whyWrong": {
        "a": "La SBOM n’indique pas à elle seule si la faille est exploitable.",
        "b": "Elle ne dispense pas de corriger.",
        "d": "Elle n’élimine pas les vulnérabilités, elle aide à les localiser."
      }
    },
    "cra-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "La plupart des produits relèvent d’une évaluation interne ; les produits importants et critiques appellent des procédures plus exigeantes.",
      "whyWrong": {
        "d": "Une certification imposée à tous n’est pas le principe général.",
        "c": "Les produits conformes sont mis sur le marché, pas interdits.",
        "b": "Un contrôle de chaque exemplaire n’est pas prévu."
      }
    },
    "cra-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "La directive sur la responsabilité du fait des produits défectueux inclut le logiciel parmi les produits ; sa transposition est due au plus tard le 9 décembre 2026.",
      "whyWrong": {
        "a": "Elle n’interdit pas la vente de logiciels.",
        "c": "Elle élargit la responsabilité plutôt qu’elle ne la supprime.",
        "b": "La directive inclut explicitement les logiciels."
      }
    },
    "cra-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Le Cyber Resilience Act encadre la sécurité des produits comportant des éléments numériques ; NIS2 impose des mesures et notifications aux entités concernées.",
      "whyWrong": {
        "a": "L’inverse est faux : NIS2 vise les entités.",
        "c": "Les deux textes ont des champs et des obligations différents.",
        "d": "Le CRA porte précisément sur la cybersécurité des produits."
      }
    },
    "cra-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "L’évaluation des risques de cybersécurité détermine les exigences applicables au produit et alimente la documentation technique qui les justifie.",
      "whyWrong": {
        "b": "La déclaration de conformité reste nécessaire après l’évaluation.",
        "a": "Les tests restent exigés pour démontrer les exigences.",
        "c": "Le marquage CE a un format défini et non libre."
      }
    },
    "cra-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Configuration sécurisée, mises à jour et contrôle d’accès sont attendus. Un mot de passe identique pour tous est à proscrire.",
      "whyWrong": {
        "c": "Un mot de passe commun à tous les produits est une pratique à proscrire."
      }
    },
    "cra-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Fabricant, importateur et distributeur sont des opérateurs économiques du règlement, avec l’intendant de logiciel libre.",
      "whyWrong": {
        "d": "Ce rôle n’est pas défini par le règlement."
      }
    },
    "cra-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "SBOM, tests réguliers et divulgation coordonnée sont attendus. Ignorer les signalements est contraire à l’esprit du règlement.",
      "whyWrong": {
        "d": "Ignorer les signalements empêche de corriger les vulnérabilités."
      }
    },
    "cra-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Alerte précoce, notification et rapport final composent la chaîne. Un communiqué publicitaire n’en fait pas partie.",
      "whyWrong": {
        "b": "Aucun communiqué publicitaire n’est prévu par l’article 14."
      }
    },
    "cra-q27": {
      "type": "multi",
      "correct": [
        "a",
        "c"
      ],
      "explanation": "Le RGPD et NIS2 peuvent s’appliquer en parallèle selon le contexte. Les textes sans rapport avec les produits numériques ne sont pas concernés.",
      "whyWrong": {
        "d": "Un texte sans rapport avec les produits numériques n’est pas applicable ici.",
        "b": "Le règlement sur les engrais n’a aucun lien avec ce sujet."
      }
    },
    "cra-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il s’agit du règlement (UE) 2024/2847, applicable directement, avec des échéances échelonnées."
    },
    "cra-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les obligations de notification s’appliquent dès le 11 septembre 2026 ; le reste de l’essentiel à partir du 11 décembre 2027."
    },
    "cra-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle est tenue dans un format courant lisible par machine pour permettre un traitement rapide lors d’une alerte."
    },
    "cra-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les délais courent à partir de la prise de connaissance : une astreinte et une procédure prête sont nécessaires."
    },
    "cra-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il matérialise la déclaration de conformité et n’est apposé qu’après l’évaluation de la conformité."
    },
    "cra-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les deux textes s’appliquent en parallèle : sécurité du traitement et protection dès la conception."
    },
    "cra-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il reste responsable de la conformité du produit final, y compris des composants qu’il intègre."
    },
    "cra-q35": {
      "type": "short",
      "accepted": [
        "2024/2847",
        "2847/2024",
        "règlement 2024/2847"
      ],
      "explanation": "Les obligations de notification s’appliquent dès le 11 septembre 2026 : la capacité doit exister avant l’échéance de 2027."
    },
    "cra-q36": {
      "type": "short",
      "accepted": [
        "24",
        "24 heures",
        "vingt-quatre"
      ],
      "explanation": "Les délais courent à partir de la prise de connaissance, week-end compris : une astreinte et une procédure prête sont nécessaires."
    },
    "cra-q37": {
      "type": "short",
      "accepted": [
        "SBOM",
        "sbom"
      ],
      "explanation": "SBOM signifie software bill of materials : inventaire structuré des composants logiciels."
    },
    "cra-q38": {
      "type": "short",
      "accepted": [
        "11 décembre 2027",
        "11 decembre 2027",
        "11/12/2027"
      ],
      "explanation": "L’essentiel des autres obligations s’applique à partir du 11 décembre 2027 ; le texte officiel est à relire."
    },
    "cra-q39": {
      "type": "open",
      "model": "Je note l’heure de prise de connaissance : l’alerte précoce est due dans les 24 heures, donc samedi 17 h, et la notification détaillée sous 72 heures, donc lundi 17 h, avec le rapport final selon le texte. J’active l’astreinte et j’adresse l’alerte au CSIRT et à l’ENISA via le point de signalement. Je mets en place une mesure d’atténuation, je prépare un correctif signé et j’informe les utilisateurs. J’évalue en parallèle le RGPD si des données personnelles sont touchées, et NIS2 si le fabricant est une entité concernée. Je conserve toutes les preuves.",
      "criteria": [
        "Les délais de 24 et 72 heures sont correctement calculés.",
        "Le CSIRT et l’ENISA sont cités comme destinataires.",
        "Une mesure d’atténuation et un correctif sont prévus.",
        "Les autres textes (RGPD, NIS2) sont évalués."
      ],
      "explanation": "La réponse combine notification dans les délais, atténuation technique et évaluation des autres textes."
    },
    "cra-q40": {
      "type": "open",
      "model": "Il génère une SBOM automatiquement à chaque version, la conserve et la relie à une veille de vulnérabilités. Il publie une politique de divulgation coordonnée avec un point de contact. Il définit un processus de triage : analyse d’exploitabilité, priorisation, correctif signé, publication et information des utilisateurs, avec une période de support fixée selon la durée d’utilisation attendue. Il teste régulièrement son produit, prépare la chaîne de notification, exercée en conditions réelles, et conserve la documentation technique et les preuves datées.",
      "criteria": [
        "La SBOM automatisée et conservée est citée.",
        "La politique de divulgation et le point de contact sont mentionnés.",
        "Le triage et les correctifs signés sont décrits.",
        "La notification et la documentation sont incluses."
      ],
      "explanation": "Le CRA se prépare par des processus répétables : SBOM, divulgation, triage, notification, preuves."
    },
    "cra-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "Les vulnérabilités exploitées se signalent sous 24 heures, puis des éléments complètent sous 72 heures.",
      "whyWrong": {
        "a": "Le délai de première alerte est très court.",
        "d": "L’obligation n’attend pas le correctif.",
        "b": "La notification vise les autorités désignées."
      }
    },
    "cra-q42": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le CRA attend une configuration sûre par défaut : un identifiant commun et faible s’y oppose."
    }
  },
};
