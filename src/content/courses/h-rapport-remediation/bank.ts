import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "h-rep-q1",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "À qui s’adresse d’abord la synthèse d’un rapport ?",
    "o": [
      "Aux décideurs qui arbitrent les priorités",
      "Au développeur qui écrira lui-même le correctif",
      "Aux outils de balayage automatique",
      "Aux clients finaux du site testé"
    ],
    "e": "Elle explique le risque et les décisions attendues sans entrer dans la technique.",
    "w": {
      "1": "Le détail technique est fait pour lui.",
      "2": "Un outil ne décide rien.",
      "3": "Le rapport est confidentiel et interne."
    }
  },
  {
    "id": "h-rep-q2",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "L’absence de constat sur un système exclu du périmètre prouve qu’il est sûr.",
    "v": false,
    "e": "Il n’a pas été examiné : le rapport doit le dire clairement pour éviter une fausse assurance."
  },
  {
    "id": "h-rep-q3",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "Que doit préciser la partie périmètre et méthode ? (plusieurs réponses)",
    "o": [
      "Les systèmes testés",
      "Les dates de l’intervention",
      "Les limites rencontrées",
      "Le salaire du testeur",
      "La météo pendant le test"
    ],
    "k": 3,
    "e": "Ces éléments disent ce que valent les résultats et jusqu’où ils vont.",
    "w": {
      "3": "Information sans rapport avec la portée des résultats.",
      "4": "Aucune utilité pour le lecteur."
    }
  },
  {
    "id": "h-rep-q4",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "Que mettre dans les annexes ?",
    "o": [
      "Les détails volumineux et les actions à annuler",
      "La conclusion principale destinée à la direction",
      "Les seules failles critiques trouvées",
      "Le contrat de travail des testeurs"
    ],
    "e": "Le corps reste lisible ; les éléments de référence sont disponibles à part.",
    "w": {
      "1": "Elle doit figurer au début.",
      "2": "Les constats critiques sont mis en avant.",
      "3": "Ce document n’a rien à y faire."
    }
  },
  {
    "id": "h-rep-q5",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "Qu’est-ce qui autorise un test d’intrusion ?",
    "o": [
      "Un accord écrit du propriétaire",
      "La curiosité sincère du testeur envers le site",
      "Le fait que le site soit public",
      "Un score CVSS élevé"
    ],
    "e": "Sans autorisation écrite et périmètre défini, le test est illégal.",
    "w": {
      "1": "Elle ne donne aucun droit.",
      "2": "Public ne veut pas dire testable.",
      "3": "Un score décrit une faille, pas un droit."
    }
  },
  {
    "id": "h-rep-q6",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-finding"
    ],
    "p": "Qu’est-ce qui rend un constat vérifiable ?",
    "o": [
      "Des étapes de reproduction et une preuve",
      "Un long rappel théorique sur la faille",
      "Le nom de l’outil employé seul",
      "Une note de gravité maximale"
    ],
    "e": "Une autre personne peut refaire la manipulation et observer le même résultat.",
    "w": {
      "1": "La théorie ne montre pas que le site est touché.",
      "2": "Un outil peut se tromper.",
      "3": "La note n’apporte aucune preuve."
    }
  },
  {
    "id": "h-rep-q7",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Une capture montre le mot de passe d’un vrai utilisateur. Que faire ?",
    "o": [
      "La masquer et signaler l’exposition",
      "La publier telle quelle pour convaincre la direction",
      "L’utiliser pour d’autres essais",
      "L’envoyer par courriel à l’équipe"
    ],
    "e": "La preuve montre la faille sans reproduire la donnée ; le compte concerné doit être protégé.",
    "w": {
      "1": "Cela aggraverait la fuite.",
      "2": "Hors périmètre et intrusif.",
      "3": "Le secret se répandrait davantage."
    }
  },
  {
    "id": "h-rep-q8",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Quels éléments figurent dans un constat complet ? (plusieurs réponses)",
    "o": [
      "L’emplacement",
      "L’impact",
      "La correction proposée",
      "La biographie du testeur",
      "Le prix des outils"
    ],
    "k": 3,
    "e": "Où, quoi en résulte et comment corriger rendent le constat actionnable.",
    "w": {
      "3": "N’aide pas à corriger.",
      "4": "Sans effet sur le traitement."
    }
  },
  {
    "id": "h-rep-q9",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Il suffit de coller la sortie d’un scanner pour établir un constat.",
    "v": false,
    "e": "La sortie peut être un faux positif : on vérifie et on explique l’impact réel."
  },
  {
    "id": "h-rep-q10",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Combien de données extraire pour démontrer un accès indu à une base ?",
    "o": [
      "Le minimum qui prouve l’accès",
      "La totalité de la base avec toutes ses tables",
      "Tous les mots de passe",
      "Les dossiers des dirigeants"
    ],
    "e": "Démontrer ne demande pas de copier : on limite l’exposition des personnes.",
    "w": {
      "1": "On créerait une fuite.",
      "2": "Collecte disproportionnée et dangereuse.",
      "3": "Aucune raison de cibler des personnes."
    }
  },
  {
    "id": "h-rep-q11",
    "t": "short",
    "d": 2,
    "s": [
      "h-rep-finding"
    ],
    "p": "Comment appelle-t-on un résultat d’outil signalant une faille qui n’existe pas ? (deux mots)",
    "a": [
      "faux positif",
      "un faux positif"
    ],
    "e": "Le faux positif doit être écarté par une vérification manuelle avant le rapport."
  },
  {
    "id": "h-rep-q12",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "Que mesure le score de base CVSS ?",
    "o": [
      "Les propriétés intrinsèques de la faille",
      "Le chiffre d’affaires que la faille menace",
      "Le temps passé par le testeur",
      "La compétence de l’équipe"
    ],
    "e": "Il ignore le contexte particulier de l’organisation, qu’il faut ajouter.",
    "w": {
      "1": "Le score ne connaît pas vos finances.",
      "2": "La durée n’entre pas dans le calcul.",
      "3": "Il ne juge personne."
    }
  },
  {
    "id": "h-rep-q13",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-severity"
    ],
    "p": "Deux faiblesses modérées peuvent ensemble permettre un accès complet.",
    "v": true,
    "e": "L’enchaînement doit être décrit, car les noter séparément sous-estime le risque."
  },
  {
    "id": "h-rep-q14",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-severity"
    ],
    "p": "Deux failles ont le même score ; l’une est sur une page publique avec des données de santé, l’autre sur un outil interne sans donnée. Que faire ?",
    "o": [
      "Prioriser la première et dire pourquoi",
      "Les traiter dans l’ordre de découverte",
      "Traiter l’interne car elle est cachée",
      "Attendre que le score change"
    ],
    "e": "Exposition et sensibilité des données augmentent l’impact réel. Écrivez cette raison à côté de la note.",
    "w": {
      "1": "La date de découverte ne mesure aucun risque.",
      "2": "Être caché ne la rend pas plus grave.",
      "3": "Le score de base ne bougera pas."
    }
  },
  {
    "id": "h-rep-q15",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-severity"
    ],
    "p": "Pendant le test, vous trouvez des traces d’un intrus réel. Que faire ?",
    "o": [
      "Prévenir aussitôt le contact convenu",
      "L’ajouter discrètement à la fin du rapport",
      "Poursuivre l’intrus vous-même",
      "Effacer les traces par prudence"
    ],
    "e": "L’organisation doit pouvoir réagir et préserver les preuves sans délai.",
    "w": {
      "1": "L’intrusion continuerait pendant des jours.",
      "2": "C’est hors mandat et risqué.",
      "3": "On détruirait les preuves."
    }
  },
  {
    "id": "h-rep-q16",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "Sur quelle échelle s’exprime un score CVSS ?",
    "o": [
      "De 0 à 10",
      "De 1 à 5",
      "De 0 à 100",
      "De A à F"
    ],
    "e": "Le score va de 0 à 10, avec des niveaux qualitatifs associés.",
    "w": {
      "1": "Cette échelle à cinq crans sert à d’autres grilles.",
      "2": "L’échelle est dix fois plus courte.",
      "3": "CVSS n’utilise pas de lettres."
    }
  },
  {
    "id": "h-rep-q17",
    "t": "short",
    "d": 1,
    "s": [
      "h-rep-severity"
    ],
    "p": "Quel sigle désigne le système de notation des vulnérabilités maintenu par FIRST ?",
    "a": [
      "CVSS"
    ],
    "e": "CVSS, Common Vulnerability Scoring System, fournit un langage commun de gravité."
  },
  {
    "id": "h-rep-q18",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-fix"
    ],
    "p": "Quelle recommandation est exploitable ?",
    "o": [
      "Vérifier côté serveur le propriétaire de la facture",
      "Renforcer globalement et durablement la sécurité du site",
      "Faire plus attention à l’avenir",
      "Acheter un produit de protection"
    ],
    "e": "Elle dit quoi changer, où, et peut être vérifiée. Un développeur doit pouvoir agir sans rappeler le testeur.",
    "w": {
      "1": "Personne ne sait quoi faire.",
      "2": "Aucune action vérifiable.",
      "3": "Cela ne traite pas la cause."
    }
  },
  {
    "id": "h-rep-q19",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "La même faille d’autorisation apparaît sur dix pages. Que recommander ?",
    "o": [
      "Un contrôle commun traitant la cause",
      "Dix correctifs sans aucun lien entre eux",
      "La suppression des dix pages",
      "Masquer les liens dans le menu"
    ],
    "e": "Un mécanisme central évite que la onzième page reproduise l’erreur.",
    "w": {
      "1": "La cause resterait et reviendrait.",
      "2": "Le service serait perdu.",
      "3": "L’adresse reste accessible."
    }
  },
  {
    "id": "h-rep-q20",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "La correction complète prendra un an. Que proposer ?",
    "o": [
      "Une mesure compensatoire dès maintenant",
      "Ne rien changer pendant toute cette année",
      "Retirer le constat du rapport",
      "Baisser le score pour patienter"
    ],
    "e": "Elle réduit le risque en attendant : restriction d’accès, filtrage, surveillance.",
    "w": {
      "1": "Le risque resterait entier.",
      "2": "Le problème ne disparaît pas.",
      "3": "Le score décrit la faille, pas le calendrier."
    }
  },
  {
    "id": "h-rep-q21",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-fix"
    ],
    "p": "Une bonne recommandation indique comment vérifier qu’elle a été appliquée.",
    "v": true,
    "e": "La vérification permet le contre-test et évite les corrections de façade. Elle donne aussi un critère pour clore le ticket."
  },
  {
    "id": "h-rep-q22",
    "t": "short",
    "d": 2,
    "s": [
      "h-rep-fix"
    ],
    "p": "Comment appelle-t-on la raison profonde d’une faille ? (deux mots)",
    "a": [
      "cause racine",
      "la cause racine"
    ],
    "e": "Corriger la cause racine évite la réapparition du même défaut ailleurs."
  },
  {
    "id": "h-rep-q23",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-follow"
    ],
    "p": "Qu’est-ce qu’un contre-test ?",
    "o": [
      "Une vérification après correction",
      "Un second rapport identique au premier",
      "Une attaque contre le testeur",
      "Un test sans autorisation"
    ],
    "e": "On rejoue les étapes et des variantes pour confirmer que la faille a disparu. Il conditionne la clôture du constat.",
    "w": {
      "1": "Il ne vérifierait rien.",
      "2": "Personne ne vise le testeur pendant un contre-test.",
      "3": "Il reste soumis à autorisation."
    }
  },
  {
    "id": "h-rep-q24",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "Un ticket marqué « terminé » prouve que la faille est corrigée.",
    "v": false,
    "e": "Le correctif peut être incomplet ou non déployé : seul le contre-test le montre."
  },
  {
    "id": "h-rep-q25",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "Que faut-il pour accepter un risque proprement ?",
    "o": [
      "Un responsable, une raison et une date de réexamen",
      "Un simple accord oral conclu entre deux développeurs",
      "La suppression du constat du rapport",
      "Un silence de quelques semaines"
    ],
    "e": "L’acceptation est une décision tracée, prise au bon niveau et limitée dans le temps.",
    "w": {
      "1": "Rien ne serait tracé ni assumé.",
      "2": "On cacherait le risque.",
      "3": "Ne rien dire n’est pas décider."
    }
  },
  {
    "id": "h-rep-q26",
    "t": "multi",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "Que doit porter chaque constat dans le suivi ? (plusieurs réponses)",
    "o": [
      "Un responsable",
      "Une échéance",
      "Un état d’avancement",
      "La durée des essais",
      "Un slogan commercial"
    ],
    "k": 3,
    "e": "Sans responsable ni date, un constat n’avance pas. Le tableau de suivi devient alors lisible par tous.",
    "w": {
      "3": "Elle n’aide pas à suivre la correction.",
      "4": "N’aide à rien suivre."
    }
  },
  {
    "id": "h-rep-q27",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-follow"
    ],
    "p": "Le contre-test ne reproduit plus l’attaque exacte, mais une variante passe encore. Conclusion ?",
    "o": [
      "La faille reste ouverte",
      "La faille est entièrement corrigée",
      "Le rapport initial était faux",
      "Le score doit passer à zéro"
    ],
    "e": "La correction visait l’exemple et non la cause : le constat reste ouvert avec la variante.",
    "w": {
      "1": "La variante prouve le contraire.",
      "2": "Il était juste, la correction est incomplète.",
      "3": "Le risque existe encore."
    }
  },
  {
    "id": "h-rep-q28",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "Que faire des comptes de test créés pendant la mission ?",
    "o": [
      "Les lister et confirmer leur suppression",
      "Les conserver actifs pour la prochaine fois",
      "Les donner à un autre client",
      "Les oublier dans l’application"
    ],
    "e": "Tout ajout du test est une porte potentielle qu’il faut refermer.",
    "w": {
      "1": "Ils deviendraient des comptes orphelins.",
      "2": "Cela n’a aucun sens et serait grave.",
      "3": "C’est précisément l’erreur à éviter."
    }
  },
  {
    "id": "h-rep-q29",
    "t": "open",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-severity"
    ],
    "p": "Rédigez la structure d’un constat pour une page qui affiche les données d’un autre utilisateur, et justifiez la priorité.",
    "m": "Titre clair, emplacement, étapes avec deux comptes de test, résultat observé, preuve masquée, impact sur la confidentialité, correction côté serveur, vérification ; priorité haute car les données sont personnelles et l’exploitation simple.",
    "c": [
      "Étapes reproductibles et preuve protégée",
      "Impact et priorité justifiés par le contexte",
      "Correction vérifiable"
    ],
    "e": "Le lecteur doit pouvoir reproduire, comprendre l’enjeu et corriger."
  },
  {
    "id": "h-rep-q30",
    "t": "open",
    "d": 3,
    "s": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "p": "La direction refuse de corriger une faille importante faute de budget. Comment réagissez-vous ?",
    "m": "Expliquer l’impact en termes métier, proposer des mesures compensatoires et un plan par étapes, demander une acceptation écrite par la personne habilitée avec une date de réexamen, sans dramatiser ni masquer le constat.",
    "c": [
      "Présente le risque en termes compréhensibles",
      "Propose une mesure intermédiaire",
      "Obtient une acceptation tracée et datée"
    ],
    "e": "La décision appartient à l’organisation, mais elle doit être éclairée et tracée."
  },
  {
    "id": "h-rep-q31",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure",
      "h-rep-finding"
    ],
    "p": "Pourquoi protéger le rapport lui-même ?",
    "o": [
      "Il décrit comment exploiter les failles",
      "Il contient le code source complet du site",
      "Il remplace les sauvegardes",
      "Il chiffre les serveurs"
    ],
    "e": "Entre de mauvaises mains, c’est un mode d’emploi : on limite la diffusion et on chiffre les échanges.",
    "w": {
      "1": "Il n’en a pas besoin pour être sensible.",
      "2": "Un rapport ne sauvegarde rien.",
      "3": "Un document n’agit pas sur les serveurs."
    }
  },
  {
    "id": "h-rep-q32",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-severity",
      "h-rep-follow"
    ],
    "p": "Les délais de correction devraient être fixés avec l’organisation selon la priorité.",
    "v": true,
    "e": "Des délais décidés ensemble sont réalistes et assumés par ceux qui corrigent."
  },
  {
    "id": "h-rep-q33",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-fix",
      "h-rep-structure"
    ],
    "p": "Recommander « renforcer la sécurité » suffit si la faille est bien décrite.",
    "v": false,
    "e": "La recommandation doit dire quoi changer et comment le vérifier."
  },
  {
    "id": "h-rep-q34",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "p": "Quel titre de constat est le plus utile ?",
    "o": [
      "Un client peut lire la facture d’un autre",
      "Problème numéro sept de la liste des constats",
      "Vulnérabilité détectée",
      "Sécurité à revoir"
    ],
    "e": "Le titre dit en une phrase ce qui est possible et pour qui. La direction doit comprendre rien qu’en le lisant.",
    "w": {
      "1": "Il n’apprend rien au lecteur.",
      "2": "Tout constat pourrait le porter.",
      "3": "Trop vague pour agir."
    }
  },
  {
    "id": "h-rep-q35",
    "t": "single",
    "d": 1,
    "s": [
      "h-rep-structure"
    ],
    "p": "À quoi sert d’envoyer un brouillon à l’équipe technique ?",
    "o": [
      "Corriger les erreurs avant la version finale",
      "Faire retirer du rapport les constats trop gênants",
      "Éviter d’organiser une restitution",
      "Obtenir une autorisation de test"
    ],
    "e": "L’équipe signale un contexte mal compris ; le testeur reste responsable de ses conclusions.",
    "w": {
      "1": "Un constat vérifié ne se retire pas par confort.",
      "2": "La réunion reste utile après le brouillon.",
      "3": "L’autorisation précède le test."
    }
  },
  {
    "id": "h-rep-q36",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-finding",
      "h-rep-structure"
    ],
    "p": "Quelle formulation convient à un constat ?",
    "o": [
      "La vérification d’autorisation est absente",
      "Le développeur a mal fait son travail",
      "L’équipe ne comprend rien au sujet",
      "Cette erreur est impardonnable"
    ],
    "e": "Un constat décrit un système et un comportement, sans juger les personnes.",
    "w": {
      "1": "Viser une personne bloque la correction.",
      "2": "Un jugement global n’indique aucune action.",
      "3": "L’émotion remplace les faits."
    }
  },
  {
    "id": "h-rep-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "h-rep-structure"
    ],
    "p": "Mentionner les protections qui ont résisté est inutile dans un rapport.",
    "v": false,
    "e": "Cela situe le risque et évite de défaire une mesure qui fonctionne."
  },
  {
    "id": "h-rep-q38",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-structure",
      "h-rep-severity"
    ],
    "p": "Comment terminer utilement une restitution ?",
    "o": [
      "Par des suites datées et attribuées",
      "Par une démonstration encore plus spectaculaire",
      "Par la lecture de toutes les annexes",
      "Par un silence sur les priorités"
    ],
    "e": "La réunion doit produire des décisions que l’on pourra suivre.",
    "w": {
      "1": "Le spectacle n’entraîne aucune correction.",
      "2": "Les annexes se consultent, elles ne se lisent pas.",
      "3": "Sans priorités, rien n’avance."
    }
  },
  {
    "id": "h-rep-q39",
    "t": "single",
    "d": 3,
    "s": [
      "h-rep-severity",
      "h-rep-fix"
    ],
    "p": "Une faille critique est confirmée et le correctif demandera deux semaines. Que proposer à la restitution ?",
    "o": [
      "Fermer la fonction touchée en attendant",
      "Attendre simplement le prochain audit annuel",
      "Supprimer tout le site web",
      "Taire la faille jusqu’au correctif"
    ],
    "e": "La mesure immédiate réduit l’exposition pendant que la correction de fond est développée.",
    "w": {
      "1": "Les données resteraient exposées longtemps.",
      "2": "La réaction serait sans proportion.",
      "3": "Les décideurs doivent être informés."
    }
  },
  {
    "id": "h-rep-q40",
    "t": "truefalse",
    "d": 1,
    "s": [
      "h-rep-finding"
    ],
    "p": "Une preuve datée aide à comprendre quand le comportement a été observé.",
    "v": true,
    "e": "Le système change : la date permet de rattacher la preuve à une version."
  },
  {
    "id": "h-rep-q41",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-follow"
    ],
    "p": "Quand réexaminer un risque accepté ?",
    "o": [
      "À la date prévue ou si le contexte change",
      "Jamais, car la décision prise est définitive",
      "Seulement après une fuite de données",
      "Quand le testeur change d’employeur"
    ],
    "e": "Exposition, menace ou usage évoluent et peuvent rendre l’acceptation intenable.",
    "w": {
      "1": "Une acceptation est limitée dans le temps.",
      "2": "Ce serait trop tard pour agir.",
      "3": "La carrière du testeur ne change pas le risque."
    }
  },
  {
    "id": "h-rep-q42",
    "t": "single",
    "d": 2,
    "s": [
      "h-rep-fix",
      "h-rep-follow"
    ],
    "p": "Comment savoir si les remédiations progressent sur plusieurs missions ?",
    "o": [
      "Suivre les constats qui reviennent",
      "Compter les pages des rapports",
      "Comparer les polices employées",
      "Mesurer la durée des réunions"
    ],
    "e": "Un défaut récurrent montre qu’on corrige des cas et non leur cause.",
    "w": {
      "1": "L’épaisseur ne dit rien des corrections.",
      "2": "La présentation n’est pas un résultat.",
      "3": "Le temps de réunion ne mesure rien ici."
    }
  }
];
