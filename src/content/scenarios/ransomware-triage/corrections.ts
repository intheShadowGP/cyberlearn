import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "ransomware-triage",
  "questions": {
    "sc-rtr-q1": {
      "type": "short",
      "accepted": [
        "svc_update.exe",
        "svc_update"
      ],
      "explanation": "La source 1 identifie **svc_update.exe** comme processus chiffreur, téléchargé par PowerShell. Son nom banal imite un service légitime : c'est une technique courante pour passer inaperçu.",
      "refs": [
        "Source 1 (arbre de processus)"
      ]
    },
    "sc-rtr-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "Un document `.docm` lance `cmd.exe` puis PowerShell encodé qui télécharge l'exécutable : c'est l'enchaînement classique d'une **macro malveillante**. Un traitement de texte n'a aucune raison légitime de démarrer un interpréteur.",
      "whyWrong": {
        "a": "Une mise à jour légitime ne passe pas par une macro et un PowerShell encodé.",
        "b": "Rien dans les sources ne mentionne le pare-feu : l’entrée se voit sur le poste.",
        "d": "Une panne de disque ne produit pas de téléchargement ni de renommage massif."
      },
      "refs": [
        "MITRE ATT&CK T1204.002 (User Execution: Malicious File) ; T1059.001 (PowerShell)"
      ]
    },
    "sc-rtr-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Supprimer les copies de cliché instantané est une étape **préparatoire à l'impact** : elle empêche de restaurer les fichiers sans payer. Sa présence juste avant un chiffrement est un signe classique de rançongiciel.",
      "whyWrong": {
        "a": "La commande supprime des copies, elle ne contrôle aucune santé de volume.",
        "b": "Le gain d’espace n’est pas le but : l’objectif est d’empêcher la restauration.",
        "c": "Rien de légitime ne supprime tous les points de restauration en mode silencieux."
      },
      "refs": [
        "MITRE ATT&CK T1490 (Inhibit System Recovery)"
      ]
    },
    "sc-rtr-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Rien ne garantit que les attaquants fournissent une clé fonctionnelle ni qu'elle déchiffre tout ; le paiement finance des criminels, peut exposer à des sanctions et n'empêche ni la fuite de données ni une nouvelle attaque. La décision relève de la direction, avec conseil juridique, pas de l'analyste.",
      "refs": [
        "Bonnes pratiques de gestion de crise : décision de la direction"
      ]
    },
    "sc-rtr-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Isoler le poste source (et couper son accès au partage) arrête la propagation tout en conservant la **mémoire vive** et les preuves. Tout éteindre est disproportionné, restaurer avant d'avoir éradiqué expose à un nouveau chiffrement, et supprimer les fichiers chiffrés détruit des indices.",
      "whyWrong": {
        "a": "Restaurer sur une infrastructure encore atteinte risque un second chiffrement.",
        "c": "Éteindre tout le parc interrompt l’activité et détruit des preuves volatiles.",
        "d": "Supprimer les fichiers chiffrés détruit des preuves et ne règle rien."
      },
      "refs": [
        "NIST SP 800-61r2, phase « Confinement »"
      ]
    },
    "sc-rtr-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "On restaure à partir d'une copie **saine** (ici la copie hors ligne, la copie en ligne étant accessible aux postes), après avoir établi la **portée** et **éradiqué** l'accès, et on évalue l'**exfiltration** possible (notification). Restaurer d'emblée sur un réseau encore compromis expose à une récidive.",
      "whyWrong": {
        "a": "Restaurer sans avoir éradiqué l’accès de l’attaquant l’autorise à rechiffrer."
      },
      "refs": [
        "Source 3 ; NIST SP 800-61r2, « Éradication » et « Rétablissement »"
      ]
    },
    "sc-rtr-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "L'impact dépend surtout de la capacité à **restaurer** : sauvegardes hors ligne/immuables, testées, avec des comptes inaccessibles depuis les postes. Bloquer les macros venant d'Internet réduit le vecteur. Un antivirus seul, une rançon provisionnée ou la suppression du partage ne résolvent pas le problème.",
      "whyWrong": {
        "a": "Un antivirus ne garantit pas la détection : il faut pouvoir restaurer.",
        "b": "Supprimer le partage empêche le travail collectif sans traiter le risque.",
        "c": "Provisionner une rançon encourage l’attaque sans garantir la restauration."
      },
      "refs": [
        "Bonnes pratiques : règle des sauvegardes 3-2-1 avec copie hors ligne ou immuable"
      ]
    }
  },
  "model": [
    {
      "t": "list",
      "items": [
        "Incident : document à macro ouvert sur PC-RH-03 à 09:58, PowerShell télécharge `svc_update.exe`, points de restauration supprimés à 10:01, chiffrement du partage à partir de 10:02.",
        "Confinement : isoler PC-RH-03 sans l’éteindre, couper l’accès au partage, désactiver le compte utilisé, protéger le dépôt de sauvegarde en ligne.",
        "Reprise : la copie hors ligne de dimanche est la seule dont l’intégrité ne dépend pas des postes. La copie de 03:00 reste à contrôler, car son dépôt était accessible en écriture. Restaurer sur un système sain, vérifier un échantillon, puis annoncer la perte depuis dimanche.",
        "Prévention : bloquer les macros d’origine externe, rendre les sauvegardes immuables, séparer le compte de sauvegarde."
      ]
    }
  ],
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstitution.** Un document de « candidature » ouvert sur PC-RH-03 lance une macro, puis PowerShell qui télécharge `svc_update.exe` (09:58). À 10:01, les points de restauration sont supprimés ; à 10:02, le chiffrement du partage démarre : 4 812 fichiers en six minutes et une note de rançon dans 212 dossiers."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Accès initial** : document piégé par courriel (T1566.001, T1204.002).",
        "**Exécution** : macro puis PowerShell encodé (T1059.001).",
        "**Préparation de l’impact** : suppression des points de restauration (T1490).",
        "**Impact** : chiffrement des données (T1486)."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "La démarche : identifier le **vecteur** et le **processus**, reconnaître les actions qui **préparent l'impact**, **isoler sans éteindre**, puis restaurer depuis une copie **saine** et **hors d'atteinte** — après éradication. La qualité des sauvegardes décide de l'issue."
    },
    {
      "t": "p",
      "text": "**Prévention** : sauvegardes hors ligne ou immuables et testées, comptes de sauvegarde isolés, blocage des macros d'origine externe, droits limités sur les partages, détection d'un PowerShell encodé lancé par une application bureautique."
    }
  ]
};
