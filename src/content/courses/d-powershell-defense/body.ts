import type { CourseBody } from '../../types';
import { questions } from './questions';

const content: Omit<CourseBody, 'questions'> = {
  "courseId": "d-powershell-defense",
  "lesson": {
    "intro": "PowerShell est à la fois un outil d’administration très puissant et un outil que les attaquants détournent parce qu’il est déjà installé. Le désactiver n’est ni simple ni suffisant. Ce cours montre comment s’en servir pour observer un système, et comment rendre son usage visible et limité. Essayez les commandes sur une machine de test : toutes les commandes présentées ici sont en lecture, sauf indication contraire.",
    "sections": [
      {
        "id": "objets",
        "title": "Des objets, pas du texte",
        "blocks": [
          {
            "t": "p",
            "text": "Une commande PowerShell, ou **cmdlet**, suit la forme verbe-nom et renvoie des **objets** avec des propriétés. Le **pipeline** transmet ces objets à la commande suivante : on filtre et on trie sans découper de texte."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, Path\nGet-Service | Where-Object Status -eq 'Running'\nGet-Process | Get-Member     # quelles propriétés existent ?",
            "caption": "Filtrer et explorer"
          },
          {
            "t": "def",
            "term": "Cmdlet",
            "text": "Commande native de PowerShell, nommée verbe-nom, qui accepte et renvoie des objets."
          },
          {
            "t": "p",
            "text": "Trois commandes suffisent pour apprendre seul : `Get-Command` trouve une commande, `Get-Help` l’explique, `Get-Member` montre les propriétés d’un objet."
          }
        ]
      },
      {
        "id": "inventaire",
        "title": "Observer un système",
        "blocks": [
          {
            "t": "p",
            "text": "Un défenseur veut connaître les comptes locaux et les administrateurs, les services et tâches planifiées, les connexions réseau et les programmes qui écoutent. Comparer à un état de référence fait ressortir les nouveautés."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-LocalUser | Select-Object Name, Enabled, LastLogon\nGet-LocalGroupMember -SID S-1-5-32-544     # administrateurs locaux\nGet-NetTCPConnection -State Listen\nGet-ScheduledTask | Where-Object State -ne 'Disabled'",
            "caption": "Inventaire en lecture seule"
          },
          {
            "t": "p",
            "text": "Pour les journaux, `Get-WinEvent` avec un filtre est bien plus rapide que de tout charger puis trier."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4625; StartTime = (Get-Date).AddDays(-1) }",
            "caption": "Échecs de connexion des dernières 24 heures (droits élevés requis)"
          },
          {
            "t": "def",
            "term": "État de référence",
            "text": "Relevé d’un système sain, auquel on compare ensuite pour repérer les écarts."
          }
        ]
      },
      {
        "id": "politique",
        "title": "Stratégie d’exécution et signature",
        "blocks": [
          {
            "t": "p",
            "text": "La **stratégie d’exécution** évite de lancer un script par mégarde. Ce n’est **pas une barrière de sécurité** : Microsoft le précise, un utilisateur peut la contourner, par exemple en transmettant les commandes autrement."
          },
          {
            "t": "table",
            "caption": "Valeurs courantes",
            "head": [
              "Valeur",
              "Effet"
            ],
            "rows": [
              [
                "Restricted",
                "Aucun script ne s’exécute"
              ],
              [
                "RemoteSigned",
                "Les scripts téléchargés doivent être signés"
              ],
              [
                "AllSigned",
                "Tous les scripts doivent être signés"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Pour réellement restreindre ce qui s’exécute, on s’appuie sur un contrôle d’application comme App Control for Business ou AppLocker, qui peut placer PowerShell en **mode de langage contraint**."
          },
          {
            "t": "def",
            "term": "Signature de script",
            "text": "Empreinte chiffrée qui atteste l’éditeur d’un script et son absence de modification."
          }
        ]
      },
      {
        "id": "journaliser",
        "title": "Rendre l’usage visible",
        "blocks": [
          {
            "t": "p",
            "text": "Deux réglages, déployables par stratégie de groupe, changent tout : la **journalisation des blocs de script** enregistre le code réellement exécuté, y compris après décodage ; la **transcription** conserve les entrées et sorties d’une session."
          },
          {
            "t": "def",
            "term": "AMSI",
            "text": "Interface qui permet à l’antivirus d’examiner le contenu d’un script au moment de son exécution."
          },
          {
            "t": "p",
            "text": "Ces journaux peuvent contenir des mots de passe tapés en clair : protégez-les, restreignez leur lecture et envoyez-les vers un serveur central. L’ancien moteur PowerShell 2.0, qui ignore ces protections, doit être désactivé là où il existe encore."
          },
          {
            "t": "callout",
            "kind": "warn",
            "title": "Signaux à examiner",
            "text": "Commande encodée, téléchargement suivi d’exécution immédiate, fenêtre cachée ou PowerShell lancé par un document bureautique méritent une vérification. Des outils légitimes en produisent aussi."
          }
        ]
      },
      {
        "id": "ecrire",
        "title": "Écrire et déléguer prudemment",
        "blocks": [
          {
            "t": "p",
            "text": "Un script d’administration teste ses entrées, propose une **simulation**, journalise ce qu’il fait et ne contient aucun mot de passe. `-WhatIf` montre l’effet d’une commande qui modifie, sans l’exécuter."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Disable-LocalUser -Name 'ancien' -WhatIf\n# WhatIf : affiche l’action prévue, rien n’est modifié",
            "caption": "Simuler avant d’agir"
          },
          {
            "t": "def",
            "term": "JEA",
            "text": "Just Enough Administration : point d’accès distant qui n’autorise qu’une liste de commandes à un rôle donné."
          },
          {
            "t": "example",
            "title": "Redémarrer sans être administrateur",
            "blocks": [
              {
                "t": "p",
                "text": "Une équipe de support doit redémarrer un service d’impression. Plutôt que de la rendre administratrice du serveur, on lui ouvre un point d’accès JEA qui n’autorise que `Restart-Service` sur ce service, avec transcription."
              }
            ]
          },
          {
            "t": "p",
            "text": "Avant d’exécuter un script trouvé en ligne, lisez-le en entier. Une ligne qui télécharge et exécute d’un seul trait ne permet aucune vérification."
          }
        ]
      },
      {
        "id": "methode",
        "title": "Une méthode de travail",
        "blocks": [
          {
            "t": "p",
            "text": "Pour enquêter avec PowerShell, avancez par questions courtes. Qui est administrateur ? Qu’est-ce qui écoute ? Qu’est-ce qui démarre tout seul ? Chaque réponse s’enregistre dans un fichier daté, avec la commande utilisée, pour pouvoir la refaire et la comparer."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "$date = Get-Date -Format yyyy-MM-dd\nGet-Service | Select-Object Name, Status, StartType | Export-Csv \"services-$date.csv\" -NoTypeInformation",
            "caption": "Conserver un relevé comparable"
          },
          {
            "t": "p",
            "text": "Cette dernière commande écrit un fichier : choisissez un dossier protégé, car un inventaire décrit précisément ce qu’un attaquant voudrait savoir. Ne lancez pas un outil d’enquête depuis un compte plus puissant que nécessaire."
          },
          {
            "t": "p",
            "text": "À distance, `Invoke-Command` exécute la même question sur plusieurs machines et rapporte des objets qui portent le nom de leur origine. Restreignez la gestion à distance aux postes d’administration et journalisez son usage, car ce canal sert aussi aux déplacements latéraux."
          }
        ]
      },
      {
        "id": "lire",
        "title": "Lire un résultat sans se tromper",
        "blocks": [
          {
            "t": "p",
            "text": "Une commande qui ne renvoie rien ne prouve pas qu’il n’y a rien. Les droits peuvent manquer, l’audit peut être désactivé, le journal a pu être écrasé parce qu’il est trop petit. Lisez les messages d’erreur et notez ce que vous n’avez pas pu vérifier."
          },
          {
            "t": "p",
            "text": "Vérifiez aussi l’heure et le fuseau des événements avant de les rapprocher d’une autre source. Deux machines dont les horloges diffèrent racontent une histoire dans le désordre, et un écart de quelques minutes suffit à inverser une cause et un effet."
          },
          {
            "t": "def",
            "term": "Faux négatif",
            "text": "Absence de résultat alors que la chose recherchée existe bien."
          },
          {
            "t": "p",
            "text": "Enfin, un résultat suspect demande un contexte : qui a créé ce compte, ce service ou cette tâche, à quelle date, et la demande était-elle prévue ? Un registre des changements répond souvent plus vite que l’analyse technique, et évite de supprimer un outil d’exploitation légitime."
          },
          {
            "t": "p",
            "text": "N’agissez pas dans la précipitation. Désactiver un compte ou arrêter un service modifie le système et peut prévenir un intrus qu’il est repéré. Relevez d’abord, faites valider, puis agissez avec la procédure de réponse aux incidents si le doute persiste."
          },
          {
            "t": "p",
            "text": "Gardez enfin vos scripts d’enquête dans un dépôt avec un historique : on sait alors quelle version a produit un relevé, qui l’a modifiée et pourquoi. Un collègue peut les relire avant qu’ils ne tournent sur cent machines, et une erreur se corrige une seule fois."
          }
        ]
      },
      {
        "id": "remoting",
        "title": "Administrer à distance sans ouvrir en grand",
        "blocks": [
          {
            "t": "p",
            "text": "L’exécution à distance, ou **PowerShell Remoting**, repose sur le protocole WinRM : on envoie des commandes à une machine et l’on reçoit des objets en retour. C’est un outil d’administration puissant, et donc aussi un moyen de déplacement pour un attaquant qui dispose d’identifiants valides."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Invoke-Command -ComputerName SRV-TEST-01 -ScriptBlock { Get-Service -Name W32Time }\n$s = New-PSSession -ComputerName SRV-TEST-01\nInvoke-Command -Session $s -ScriptBlock { Get-HotFix | Select-Object -Last 5 }\nRemove-PSSession $s"
          },
          {
            "t": "p",
            "text": "Dans un domaine, l’authentification Kerberos évite de transmettre le mot de passe à la machine distante. On restreint l’accès aux seuls administrateurs concernés, on limite les adresses sources par le pare-feu, et l’on journalise sur la cible. Ajouter des machines à la liste des hôtes de confiance pour « faire marcher » une connexion hors domaine affaiblit la vérification du serveur : préférez HTTPS avec un certificat."
          },
          {
            "t": "def",
            "term": "JEA (Just Enough Administration)",
            "text": "configuration de session qui limite un utilisateur à une liste de commandes et de paramètres, exécutées avec un compte disposant des droits nécessaires."
          },
          {
            "t": "p",
            "text": "JEA répond à un besoin courant : un technicien doit redémarrer un service sans devenir administrateur du serveur. La liste des commandes autorisées doit être étroite, car une commande acceptant un chemin ou un bloc de script arbitraire redonne tous les privilèges."
          }
        ]
      },
      {
        "id": "ampleur",
        "title": "Interroger un parc et comparer à une référence",
        "blocks": [
          {
            "t": "p",
            "text": "La force du pipeline d’objets apparaît à l’échelle : la même requête s’applique à cent machines, et le résultat se trie, se filtre et s’exporte. La détection devient alors comparative : ce qui diffère du reste mérite un regard. Un service, une tâche planifiée ou un membre du groupe Administrateurs présent sur un seul poste est un bon candidat."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "$admins = Invoke-Command -ComputerName (Get-Content .\\postes.txt) -ScriptBlock {\n    Get-LocalGroupMember -SID 'S-1-5-32-544' | Select-Object Name, ObjectClass\n}\n$admins | Group-Object Name | Sort-Object Count | Select-Object Count, Name"
          },
          {
            "t": "p",
            "text": "Deux précautions s’imposent. D’abord, utiliser l’identifiant de sécurité `S-1-5-32-544` plutôt que le nom du groupe, qui change avec la langue du système. Ensuite, traiter les erreurs : une machine éteinte ne renvoie rien, et une absence de résultat n’est pas un résultat propre. On tient la liste des machines qui n’ont pas répondu."
          }
        ]
      },
      {
        "id": "investiguer",
        "title": "Relire ce qui a été exécuté",
        "blocks": [
          {
            "t": "p",
            "text": "Trois sources se complètent. La journalisation des **blocs de script** (événement 4104) conserve le code réellement exécuté, y compris après décodage d’un contenu obscurci. La journalisation des **modules** enregistre les appels de commandes. La **transcription** produit un fichier texte de la session, utile à la relecture mais modifiable si son emplacement n’est pas protégé."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "Get-WinEvent -FilterHashtable @{ LogName = 'Microsoft-Windows-PowerShell/Operational'; Id = 4104 } -MaxEvents 50 |\n    Where-Object Message -Match 'DownloadString|FromBase64String|-EncodedCommand' |\n    Select-Object TimeCreated, Message"
          },
          {
            "t": "p",
            "text": "Une recherche par mots-clés est un point de départ, pas un verdict : des outils légitimes utilisent aussi ces fonctions, et un attaquant peut écrire autrement. On examine le compte, l’heure, le processus parent et ce qui a suivi. L’interface AMSI permet par ailleurs à l’antivirus d’inspecter le code au moment de son exécution."
          },
          {
            "t": "callout",
            "kind": "key",
            "title": "Journaliser est inutile si personne ne lit",
            "text": "centralisez ces événements, dimensionnez le journal pour qu’il ne s’écrase pas en quelques heures, et testez la collecte avec une commande témoin."
          },
          {"t":"p","text":"Conservez la requête utilisée et sa date avec le résultat : une autre personne doit pouvoir la rejouer et obtenir la même liste."}
        ]
      },
      {
        "id": "durcir-poste",
        "title": "Limiter ce que PowerShell peut faire",
        "blocks": [
          {
            "t": "p",
            "text": "La journalisation observe ; d’autres mesures restreignent. Le **mode de langage contraint** limite l’accès aux types .NET arbitraires et aux appels système ; il s’applique de manière fiable lorsqu’une politique de contrôle d’application, comme App Control for Business ou AppLocker, l’impose. Réglé à la main par une variable, il ne constitue pas une protection."
          },
          {
            "t": "code",
            "lang": "powershell",
            "code": "$ExecutionContext.SessionState.LanguageMode   # FullLanguage ou ConstrainedLanguage\n$PSVersionTable.PSVersion                     # version de l'hôte courant\nGet-WindowsOptionalFeature -Online -FeatureName MicrosoftWindowsPowerShellV2Root"
          },
          {
            "t": "p",
            "text": "L’ancien moteur Windows PowerShell 2.0, lorsqu’il est encore installé, ne bénéficie pas de ces journaux modernes : on vérifie qu’il est désactivé ou absent. La dernière commande, à exécuter avec des droits d’administrateur, interroge cette fonctionnalité sur les versions de Windows qui la proposent encore."
          },
          {
            "t": "p",
            "text": "Ces restrictions se testent d’abord sur un groupe pilote, car des scripts d’administration peuvent dépendre de fonctions bloquées. On les signe, on les inventorie, puis on élargit."
          },
          {"t":"p","text":"La signature de script impose qu’un fichier soit signé par un éditeur de confiance avant exécution selon la stratégie choisie ; combinée au contrôle d’application, elle permet d’autoriser les scripts d’administration tout en bloquant ceux d’origine inconnue. La clé de signature doit être protégée comme un secret sensible, et un certificat de signature expiré ou compromis doit avoir une procédure de remplacement prévue avant d’en avoir besoin."},
          {"t":"p","text":"Enfin, ne laissez pas les exceptions s’accumuler : chaque dossier autorisé en écriture par les utilisateurs dans la politique de contrôle d’application est une porte ouverte. Vérifiez les règles fondées sur un chemin, préférez celles fondées sur l’éditeur ou l’empreinte, et observez d’abord la politique en mode audit avant de la faire appliquer. Les événements du mode audit indiquent précisément ce qui serait bloqué."},
          {"t":"p","text":"Prévoyez une procédure de dérogation rapide et tracée, pour qu’un administrateur bloqué en urgence ne soit pas tenté de désactiver toute la protection sur la machine."},
          {"t":"p","text":"Consignez enfin chaque changement de politique avec sa date et son auteur, pour comprendre rapidement pourquoi un script cesse de fonctionner."}
        ]
      }
    ],
    "useCases": [
      "Relever les administrateurs locaux d’un poste et les comparer à la référence.",
      "Rechercher les échecs de connexion récents.",
      "Déléguer une action précise sans droits d’administrateur."
    ],
    "commonMistakes": [
      "Prendre la stratégie d’exécution pour une protection.",
      "Écrire un mot de passe dans un script.",
      "Exécuter un script téléchargé sans le lire.",
      "Laisser les journaux sur la seule machine observée."
    ],
    "bestPractices": [
      "Activer la journalisation des blocs de script et la transcription.",
      "Comparer à une référence.",
      "Simuler avec -WhatIf avant de modifier.",
      "Déléguer avec JEA plutôt qu’avec des droits complets."
    ],
    "keyPoints": [
      "Le pipeline transmet des objets.",
      "La stratégie d’exécution n’est pas une barrière de sécurité.",
      "Journaliser le code exécuté rend les abus visibles.",
      "Les journaux peuvent contenir des secrets.",
      "Déléguer des actions, pas des droits complets."
    ]
  },
  "practice": [
    {
      "id": "inventaire",
      "kind": "guided",
      "title": "Comparer les administrateurs",
      "context": [
        {
          "t": "p",
          "text": "La référence d’un poste liste deux administrateurs locaux."
        }
      ],
      "steps": [
        "Écrivez la commande de relevé.",
        "Dites comment comparer.",
        "Que faire d’un compte en plus ?"
      ]
    },
    {
      "id": "analyser",
      "kind": "analysis",
      "title": "Examiner une ligne de commande",
      "context": [
        {
          "t": "code",
          "lang": "text",
          "code": "winword.exe -> powershell.exe -WindowStyle Hidden -EncodedCommand <contenu codé>"
        }
      ],
      "steps": [
        "Relevez ce qui est anormal.",
        "Dites comment voir le code réel.",
        "Proposez les suites."
      ]
    },
      {
        "id": "labo-powershell-logging",
        "kind": "analysis",
        "title": "Lire les blocs de script PowerShell",
        "labId": "powershell-logging-lab",
        "context": [
          {
            "t": "p",
            "text": "Analysez des blocs de script journalisés comme le ferait un analyste."
          }
        ],
        "steps": [
          "Ouvrez le laboratoire et racontez la séquence en une phrase par bloc.",
          "Proposez deux réglages qui auraient limité l’attaque."
        ]
      },
      {
        "id": "cas-terrain",
        "kind": "case",
        "title": "Un script encodé dans les journaux",
        "context": [
          {
            "t": "p",
            "text": "La journalisation montre un lancement de PowerShell avec une commande encodée sur un poste comptable."
          }
        ],
        "steps": [
          "Décoder sans exécuter.",
          "Relier l’événement au compte et au processus parent.",
          "Décider des actions immédiates."
        ]
      }
  ],
  "resources": [
    {
      "title": "Microsoft Learn — à propos des stratégies d’exécution",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies"
    },
    {
      "title": "Microsoft Learn — à propos de la journalisation",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows"
    },
    {
      "title": "Microsoft Learn — Just Enough Administration",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/overview"
    },
    {
      "title": "Microsoft Learn — Get-WinEvent",
      "source": "Microsoft",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent"
    }
  ]
};

export const body: CourseBody = { ...content, questions };
