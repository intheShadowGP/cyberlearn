import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "g-git-q1",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Qu’est-ce qu’un commit Git ?",
    "o": [
      "Un instantané du projet relié à ses parents",
      "Une copie complète du serveur de production",
      "Un droit d’accès accordé à un collaborateur",
      "Un test automatique lancé à chaque envoi"
    ],
    "e": "Chaque commit enregistre un état, un auteur, un message et le lien avec l’état précédent.",
    "w": {
      "1": "Git ne sauvegarde pas le serveur.",
      "2": "Les droits sont gérés par la plateforme.",
      "3": "Les tests relèvent de l’intégration continue."
    }
  },
  {
    "id": "g-git-q2",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Quelle commande montre ce que contiendra le prochain commit ?",
    "o": [
      "`git diff --staged`",
      "`git log --oneline`",
      "`git branch --list`",
      "`git clone --depth 1`"
    ],
    "e": "L’option `--staged` compare la zone préparée au dernier commit.",
    "w": {
      "1": "Elle liste le passé, pas le prochain commit.",
      "2": "Elle liste les branches.",
      "3": "Elle copie un dépôt distant."
    }
  },
  {
    "id": "g-git-q3",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-history"
    ],
    "p": "Le nom d’auteur inscrit dans un commit prouve qui l’a réellement écrit.",
    "v": false,
    "e": "Ce champ est librement configurable ; il faut une signature vérifiée ou les journaux de la plateforme."
  },
  {
    "id": "g-git-q4",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-history"
    ],
    "p": "Que désigne une branche dans Git ?",
    "o": [
      "Une étiquette mobile pointant sur un commit",
      "Une copie physique de tous les fichiers du projet",
      "Un serveur distant de secours",
      "Un fichier listant les exclusions"
    ],
    "e": "Créer une branche est instantané : seule une référence est ajoutée. La branche avance d’elle-même à chaque nouveau commit.",
    "w": {
      "1": "Les fichiers ne sont pas dupliqués.",
      "2": "Une branche n’est pas une machine.",
      "3": "C’est le rôle de `.gitignore`."
    }
  },
  {
    "id": "g-git-q5",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-history"
    ],
    "p": "Pourquoi réécrire un ancien commit change-t-il les identifiants suivants ?",
    "o": [
      "Chaque empreinte inclut celle du parent",
      "Git numérote les commits les uns après les autres",
      "La date du jour est ajoutée partout",
      "Le serveur attribue de nouveaux numéros"
    ],
    "e": "L’identifiant dépend du contenu et des parents : la modification se propage à tous les descendants.",
    "w": {
      "1": "Les identifiants sont des empreintes, pas des numéros.",
      "2": "La date du jour n’entre pas dans les commits déjà enregistrés.",
      "3": "Les identifiants sont calculés localement."
    }
  },
  {
    "id": "g-git-q6",
    "t": "short",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Quelle commande Git affiche l’historique des commits ? (deux mots)",
    "a": [
      "git log"
    ],
    "e": "`git log` liste les commits ; `--oneline` les résume et `-p` montre les changements."
  },
  {
    "id": "g-git-q7",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Que faire en premier après avoir publié un jeton d’accès ?",
    "o": [
      "Le révoquer et en émettre un nouveau",
      "Le supprimer simplement dans un nouveau commit",
      "Renommer le fichier qui le contient",
      "Ajouter ce fichier au `.gitignore`"
    ],
    "e": "Tant que le jeton est valide, chaque copie de l’historique permet de l’utiliser.",
    "w": {
      "1": "Il reste lisible dans l’historique.",
      "2": "Le contenu passé est inchangé.",
      "3": "Cela n’agit pas sur un fichier suivi."
    }
  },
  {
    "id": "g-git-q8",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Ajouter un fichier déjà suivi au `.gitignore` le retire de l’historique.",
    "v": false,
    "e": "`.gitignore` ne concerne que les fichiers non suivis et ne modifie aucun commit passé."
  },
  {
    "id": "g-git-q9",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Où un programme devrait-il lire un mot de passe de base de données ?",
    "o": [
      "Dans l’environnement ou un coffre",
      "Dans une constante du code source",
      "Dans le message du dernier commit",
      "Dans le nom de la branche active"
    ],
    "e": "Le secret reste hors du dépôt et peut être changé sans modifier le code.",
    "w": {
      "1": "Il serait enregistré dans l’historique.",
      "2": "Les messages sont conservés et visibles.",
      "3": "Les noms de branche sont publics dans le dépôt."
    }
  },
  {
    "id": "g-git-q10",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "Quelle limite ont les outils d’analyse de secrets ?",
    "o": [
      "Un mot de passe banal peut leur échapper",
      "Ils suppriment le code qu’ils analysent",
      "Ils exigent de publier le dépôt entier",
      "Ils remplacent les tests du projet"
    ],
    "e": "Ils reconnaissent surtout des formats connus ou des chaînes très aléatoires. Un secret sans motif particulier reste donc à surveiller autrement.",
    "w": {
      "1": "Ils signalent sans détruire.",
      "2": "L’analyse peut rester locale ou privée.",
      "3": "Ils ne testent pas le comportement."
    }
  },
  {
    "id": "g-git-q11",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "Que doit contenir un fichier d’exemple de configuration versionné ?",
    "o": [
      "Les noms des variables et des valeurs factices",
      "Les valeurs réelles de l’environnement de test",
      "Les mots de passe chiffrés de chaque membre",
      "Une copie du fichier `.env` de production"
    ],
    "e": "Il documente ce qu’il faut fournir sans divulguer aucune valeur.",
    "w": {
      "1": "Même un test peut donner accès à des données.",
      "2": "Des secrets chiffrés restent des secrets exposés.",
      "3": "Ce serait publier la production."
    }
  },
  {
    "id": "g-git-q12",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "Quelles habitudes réduisent le risque d’enregistrer un secret ? (plusieurs réponses)",
    "o": [
      "Relire les changements préparés",
      "Ajouter les fichiers nommément",
      "Tout ajouter sans regarder",
      "Désactiver les analyses pour aller vite"
    ],
    "k": 2,
    "e": "Voir exactement ce qui part évite d’embarquer un fichier oublié.",
    "w": {
      "2": "C’est ainsi qu’un `.env` se retrouve publié.",
      "3": "On retire une protection utile."
    }
  },
  {
    "id": "g-git-q13",
    "t": "truefalse",
    "d": 3,
    "s": [
      "g-git-secrets"
    ],
    "p": "Réécrire l’historique suffit à garantir qu’un secret publié n’existe plus nulle part.",
    "v": false,
    "e": "Des clones, des forks, des caches ou des journaux peuvent en garder une copie. Seul le remplacement du secret met réellement fin au risque."
  },
  {
    "id": "g-git-q14",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Pourquoi exiger une approbation avant de fusionner sur la branche principale ?",
    "o": [
      "Pour qu’une autre personne voie le changement",
      "Pour réduire la taille totale du dépôt distant",
      "Pour accélérer la construction du site",
      "Pour supprimer les anciennes branches"
    ],
    "e": "Un second regard détecte des erreurs et empêche une seule personne d’introduire un changement inaperçu.",
    "w": {
      "1": "La revue n’allège pas le dépôt.",
      "2": "La construction n’est pas accélérée.",
      "3": "Le nettoyage des branches est autre chose."
    }
  },
  {
    "id": "g-git-q15",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Quel risque présente une poussée forcée sur une branche partagée ?",
    "o": [
      "Faire disparaître des commits d’autres personnes",
      "Chiffrer le contenu du dépôt sans aucune phrase de passe",
      "Publier automatiquement les secrets",
      "Bloquer définitivement les comptes"
    ],
    "e": "L’historique distant est remplacé par le vôtre : ce qui n’y figure pas n’est plus référencé.",
    "w": {
      "1": "Git ne chiffre pas ainsi.",
      "2": "La poussée forcée ne publie rien de plus par elle-même.",
      "3": "Les comptes ne sont pas touchés."
    }
  },
  {
    "id": "g-git-q16",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Demander une nouvelle revue après de nouveaux commits empêche d’ajouter du code après approbation.",
    "v": true,
    "e": "Sans cette règle, l’approbation porte sur une version qui n’est plus celle fusionnée."
  },
  {
    "id": "g-git-q17",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Quelles règles protègent utilement une branche déployée ? (plusieurs réponses)",
    "o": [
      "Demande de fusion obligatoire",
      "Tests réussis avant fusion",
      "Interdiction de la poussée forcée",
      "Écriture directe pour tous",
      "Fusion sans relecture le soir"
    ],
    "k": 3,
    "e": "Ces trois règles imposent un passage contrôlé et préservent l’historique.",
    "w": {
      "3": "Elle annule toute protection.",
      "4": "L’heure ne dispense pas de relire."
    }
  },
  {
    "id": "g-git-q18",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-branch"
    ],
    "p": "Un correctif urgent doit passer en pleine nuit et personne ne peut relire. Quelle conduite est la plus saine ?",
    "o": [
      "Exception tracée, puis relecture au plus tôt",
      "Désactiver définitivement les règles de branche",
      "Partager le compte administrateur à l’équipe",
      "Réécrire l’historique pour effacer l’action"
    ],
    "e": "L’urgence est prévue : on garde la trace et on rattrape le contrôle après.",
    "w": {
      "1": "La protection disparaîtrait pour la suite.",
      "2": "On perdrait toute attribution.",
      "3": "Effacer les traces aggrave le problème."
    }
  },
  {
    "id": "g-git-q19",
    "t": "short",
    "d": 2,
    "s": [
      "g-git-branch"
    ],
    "p": "Comment s’appelle l’envoi qui remplace l’historique distant ? (option de `git push`, avec tirets)",
    "a": [
      "--force",
      "-f"
    ],
    "e": "`git push --force` remplace la référence distante ; il faut l’interdire sur les branches protégées."
  },
  {
    "id": "g-git-q20",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-review"
    ],
    "p": "Quelle question relève d’une revue orientée sécurité ?",
    "o": [
      "Qui a le droit d’effectuer cette action ?",
      "Les accolades sont-elles toutes bien alignées ?",
      "Le nom de la variable est-il joli ?",
      "Le fichier tient-il sur un seul écran ?"
    ],
    "e": "L’autorisation manquante est une faille fréquente qu’un outil détecte mal.",
    "w": {
      "1": "Cela relève du formatage automatique.",
      "2": "C’est une préférence de style.",
      "3": "La longueur n’est pas un critère de sécurité."
    }
  },
  {
    "id": "g-git-q21",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Pourquoi préférer de petites demandes de fusion ?",
    "o": [
      "Elles sont réellement lues et comprises",
      "Elles n’ont jamais besoin de tests",
      "Elles contournent les règles de branche",
      "Elles effacent l’ancien historique"
    ],
    "e": "L’attention d’un relecteur baisse vite avec le volume. De grandes modifications finissent approuvées sans avoir été comprises.",
    "w": {
      "1": "Un petit changement peut casser beaucoup.",
      "2": "Les règles s’appliquent pareillement.",
      "3": "L’historique est conservé."
    }
  },
  {
    "id": "g-git-q22",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Quel fichier d’une demande de fusion mérite une attention particulière ?",
    "o": [
      "La définition du pipeline de construction",
      "Une correction dans le fichier de licence",
      "Une image ajoutée à la documentation",
      "Une faute corrigée dans le guide"
    ],
    "e": "Ce fichier commande du code exécuté avec des droits et parfois des secrets.",
    "w": {
      "1": "Elle n’exécute rien.",
      "2": "Le risque est faible comparé à un pipeline.",
      "3": "Aucune exécution n’en découle."
    }
  },
  {
    "id": "g-git-q23",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-review"
    ],
    "p": "Une route prend un identifiant dans l’URL et renvoie la facture correspondante. Quel manque signaler ?",
    "o": [
      "Aucune vérification du propriétaire",
      "Aucun commentaire au-dessus",
      "Aucune mise en cache du résultat",
      "Aucune pagination des résultats"
    ],
    "e": "Changer l’identifiant donnerait accès aux factures d’autrui.",
    "w": {
      "1": "Sans effet sur la sécurité.",
      "2": "C’est une question de performance.",
      "3": "La pagination ne protège pas la facture d’autrui."
    }
  },
  {
    "id": "g-git-q24",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-review"
    ],
    "p": "Des tests automatiques réussis remplacent complètement la relecture humaine.",
    "v": false,
    "e": "Les tests vérifient ce qu’on a prévu ; la relecture cherche aussi ce qui manque."
  },
  {
    "id": "g-git-q25",
    "t": "multi",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "Que vérifier sur une nouvelle dépendance ? (plusieurs réponses)",
    "o": [
      "Son utilité réelle",
      "Son nom exact et son origine",
      "Son entretien et ses alertes",
      "Sa seule place dans les classements",
      "Le nombre de lettres du nom"
    ],
    "k": 3,
    "e": "Un nom presque identique à une bibliothèque connue est une ruse courante.",
    "w": {
      "3": "La popularité ne prouve ni entretien ni innocuité.",
      "4": "Un logo ne dit rien de la sûreté d’une bibliothèque."
    }
  },
  {
    "id": "g-git-q26",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-access"
    ],
    "p": "Quelle mesure protège le mieux le compte d’un contributeur ?",
    "o": [
      "L’authentification à plusieurs facteurs",
      "Un mot de passe partagé en équipe",
      "Un jeton sans date d’expiration",
      "Un dépôt rendu très volumineux"
    ],
    "e": "Un mot de passe volé ne suffit plus pour se connecter. Un jeton dédié se révoque aussi sans toucher aux autres usages.",
    "w": {
      "1": "Le partage supprime l’attribution.",
      "2": "Un jeton permanent reste exploitable indéfiniment.",
      "3": "La taille ne protège rien."
    }
  },
  {
    "id": "g-git-q27",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Quel réglage convient à un jeton utilisé par un script de publication ?",
    "o": [
      "Périmètre étroit et expiration",
      "Tous les droits sur tous les dépôts",
      "Le mot de passe principal du compte",
      "Une valeur écrite dans le script"
    ],
    "e": "En cas de fuite, les dégâts sont limités en portée et en durée. Donnez-lui aussi une date d’expiration aussi courte que possible.",
    "w": {
      "1": "Une fuite toucherait tout.",
      "2": "Il donnerait accès à tout le compte.",
      "3": "Il serait enregistré dans le dépôt."
    }
  },
  {
    "id": "g-git-q28",
    "t": "single",
    "d": 3,
    "s": [
      "g-git-access"
    ],
    "p": "Pourquoi ne pas fournir les secrets de déploiement aux exécutions de CI d’une contribution externe ?",
    "o": [
      "Le code proposé pourrait les exfiltrer",
      "La construction deviendrait trop lente",
      "Les tests ne pourraient plus s’afficher",
      "La licence du projet l’interdit toujours"
    ],
    "e": "La CI exécute les scripts fournis : avec les secrets, un contributeur malveillant les lit. C’est pourquoi ces exécutions sont lancées sans secrets sensibles.",
    "w": {
      "1": "La durée n’est pas l’enjeu.",
      "2": "Les résultats restent visibles.",
      "3": "Aucune licence ne traite ce point."
    }
  },
  {
    "id": "g-git-q29",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Une étiquette de version tierce peut être redirigée vers un autre contenu sans modifier votre dépôt.",
    "v": true,
    "e": "D’où l’intérêt d’épingler sur un identifiant immuable. L’empreinte complète d’un commit joue ce rôle d’identifiant fixe."
  },
  {
    "id": "g-git-q30",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-access"
    ],
    "p": "Que faire des accès d’une personne qui quitte le projet ?",
    "o": [
      "Les retirer et révoquer ses jetons",
      "Les conserver au cas où elle revienne",
      "Les transmettre à son remplaçant",
      "Les rendre publics pour l’équipe"
    ],
    "e": "Un accès inutilisé est un risque sans bénéfice. La plupart des départs doivent déclencher cette revue sans attendre.",
    "w": {
      "1": "Il reste exploitable entre-temps.",
      "2": "Chacun doit avoir ses propres identifiants.",
      "3": "Cela multiplie les utilisateurs d’un même secret."
    }
  },
  {
    "id": "g-git-q31",
    "t": "short",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Quel sigle désigne l’automatisation qui construit et teste le code à chaque changement ?",
    "a": [
      "CI"
    ],
    "e": "CI pour « continuous integration », intégration continue. Elle exécute les étapes décrites dans le dépôt à chaque envoi."
  },
  {
    "id": "g-git-q32",
    "t": "open",
    "d": 2,
    "s": [
      "g-git-secrets"
    ],
    "p": "Un collègue a poussé un mot de passe puis l’a effacé une minute plus tard. Expliquez-lui ce qu’il faut faire.",
    "m": "Considérer le mot de passe comme compromis : le changer immédiatement, vérifier les journaux d’usage, puis éventuellement nettoyer l’historique avec l’accord de l’équipe et mettre en place une analyse avant envoi.",
    "c": [
      "Change le secret sans attendre",
      "Explique que l’historique le conserve",
      "Propose une prévention"
    ],
    "e": "La durée d’exposition courte ne garantit pas l’absence de copie. Le nettoyage de l’historique ne remplace jamais ce changement."
  },
  {
    "id": "g-git-q33",
    "t": "open",
    "d": 3,
    "s": [
      "g-git-review",
      "g-git-branch"
    ],
    "p": "Décrivez comment organiser la revue pour qu’elle reste un contrôle réel et non une formalité.",
    "m": "Des changements petits et décrits, un relecteur désigné différent de l’auteur, une liste de points de sécurité, une attention aux fichiers exécutés, des contrôles automatiques en complément et une nouvelle revue après modification.",
    "c": [
      "Taille et description des changements",
      "Relecteur indépendant et points à vérifier",
      "Lien avec les règles de branche ou la CI"
    ],
    "e": "La revue vaut par le temps et l’attention qu’on lui permet. Des contrôles automatiques aident sans décider à la place du relecteur."
  },
  {
    "id": "g-git-q34",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-history"
    ],
    "p": "Quelle commande annule un changement déjà partagé sans réécrire l’historique ?",
    "o": [
      "`git revert`",
      "`git reset --hard`",
      "`git push --force`",
      "`git branch -D`"
    ],
    "e": "`git revert` ajoute un commit qui inverse le changement : rien du passé n’est effacé.",
    "w": {
      "1": "Il déplace la branche et peut faire perdre du travail.",
      "2": "Il remplace l’historique distant.",
      "3": "Il supprime une étiquette de branche."
    }
  },
  {
    "id": "g-git-q35",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-history",
      "g-git-review"
    ],
    "p": "Que doit expliquer en priorité un message de commit ?",
    "o": [
      "La raison du changement",
      "La liste de chaque caractère modifié",
      "Le temps passé à l’écrire",
      "Le modèle de l’ordinateur utilisé"
    ],
    "e": "Le détail des lignes figure déjà dans le diff ; la motivation, elle, se perd si on ne l’écrit pas.",
    "w": {
      "1": "Le diff montre déjà ces détails.",
      "2": "La durée n’aide pas à comprendre le changement.",
      "3": "Sans utilité pour la maintenance."
    }
  },
  {
    "id": "g-git-q36",
    "t": "single",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Pourquoi préférer des branches de courte durée ?",
    "o": [
      "Elles divergent moins de la principale",
      "Elles n’ont pas besoin d’être relues",
      "Elles contournent les tests requis",
      "Elles masquent leur auteur réel"
    ],
    "e": "Moins de divergence signifie moins de conflits et des changements plus faciles à relire.",
    "w": {
      "1": "La revue reste nécessaire.",
      "2": "Les règles s’appliquent à toutes.",
      "3": "L’auteur est consigné de la même façon."
    }
  },
  {
    "id": "g-git-q37",
    "t": "truefalse",
    "d": 2,
    "s": [
      "g-git-review"
    ],
    "p": "La résolution d’un conflit peut introduire une erreur et mérite d’être relue.",
    "v": true,
    "e": "Le résultat n’existait dans aucune des deux branches : c’est un changement nouveau."
  },
  {
    "id": "g-git-q38",
    "t": "truefalse",
    "d": 1,
    "s": [
      "g-git-branch"
    ],
    "p": "Développer directement sur la branche déployée est la façon la plus sûre de travailler à plusieurs.",
    "v": false,
    "e": "Sans branche séparée, aucun contrôle ne s’intercale avant la mise en ligne."
  },
  {
    "id": "g-git-q39",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access",
      "g-git-history"
    ],
    "p": "Qu’apporte la signature d’un commit ?",
    "o": [
      "La preuve qu’une clé donnée l’a validé",
      "Le chiffrement de tout le dépôt",
      "La garantie que le code est sans faille",
      "La suppression des secrets qu’il contient"
    ],
    "e": "La signature relie le commit au détenteur d’une clé ; elle ne dit rien de la qualité du code.",
    "w": {
      "1": "Le contenu reste lisible.",
      "2": "Un code signé peut être vulnérable.",
      "3": "Elle ne modifie pas le contenu."
    }
  },
  {
    "id": "g-git-q40",
    "t": "short",
    "d": 1,
    "s": [
      "g-git-secrets"
    ],
    "p": "Quel fichier liste les chemins que Git ne doit pas suivre ?",
    "a": [
      ".gitignore",
      "gitignore"
    ],
    "e": "`.gitignore` s’applique aux fichiers non encore suivis et se versionne avec le projet."
  },
  {
    "id": "g-git-q41",
    "t": "single",
    "d": 2,
    "s": [
      "g-git-access"
    ],
    "p": "Comment référencer une action tierce pour éviter qu’elle change à votre insu ?",
    "o": [
      "Par l’identifiant complet du commit",
      "Par une étiquette « latest »",
      "Par le nom de sa branche principale",
      "Par son numéro de version majeure"
    ],
    "e": "L’identifiant d’un commit désigne un contenu précis, contrairement à une étiquette mobile.",
    "w": {
      "1": "Elle suit toute nouvelle version.",
      "2": "La branche avance à chaque commit.",
      "3": "Une étiquette de version peut être déplacée."
    }
  }
];
