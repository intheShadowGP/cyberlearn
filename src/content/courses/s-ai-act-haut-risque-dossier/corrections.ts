// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-ai-act-haut-risque-dossier",
  questions: {
    "ahr-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Le dossier de conformité est avant tout l’affaire du fournisseur ; le déployeur a ses obligations d’utilisation.",
      "whyWrong": {
        "b": "Un utilisateur occasionnel n’est pas chargé de constituer le dossier.",
        "d": "Le livreur de matériel n’a aucun rôle dans la conformité du système.",
        "c": "Le nettoyage des locaux est sans rapport avec la conformité du système."
      }
    },
    "ahr-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Le règlement (UE) 2026/1744 a reporté l’échéance de l’annexe III du 2 août 2026 au 2 décembre 2027 ; à reconfirmer dans le texte consolidé.",
      "whyWrong": {
        "a": "Le 2 août 2026 était l’échéance initiale, désormais reportée.",
        "d": "Le 2 août 2028 est l’échéance reportée des produits de l’annexe I.",
        "b": "Le 1er janvier 2030 ne correspond à aucune échéance retenue."
      }
    },
    "ahr-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "L’article 9 impose un processus continu : identification, évaluation, mesures, tests et réévaluation.",
      "whyWrong": {
        "c": "Un document unique ne suit pas l’évolution du système.",
        "a": "Une liste de souhaits n’est pas un processus de gestion des risques.",
        "d": "La gestion des risques concerne aussi les métiers et la direction."
      }
    },
    "ahr-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Elle est établie avant la mise sur le marché et tenue à jour pendant la vie du système.",
      "whyWrong": {
        "a": "Attendre une plainte est trop tard pour un dossier préalable.",
        "b": "Le dossier doit exister avant tout contrôle.",
        "c": "Un délai d’un an après le lancement n’est pas prévu."
      }
    },
    "ahr-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "Le marquage CE est apposé de façon visible, avant la mise sur le marché, après l’évaluation de conformité.",
      "whyWrong": {
        "d": "Un logo libre n’a aucune valeur réglementaire.",
        "c": "Un courriel aux clients ne remplace pas le marquage CE.",
        "b": "Un badge de couleur n’a pas de valeur de conformité."
      }
    },
    "ahr-q6": {
      "type": "single",
      "correct": "c",
      "explanation": "Le fournisseur peut documenter l’absence de risque important (tâche procédurale étroite, par exemple) ; le profilage de personnes reste à haut risque.",
      "whyWrong": {
        "d": "Une dérogation documentée existe pour certains cas.",
        "a": "Une déclaration orale n’est pas une évaluation documentée.",
        "b": "Le profilage de personnes est toujours à haut risque."
      }
    },
    "ahr-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "Elle couvre les risques pour la santé, la sécurité et les droits fondamentaux, selon l’usage prévu et le mésusage raisonnablement prévisible.",
      "whyWrong": {
        "d": "Les pannes matérielles ne sont qu’une partie des risques.",
        "a": "Le coût de développement n’est pas un risque pour les personnes.",
        "c": "La réputation n’est qu’un enjeu secondaire par rapport aux droits des personnes."
      }
    },
    "ahr-q8": {
      "type": "single",
      "correct": "d",
      "explanation": "La gouvernance des données exige de documenter origine, préparation, hypothèses, biais possibles et lacunes.",
      "whyWrong": {
        "a": "Le prix payé n’éclaire pas la qualité ni les biais.",
        "b": "Le logo d’un fournisseur n’a aucun intérêt pour la conformité.",
        "c": "Le nombre de pages d’un contrat n’apporte rien à l’analyse des biais."
      }
    },
    "ahr-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "Les journaux permettent de reconstituer des décisions, de repérer des situations de risque et d’alimenter la surveillance.",
      "whyWrong": {
        "b": "Les journaux complètent la documentation technique, ils ne la remplacent pas.",
        "a": "Ils n’éliminent pas la supervision humaine.",
        "c": "Ils n’ont pas pour but de réduire la taille d’un modèle."
      }
    },
    "ahr-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "L’opérateur doit pouvoir interpréter les sorties, ne pas les utiliser, les contester et arrêter le système.",
      "whyWrong": {
        "c": "Une validation automatique n’est pas une supervision.",
        "b": "Masquer les limites contredit la transparence exigée.",
        "d": "La journalisation est exigée et soutient la supervision."
      }
    },
    "ahr-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "La notice permet aux déployeurs d’interpréter les sorties et d’utiliser le système de manière appropriée.",
      "whyWrong": {
        "d": "Un logo seul n’informe pas le déployeur.",
        "a": "Le nom d’un développeur n’aide pas à utiliser le système.",
        "c": "Les secrets de fabrication ne sont pas ce que la notice doit exposer."
      }
    },
    "ahr-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Le concepteur doit permettre à l’opérateur de rester conscient du risque de s’en remettre aux sorties du système.",
      "whyWrong": {
        "d": "L’ancienneté du modèle n’est pas le risque visé.",
        "a": "Le budget n’est pas le risque visé.",
        "b": "Le nombre d’écrans n’est pas le risque visé."
      }
    },
    "ahr-q13": {
      "type": "single",
      "correct": "d",
      "explanation": "L’article 15 vise exactitude, robustesse et cybersécurité, y compris la résistance aux attaques propres à l’IA.",
      "whyWrong": {
        "b": "Un retard de papier est un aléa sans rapport.",
        "a": "Une panne de courant est un risque d’exploitation général.",
        "c": "Un défaut de peinture est sans rapport."
      }
    },
    "ahr-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Une preuve se compose d’un test réel avec version du système, date et résultats.",
      "whyWrong": {
        "b": "Une promesse sans date ne prouve rien.",
        "a": "Une opinion commerciale n’est pas une preuve.",
        "d": "Un schéma décoratif sans résultat n’est pas une preuve."
      }
    },
    "ahr-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "Il documente la stratégie de conformité, les procédures de contrôle, la surveillance, la notification des incidents et les responsabilités.",
      "whyWrong": {
        "d": "Le service après-vente n’est qu’une petite partie du système qualité.",
        "c": "La politique tarifaire est hors du système qualité visé.",
        "a": "La décoration n’a aucun lien avec la conformité."
      }
    },
    "ahr-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Une modification substantielle impose une nouvelle évaluation et la mise à jour du dossier et de la déclaration.",
      "whyWrong": {
        "d": "Une évaluation ne reste pas valable après modification substantielle.",
        "c": "La couleur du marquage n’est pas en cause.",
        "b": "Attendre une réclamation contredit l’approche préventive."
      }
    },
    "ahr-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Elle collecte des données sur les performances, retours et incidents pour nourrir la gestion des risques.",
      "whyWrong": {
        "d": "Elle s’ajoute au dossier technique, elle ne le supprime pas.",
        "c": "Elle ne remplace pas la déclaration de conformité.",
        "b": "Elle ne conduit pas par principe à arrêter les ventes."
      }
    },
    "ahr-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "On consigne le signalement, on analyse la dérive, l’effet discriminatoire probable et le risque pour les droits fondamentaux, puis on corrige.",
      "whyWrong": {
        "a": "Ignorer le signalement contredit la surveillance exigée.",
        "b": "Supprimer les journaux détruit les preuves nécessaires.",
        "d": "La presse n’est pas le premier destinataire de l’analyse."
      }
    },
    "ahr-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Les délais et contenus sont fixés par le règlement et ses actes ; une procédure doit les reprendre du texte en vigueur.",
      "whyWrong": {
        "c": "Les textes ne changent pas chaque jour sans publication.",
        "a": "Des délais de notification existent dans le dispositif.",
        "b": "Les textes officiels sont publics."
      }
    },
    "ahr-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "Une approbation quasi systématique et immédiate indique l’absence d’examen réel ; il faut revoir temps, information et seuils de revue.",
      "whyWrong": {
        "a": "Une approbation immédiate n’est pas une supervision parfaite.",
        "c": "L’article 14 reste applicable aux systèmes à haut risque.",
        "d": "Aucun système n’est exempt d’erreur."
      }
    },
    "ahr-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Une preuve n’a de valeur que pour une version précise du système ; le versionnage conjoint permet de tracer et de rejouer.",
      "whyWrong": {
        "d": "Le versionnage n’a pas d’effet sur le prix de la licence.",
        "c": "Le registre des incidents reste nécessaire.",
        "b": "Les tests de non-régression restent nécessaires."
      }
    },
    "ahr-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Selon le système, l’évaluation repose sur un contrôle interne du fournisseur ou sur une procédure avec un organisme notifié.",
      "whyWrong": {
        "a": "Un journaliste n’a aucun rôle dans l’évaluation de conformité.",
        "b": "Un utilisateur tiré au sort n’a aucun rôle dans l’évaluation.",
        "c": "Un concurrent n’a pas de rôle dans l’évaluation."
      }
    },
    "ahr-q23": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Description, supervision, performances et surveillance figurent au dossier. Le menu de la cantine n’en fait pas partie.",
      "whyWrong": {
        "b": "Le menu de la cantine n’a aucun lien avec la documentation technique."
      }
    },
    "ahr-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Identifier, évaluer, traiter, tester et réévaluer constituent le processus. Attendre un incident contredit son caractère préventif.",
      "whyWrong": {
        "d": "Attendre un incident contredit le caractère continu du processus."
      }
    },
    "ahr-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Tests adverses, audit de provenance et tests anti-extraction fournissent des preuves ; une plaquette commerciale n’en fournit pas.",
      "whyWrong": {
        "c": "Une plaquette commerciale ne prouve aucun comportement du système."
      }
    },
    "ahr-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Déclaration, marquage et enregistrement suivent l’évaluation. Le dossier technique doit être conservé, non supprimé.",
      "whyWrong": {
        "c": "Le dossier technique doit être conservé et tenu à jour."
      }
    },
    "ahr-q27": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Indicateurs, seuils et responsables structurent le plan. Les deux autres éléments n’ont aucun lien avec la surveillance.",
      "whyWrong": {
        "a": "Le nom du restaurant est sans rapport avec la surveillance.",
        "d": "La couleur de la moquette est sans rapport avec la surveillance."
      }
    },
    "ahr-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La classification n’est pas une preuve : le dossier doit démontrer le respect de chaque exigence."
    },
    "ahr-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Elle est établie avant la mise sur le marché et tenue à jour pendant la vie du système."
    },
    "ahr-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’article 14 demande une supervision réelle : temps, information et autorité de contester ou d’arrêter."
    },
    "ahr-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le dossier, l’évaluation et la déclaration doivent être mis à jour."
    },
    "ahr-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Empoisonnement, exemples contradictoires et extraction sont des menaces à prendre en compte."
    },
    "ahr-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ils sont fixés par le règlement : il faut les relire dans le texte consolidé en vigueur."
    },
    "ahr-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le règlement (UE) 2026/1744 a reporté notamment les échéances des annexes III et I."
    },
    "ahr-q35": {
      "type": "short",
      "accepted": [
        "CE",
        "ce",
        "marquage CE"
      ],
      "explanation": "Le marquage CE matérialise la déclaration de conformité du fournisseur."
    },
    "ahr-q36": {
      "type": "short",
      "accepted": [
        "12",
        "article 12",
        "l’article 12"
      ],
      "explanation": "L’article 12 impose une journalisation automatique permettant la traçabilité."
    },
    "ahr-q37": {
      "type": "short",
      "accepted": [
        "14",
        "article 14",
        "l’article 14"
      ],
      "explanation": "L’article 14 impose une conception permettant une supervision humaine effective."
    },
    "ahr-q38": {
      "type": "short",
      "accepted": [
        "10",
        "article 10",
        "l’article 10"
      ],
      "explanation": "L’article 10 impose une gouvernance des jeux d’entraînement, de validation et de test."
    },
    "ahr-q39": {
      "type": "open",
      "model": "Je confirme d’abord la classification (évaluation de la solvabilité : annexe III, haut risque), mon rôle de fournisseur et l’échéance applicable, datée et à reconfirmer. J’inventorie les écarts pour chaque exigence des articles 9 à 15 et 17, avec la preuve existante. Je priorise les exigences bloquantes : gestion des risques et analyse de biais par groupe, supervision humaine et notice, journalisation. Je produis les preuves (tests de robustesse, fiches de données, procédures), je mets en place le système qualité, j’effectue l’évaluation de conformité, je signe la déclaration, j’appose le marquage, j’enregistre le système et je prévois la surveillance après commercialisation.",
      "criteria": [
        "La classification et le rôle sont confirmés.",
        "Un inventaire des écarts par exigence est cité.",
        "Les priorités sont justifiées.",
        "Les étapes finales (déclaration, marquage, enregistrement, surveillance) sont décrites."
      ],
      "explanation": "Le dossier se construit dans l’ordre : cadrage, écarts, preuves, évaluation, mise en service, surveillance."
    },
    "ahr-q40": {
      "type": "open",
      "model": "Je relie l’article 14 à des mesures et des preuves : indicateurs de confiance et éléments déterminants affichés (captures et notice), formation des recruteurs aux limites et à la confiance excessive (plan et journal de formation), possibilité d’ignorer ou de modifier le classement sans blocage (test fonctionnel), procédure d’arrêt testée. J’ajoute des indicateurs d’intervention, par exemple la part de classements modifiés, un échantillonnage de contrôle et la revue périodique des journaux. Une approbation quasi systématique et immédiate signalerait une supervision de pure forme.",
      "criteria": [
        "Plusieurs mesures de supervision sont reliées à des preuves.",
        "La formation et la confiance excessive sont citées.",
        "Des indicateurs d’intervention sont proposés.",
        "Le risque de supervision de pure forme est identifié."
      ],
      "explanation": "La supervision effective se prouve par des mesures de conception, des indicateurs et des tests."
    },
    "ahr-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "La supervision exige des informations, du temps, de la compétence et le pouvoir d’écarter la sortie.",
      "whyWrong": {
        "c": "Le règlement attend une personne capable d’agir.",
        "d": "Valider vite n’est pas superviser.",
        "a": "Douze secondes ne permettent aucun examen."
      }
    },
    "ahr-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La surveillance après commercialisation est exigée : suivre les performances, les incidents et mettre à jour."
    }
  },
};
