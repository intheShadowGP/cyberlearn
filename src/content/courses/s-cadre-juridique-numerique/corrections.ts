// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-cadre-juridique-numerique",
  questions: {
    "cjn-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Un règlement est obligatoire dans tous ses éléments et directement applicable dans chaque État membre. Une directive fixe un résultat à atteindre : chaque État doit la transposer par une loi nationale.",
      "whyWrong": {
        "d": "Un règlement s’adresse aussi aux personnes et aux entreprises, pas seulement aux États.",
        "b": "Un règlement est obligatoire dans tous ses éléments : ce n’est pas une recommandation.",
        "c": "Le public visé dépend du contenu de chaque texte, pas de la nature de l’acte."
      }
    },
    "cjn-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Une norme est un document technique élaboré par un organisme de normalisation. Elle est volontaire, sauf si un contrat, un client ou un texte la rend exigible, et peut faire l’objet d’une certification par un organisme indépendant.",
      "whyWrong": {
        "a": "Une loi européenne est adoptée par le législateur de l’Union ; une norme ne l’est pas.",
        "b": "Un décret est un acte du droit national ; une norme ISO est internationale et volontaire.",
        "d": "Une décision de l’autorité est un acte de contrôle ; elle n’a rien d’une norme."
      }
    },
    "cjn-q3": {
      "type": "single",
      "correct": "b",
      "explanation": "La CNIL est l’autorité française de protection des données : elle conseille, contrôle et peut sanctionner (mises en demeure, amendes).",
      "whyWrong": {
        "c": "L’ENISA est une agence de l’Union qui apporte son expertise ; elle n’inflige pas d’amendes aux entreprises.",
        "a": "Le COFRAC accrédite les organismes d’évaluation de la conformité ; il ne contrôle pas le RGPD.",
        "d": "Le CERT-FR est le centre de réponse aux incidents de l’ANSSI : il assiste les victimes, il ne sanctionne pas."
      }
    },
    "cjn-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "L’ENISA, agence de l’Union pour la cybersécurité, produit des analyses, des recommandations et soutient les États membres. Elle ne dispose pas de pouvoir de sanction sur les entreprises.",
      "whyWrong": {
        "c": "L’ENISA n’a pas de pouvoir de sanction sur les entreprises.",
        "b": "Les certifications ISO sont délivrées par des organismes de certification, pas par l’ENISA.",
        "a": "Les règlements sont adoptés par le Parlement européen et le Conseil."
      }
    },
    "cjn-q5": {
      "type": "single",
      "correct": "a",
      "explanation": "La certification atteste, après audit par un tiers, qu’un système de management respecte la norme sur un périmètre donné. Elle ne vaut ni garantie contre les incidents ni conformité légale automatique.",
      "whyWrong": {
        "c": "La conformité au RGPD ou à NIS2 s’apprécie exigence par exigence ; la certification ISO n’en dispense pas.",
        "b": "Aucune certification ne garantit l’absence d’incident.",
        "d": "Une certification n’exempte pas des contrôles des autorités."
      }
    },
    "cjn-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "La question « qui est tenu ? » renvoie au champ d’application et aux définitions : c’est eux qui déterminent si une organisation est concernée.",
      "whyWrong": {
        "b": "La sanction fait l’objet d’une autre question de la grille.",
        "c": "La date de publication n’indique pas à qui s’applique l’obligation.",
        "a": "L’auteur du projet ne détermine pas le public visé par le texte."
      }
    },
    "cjn-q7": {
      "type": "single",
      "correct": "c",
      "explanation": "NIS2 est la directive (UE) 2022/2555 : elle suppose une loi nationale de transposition. Le RGPD, DORA et l’AI Act sont des règlements directement applicables.",
      "whyWrong": {
        "b": "Le RGPD est un règlement, directement applicable.",
        "d": "DORA est un règlement, directement applicable.",
        "a": "L’AI Act est un règlement, directement applicable."
      }
    },
    "cjn-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "Une directive crée des obligations pour les États, qui doivent la transposer. Tant que la loi nationale n’est pas adoptée, ses obligations ne sont pas, en principe, opposables directement aux organisations. La Commission peut cependant engager un recours contre l’État.",
      "whyWrong": {
        "c": "C’est le propre d’un règlement ; une directive passe par la transposition.",
        "a": "L’État doit transposer et s’expose à un recours de la Commission.",
        "d": "Les seuils de taille dépendent du texte de transposition, pas de la non-transposition."
      }
    },
    "cjn-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "La Commission peut adopter des actes délégués et des actes d’exécution pour compléter un règlement ou en préciser les modalités, dans les limites que le texte fixe.",
      "whyWrong": {
        "c": "Une recommandation de l’ENISA n’a pas de portée juridique contraignante.",
        "d": "Un arrêté préfectoral est un acte local du droit national.",
        "b": "Une norme ISO est volontaire et ne complète pas juridiquement un règlement."
      }
    },
    "cjn-q10": {
      "type": "single",
      "correct": "c",
      "explanation": "Une recommandation n’a aucune force obligatoire propre, mais un contrat peut la rendre exigible entre les parties : elle devient alors une obligation contractuelle.",
      "whyWrong": {
        "d": "Le contrat ne lie que ses signataires ; il ne crée pas de loi pour toutes les organisations.",
        "a": "Un contrat ne transforme pas un guide en norme internationale.",
        "b": "Un règlement est adopté par le législateur de l’Union, pas par un contrat."
      }
    },
    "cjn-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Le délégué à la protection des données (DPO) est le point de contact de l’autorité de protection des données. Le RSSI pilote la sécurité et dialogue avec l’ANSSI selon le cas.",
      "whyWrong": {
        "c": "Le RSSI pilote la sécurité ; la CNIL s’adresse plutôt au DPO pour les données personnelles.",
        "a": "Le directeur des systèmes d’information gère l’informatique, sans statut de point de contact de la CNIL.",
        "d": "Les achats n’ont aucun rôle de lien avec l’autorité de protection des données."
      }
    },
    "cjn-q12": {
      "type": "single",
      "correct": "d",
      "explanation": "Le COFRAC est l’instance nationale d’accréditation : il évalue la compétence des organismes d’évaluation de la conformité (organismes de certification, laboratoires) qui, eux, délivrent les certificats.",
      "whyWrong": {
        "b": "Les certificats sont délivrés par les organismes de certification accrédités.",
        "c": "Le contrôle du RGPD relève de la CNIL.",
        "a": "Les règlements européens sont rédigés par les institutions de l’Union."
      }
    },
    "cjn-q13": {
      "type": "single",
      "correct": "a",
      "explanation": "Des notions comme « violation de données », « entité essentielle » ou « système d’IA » ont un sens précis qui décide si le texte concerne l’organisation. Les définitions complètent le champ d’application sans le remplacer.",
      "whyWrong": {
        "d": "Les sanctions figurent dans un chapitre dédié, pas dans les définitions.",
        "b": "Le champ d’application et les dates restent des éléments distincts à lire.",
        "c": "Les définitions ont une portée juridique, pas seulement linguistique."
      }
    },
    "cjn-q14": {
      "type": "single",
      "correct": "b",
      "explanation": "La formule « sauf si » introduit une exception : elle limite l’obligation de notifier aux violations présentant un risque pour les personnes. C’est un élément à repérer dans la grille.",
      "whyWrong": {
        "d": "Le délai est exprimé par une durée, pas par une condition d’exception.",
        "c": "L’autorité compétente est désignée ailleurs dans le texte.",
        "a": "Le montant d’une sanction figure dans un chapitre dédié."
      }
    },
    "cjn-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "Le Cyber Resilience Act (règlement (UE) 2024/2847) fixe des exigences de cybersécurité pour les produits comportant des éléments numériques placés sur le marché de l’Union, dont les logiciels.",
      "whyWrong": {
        "c": "NIS2 vise des entités essentielles et importantes, pas les produits eux-mêmes.",
        "a": "DORA concerne le secteur financier et ses prestataires TIC.",
        "b": "ISO 22301 est une norme de continuité volontaire, non imposée par la loi."
      }
    },
    "cjn-q16": {
      "type": "single",
      "correct": "c",
      "explanation": "DORA vise la résilience opérationnelle numérique du secteur financier : entités financières et prestataires tiers de services TIC.",
      "whyWrong": {
        "d": "Le secteur de la santé relève d’autres textes, comme NIS2 ou le référentiel HDS.",
        "b": "L’automobile est encadrée par des réglementations spécifiques (UNECE R155 et R156).",
        "a": "Les administrations relèvent d’autres dispositifs que DORA."
      }
    },
    "cjn-q17": {
      "type": "single",
      "correct": "a",
      "explanation": "Le principe de responsabilité impose au responsable de traitement de mettre en œuvre des mesures et de pouvoir démontrer qu’il respecte le règlement : d’où l’importance de la documentation.",
      "whyWrong": {
        "b": "La minimisation limite les données collectées aux données nécessaires.",
        "d": "La limitation de la conservation fixe des durées de conservation.",
        "c": "L’exactitude exige des données à jour."
      }
    },
    "cjn-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Toute violation doit être documentée, même non notifiée. L’analyse qui conclut à l’absence de risque, avec sa date et son auteur, est la preuve qui permettra de défendre la décision.",
      "whyWrong": {
        "a": "Ne rien consigner est contraire à l’obligation de documenter toute violation.",
        "b": "Informer les clients ne remplace pas la documentation interne.",
        "d": "La décision de notifier ou non appartient au responsable de traitement."
      }
    },
    "cjn-q19": {
      "type": "single",
      "correct": "d",
      "explanation": "Un règlement est obligatoire dans tous ses éléments et directement applicable dans les États membres. Il peut néanmoins laisser aux États des marges (désignation d’autorités, sanctions) précisées par le droit national.",
      "whyWrong": {
        "c": "Un règlement contient des obligations précises.",
        "a": "Un règlement est adopté au niveau de l’Union, pas État par État.",
        "b": "Il ne rend inapplicable que le droit national qui le contredit."
      }
    },
    "cjn-q20": {
      "type": "single",
      "correct": "b",
      "explanation": "L’amende administrative est prononcée par l’autorité de contrôle (en France, la CNIL) après un contrôle ou une procédure. Les audits et revues internes aident à se conformer ; ils ne sanctionnent pas.",
      "whyWrong": {
        "d": "Un audit interne n’est pas une procédure de sanction.",
        "a": "Un guide est une recommandation, pas une procédure de contrôle.",
        "c": "Une revue de direction est un mécanisme de pilotage interne."
      }
    },
    "cjn-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "SecNumCloud est un référentiel de l’ANSSI sur lequel s’appuie une qualification. Il n’est pas imposé à tous : il peut l’être par un client, un appel d’offres ou une règle sectorielle.",
      "whyWrong": {
        "b": "Ce n’est pas un règlement européen mais un référentiel national.",
        "d": "Ce n’est pas une directive : aucune transposition n’est en jeu.",
        "c": "Ce n’est pas une norme ISO et il n’est pas obligatoire pour tous."
      }
    },
    "cjn-q22": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Règlements, directives et décisions sont des actes juridiques de l’Union. Une norme ISO est élaborée par un organisme de normalisation : elle est volontaire.",
      "whyWrong": {
        "a": "Une norme ISO n’est pas adoptée par les institutions de l’Union."
      }
    },
    "cjn-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Les autorités de contrôle (CNIL, autorités sectorielles) tiennent leurs pouvoirs des textes. L’ENISA n’a pas de pouvoir de sanction sur les entreprises et un organisme de certification délivre ou retire un certificat.",
      "whyWrong": {
        "c": "L’ENISA est une agence d’appui sans pouvoir de sanction.",
        "d": "Un organisme de certification n’inflige pas d’amende."
      }
    },
    "cjn-q24": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "La grille cherche l’objet, qui est tenu, l’obligation, le délai, les exceptions, la preuve et la sanction. Le coût d’une certification n’est pas un élément du texte.",
      "whyWrong": {
        "a": "Le coût d’une certification n’est pas une information contenue dans l’obligation."
      }
    },
    "cjn-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Les registres, procédures datées et rapports d’audit sont vérifiables. Un engagement oral ne laisse aucune trace exploitable.",
      "whyWrong": {
        "a": "Un engagement oral n’est pas vérifiable."
      }
    },
    "cjn-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Selon le texte, un manquement peut entraîner une sanction administrative, une action civile en réparation et des conséquences contractuelles. Il n’entraîne pas de radiation automatique ni de publication obligatoire des journaux.",
      "whyWrong": {
        "c": "Aucune radiation automatique n’est prévue pour ce motif.",
        "d": "Aucun texte ne prévoit la publication de tous les journaux de sécurité."
      }
    },
    "cjn-q27": {
      "type": "multi",
      "correct": [
        "b",
        "c"
      ],
      "explanation": "Les guides et lignes directrices sont du droit souple : sans force obligatoire propre, ils aident à interpréter les obligations. Un règlement et une loi sont des textes contraignants.",
      "whyWrong": {
        "a": "Un règlement est juridiquement contraignant.",
        "d": "Une loi de transposition est juridiquement contraignante."
      }
    },
    "cjn-q28": {
      "type": "truefalse",
      "correct": true,
      "explanation": "C’est la différence essentielle avec la directive : le règlement est obligatoire dans tous ses éléments et directement applicable."
    },
    "cjn-q29": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La certification prouve qu’un système de management respecte la norme. La conformité au RGPD, à NIS2 ou à DORA s’évalue exigence par exigence."
    },
    "cjn-q30": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le délai de 72 heures court dès la prise de connaissance, week-end compris : il faut une astreinte et une procédure prête."
    },
    "cjn-q31": {
      "type": "truefalse",
      "correct": false,
      "explanation": "L’ENISA est une agence d’appui et d’expertise. Les sanctions relèvent des autorités nationales de contrôle selon les textes applicables."
    },
    "cjn-q32": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Une recommandation n’oblige pas par elle-même. Un contrat peut cependant la rendre exigible entre les parties."
    },
    "cjn-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il faut distinguer texte adopté, publié et applicable : des dates d’application échelonnées ou des reports peuvent s’appliquer, comme pour l’AI Act ou NIS2."
    },
    "cjn-q34": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Se conformer, c’est respecter et pouvoir démontrer. Sans preuve documentée, la mesure est difficile à défendre face à un contrôle."
    },
    "cjn-q35": {
      "type": "short",
      "accepted": [
        "CNIL",
        "la CNIL",
        "cnil"
      ],
      "explanation": "La Commission nationale de l’informatique et des libertés (CNIL) conseille, contrôle et sanctionne en matière de données personnelles."
    },
    "cjn-q36": {
      "type": "short",
      "accepted": [
        "transposition",
        "la transposition"
      ],
      "explanation": "La transposition est l’acte par lequel un État adopte les mesures nationales nécessaires pour atteindre le résultat fixé par une directive."
    },
    "cjn-q37": {
      "type": "short",
      "accepted": [
        "responsabilité",
        "la responsabilité",
        "accountability"
      ],
      "explanation": "Le principe de responsabilité (accountability) impose de mettre en œuvre des mesures et de pouvoir démontrer le respect du règlement."
    },
    "cjn-q38": {
      "type": "short",
      "accepted": [
        "COFRAC",
        "le cofrac",
        "cofrac"
      ],
      "explanation": "Le Comité français d’accréditation (COFRAC) évalue la compétence des organismes d’évaluation de la conformité."
    },
    "cjn-q39": {
      "type": "open",
      "model": "Elle doit d’abord examiner le RGPD : elle traite des données de santé, catégorie particulière, probablement comme sous-traitant pour ses clients, avec des obligations de sécurité et de notification envers eux. Elle doit aussi vérifier le Cyber Resilience Act, car elle fabrique un produit logiciel placé sur le marché de l’Union, et le référentiel HDS pour l’hébergement de données de santé. Selon sa taille et son secteur, NIS2 peut la concerner une fois transposée en droit français, ce qui reste à vérifier. L’AI Act ne s’applique que si son logiciel intègre un système d’IA. Elle doit dater chaque vérification et s’appuyer sur les textes officiels.",
      "criteria": [
        "Le RGPD et la qualité de sous-traitant sont identifiés.",
        "Le Cyber Resilience Act et le référentiel HDS sont cités.",
        "La dépendance de NIS2 à la transposition est mentionnée.",
        "La vérification des dates et des textes officiels est recommandée."
      ],
      "explanation": "La liste de lecture dépend du rôle, du secteur, de la taille et du type de produit : on ne répond pas par un seul texte."
    },
    "cjn-q40": {
      "type": "open",
      "model": "La certification ISO/IEC 27001 atteste qu’un système de management de la sécurité respecte une norme sur un périmètre précis, après audit d’un tiers. Elle est un excellent socle, mais elle n’est pas une conformité légale : le RGPD impose des obligations propres (bases légales, droits des personnes, registre, analyse d’impact, notification des violations) que la norme ne couvre pas entièrement, et le périmètre certifié peut ne pas inclure tous les traitements de données. Elle peut cependant aider à démontrer des mesures de sécurité appropriées. Il faut donc une analyse d’écart exigence par exigence.",
      "criteria": [
        "La certification est présentée comme un socle utile mais non suffisant.",
        "Au moins une obligation propre au RGPD est citée.",
        "La question du périmètre est soulevée.",
        "Une analyse d’écart est recommandée."
      ],
      "explanation": "Une norme volontaire et une obligation légale ont des objets, des preuves et des conséquences différents."
    },
    "cjn-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "Un règlement vaut tel quel dans les États membres ; une directive fixe un but transposé en droit national.",
      "whyWrong": {
        "d": "Les deux actes sont contraignants.",
        "a": "Aucune règle de ce type n’existe.",
        "c": "Un règlement peut viser des entreprises."
      }
    },
    "cjn-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il faut des éléments vérifiables : politiques approuvées, journaux, comptes rendus et résultats de tests."
    }
  },
};
