import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "o-life-q1",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "Que désigne le cycle « joiner, mover, leaver » ?",
    "o": [
      "Arrivée, changement de poste et départ",
      "Installation, mise à jour et retrait d’un logiciel",
      "Sauvegarde, restauration et archivage",
      "Détection, réponse et reprise d’incident"
    ],
    "e": "Ces trois événements de la vie d’une personne doivent chacun déclencher une action sur ses accès.",
    "w": {
      "1": "C’est le cycle de vie d’un logiciel.",
      "2": "Cela concerne les données.",
      "3": "Cela concerne la gestion des incidents."
    }
  },
  {
    "id": "o-life-q2",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Quelle étape provoque le plus souvent l’accumulation de droits ?",
    "o": [
      "La mutation vers un autre poste",
      "La première connexion d’un arrivant",
      "Le renouvellement d’un mot de passe",
      "La pose d’un congé annuel"
    ],
    "e": "On ajoute les droits nécessaires au nouveau poste sans toujours retirer ceux de l’ancien.",
    "w": {
      "1": "Elle part en principe d’un compte neuf.",
      "2": "Elle ne change pas les droits.",
      "3": "Elle n’ajoute aucun privilège."
    }
  },
  {
    "id": "o-life-q3",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "Quelle est la première action sur le compte au moment d’un départ ?",
    "o": [
      "Le désactiver et fermer les sessions",
      "Le supprimer avec toutes ses données",
      "Le donner au remplaçant",
      "Attendre la revue trimestrielle"
    ],
    "e": "La désactivation coupe l’accès immédiatement tout en préservant données et traces.",
    "w": {
      "1": "On risque de détruire des éléments utiles.",
      "2": "L’attribution des actions serait perdue.",
      "3": "L’accès resterait ouvert des semaines."
    }
  },
  {
    "id": "o-life-q4",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Désactiver le compte d’annuaire garantit la fin immédiate de tous les accès.",
    "v": false,
    "e": "Sessions ouvertes, jetons d’application et comptes locaux de services en ligne peuvent continuer à fonctionner."
  },
  {
    "id": "o-life-q5",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Que traiter au départ d’un administrateur, outre son compte ? (plusieurs réponses)",
    "o": [
      "Ses clés et jetons d’accès",
      "Les secrets partagés qu’il connaissait",
      "Les tâches planifiées à son nom",
      "Ses courriels déjà lus et archivés",
      "L’historique de la météo"
    ],
    "k": 3,
    "e": "Clés, secrets connus et tâches restent actifs ou nécessaires après la désactivation du compte.",
    "w": {
      "3": "Ils n’ouvrent aucun accès à couper.",
      "4": "Sans rapport avec le départ d’une personne."
    }
  },
  {
    "id": "o-life-q6",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "D’où doit venir le déclenchement des actions d’arrivée et de départ ?",
    "o": [
      "D’une source de vérité comme les RH",
      "D’un simple souvenir de l’équipe technique en place",
      "D’une plainte du nouvel arrivant",
      "D’un audit annuel uniquement"
    ],
    "e": "Relier l’événement métier à l’action technique évite oublis et retards.",
    "w": {
      "1": "Ce n’est ni fiable ni traçable.",
      "2": "Le départ ne génère aucune plainte utile.",
      "3": "Le délai serait beaucoup trop long."
    }
  },
  {
    "id": "o-life-q7",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "Les prestataires doivent aussi avoir une date de fin d’accès.",
    "v": true,
    "e": "Sans date liée au contrat, leurs comptes persistent souvent bien après la mission."
  },
  {
    "id": "o-life-q8",
    "t": "short",
    "d": 2,
    "s": [
      "o-life-jml"
    ],
    "p": "Quel sigle de trois lettres désigne le cycle arrivée, mutation, départ ?",
    "a": [
      "JML"
    ],
    "e": "JML reprend les initiales de joiner, mover et leaver. C’est le vocabulaire habituel des projets de gestion des identités."
  },
  {
    "id": "o-life-q9",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "Que signifie le moindre privilège ?",
    "o": [
      "Accorder seulement ce que la tâche exige",
      "Refuser systématiquement tout accès aux nouveaux arrivants",
      "Donner les mêmes droits à tous",
      "Réserver l’informatique aux chefs"
    ],
    "e": "Le droit est limité au besoin, en périmètre et en durée. Il s’applique aux personnes comme aux comptes techniques.",
    "w": {
      "1": "Personne ne pourrait travailler.",
      "2": "Les besoins diffèrent selon les fonctions.",
      "3": "La hiérarchie ne définit pas le besoin technique."
    }
  },
  {
    "id": "o-life-q10",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "Dans le modèle RBAC, à quoi rattache-t-on les permissions ?",
    "o": [
      "À des rôles",
      "À des adresses IP",
      "À des mots de passe",
      "À des fuseaux horaires"
    ],
    "e": "Les personnes reçoivent des rôles, qui portent les permissions. Changer de rôle change alors les droits d’un seul geste.",
    "w": {
      "1": "Le filtrage réseau est autre chose.",
      "2": "Un mot de passe authentifie, il n’autorise pas.",
      "3": "Le fuseau horaire ne détermine aucune permission dans ce modèle."
    }
  },
  {
    "id": "o-life-q11",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Pourquoi éviter de « copier les droits d’un collègue » ?",
    "o": [
      "On recopie aussi ses exceptions accumulées",
      "La copie des droits est techniquement impossible à réaliser",
      "Le collègue perd alors ses propres droits",
      "Cela désactive les journaux d’accès"
    ],
    "e": "Le collègue peut avoir des droits d’anciens projets qui n’ont rien à voir avec le poste.",
    "w": {
      "1": "De nombreux outils le permettent.",
      "2": "La copie ne retire rien à la source.",
      "3": "Les journaux ne sont pas touchés."
    }
  },
  {
    "id": "o-life-q12",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Créer un rôle différent pour chaque personne simplifie la gestion.",
    "v": false,
    "e": "On retrouve alors des droits individuels sous un autre nom ; les rôles doivent correspondre à des fonctions."
  },
  {
    "id": "o-life-q13",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-roles"
    ],
    "p": "Une personne doit exceptionnellement exporter des données pendant une semaine. Quelle attribution convient ?",
    "o": [
      "Un droit temporaire avec date de fin",
      "Un rôle administrateur permanent sur toute l’application",
      "Le compte d’un collègue habilité",
      "Un droit ouvert à tout le service"
    ],
    "e": "La durée limitée évite que l’exception devienne un droit oublié.",
    "w": {
      "1": "Le périmètre et la durée seraient excessifs.",
      "2": "Les actions ne seraient plus attribuables.",
      "3": "Cela élargit inutilement l’exposition."
    }
  },
  {
    "id": "o-life-q14",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-roles"
    ],
    "p": "Une matrice compte 300 rôles pour 120 personnes. Que suggère ce chiffre ?",
    "o": [
      "Les rôles doivent être simplifiés",
      "Le moindre privilège est forcément parfait",
      "Il faut supprimer tous les comptes",
      "Aucune revue n’est plus nécessaire"
    ],
    "e": "Plus de rôles que de personnes indique souvent des rôles créés au cas par cas, difficiles à relire.",
    "w": {
      "1": "La finesse apparente peut masquer des recoupements.",
      "2": "La mesure serait disproportionnée.",
      "3": "Une telle matrice exige au contraire un examen."
    }
  },
  {
    "id": "o-life-q15",
    "t": "short",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "Quel sigle désigne le contrôle d’accès fondé sur les rôles ?",
    "a": [
      "RBAC"
    ],
    "e": "RBAC pour Role-Based Access Control : les droits passent par des rôles."
  },
  {
    "id": "o-life-q16",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-roles"
    ],
    "p": "Un droit devenu inutile présente un risque même s’il n’est jamais utilisé par son titulaire.",
    "v": true,
    "e": "Un attaquant qui prend le compte dispose de tous ses droits, utilisés ou non. Retirer un droit inutile réduit ce qu’une intrusion peut faire."
  },
  {
    "id": "o-life-q17",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-request"
    ],
    "p": "Qui ne doit jamais approuver une demande d’accès ?",
    "o": [
      "La personne qui la formule",
      "Le propriétaire de la ressource",
      "Le responsable du demandeur",
      "Un suppléant désigné"
    ],
    "e": "S’approuver soi-même supprime tout contrôle. L’approbation doit venir d’une autre personne que le demandeur.",
    "w": {
      "1": "Il est au contraire bien placé.",
      "2": "Il confirme le besoin.",
      "3": "Un suppléant évite les blocages."
    }
  },
  {
    "id": "o-life-q18",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Quel exemple illustre la séparation des tâches ?",
    "o": [
      "Créer un fournisseur et payer : deux personnes",
      "Le propriétaire de la ressource concernée par la demande",
      "Changer de mot de passe chaque mois",
      "Ranger les serveurs dans deux salles"
    ],
    "e": "Une fraude demanderait alors la complicité de deux personnes. Un second regard est la raison d’être de l’approbation.",
    "w": {
      "1": "Le matériel n’ajoute aucun contrôle.",
      "2": "Cela concerne l’authentification.",
      "3": "C’est de la redondance physique."
    }
  },
  {
    "id": "o-life-q19",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-request"
    ],
    "p": "Une association de trois personnes ne peut pas séparer les tâches comptables. Quelle mesure compense le mieux ?",
    "o": [
      "Une vérification régulière par une autre personne",
      "Une confiance écrite entre les membres",
      "La suppression régulière des journaux d’opérations",
      "Un mot de passe plus long pour tous"
    ],
    "e": "Le contrôle a posteriori, sur des traces non modifiables, rend une anomalie détectable.",
    "w": {
      "1": "Une promesse ne détecte aucune anomalie.",
      "2": "On perdrait le moyen de contrôler.",
      "3": "La longueur du mot de passe ne contrôle pas les opérations."
    }
  },
  {
    "id": "o-life-q20",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Que doit préciser une demande d’accès ? (plusieurs réponses)",
    "o": [
      "Le besoin à couvrir",
      "Le périmètre demandé",
      "La durée souhaitée",
      "Le mot de passe actuel",
      "L’ancienneté de la personne"
    ],
    "k": 3,
    "e": "Besoin, périmètre et durée permettent de juger et de programmer le retrait.",
    "w": {
      "3": "Un mot de passe ne se communique jamais.",
      "4": "L’ancienneté ne justifie aucun droit."
    }
  },
  {
    "id": "o-life-q21",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Un accès privilégié temporaire réduit la période pendant laquelle un compte compromis détient ce privilège.",
    "v": true,
    "e": "Hors de la fenêtre accordée, le compte n’a pas le droit élevé."
  },
  {
    "id": "o-life-q22",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Quel rôle joue le propriétaire d’une ressource dans une approbation ?",
    "o": [
      "Il accepte ou refuse le risque sur sa ressource",
      "Il saisit lui-même le mot de passe du demandeur à sa place",
      "Il supprime les comptes des autres services",
      "Il rédige les contrats de travail"
    ],
    "e": "Il connaît la sensibilité de ses données et répond de qui y accède.",
    "w": {
      "1": "Personne ne saisit le secret d’autrui.",
      "2": "Son périmètre est sa ressource.",
      "3": "C’est le rôle des ressources humaines."
    }
  },
  {
    "id": "o-life-q23",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-accounts"
    ],
    "p": "À quoi sert un compte de service ?",
    "o": [
      "Faire fonctionner une application ou une tâche",
      "Permettre à un visiteur de passage de se connecter au réseau",
      "Remplacer les comptes des employés",
      "Stocker les sauvegardes du poste"
    ],
    "e": "C’est une identité non humaine, avec ses propres droits. Elle doit donc être inventoriée comme les autres.",
    "w": {
      "1": "C’est le rôle d’un compte invité.",
      "2": "Chaque personne garde son compte.",
      "3": "Un compte ne stocke pas de données de sauvegarde."
    }
  },
  {
    "id": "o-life-q24",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-accounts"
    ],
    "p": "Qu’est-ce qu’un compte orphelin ?",
    "o": [
      "Un compte actif sans responsable",
      "Un compte créé il y a moins d’un jour",
      "Un compte protégé par deux facteurs",
      "Un compte utilisé chaque matin"
    ],
    "e": "Personne ne surveille son usage ni ne décide de son retrait. Il faut lui trouver un propriétaire ou le désactiver sans attendre.",
    "w": {
      "1": "L’ancienneté n’est pas en cause.",
      "2": "La protection forte n’en fait pas un orphelin.",
      "3": "L’usage régulier ne dit rien du responsable."
    }
  },
  {
    "id": "o-life-q25",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "Un compte administrateur partagé permet d’attribuer chaque action à une personne.",
    "v": false,
    "e": "Les journaux montrent le compte, pas qui l’utilisait. Préférez des comptes nominatifs avec élévation temporaire des droits."
  },
  {
    "id": "o-life-q26",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "Quelles mesures conviennent à un compte de service ? (plusieurs réponses)",
    "o": [
      "Un propriétaire nommé",
      "Des secrets conservés dans un coffre",
      "La connexion interactive interdite",
      "Un mot de passe affiché au mur",
      "Les droits d’administrateur par défaut"
    ],
    "k": 3,
    "e": "Responsabilité, secret protégé et usage restreint limitent le risque.",
    "w": {
      "3": "Le secret serait public.",
      "4": "C’est contraire au moindre privilège."
    }
  },
  {
    "id": "o-life-q27",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-accounts"
    ],
    "p": "Comment encadrer un compte de secours ?",
    "o": [
      "Protection à part, alerte à chaque usage et tests",
      "Utilisation quotidienne du compte pour le maintenir actif",
      "Mot de passe diffusé à tout le service",
      "Aucune surveillance, pour rester discret"
    ],
    "e": "Il doit fonctionner le jour venu, et tout autre usage doit se voir immédiatement.",
    "w": {
      "1": "Il perdrait son caractère exceptionnel.",
      "2": "La diffusion détruit le contrôle.",
      "3": "Un abus passerait inaperçu."
    }
  },
  {
    "id": "o-life-q28",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "Une tâche de nuit tourne sous le compte personnel d’un salarié qui part. Quel est le problème ?",
    "o": [
      "Elle s’arrêtera ou gardera un accès à couper",
      "Elle s’exécutera désormais deux fois au cours de chaque nuit",
      "Les sauvegardes deviendront publiques",
      "Le réseau sera saturé au matin"
    ],
    "e": "Désactiver casse la tâche ; ne pas désactiver laisse un accès ouvert. Elle doit avoir son propre compte.",
    "w": {
      "1": "Rien ne la duplique.",
      "2": "Aucune publication n’en découle.",
      "3": "La charge ne change pas."
    }
  },
  {
    "id": "o-life-q29",
    "t": "short",
    "d": 2,
    "s": [
      "o-life-accounts"
    ],
    "p": "Comment appelle-t-on un compte actif dont personne n’est responsable ? (un mot après « compte »)",
    "a": [
      "orphelin",
      "compte orphelin"
    ],
    "e": "Le compte orphelin doit être attribué à quelqu’un ou désactivé. Une attribution claire évite qu’il reste ouvert indéfiniment."
  },
  {
    "id": "o-life-q30",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-review"
    ],
    "p": "Quel est le but d’une revue d’accès ?",
    "o": [
      "Confirmer que chaque droit reste nécessaire",
      "Changer en une fois tous les mots de passe des utilisateurs",
      "Accorder à tous les mêmes droits",
      "Remplacer les sauvegardes"
    ],
    "e": "Les responsables valident ou retirent les accès existants. La revue porte sur la légitimité, pas sur la technique.",
    "w": {
      "1": "La revue porte sur les droits accordés et non sur les mots de passe.",
      "2": "Cela élargit les accès au lieu de les vérifier.",
      "3": "Les sauvegardes sont un autre contrôle."
    }
  },
  {
    "id": "o-life-q31",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Pourquoi les revues sont-elles parfois approuvées en bloc ?",
    "o": [
      "La liste est trop longue et illisible",
      "La loi interdit de retirer un droit déjà accordé à quelqu’un",
      "Les droits ne peuvent jamais changer",
      "Le relecteur n’a pas de compte"
    ],
    "e": "Des libellés techniques et des milliers de lignes découragent l’examen.",
    "w": {
      "1": "Aucune loi ne l’interdit.",
      "2": "Ils changent sans cesse.",
      "3": "Posséder ou non un compte ne provoque pas la validation en bloc."
    }
  },
  {
    "id": "o-life-q32",
    "t": "multi",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Quelles informations aident un relecteur à décider ? (plusieurs réponses)",
    "o": [
      "Le droit décrit en termes métier",
      "La date du dernier usage",
      "L’écart par rapport au rôle",
      "Le numéro de série de l’écran",
      "La taille du bureau"
    ],
    "k": 3,
    "e": "Comprendre le droit, savoir s’il sert et s’il sort de la norme suffit à décider.",
    "w": {
      "3": "Sans effet sur la légitimité d’un accès.",
      "4": "N’informe pas sur le besoin."
    }
  },
  {
    "id": "o-life-q33",
    "t": "truefalse",
    "d": 1,
    "s": [
      "o-life-review"
    ],
    "p": "Une revue est terminée dès que les décisions sont prises, même si aucun retrait n’est exécuté.",
    "v": false,
    "e": "Sans exécution vérifiée, les droits à retirer restent actifs."
  },
  {
    "id": "o-life-q34",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-review"
    ],
    "p": "Quel élément manque le plus souvent à la preuve d’une revue ?",
    "o": [
      "La vérification que les retraits ont eu lieu",
      "La liste complète des applications",
      "La date prévue de la prochaine revue",
      "Le nom du responsable de la revue"
    ],
    "e": "La décision est consignée ; son application doit l’être aussi. Sinon la revue reste une déclaration d’intention sans effet.",
    "w": {
      "1": "Elle cadre la revue sans prouver ses effets.",
      "2": "Elle n’atteste aucun retrait effectué.",
      "3": "Il est généralement connu et noté."
    }
  },
  {
    "id": "o-life-q35",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Quel indicateur montre la rapidité de traitement des départs ?",
    "o": [
      "Le délai entre le départ et la coupure",
      "Le nombre total de courriels envoyés par le service",
      "La durée moyenne des réunions",
      "Le poids de la base d’annuaire"
    ],
    "e": "Ce délai mesure directement la fenêtre pendant laquelle un accès reste ouvert à tort. Il se suit dans le temps et se compare entre services.",
    "w": {
      "1": "Il ne mesure pas les accès.",
      "2": "La durée des réunions ne mesure en rien la coupure des accès.",
      "3": "La taille ne dit rien du délai."
    }
  },
  {
    "id": "o-life-q36",
    "t": "open",
    "d": 2,
    "s": [
      "o-life-jml",
      "o-life-roles"
    ],
    "p": "Une salariée passe du support à la comptabilité. Décrivez le traitement de ses accès.",
    "m": "Partir du rôle comptable, retirer les droits du rôle support, prévoir au besoin une transition courte avec date de fin, faire approuver par le nouveau responsable et le propriétaire des ressources, puis vérifier qu’aucun conflit de tâches n’apparaît.",
    "c": [
      "Retire les anciens droits",
      "S’appuie sur le nouveau rôle et une approbation",
      "Traite la transition ou les conflits"
    ],
    "e": "La mutation est un départ d’un rôle autant qu’une arrivée dans un autre. Les anciens droits du support se retirent en même temps."
  },
  {
    "id": "o-life-q37",
    "t": "open",
    "d": 3,
    "s": [
      "o-life-accounts",
      "o-life-review"
    ],
    "p": "Vous découvrez 30 comptes de service sans propriétaire. Comment procéder sans provoquer de panne ?",
    "m": "Recenser leurs droits et leur dernier usage, chercher ce qui les utilise dans les journaux, nommer des propriétaires, désactiver progressivement ceux sans usage avec une possibilité de retour, renouveler les secrets et inscrire la création de compte dans un processus.",
    "c": [
      "Analyse l’usage avant d’agir",
      "Désactivation réversible et progressive",
      "Attribue un propriétaire et évite la récidive"
    ],
    "e": "Désactiver plutôt que supprimer permet de revenir en arrière si un service dépendait du compte."
  },
  {
    "id": "o-life-q38",
    "t": "single",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Que permet la conservation des demandes et approbations ?",
    "o": [
      "Expliquer qui a accordé un droit et pourquoi",
      "Accélérer le fonctionnement du processeur du serveur",
      "Supprimer le besoin de revues",
      "Chiffrer les mots de passe saisis"
    ],
    "e": "L’état actuel de l’annuaire ne dit rien des raisons ni du passé : seules les traces le font.",
    "w": {
      "1": "Aucun effet sur le matériel.",
      "2": "La revue reste nécessaire.",
      "3": "Le chiffrement est un autre mécanisme."
    }
  },
  {
    "id": "o-life-q39",
    "t": "single",
    "d": 3,
    "s": [
      "o-life-request",
      "o-life-review"
    ],
    "p": "Pourquoi les journaux d’attribution doivent-ils échapper aux administrateurs qu’ils décrivent ?",
    "o": [
      "Pour qu’ils ne puissent pas effacer leurs ajouts",
      "Pour économiser de l’espace disque",
      "Pour accélérer leurs connexions",
      "Pour éviter d’avoir à nommer un responsable unique"
    ],
    "e": "Une trace que l’intéressé peut modifier ne constitue pas un contrôle.",
    "w": {
      "1": "L’espace n’est pas l’enjeu.",
      "2": "La vitesse de connexion n’en dépend pas.",
      "3": "La responsabilité reste indispensable."
    }
  },
  {
    "id": "o-life-q40",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-review"
    ],
    "p": "Tracer les accès autorise à conserver ces données sans limite de durée.",
    "v": false,
    "e": "Ce sont des données sur des personnes : finalité, durée et accès doivent être définis."
  },
  {
    "id": "o-life-q41",
    "t": "truefalse",
    "d": 2,
    "s": [
      "o-life-request"
    ],
    "p": "Une alerte sur l’ajout à un groupe très sensible permet de réagir avant la revue suivante.",
    "v": true,
    "e": "La revue est périodique ; l’alerte signale l’événement quand il se produit."
  },
  {
    "id": "o-life-q42",
    "t": "single",
    "d": 1,
    "s": [
      "o-life-jml"
    ],
    "p": "Quand préparer le retrait des accès d’un prestataire ?",
    "o": [
      "Dès l’ouverture, avec la date de fin",
      "Après la prochaine alerte de sécurité",
      "Au moment de la facture finale",
      "Lors du renouvellement du matériel"
    ],
    "e": "Une expiration posée à la création agit même si personne ne pense à fermer le compte.",
    "w": {
      "1": "Ce serait bien trop tard.",
      "2": "La facturation ne pilote pas les accès.",
      "3": "Le matériel n’a pas de lien avec le contrat."
    }
  }
];
