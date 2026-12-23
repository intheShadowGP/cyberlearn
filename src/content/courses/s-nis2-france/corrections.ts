// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "s-nis2-france",
  questions: {
    "nis-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "NIS2 est la directive (UE) 2022/2555 : ses obligations sont créées par les lois nationales de transposition.",
      "whyWrong": {
        "a": "Un règlement s’applique sans loi nationale, ce qui n’est pas le cas de NIS2.",
        "d": "Une norme ISO est un document volontaire, pas un acte de l’Union.",
        "c": "Une recommandation n’a aucune force obligatoire, alors que NIS2 est un acte juridique."
      }
    },
    "nis-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Les États membres devaient transposer la directive avant le 17 octobre 2024.",
      "whyWrong": {
        "c": "Le 1er janvier 2020 est antérieur à l’adoption de la directive.",
        "b": "Le 12 septembre 2025 est la date d’application du Data Act.",
        "d": "Le 17 janvier 2025 est la date d’application de DORA."
      }
    },
    "nis-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "La directive s’applique en règle générale aux entités d’au moins taille moyenne dans les secteurs listés, avec quelques exceptions indépendantes de la taille.",
      "whyWrong": {
        "d": "Elle ne se limite pas aux très grandes entités.",
        "a": "Les micro-entreprises sont en principe hors champ, sauf cas particuliers.",
        "b": "Les entreprises privées sont aussi concernées, pas seulement les administrations."
      }
    },
    "nis-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "L’alerte précoce est due sans retard injustifié et dans les 24 heures après avoir pris connaissance de l’incident important.",
      "whyWrong": {
        "b": "72 heures est le délai de la notification d’incident.",
        "a": "Un mois est le délai du rapport final.",
        "c": "Un an est sans rapport avec les délais de la directive."
      }
    },
    "nis-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "L’article 20 impose aux organes de direction d’approuver ces mesures, d’en superviser la mise en œuvre et de répondre des manquements.",
      "whyWrong": {
        "a": "Le service informatique met en œuvre, mais la direction approuve et supervise.",
        "d": "Un prestataire de nettoyage n’a aucun rôle dans cette approbation.",
        "b": "Les clients ne décident pas des mesures internes de l’entité."
      }
    },
    "nis-q6": {
      "type": "single",
      "correct": "d",
      "explanation": "La classification dépend du secteur (annexes I et II) et de la taille. Elle entraîne un régime de supervision et des plafonds de sanction distincts.",
      "whyWrong": {
        "b": "Le logo n’a aucun lien avec la classification.",
        "c": "Le nombre de serveurs n’est pas le critère de la directive.",
        "a": "Le pays d’immatriculation ne détermine pas la catégorie."
      }
    },
    "nis-q7": {
      "type": "single",
      "correct": "a",
      "explanation": "Un fabricant d’un secteur de l’annexe II de taille au moins moyenne est une entité importante.",
      "whyWrong": {
        "c": "Les entités essentielles sont en règle générale les grandes entités de l’annexe I.",
        "b": "La taille et le secteur le placent dans le champ de la directive.",
        "d": "La notion d’opérateur d’importance vitale relève d’un autre régime français."
      }
    },
    "nis-q8": {
      "type": "single",
      "correct": "b",
      "explanation": "L’annexe I liste les secteurs hautement critiques (énergie, transports, santé, banque, infrastructures numériques, administration…).",
      "whyWrong": {
        "a": "Un secteur de l’annexe I est soumis aux obligations, pas exempté.",
        "c": "La directive crée des obligations administratives, pas un régime pénal.",
        "d": "La notification des incidents importants est une obligation centrale."
      }
    },
    "nis-q9": {
      "type": "single",
      "correct": "a",
      "explanation": "Les organes de direction approuvent les mesures, en supervisent la mise en œuvre et suivent des formations, et peuvent être tenus responsables.",
      "whyWrong": {
        "b": "Une délégation sans suivi ne remplit pas l’obligation de supervision.",
        "c": "Un simple contrat annuel ne démontre pas la supervision.",
        "d": "Attendre un incident est contraire à l’approche préventive."
      }
    },
    "nis-q10": {
      "type": "single",
      "correct": "d",
      "explanation": "Les mesures doivent être appropriées et proportionnées, fondées sur une approche tous risques et tenir compte de l’état de l’art, du coût et de la taille.",
      "whyWrong": {
        "b": "L’article ne désigne aucun produit particulier.",
        "c": "Les mesures sont techniques, opérationnelles et organisationnelles.",
        "a": "La cryptographie figure au contraire parmi les domaines à traiter."
      }
    },
    "nis-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "La chaîne d’approvisionnement est l’un des domaines listés, avec la gestion des incidents, la continuité, la cryptographie, le contrôle d’accès et l’authentification multifacteur.",
      "whyWrong": {
        "c": "Les logos de marque sont hors sujet.",
        "d": "La stratégie de prix n’est pas une mesure de cybersécurité.",
        "a": "L’organisation de fêtes n’est pas un domaine de l’article 21."
      }
    },
    "nis-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Le rapport final est dû au plus tard un mois après la notification d’incident ; un rapport de progression s’applique si l’incident perdure.",
      "whyWrong": {
        "a": "Une heure est un délai irréaliste, non prévu par la directive.",
        "d": "Le public ne déclenche pas cette obligation.",
        "b": "La notification initiale ne remplace pas le rapport final."
      }
    },
    "nis-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "Un incident important cause ou peut causer une perturbation opérationnelle grave, des pertes financières ou un dommage considérable à d’autres personnes.",
      "whyWrong": {
        "d": "Toute alerte n’est pas un incident important : il faut qualifier la gravité.",
        "b": "Les pannes de courant seules ne définissent pas la notion.",
        "a": "La médiatisation n’est pas un critère."
      }
    },
    "nis-q14": {
      "type": "single",
      "correct": "d",
      "explanation": "Les entités importantes sont supervisées ex post. Les entités essentielles font l’objet d’une supervision ex ante.",
      "whyWrong": {
        "c": "L’ex ante concerne les entités essentielles.",
        "a": "Les autorités ont bien des pouvoirs de supervision sur les entités importantes.",
        "b": "La supervision est exercée par les autorités, pas par les clients."
      }
    },
    "nis-q15": {
      "type": "single",
      "correct": "b",
      "explanation": "Pour les entités essentielles, les États doivent prévoir un plafond d’au moins 10 millions d’euros ou 2 % du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu.",
      "whyWrong": {
        "d": "Ce plafond concerne les entités importantes.",
        "a": "Un plafond de mille euros serait sans effet dissuasif.",
        "c": "Des plafonds minimaux sont bien fixés par la directive."
      }
    },
    "nis-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Le statut change avec la procédure parlementaire. On vérifie le texte publié et on date chaque conclusion.",
      "whyWrong": {
        "d": "La date d’octobre 2024 est la date limite de transposition, pas l’application en France.",
        "b": "Dire qu’elle ne s’appliquera jamais est une affirmation sans fondement.",
        "c": "Citer des sanctions sans texte publié est une affirmation non fondée."
      }
    },
    "nis-q17": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans loi de transposition, la directive n’impose pas d’obligation directe aux organisations, mais l’État s’expose à des recours et il est utile d’anticiper.",
      "whyWrong": {
        "a": "Le règlement seul s’applique directement.",
        "c": "Une directive non transposée n’est pas abrogée.",
        "b": "Les clients et partenaires peuvent déjà en demander les exigences."
      }
    },
    "nis-q18": {
      "type": "single",
      "correct": "c",
      "explanation": "Les notifications ont des canaux, des contenus et des délais distincts. Un tableau de décision permet de les traiter en parallèle.",
      "whyWrong": {
        "b": "La notification NIS2 ne remplace pas la notification RGPD.",
        "d": "La notification RGPD ne remplace pas la notification NIS2.",
        "a": "Attendre la fin de l’enquête dépasse les délais prévus."
      }
    },
    "nis-q19": {
      "type": "single",
      "correct": "b",
      "explanation": "La certification aide, mais l’article 21 doit être contrôlé domaine par domaine, notamment la chaîne d’approvisionnement, la gouvernance et la notification.",
      "whyWrong": {
        "c": "Un certificat ne vaut jamais conformité automatique à un texte légal.",
        "d": "Un logo n’est pas une preuve.",
        "a": "L’ancienneté n’est pas un critère de conformité."
      }
    },
    "nis-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "La chimie relève de l’annexe II, mais la taille est inférieure au seuil des entités moyennes : en principe hors champ, sauf cas d’inclusion prévu.",
      "whyWrong": {
        "c": "La taille est un critère de la directive pour la plupart des entités.",
        "d": "La cotation en bourse n’est pas un critère.",
        "b": "La chimie figure bien à l’annexe II."
      }
    },
    "nis-q21": {
      "type": "single",
      "correct": "b",
      "explanation": "Comptes rendus, validation datée, tableaux de bord et attestations de formation prouvent que la direction approuve et supervise.",
      "whyWrong": {
        "c": "Les congés de l’équipe ne prouvent pas la gouvernance.",
        "d": "Le menu de la cantine n’a aucun lien avec le sujet.",
        "a": "Des photographies de bureaux ne prouvent aucune supervision."
      }
    },
    "nis-q22": {
      "type": "single",
      "correct": "d",
      "explanation": "Les plafonds sont des minimums que les États doivent prévoir. Le montant effectif résulte de la loi nationale, des circonstances et de l’appréciation de l’autorité.",
      "whyWrong": {
        "c": "Le dirigeant ne fixe pas la sanction qui le concerne.",
        "b": "La directive vise les entités établies ou actives dans l’Union.",
        "a": "Une entité ne détermine pas elle-même le plafond qui lui est applicable."
      }
    },
    "nis-q23": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Gestion des incidents, continuité et cryptographie font partie de la liste. La conception d’un site vitrine n’en fait pas partie.",
      "whyWrong": {
        "d": "La conception d’un site vitrine n’est pas un domaine de l’article 21."
      }
    },
    "nis-q24": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Alerte précoce, notification d’incident et rapport final sont prévus. Un communiqué commercial n’est pas une étape de notification.",
      "whyWrong": {
        "d": "Aucun communiqué commercial n’est prévu par la directive."
      }
    },
    "nis-q25": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Énergie, santé et infrastructures numériques relèvent de l’annexe I. La fabrication relève de l’annexe II pour certains produits, et non les jouets.",
      "whyWrong": {
        "c": "La fabrication de jouets n’est pas un secteur de l’annexe I."
      }
    },
    "nis-q26": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "Approuver, superviser et se former sont attendus. Cacher un incident contrevient à l’obligation de notification.",
      "whyWrong": {
        "d": "Cacher un incident est contraire à l’obligation de notification."
      }
    },
    "nis-q27": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Anticiper par la cartographie et l’analyse d’écart est utile. Ignorer le sujet ou supprimer des preuves est contre-productif.",
      "whyWrong": {
        "c": "Ignorer le sujet expose à une mise en conformité précipitée.",
        "d": "Supprimer des preuves affaiblit la capacité à démontrer la conformité."
      }
    },
    "nis-q28": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est une directive : les obligations sont créées par les lois de transposition des États membres."
    },
    "nis-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’alerte précoce est due dans les 24 heures après avoir pris connaissance de l’incident important."
    },
    "nis-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les premières sont supervisées ex ante, les secondes ex post, avec des plafonds de sanction différents."
    },
    "nis-q31": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’article 20 prévoit l’approbation, la supervision et la responsabilité des organes de direction."
    },
    "nis-q32": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle couvre une grande partie des domaines, mais chaque domaine doit être vérifié, notamment la chaîne d’approvisionnement et la notification."
    },
    "nis-q33": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Aucune promulgation n’a pu être confirmée à cette date : il faut vérifier l’état de la procédure sur Légifrance."
    },
    "nis-q34": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Les destinataires, contenus et délais diffèrent : un tableau de décision évite les oublis."
    },
    "nis-q35": {
      "type": "short",
      "accepted": [
        "CSIRT",
        "csirt",
        "le csirt"
      ],
      "explanation": "Le CSIRT reçoit les notifications, apporte une assistance et diffuse des alertes."
    },
    "nis-q36": {
      "type": "short",
      "accepted": [
        "72",
        "72 heures",
        "soixante-douze"
      ],
      "explanation": "La notification d’incident est due dans les 72 heures après la prise de connaissance, après l’alerte précoce de 24 heures."
    },
    "nis-q37": {
      "type": "short",
      "accepted": [
        "MFA",
        "mfa"
      ],
      "explanation": "L’article 21 cite l’authentification multifacteur (MFA) et les communications sécurisées."
    },
    "nis-q38": {
      "type": "short",
      "accepted": [
        "essentielles",
        "essentielle",
        "entités essentielles",
        "entité essentielle"
      ],
      "explanation": "En règle générale, les grandes entités des secteurs de l’annexe I sont des entités essentielles."
    },
    "nis-q39": {
      "type": "open",
      "model": "Je qualifie chaque filiale par secteur et par taille. Le fabricant de dispositifs médicaux relève de la fabrication (annexe II) et de la taille moyenne ou grande : entité importante. La société de maintenance informatique pour entreprises relève de la gestion de services TIC (annexe I) et de taille moyenne : probablement entité importante, voire essentielle selon la taille et le texte national. L’éditeur de 30 salariés est sous les seuils : en principe hors champ, sauf cas particulier. Je rédige une note datée, avec la réserve que la classification dépend de la loi française de transposition, dont l’état doit être vérifié.",
      "criteria": [
        "Chaque filiale est qualifiée par secteur et par taille.",
        "Les annexes I et II sont correctement utilisées.",
        "La réserve sur la loi nationale est exprimée.",
        "La note est datée et à revoir."
      ],
      "explanation": "La qualification est filiale par filiale, avec une réserve sur le texte national."
    },
    "nis-q40": {
      "type": "open",
      "model": "Je note l’heure de prise de connaissance. Je qualifie l’incident : s’il est important, j’adresse l’alerte précoce NIS2 dans les 24 heures, la notification d’incident dans les 72 heures et le rapport final dans le mois suivant. Comme des données personnelles sont concernées, j’évalue en parallèle la notification RGPD à l’autorité de protection des données dans les 72 heures, et l’information des personnes si le risque est élevé. Je vérifie les obligations sectorielles. Avant l’incident, il faut une astreinte, des modèles, une chaîne d’escalade et un tableau de décision qui distingue les canaux.",
      "criteria": [
        "Les délais de 24 heures, 72 heures et un mois sont cités.",
        "La notification RGPD est distinguée de la notification NIS2.",
        "L’astreinte et la chaîne d’escalade sont mentionnées.",
        "Un tableau de décision ou des modèles sont recommandés."
      ],
      "explanation": "Plusieurs notifications peuvent s’appliquer : il faut les distinguer et les préparer à l’avance."
    },
    "nis-q41": {
      "type": "single",
      "correct": "c",
      "explanation": "La directive prévoit une alerte sous 24 heures, une notification sous 72 heures puis un rapport sous un mois.",
      "whyWrong": {
        "b": "Le rapport final vient bien plus tard.",
        "d": "Ce délai dépasserait largement la règle.",
        "a": "Un incident important se signale quand même."
      }
    },
    "nis-q42": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La directive demande à la direction d’approuver les mesures, de superviser leur mise en œuvre et de se former."
    }
  },
};
