// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "d-powershell-defense",
  questions: {
    "d-ps-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "La commande suivante accède directement aux propriétés, sans découper du texte.",
      "whyWrong": {
        "b": "C’est le modèle d’autres interpréteurs.",
        "d": "Rien n’est écrit sur le disque.",
        "a": "Aucune capture n’a lieu."
      }
    },
    "d-ps-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "Get-Member liste les propriétés et méthodes des objets reçus.",
      "whyWrong": {
        "c": "Elle recherche des commandes.",
        "b": "Elle rappelle les commandes tapées.",
        "a": "Elle donne le dossier courant."
      }
    },
    "d-ps-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Where-Object filtre selon la valeur d’une propriété. Le reste des objets est écarté.",
      "whyWrong": {
        "c": "Elle trie sans rien retirer.",
        "b": "First attend un nombre.",
        "d": "Elle inspecte la structure, pas les valeurs."
      }
    },
    "d-ps-q4": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Cette convention aide à deviner et à retrouver les commandes. Get-Process et Stop-Service en sont des exemples."
    },
    "d-ps-q5": {
      "type": "short",
      "accepted": [
        "Get-Help"
      ],
      "explanation": "Get-Help explique la syntaxe et donne des exemples. Ajoutez -Examples pour voir des cas concrets."
    },
    "d-ps-q6": {
      "type": "single",
      "correct": "b",
      "explanation": "Seuls les événements utiles sont chargés. Le gain est net sur un journal volumineux.",
      "whyWrong": {
        "d": "La lecture ne supprime rien.",
        "c": "Un filtre ne change pas la configuration.",
        "a": "Les droits restent exigés."
      }
    },
    "d-ps-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans comparaison, un service malveillant ressemble aux autres. L’écart est ce qu’il faut expliquer.",
      "whyWrong": {
        "a": "Comparer deux relevés ne rend aucun fichier perdu.",
        "c": "Un relevé n’empêche rien.",
        "b": "Il ne chiffre aucun compte."
      }
    },
    "d-ps-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "e"
      ],
      "explanation": "Ces trois points touchent aux droits, à la persistance et à l’exposition. Relevez-les à la même fréquence.",
      "whyWrong": {
        "b": "Intrusif et hors du besoin d’un inventaire.",
        "d": "Leur contenu n’est pas un inventaire système."
      }
    },
    "d-ps-q9": {
      "type": "short",
      "accepted": [
        "Get-WinEvent"
      ],
      "explanation": "Get-WinEvent remplace avantageusement les anciennes commandes de lecture."
    },
    "d-ps-q10": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ce journal contient des informations sensibles sur les connexions. Lancez la console avec les droits adaptés."
    },
    "d-ps-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Microsoft indique elle-même qu’un utilisateur peut la contourner. Elle reste utile contre les erreurs.",
      "whyWrong": {
        "a": "Des contournements sont connus et documentés.",
        "d": "Aucun chiffrement n’intervient.",
        "c": "Elle empêche bien des lancements accidentels."
      }
    },
    "d-ps-q12": {
      "type": "single",
      "correct": "a",
      "explanation": "Les scripts locaux peuvent s’exécuter sans signature. Un script téléchargé non signé est refusé.",
      "whyWrong": {
        "c": "C’est le comportement d’Unrestricted ou Bypass.",
        "d": "C’est la valeur Restricted.",
        "b": "Aucune valeur ne fait cela."
      }
    },
    "d-ps-q13": {
      "type": "single",
      "correct": "c",
      "explanation": "App Control ou AppLocker décident ce qui peut s’exécuter et imposent le langage contraint.",
      "whyWrong": {
        "d": "Elle se contourne facilement.",
        "b": "Le moteur reste accessible autrement.",
        "a": "Le programme reste exécutable autrement."
      }
    },
    "d-ps-q14": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle prouve l’éditeur et l’intégrité, pas l’intention ni la qualité. Un éditeur de confiance peut se tromper."
    },
    "d-ps-q15": {
      "type": "single",
      "correct": "c",
      "explanation": "Même un code encodé apparaît une fois décodé pour être exécuté. L’événement associé porte le numéro 4104.",
      "whyWrong": {
        "d": "Elle consigne le contenu du code, pas son seul nom.",
        "a": "Aucune capture d’écran.",
        "b": "Les mises à jour ont leur journal."
      }
    },
    "d-ps-q16": {
      "type": "single",
      "correct": "a",
      "explanation": "Un mot de passe passé en clair dans une commande y figure. Limitez qui peut les lire.",
      "whyWrong": {
        "c": "Le journal d’événements restreint son écriture.",
        "b": "La journalisation ne supprime rien.",
        "d": "Elle ne touche pas à la protection."
      }
    },
    "d-ps-q17": {
      "type": "single",
      "correct": "b",
      "explanation": "Un attaquant peut le demander pour éviter les protections ajoutées ensuite.",
      "whyWrong": {
        "d": "La lenteur n’est pas le sujet.",
        "c": "Les mises à jour ne dépendent pas de lui.",
        "a": "Cet ancien moteur ne filtre aucun trafic entre les machines."
      }
    },
    "d-ps-q18": {
      "type": "multi",
      "correct": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Ces formes sont fréquentes dans les abus, même si des outils légitimes les emploient.",
      "whyWrong": {
        "d": "Action banale et sans risque.",
        "c": "Consulter l’aide est normal."
      }
    },
    "d-ps-q19": {
      "type": "short",
      "accepted": [
        "AMSI"
      ],
      "explanation": "AMSI, Antimalware Scan Interface, voit le contenu au moment où il va s’exécuter."
    },
    "d-ps-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "On vérifie la cible avant une modification. Toutes les commandes ne le gèrent pas.",
      "whyWrong": {
        "c": "Aucune saisie n’est demandée.",
        "a": "Il n’y a pas d’annulation.",
        "b": "La sortie reste lisible."
      }
    },
    "d-ps-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "Un secret écrit dans le code est lu par quiconque lit le fichier et ses copies.",
      "whyWrong": {
        "b": "Il serait exposé à tous les lecteurs.",
        "c": "Un commentaire n’est pas masqué.",
        "d": "Le nom est visible partout."
      }
    },
    "d-ps-q22": {
      "type": "single",
      "correct": "b",
      "explanation": "La personne réalise sa tâche sans devenir administratrice. Les commandes non listées sont refusées.",
      "whyWrong": {
        "a": "C’est l’inverse de son objectif.",
        "c": "La transcription reste possible.",
        "d": "JEA restreint des droits mais ne recherche aucun programme malveillant."
      }
    },
    "d-ps-q23": {
      "type": "truefalse",
      "correct": false,
      "explanation": "On ne peut rien vérifier : il faut le télécharger, le lire, puis décider. Lisez aussi ce que le script télécharge ensuite."
    },
    "d-ps-q24": {
      "type": "single",
      "correct": "d",
      "explanation": "Comptes, services et écoutes forment une carte du système. Traitez-le comme un document sensible.",
      "whyWrong": {
        "c": "Un fichier CSV ne change rien.",
        "b": "Il ne contient pas de code.",
        "a": "Sa présence n’empêche rien."
      }
    },
    "d-ps-q25": {
      "type": "single",
      "correct": "c",
      "explanation": "Invoke-Command renvoie des objets qui indiquent leur machine d’origine. Le nom figure dans la propriété PSComputerName.",
      "whyWrong": {
        "b": "Elle ouvre un élément avec son programme.",
        "a": "Elle démarre un programme.",
        "d": "Elle lit un élément."
      }
    },
    "d-ps-q26": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Ce canal sert aussi aux déplacements latéraux d’un intrus. Relisez ces journaux régulièrement et alertez sur l’inhabituel."
    },
    "d-ps-q27": {
      "type": "open",
      "model": "Il sert à l’administration et le bloquer par la seule stratégie d’exécution ne protège pas. Proposer contrôle d’application et langage contraint, journalisation des blocs et transcription, désactivation de la version 2.0, délégation JEA.",
      "criteria": [
        "Écarte la stratégie d’exécution comme protection",
        "Propose restriction et journalisation",
        "Préserve les usages légitimes"
      ],
      "explanation": "La bonne réponse limite et rend visible plutôt que de promettre un blocage illusoire."
    },
    "d-ps-q28": {
      "type": "open",
      "model": "Lister d’abord, exclure les comptes de service et de secours, proposer -WhatIf, faire approuver la liste, désactiver plutôt que supprimer, journaliser et prévoir le retour arrière.",
      "criteria": [
        "Simulation et validation avant action",
        "Exclusions des comptes particuliers",
        "Action réversible et tracée"
      ],
      "explanation": "Un script agit vite et sur tout : les garde-fous doivent précéder la première exécution."
    },
    "d-ps-q29": {
      "type": "single",
      "correct": "a",
      "explanation": "Trier puis prendre les premiers ne fait que lire et afficher. Aucune modification du système n’a lieu.",
      "whyWrong": {
        "c": "Aucune commande d’arrêt n’est présente.",
        "d": "Rien n’est supprimé.",
        "b": "Aucun programme n’est lancé."
      }
    },
    "d-ps-q30": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Le code est consigné au moment de son exécution, donc après décodage. Activez ce réglage sur tous les postes et serveurs concernés."
    },
    "d-ps-q31": {
      "type": "single",
      "correct": "c",
      "explanation": "Un script reçu sans vérification est un risque d’hameçonnage classique.",
      "whyWrong": {
        "a": "On retirerait la seule retenue.",
        "b": "Le dommage serait maximal.",
        "d": "Le risque se diffuserait."
      }
    },
    "d-ps-q32": {
      "type": "single",
      "correct": "b",
      "explanation": "Une absence de résultat peut venir d’une limite de collecte et non d’une absence de faits.",
      "whyWrong": {
        "d": "La requête ne voit que ce qui est conservé.",
        "a": "Un seul journal ne permet pas ce verdict.",
        "c": "La lecture ne modifie pas le journal."
      }
    },
    "d-ps-q33": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Quelques minutes d’écart suffisent à inverser la cause et l’effet entre deux machines."
    },
    "d-ps-q34": {
      "type": "single",
      "correct": "d",
      "explanation": "L’action modifie le système et peut alerter un intrus : on documente puis on décide.",
      "whyWrong": {
        "b": "La suppression ferait perdre des informations.",
        "a": "Un intrus serait averti aussitôt.",
        "c": "On détruirait les preuves de l’affaire."
      }
    },
    "d-ps-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Il évite de traiter en attaque un outil d’exploitation installé à la demande.",
      "whyWrong": {
        "d": "Un document n’agit pas sur le système.",
        "a": "Aucun chiffrement n’est en jeu.",
        "b": "Les journaux restent nécessaires."
      }
    },
    "d-ps-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un intrus qui nettoie la machine n’atteint pas forcément la copie distante."
    },
    "d-ps-q37": {
      "type": "single",
      "correct": "b",
      "explanation": "L’historique rend les résultats explicables et les corrections partagées.",
      "whyWrong": {
        "d": "Les droits dépendent du compte utilisé.",
        "a": "Un dépôt facilite au contraire la lecture.",
        "c": "La relecture est justement un bénéfice."
      }
    },
    "d-ps-q38": {
      "type": "short",
      "accepted": [
        "contraint",
        "constrained",
        "restreint"
      ],
      "explanation": "Le mode de langage contraint limite l’accès aux fonctions les plus puissantes."
    },
    "d-ps-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "Il faut restreindre lecture et écriture, sinon la trace ne protège ni les secrets ni la preuve.",
      "whyWrong": {
        "d": "Les droits n’agissent pas sur la vitesse.",
        "b": "L’exécution n’est pas concernée.",
        "c": "Aucune stratégie n’est changée."
      }
    },
    "d-ps-q40": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Ces étapes découvrent les erreurs avant qu’elles ne touchent tout le parc.",
      "whyWrong": {
        "a": "Le secret serait exposé à tous.",
        "e": "On ne saurait plus ce qui a échoué."
      }
    }
  },
};
