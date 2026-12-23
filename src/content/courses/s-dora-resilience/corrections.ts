// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-dora-resilience",
  questions: {
    "dor-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "DORA est le règlement (UE) 2022/2554 : il s’applique directement dans tous les États membres, sans loi de transposition.",
      "whyWrong": {
        "c": "NIS2 est une directive ; DORA n’a pas besoin de transposition.",
        "b": "Une norme est un document volontaire, pas un acte de l’Union.",
        "d": "DORA contient des obligations contraignantes, pas de simples recommandations."
      }
    },
    "dor-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "DORA s’applique depuis le 17 janvier 2025 : les entités financières doivent donc déjà respecter ses exigences.",
      "whyWrong": {
        "c": "Le 17 octobre 2024 est la date limite de transposition de NIS2.",
        "d": "Le 12 septembre 2025 est la date d’application du Data Act.",
        "a": "Le 1er août 2024 est l’entrée en vigueur de l’AI Act."
      }
    },
    "dor-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "DORA vise la résilience opérationnelle numérique du secteur financier et des prestataires tiers de services TIC qui le servent.",
      "whyWrong": {
        "a": "La santé relève plutôt de NIS2 et de référentiels comme HDS.",
        "b": "L’automobile relève d’autres réglementations spécifiques.",
        "c": "Les collectivités relèvent d’autres dispositifs."
      }
    },
    "dor-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "L’externalisation ne transfère pas la responsabilité : l’entité reste pleinement responsable de sa conformité.",
      "whyWrong": {
        "a": "Le prestataire a des obligations contractuelles, mais la responsabilité réglementaire reste à l’entité.",
        "b": "Il n’existe pas de vide de responsabilité en cas d’externalisation.",
        "d": "Le client final n’est pas responsable de la conformité de l’entité."
      }
    },
    "dor-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "Le cadre est documenté et revu au moins chaque année, ainsi qu’après des incidents majeurs.",
      "whyWrong": {
        "c": "Dix ans est beaucoup trop long pour un cadre de risque.",
        "b": "Un cadre qui ne serait jamais revu deviendrait obsolète.",
        "d": "Attendre une sanction est contraire à l’approche préventive."
      }
    },
    "dor-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Pour les entités financières, DORA est le régime sectoriel pour la résilience et les incidents ; d’autres textes comme le RGPD continuent de s’appliquer.",
      "whyWrong": {
        "a": "Les deux textes sont liés : DORA précise le régime des entités financières.",
        "d": "DORA ne dispense pas du RGPD ni d’autres textes applicables.",
        "c": "DORA est un règlement : il s’applique sans attendre la transposition de NIS2."
      }
    },
    "dor-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Les fonctions critiques ou importantes appellent des clauses renforcées, des tests, des plans de sortie et une attention accrue de la direction.",
      "whyWrong": {
        "a": "Elle ne dispense d’aucune obligation de notification.",
        "d": "La classification des incidents reste nécessaire.",
        "b": "Elle n’a pas de rôle de tarification."
      }
    },
    "dor-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "Le cadre inclut sauvegardes, restaurations testées et plans de continuité et de reprise.",
      "whyWrong": {
        "a": "Le contrôle d’accès fait au contraire partie de la protection.",
        "c": "Supprimer les journaux empêche l’analyse et la preuve.",
        "b": "Les plans de reprise sont une exigence, pas une option."
      }
    },
    "dor-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "La classification applique des critères (clients, durée, étendue, pertes, criticité) pour savoir si un incident est majeur.",
      "whyWrong": {
        "b": "La couleur d’un rapport n’a aucun lien avec la classification.",
        "a": "Le prix d’un prestataire n’est pas un critère d’incident.",
        "c": "La rémunération des administrateurs est sans rapport."
      }
    },
    "dor-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Les canaux, destinataires, contenus et délais sont distincts : un tableau de décision permet de traiter les deux notifications.",
      "whyWrong": {
        "b": "La notification DORA ne remplace pas la notification RGPD.",
        "d": "La notification RGPD ne remplace pas la notification DORA.",
        "a": "Attendre un an dépasse largement tous les délais."
      }
    },
    "dor-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "Les clients sont informés lorsque l’incident affecte leurs intérêts financiers, avec les mesures de protection possibles.",
      "whyWrong": {
        "b": "La confidentialité n’autorise pas à taire un impact sur les clients.",
        "c": "Un journal ne déclenche pas cette obligation.",
        "d": "La durée d’un an n’est pas le critère."
      }
    },
    "dor-q12": {
      "type": "single",
      "correct": "b",
      "explanation": "Les tests sont réalisés par des parties indépendantes, avec suivi des constats et correction.",
      "whyWrong": {
        "c": "L’équipe de développement testerait son propre travail sans indépendance.",
        "a": "Un prestataire non contrôlé ne garantit pas l’indépendance.",
        "d": "Le programme de tests est une exigence."
      }
    },
    "dor-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "TLPT signifie « threat-led penetration testing » : des tests avancés, réalisés pour certaines entités sur leurs fonctions critiques.",
      "whyWrong": {
        "a": "Ce n’est pas un langage de programmation, mais une méthode de test.",
        "d": "Ce n’est pas un contrat de fournisseur : c’est un type de test.",
        "b": "Ce n’est pas une taxe, mais une méthode de tests de sécurité."
      }
    },
    "dor-q14": {
      "type": "single",
      "correct": "a",
      "explanation": "Le registre, aux modèles fixés par le règlement d’exécution (UE) 2024/2956, décrit les accords, prestataires, fonctions soutenues, lieux et sous-traitants.",
      "whyWrong": {
        "d": "Un secret d’authentification n’a pas sa place dans un registre.",
        "b": "Le registre ne liste pas les clients, mais les accords de services TIC.",
        "c": "Les élections internes n’ont aucun lien avec le registre."
      }
    },
    "dor-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "Les AES désignent les prestataires critiques et exercent une supervision au niveau européen.",
      "whyWrong": {
        "c": "Une entité n’a pas le pouvoir de désigner les prestataires critiques à l’échelle de l’Union.",
        "d": "Un vote de clients n’est pas le mécanisme.",
        "a": "L’auto-déclaration ne suffit pas à désigner un prestataire critique."
      }
    },
    "dor-q16": {
      "type": "single",
      "correct": "d",
      "explanation": "Droit d’audit, notification, assistance, localisation maîtrisée et stratégie de sortie sont attendus pour les fonctions critiques.",
      "whyWrong": {
        "c": "Interdire la notification contrevient aux exigences de DORA.",
        "b": "Les lieux de traitement doivent être précisés, pas modifiés librement.",
        "a": "L’assistance en cas d’incident fait partie des clauses attendues."
      }
    },
    "dor-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans assistance ni réversibilité, l’entité ne peut pas quitter le prestataire sans interrompre ses services : la stratégie de sortie n’est pas tenable.",
      "whyWrong": {
        "a": "La langue du contrat n’est pas le problème de résilience.",
        "b": "Le nombre de pages n’influence pas la réversibilité.",
        "c": "Le logo n’a aucun lien avec la sortie."
      }
    },
    "dor-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "La certification apporte des preuves utiles, mais DORA a des exigences propres : registre, incidents, tests avancés, contrats.",
      "whyWrong": {
        "d": "Un certificat ne vaut jamais conformité automatique à un règlement.",
        "b": "DORA n’interdit aucune certification.",
        "a": "L’ancienneté du certificat est sans effet sur la conformité."
      }
    },
    "dor-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Les délais et contenus sont précisés par le règlement et ses actes : il faut les relire dans le texte en vigueur et dater la procédure.",
      "whyWrong": {
        "d": "Les textes ne changent pas chaque semaine sans publication.",
        "c": "Des délais existent bien dans le dispositif de notification.",
        "a": "Les textes sont publics : le secret n’est pas en cause."
      }
    },
    "dor-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "La direction porte la responsabilité du cadre : elle l’approuve, le supervise, fixe le budget et se forme.",
      "whyWrong": {
        "b": "Les tests sont réalisés par des parties qualifiées et indépendantes.",
        "d": "La gestion quotidienne est opérationnelle, non le rôle de la direction.",
        "c": "La rédaction des contrats relève des achats et du juridique, sous sa supervision."
      }
    },
    "dor-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Le RGPD s’applique en parallèle dès que des données personnelles sont concernées, avec notification à l’autorité de protection des données.",
      "whyWrong": {
        "c": "Le Cyber Resilience Act vise les produits numériques.",
        "b": "Le Data Act concerne l’accès aux données et le changement de fournisseur.",
        "d": "La sécurité générale des produits concerne les produits de consommation."
      }
    },
    "dor-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Les constats doivent être suivis et corrigés jusqu’à leur clôture : un test sans remédiation ne renforce pas la résilience.",
      "whyWrong": {
        "c": "Un rapport archivé sans action ne réduit pas le risque.",
        "a": "Les constats sont des informations sensibles, non destinées à la presse.",
        "b": "Le suivi complète le programme de tests, il ne le remplace pas."
      }
    },
    "dor-q23": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Établissements de crédit, assurances et prestataires de crypto-actifs sont concernés. Une école de musique associative ne l’est pas.",
      "whyWrong": {
        "b": "Une école de musique associative n’est pas une entité financière."
      }
    },
    "dor-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Évaluations, scénarios et pénétration font partie du programme, qui est périodique, pas unique.",
      "whyWrong": {
        "b": "Un test unique ne constitue pas un programme périodique."
      }
    },
    "dor-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Prestataires, fonctions soutenues, lieux et sous-traitants sont renseignés. Les mots de passe n’y ont pas leur place.",
      "whyWrong": {
        "d": "Un secret d’authentification n’a pas sa place dans un registre."
      }
    },
    "dor-q26": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Clients, transactions, durée et criticité des services sont des critères. La météo n’en est pas un.",
      "whyWrong": {
        "a": "La météo n’est pas un critère de classification."
      }
    },
    "dor-q27": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Un tableau unique relie textes, autorités, délais et preuves pour éviter les oublis en crise.",
      "whyWrong": {
        "c": "Le menu de la cantine n’a aucun lien avec la gestion de crise.",
        "a": "Les cadeaux n’ont aucun lien avec la gestion de crise."
      }
    },
    "dor-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est un règlement : il s’applique directement dans les États membres, sans loi nationale de transposition à attendre."
    },
    "dor-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’externalisation ne transfère pas la responsabilité : l’entité reste redevable de sa conformité."
    },
    "dor-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’article 28, paragraphe 3, impose de tenir ce registre, selon les modèles du règlement d’exécution (UE) 2024/2956."
    },
    "dor-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les notifications sont indépendantes : si des données personnelles sont concernées, le RGPD s’ajoute."
    },
    "dor-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle apporte des preuves utiles mais ne dispense pas de vérifier chaque exigence de DORA."
    },
    "dor-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ils concernent certaines entités identifiées selon des critères d’impact et de maturité."
    },
    "dor-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ils sont fixés par le règlement et ses actes délégués, qui peuvent être précisés ou modifiés."
    },
    "dor-q35": {
      "type": "short",
      "accepted": [
        "2022/2554",
        "2554/2022",
        "règlement 2022/2554"
      ],
      "explanation": "DORA est le règlement (UE) 2022/2554 du 14 décembre 2022, applicable depuis le 17 janvier 2025."
    },
    "dor-q36": {
      "type": "short",
      "accepted": [
        "registre d’informations",
        "registre d'informations",
        "registre des prestataires",
        "le registre d’informations"
      ],
      "explanation": "Le registre d’informations de l’article 28 recense les accords, prestataires, fonctions et sous-traitants."
    },
    "dor-q37": {
      "type": "short",
      "accepted": [
        "menace",
        "la menace",
        "threat"
      ],
      "explanation": "TLPT : tests de pénétration avancés fondés sur la menace (threat-led penetration testing), réservés à certaines entités."
    },
    "dor-q38": {
      "type": "short",
      "accepted": [
        "résilience opérationnelle",
        "résilience opérationnelle numérique",
        "resilience operationnelle"
      ],
      "explanation": "La résilience opérationnelle numérique est l’objet de DORA : continuer à fournir les services malgré les perturbations."
    },
    "dor-q39": {
      "type": "open",
      "model": "Je qualifie le service : le moteur de paiements soutient une fonction critique. J’évalue le prestataire avant contrat : sécurité, résilience, sous-traitants, localisation. Je relis le contrat avec la grille DORA : description des services, lieux de traitement, niveaux de service, assistance en cas d’incident, notification dans des délais compatibles, droits d’audit et d’accès pour la banque et l’autorité, résiliation et réversibilité. J’élabore une stratégie de sortie, je mets à jour le registre d’informations et je fais approuver la décision par la direction. Je prévois des tests de bascule.",
      "criteria": [
        "Le caractère critique de la fonction est identifié.",
        "Les clauses attendues sont citées (audit, notification, sortie).",
        "Le registre d’informations est mis à jour.",
        "La direction et les tests sont mentionnés."
      ],
      "explanation": "L’externalisation d’une fonction critique exige évaluation, contrat renforcé, registre, sortie et approbation."
    },
    "dor-q40": {
      "type": "open",
      "model": "Je consigne l’incident avec l’horodatage. J’applique les critères de classification : part des transactions affectées, durée, criticité des paiements, impact client. L’incident est probablement majeur, ce que je confirme avec les seuils des actes délégués en vigueur. Je notifie l’autorité compétente selon les étapes et délais du texte, j’informe les clients si leurs intérêts financiers sont affectés et j’évalue le RGPD seulement si des données personnelles sont compromises. Je conserve les preuves et je prépare le rapport d’analyse des causes et les actions correctives.",
      "criteria": [
        "Les critères de classification sont appliqués.",
        "La notification à l’autorité et l’information des clients sont mentionnées.",
        "Le RGPD est évalué sans être systématique.",
        "Les preuves et l’analyse des causes sont citées."
      ],
      "explanation": "La classification précède la notification, qui suit les étapes et délais du texte en vigueur."
    },
    "dor-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "On applique les critères de classification, puis on notifie l’autorité compétente dans les délais prévus.",
      "whyWrong": {
        "c": "Les incidents majeurs ont des délais courts.",
        "a": "L’indisponibilité peut suffire à le classer.",
        "d": "L’entité financière en reste responsable."
      }
    },
    "dor-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "DORA exige des clauses de droit d’audit et une stratégie de sortie pour les fonctions critiques."
    }
  },
};
