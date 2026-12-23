// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-conformite-multi-referentiels",
  questions: {
    "mrf-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "SecNumCloud est un référentiel national de l’ANSSI sur lequel s’appuie une qualification, volontaire sauf exigence d’un client ou d’une règle.",
      "whyWrong": {
        "a": "Un règlement est adopté par les institutions de l’Union, ce qui n’est pas le cas ici.",
        "d": "Une directive est un acte de l’Union à transposer, ce qui n’est pas le cas ici.",
        "c": "Ce n’est pas une norme ISO, et il n’est pas obligatoire pour tous."
      }
    },
    "mrf-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Le Data Act est le règlement (UE) 2023/2854, applicable depuis le 12 septembre 2025.",
      "whyWrong": {
        "d": "Une directive doit être transposée ; le Data Act s’applique directement.",
        "b": "Une norme volontaire n’est pas un acte juridique de l’Union.",
        "c": "Le Data Act contient des obligations contraignantes."
      }
    },
    "mrf-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "La certification HDS concerne les hébergeurs de données de santé à caractère personnel, sur la base d’un référentiel et d’un organisme accrédité.",
      "whyWrong": {
        "a": "La signature électronique relève plutôt d’eIDAS.",
        "b": "La conception de produits connectés relève du Cyber Resilience Act.",
        "d": "La formation de médecins n’est pas l’objet de la certification HDS."
      }
    },
    "mrf-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Le règlement (UE) 2023/2854 s’applique depuis le 12 septembre 2025.",
      "whyWrong": {
        "c": "Le 17 janvier 2025 est la date d’application de DORA.",
        "a": "Le 11 décembre 2027 est l’échéance de l’essentiel du CRA.",
        "b": "Le 2 décembre 2027 est l’échéance reportée de l’annexe III de l’AI Act."
      }
    },
    "mrf-q5": {
      "type": "single",
      "correct": "d",
      "explanation": "Le règlement (UE) 2024/1183 prévoit un portefeuille européen d’identité numérique proposé par chaque État membre.",
      "whyWrong": {
        "c": "Il ne crée pas de carte bancaire commune.",
        "b": "Il ne crée pas de permis de conduire unique.",
        "a": "Il ne crée aucun impôt sur les données personnelles."
      }
    },
    "mrf-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Le certificat atteste qu’un système de management respecte la norme sur un périmètre, après audit d’un organisme accrédité.",
      "whyWrong": {
        "d": "Un certificat ne vaut pas décision de la CNIL.",
        "a": "Un certificat n’est pas un acte législatif.",
        "c": "L’ANSSI ne délivre pas de certificats ISO."
      }
    },
    "mrf-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "Une affirmation de conformité doit préciser le référentiel, le périmètre, la date et l’organisme.",
      "whyWrong": {
        "b": "« Conforme à tout » ne prouve rien.",
        "a": "Un certificat sans organisme ni périmètre n’est pas vérifiable.",
        "d": "« Approuvé par le marché » n’est pas une qualification."
      }
    },
    "mrf-q8": {
      "type": "single",
      "correct": "a",
      "explanation": "Le périmètre des activités, les dates et l’organisme déterminent la valeur du certificat.",
      "whyWrong": {
        "d": "La couleur du tampon n’a aucune valeur juridique.",
        "c": "Le nombre de salariés de l’organisme n’est pas un critère.",
        "b": "Le prix payé n’est pas un critère de conformité."
      }
    },
    "mrf-q9": {
      "type": "single",
      "correct": "b",
      "explanation": "Un éditeur qui héberge pour le compte de ses clients des données de santé relève en principe de l’exigence HDS pour cette activité.",
      "whyWrong": {
        "a": "L’hébergement de données de santé est encadré.",
        "d": "Le RGPD s’applique aux données de santé, catégorie particulière.",
        "c": "Les publier en ligne serait une violation, pas une exigence."
      }
    },
    "mrf-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "La qualification apporte des garanties de sécurité ; les obligations du RGPD (bases légales, droits, registre, notification) restent à respecter.",
      "whyWrong": {
        "b": "Aucun référentiel de sécurité n’emporte conformité automatique au RGPD.",
        "d": "La taille du client n’a pas d’effet sur cette conclusion.",
        "a": "Les données personnelles ne sont pas interdites chez un prestataire qualifié."
      }
    },
    "mrf-q11": {
      "type": "single",
      "correct": "a",
      "explanation": "La qualification s’applique à des offres précises et à une version du référentiel : il faut lire le périmètre pour savoir ce qui est couvert.",
      "whyWrong": {
        "c": "Elle ne couvre pas automatiquement toutes les offres d’un groupe.",
        "b": "Elle ne remplace pas le contrat de sous-traitance du RGPD.",
        "d": "Elle ne dispense pas le client d’évaluer son fournisseur."
      }
    },
    "mrf-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "Chaque État membre doit proposer au moins un portefeuille dans les 24 mois suivant l’entrée en vigueur des actes d’exécution ; la date de ces actes est à confirmer.",
      "whyWrong": {
        "c": "Le délai court à partir des actes d’exécution, non de la signature.",
        "a": "Aucune date aussi lointaine n’est prévue.",
        "b": "L’obligation de proposer un portefeuille s’impose aux États."
      }
    },
    "mrf-q13": {
      "type": "single",
      "correct": "b",
      "explanation": "Le Data Act limite à deux mois au maximum le préavis du client qui souhaite changer de fournisseur de services de traitement de données.",
      "whyWrong": {
        "d": "Six mois dépasse le maximum prévu.",
        "a": "Un an dépasse largement le maximum prévu.",
        "c": "Cinq ans serait un obstacle à tout changement de fournisseur."
      }
    },
    "mrf-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Les frais de changement sont supprimés à compter du 12 janvier 2027, après une période où ils sont encadrés.",
      "whyWrong": {
        "a": "Le 12 septembre 2025 est la date d’application du texte.",
        "b": "Le 2 décembre 2026 concerne l’AI Act.",
        "d": "Le 1er janvier 2030 ne correspond à aucune échéance retenue."
      }
    },
    "mrf-q15": {
      "type": "single",
      "correct": "a",
      "explanation": "La matrice relie chaque exigence à une mesure, un responsable, une preuve et une date de revue pour garder la conformité vivante.",
      "whyWrong": {
        "d": "Le nom de l’auteur du texte n’apporte aucune preuve.",
        "c": "Le coût de l’audit n’est pas l’objet de la matrice.",
        "b": "Un slogan n’est pas une mesure ni une preuve."
      }
    },
    "mrf-q16": {
      "type": "single",
      "correct": "d",
      "explanation": "On traite d’abord les exigences déjà applicables, puis on planifie les suivantes selon l’échéance, le risque et l’effort.",
      "whyWrong": {
        "a": "Traiter le plus lointain d’abord laisse l’applicable en défaut.",
        "c": "Attendre un contrôle contredit l’approche préventive.",
        "b": "Un choix au hasard n’est pas une priorisation."
      }
    },
    "mrf-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Une preuve peut servir plusieurs textes, mais les définitions, délais et destinataires diffèrent : il faut vérifier chaque correspondance.",
      "whyWrong": {
        "c": "Une preuve peut servir plusieurs fois si elle est adaptée.",
        "d": "Les délais ne sont pas les mêmes d’un texte à l’autre.",
        "b": "La confidentialité n’empêche pas la mutualisation interne."
      }
    },
    "mrf-q18": {
      "type": "single",
      "correct": "d",
      "explanation": "Le Data Act prévoit une période de récupération d’au moins 30 jours : dix jours sont insuffisants.",
      "whyWrong": {
        "b": "Le minimum est de 30 jours, pas de dix.",
        "c": "Le Data Act traite précisément de la récupération des données.",
        "a": "La règle ne dépend pas de la taille de l’entreprise."
      }
    },
    "mrf-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "Le RGPD et l’hébergement de données de santé sont déjà exigibles et à fort impact ; viennent ensuite le CRA, NIS2 et l’AI Act selon les échéances.",
      "whyWrong": {
        "d": "Les échéances de 2028 sont lointaines par rapport à l’applicable.",
        "c": "Attendre un incident contredit l’approche préventive.",
        "a": "Un logo n’apporte aucune conformité."
      }
    },
    "mrf-q20": {
      "type": "single",
      "correct": "c",
      "explanation": "Un texte, un calendrier ou une version de référentiel peuvent changer : une conclusion non datée peut devenir fausse.",
      "whyWrong": {
        "b": "Une date n’a pas pour but d’embellir un rapport.",
        "d": "Les textes ont des dates officielles de publication et d’application.",
        "a": "Le texte et sa date comptent tous les deux."
      }
    },
    "mrf-q21": {
      "type": "single",
      "correct": "d",
      "explanation": "On minimise les données demandées, on valide les signatures, on journalise les présentations et on prévoit un repli pour les personnes sans portefeuille.",
      "whyWrong": {
        "c": "Demander toutes les données contredit la minimisation.",
        "a": "La journalisation fait partie des bonnes pratiques.",
        "b": "Un repli est utile pour les personnes sans portefeuille."
      }
    },
    "mrf-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "Un référentiel est obligatoire seulement si un texte légal ou un contrat l’impose ; il faut citer cette source.",
      "whyWrong": {
        "b": "Une publication officielle ne suffit pas à rendre obligatoire.",
        "d": "Une citation de presse n’a aucune valeur juridique.",
        "a": "La popularité n’est pas une obligation."
      }
    },
    "mrf-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "RGPD, DORA et Data Act sont des règlements. NIS2 est une directive à transposer.",
      "whyWrong": {
        "c": "NIS2 est une directive, non un règlement."
      }
    },
    "mrf-q24": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Préavis maximal, transition et récupération sont encadrés. Aucune obligation de rester cinq ans n’est prévue.",
      "whyWrong": {
        "b": "Le Data Act facilite le changement de fournisseur, il n’impose pas de rester."
      }
    },
    "mrf-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Périmètre, écart avec preuves, responsables, jalons et audits constituent un plan. Une promesse sans preuve n’est pas un plan.",
      "whyWrong": {
        "c": "Une promesse sans preuve ne démontre rien."
      }
    },
    "mrf-q26": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Certificat, contrat RGPD et garanties de sécurité et de réversibilité sont à vérifier. L’apparence du site n’est pas un critère.",
      "whyWrong": {
        "b": "L’apparence du site web n’est pas un critère de conformité."
      }
    },
    "mrf-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "SecNumCloud est un référentiel national, non obligatoire pour tous ; il ne vaut ni conformité au RGPD ni norme ISO.",
      "whyWrong": {
        "d": "Il n’emporte pas conformité automatique au RGPD, car il vise la sécurité.",
        "c": "Ce n’est pas une norme ISO internationale mais un référentiel national."
      }
    },
    "mrf-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un contrat peut rendre une norme ou un référentiel exigible entre les parties."
    },
    "mrf-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le délai de 30 jours minimum est inscrit dans le règlement : dix jours après la fin du contrat sont insuffisants."
    },
    "mrf-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le périmètre des activités certifiées doit couvrir l’hébergement concerné."
    },
    "mrf-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "C’est la date prévue par le Data Act pour la suppression de ces frais."
    },
    "mrf-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Chaque État membre doit proposer au moins un portefeuille, dans les délais fixés après les actes d’exécution."
    },
    "mrf-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Chaque texte garde ses définitions, ses délais et ses destinataires : la correspondance se vérifie."
    },
    "mrf-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La version n’a pas pu être relue sur le site officiel lors de la vérification : il faut la confirmer avant de citer une exigence."
    },
    "mrf-q35": {
      "type": "short",
      "accepted": [
        "HDS",
        "hds"
      ],
      "explanation": "La version du référentiel n’a pas pu être confirmée sur la source officielle : elle doit être revérifiée avant de citer une exigence."
    },
    "mrf-q36": {
      "type": "short",
      "accepted": [
        "30",
        "30 jours",
        "trente"
      ],
      "explanation": "Le Data Act prévoit une période de récupération d’au moins 30 jours."
    },
    "mrf-q37": {
      "type": "short",
      "accepted": [
        "2024/1183",
        "1183/2024",
        "règlement 2024/1183"
      ],
      "explanation": "eIDAS 2.0 est le règlement (UE) 2024/1183, entré en vigueur le 20 mai 2024."
    },
    "mrf-q38": {
      "type": "short",
      "accepted": [
        "matrice",
        "la matrice"
      ],
      "explanation": "La matrice de conformité relie chaque exigence à une mesure, un responsable, une preuve et une date de revue."
    },
    "mrf-q39": {
      "type": "open",
      "model": "Je commence par cartographier les textes et leur nature, avec la date de vérification. Le RGPD et l’hébergement de données de santé sont déjà exigibles : je vérifie le certificat HDS du fournisseur, son périmètre, le contrat de sous-traitance et le registre des traitements. J’organise ensuite la notification du Cyber Resilience Act, applicable depuis le 11 septembre 2026, avec une SBOM et une politique de divulgation. Je suis NIS2 selon l’état de la loi française, et je qualifie les fonctions d’IA pour l’AI Act. Je construis une matrice exigences–mesures–preuves et un plan priorisé avec des responsables.",
      "criteria": [
        "Les textes sont cartographiés par nature et datés.",
        "Le RGPD et l’hébergement HDS sont traités en premier.",
        "Les autres textes sont placés selon leur statut.",
        "Une matrice et un plan avec responsables sont proposés."
      ],
      "explanation": "Un plan réaliste traite d’abord l’applicable, puis les échéances, avec preuves et dates."
    },
    "mrf-q40": {
      "type": "open",
      "model": "Je demande un préavis maximal de deux mois, une transition d’au moins 30 jours et une récupération des données d’au moins 30 jours. Je prévois des frais de sortie encadrés puis supprimés à partir du 12 janvier 2027. J’exige des formats d’export ouverts et documentés avec assistance à la migration. Côté sécurité, je demande un export authentifié et journalisé, ainsi qu’une preuve de suppression après le transfert, un droit d’audit et la liste des sous-traitants. Je documente tout dans le registre des prestataires et la matrice de conformité.",
      "criteria": [
        "Les délais de préavis, transition et récupération sont cités.",
        "La date de suppression des frais est mentionnée.",
        "Les formats ouverts et l’assistance sont demandés.",
        "Les garanties de sécurité et la preuve de suppression sont incluses."
      ],
      "explanation": "Les règles de changement de fournisseur se traduisent en clauses précises, avec sécurité et preuves."
    },
    "mrf-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "On cartographie les exigences vers des contrôles, en gardant les différences de durée ou de portée.",
      "whyWrong": {
        "c": "On doublerait le travail sans bénéfice.",
        "d": "L’autre texte reste pourtant applicable.",
        "a": "Rien n’annonce un tel remplacement."
      }
    },
    "mrf-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’hébergement de données de santé pour un tiers exige la certification HDS, au-delà d’ISO 27001."
    }
  },
};
