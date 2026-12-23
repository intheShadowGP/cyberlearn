// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "g-git-securite",
  questions: {
    "g-git-q1": {
      "type": "single",
      "correct": "b",
      "explanation": "Chaque commit enregistre un état, un auteur, un message et le lien avec l’état précédent.",
      "whyWrong": {
        "d": "Git ne sauvegarde pas le serveur.",
        "c": "Les droits sont gérés par la plateforme.",
        "a": "Les tests relèvent de l’intégration continue."
      }
    },
    "g-git-q2": {
      "type": "single",
      "correct": "d",
      "explanation": "L’option `--staged` compare la zone préparée au dernier commit.",
      "whyWrong": {
        "c": "Elle liste le passé, pas le prochain commit.",
        "a": "Elle liste les branches.",
        "b": "Elle copie un dépôt distant."
      }
    },
    "g-git-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Ce champ est librement configurable ; il faut une signature vérifiée ou les journaux de la plateforme."
    },
    "g-git-q4": {
      "type": "single",
      "correct": "a",
      "explanation": "Créer une branche est instantané : seule une référence est ajoutée. La branche avance d’elle-même à chaque nouveau commit.",
      "whyWrong": {
        "c": "Les fichiers ne sont pas dupliqués.",
        "b": "Une branche n’est pas une machine.",
        "d": "C’est le rôle de `.gitignore`."
      }
    },
    "g-git-q5": {
      "type": "single",
      "correct": "c",
      "explanation": "L’identifiant dépend du contenu et des parents : la modification se propage à tous les descendants.",
      "whyWrong": {
        "d": "Les identifiants sont des empreintes, pas des numéros.",
        "a": "La date du jour n’entre pas dans les commits déjà enregistrés.",
        "b": "Les identifiants sont calculés localement."
      }
    },
    "g-git-q6": {
      "type": "short",
      "accepted": [
        "git log"
      ],
      "explanation": "`git log` liste les commits ; `--oneline` les résume et `-p` montre les changements."
    },
    "g-git-q7": {
      "type": "single",
      "correct": "b",
      "explanation": "Tant que le jeton est valide, chaque copie de l’historique permet de l’utiliser.",
      "whyWrong": {
        "c": "Il reste lisible dans l’historique.",
        "a": "Le contenu passé est inchangé.",
        "d": "Cela n’agit pas sur un fichier suivi."
      }
    },
    "g-git-q8": {
      "type": "truefalse",
      "correct": false,
      "explanation": "`.gitignore` ne concerne que les fichiers non suivis et ne modifie aucun commit passé."
    },
    "g-git-q9": {
      "type": "single",
      "correct": "c",
      "explanation": "Le secret reste hors du dépôt et peut être changé sans modifier le code.",
      "whyWrong": {
        "d": "Il serait enregistré dans l’historique.",
        "a": "Les messages sont conservés et visibles.",
        "b": "Les noms de branche sont publics dans le dépôt."
      }
    },
    "g-git-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Ils reconnaissent surtout des formats connus ou des chaînes très aléatoires. Un secret sans motif particulier reste donc à surveiller autrement.",
      "whyWrong": {
        "c": "Ils signalent sans détruire.",
        "d": "L’analyse peut rester locale ou privée.",
        "b": "Ils ne testent pas le comportement."
      }
    },
    "g-git-q11": {
      "type": "single",
      "correct": "d",
      "explanation": "Il documente ce qu’il faut fournir sans divulguer aucune valeur.",
      "whyWrong": {
        "b": "Même un test peut donner accès à des données.",
        "c": "Des secrets chiffrés restent des secrets exposés.",
        "a": "Ce serait publier la production."
      }
    },
    "g-git-q12": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Voir exactement ce qui part évite d’embarquer un fichier oublié.",
      "whyWrong": {
        "b": "C’est ainsi qu’un `.env` se retrouve publié.",
        "c": "On retire une protection utile."
      }
    },
    "g-git-q13": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Des clones, des forks, des caches ou des journaux peuvent en garder une copie. Seul le remplacement du secret met réellement fin au risque."
    },
    "g-git-q14": {
      "type": "single",
      "correct": "c",
      "explanation": "Un second regard détecte des erreurs et empêche une seule personne d’introduire un changement inaperçu.",
      "whyWrong": {
        "d": "La revue n’allège pas le dépôt.",
        "b": "La construction n’est pas accélérée.",
        "a": "Le nettoyage des branches est autre chose."
      }
    },
    "g-git-q15": {
      "type": "single",
      "correct": "d",
      "explanation": "L’historique distant est remplacé par le vôtre : ce qui n’y figure pas n’est plus référencé.",
      "whyWrong": {
        "b": "Git ne chiffre pas ainsi.",
        "a": "La poussée forcée ne publie rien de plus par elle-même.",
        "c": "Les comptes ne sont pas touchés."
      }
    },
    "g-git-q16": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Sans cette règle, l’approbation porte sur une version qui n’est plus celle fusionnée."
    },
    "g-git-q17": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Ces trois règles imposent un passage contrôlé et préservent l’historique.",
      "whyWrong": {
        "e": "Elle annule toute protection.",
        "b": "L’heure ne dispense pas de relire."
      }
    },
    "g-git-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "L’urgence est prévue : on garde la trace et on rattrape le contrôle après.",
      "whyWrong": {
        "a": "La protection disparaîtrait pour la suite.",
        "d": "On perdrait toute attribution.",
        "c": "Effacer les traces aggrave le problème."
      }
    },
    "g-git-q19": {
      "type": "short",
      "accepted": [
        "--force",
        "-f"
      ],
      "explanation": "`git push --force` remplace la référence distante ; il faut l’interdire sur les branches protégées."
    },
    "g-git-q20": {
      "type": "single",
      "correct": "a",
      "explanation": "L’autorisation manquante est une faille fréquente qu’un outil détecte mal.",
      "whyWrong": {
        "c": "Cela relève du formatage automatique.",
        "d": "C’est une préférence de style.",
        "b": "La longueur n’est pas un critère de sécurité."
      }
    },
    "g-git-q21": {
      "type": "single",
      "correct": "a",
      "explanation": "L’attention d’un relecteur baisse vite avec le volume. De grandes modifications finissent approuvées sans avoir été comprises.",
      "whyWrong": {
        "d": "Un petit changement peut casser beaucoup.",
        "c": "Les règles s’appliquent pareillement.",
        "b": "L’historique est conservé."
      }
    },
    "g-git-q22": {
      "type": "single",
      "correct": "c",
      "explanation": "Ce fichier commande du code exécuté avec des droits et parfois des secrets.",
      "whyWrong": {
        "a": "Elle n’exécute rien.",
        "d": "Le risque est faible comparé à un pipeline.",
        "b": "Aucune exécution n’en découle."
      }
    },
    "g-git-q23": {
      "type": "single",
      "correct": "b",
      "explanation": "Changer l’identifiant donnerait accès aux factures d’autrui.",
      "whyWrong": {
        "c": "Sans effet sur la sécurité.",
        "d": "C’est une question de performance.",
        "a": "La pagination ne protège pas la facture d’autrui."
      }
    },
    "g-git-q24": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Les tests vérifient ce qu’on a prévu ; la relecture cherche aussi ce qui manque."
    },
    "g-git-q25": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "e"
      ],
      "explanation": "Un nom presque identique à une bibliothèque connue est une ruse courante.",
      "whyWrong": {
        "a": "La popularité ne prouve ni entretien ni innocuité.",
        "d": "Un logo ne dit rien de la sûreté d’une bibliothèque."
      }
    },
    "g-git-q26": {
      "type": "single",
      "correct": "d",
      "explanation": "Un mot de passe volé ne suffit plus pour se connecter. Un jeton dédié se révoque aussi sans toucher aux autres usages.",
      "whyWrong": {
        "c": "Le partage supprime l’attribution.",
        "b": "Un jeton permanent reste exploitable indéfiniment.",
        "a": "La taille ne protège rien."
      }
    },
    "g-git-q27": {
      "type": "single",
      "correct": "c",
      "explanation": "En cas de fuite, les dégâts sont limités en portée et en durée. Donnez-lui aussi une date d’expiration aussi courte que possible.",
      "whyWrong": {
        "d": "Une fuite toucherait tout.",
        "a": "Il donnerait accès à tout le compte.",
        "b": "Il serait enregistré dans le dépôt."
      }
    },
    "g-git-q28": {
      "type": "single",
      "correct": "a",
      "explanation": "La CI exécute les scripts fournis : avec les secrets, un contributeur malveillant les lit. C’est pourquoi ces exécutions sont lancées sans secrets sensibles.",
      "whyWrong": {
        "c": "La durée n’est pas l’enjeu.",
        "d": "Les résultats restent visibles.",
        "b": "Aucune licence ne traite ce point."
      }
    },
    "g-git-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "D’où l’intérêt d’épingler sur un identifiant immuable. L’empreinte complète d’un commit joue ce rôle d’identifiant fixe."
    },
    "g-git-q30": {
      "type": "single",
      "correct": "d",
      "explanation": "Un accès inutilisé est un risque sans bénéfice. La plupart des départs doivent déclencher cette revue sans attendre.",
      "whyWrong": {
        "b": "Il reste exploitable entre-temps.",
        "a": "Chacun doit avoir ses propres identifiants.",
        "c": "Cela multiplie les utilisateurs d’un même secret."
      }
    },
    "g-git-q31": {
      "type": "short",
      "accepted": [
        "CI"
      ],
      "explanation": "CI pour « continuous integration », intégration continue. Elle exécute les étapes décrites dans le dépôt à chaque envoi."
    },
    "g-git-q32": {
      "type": "open",
      "model": "Considérer le mot de passe comme compromis : le changer immédiatement, vérifier les journaux d’usage, puis éventuellement nettoyer l’historique avec l’accord de l’équipe et mettre en place une analyse avant envoi.",
      "criteria": [
        "Change le secret sans attendre",
        "Explique que l’historique le conserve",
        "Propose une prévention"
      ],
      "explanation": "La durée d’exposition courte ne garantit pas l’absence de copie. Le nettoyage de l’historique ne remplace jamais ce changement."
    },
    "g-git-q33": {
      "type": "open",
      "model": "Des changements petits et décrits, un relecteur désigné différent de l’auteur, une liste de points de sécurité, une attention aux fichiers exécutés, des contrôles automatiques en complément et une nouvelle revue après modification.",
      "criteria": [
        "Taille et description des changements",
        "Relecteur indépendant et points à vérifier",
        "Lien avec les règles de branche ou la CI"
      ],
      "explanation": "La revue vaut par le temps et l’attention qu’on lui permet. Des contrôles automatiques aident sans décider à la place du relecteur."
    },
    "g-git-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "`git revert` ajoute un commit qui inverse le changement : rien du passé n’est effacé.",
      "whyWrong": {
        "a": "Il déplace la branche et peut faire perdre du travail.",
        "c": "Il remplace l’historique distant.",
        "d": "Il supprime une étiquette de branche."
      }
    },
    "g-git-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Le détail des lignes figure déjà dans le diff ; la motivation, elle, se perd si on ne l’écrit pas.",
      "whyWrong": {
        "b": "Le diff montre déjà ces détails.",
        "a": "La durée n’aide pas à comprendre le changement.",
        "d": "Sans utilité pour la maintenance."
      }
    },
    "g-git-q36": {
      "type": "single",
      "correct": "d",
      "explanation": "Moins de divergence signifie moins de conflits et des changements plus faciles à relire.",
      "whyWrong": {
        "c": "La revue reste nécessaire.",
        "b": "Les règles s’appliquent à toutes.",
        "a": "L’auteur est consigné de la même façon."
      }
    },
    "g-git-q37": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le résultat n’existait dans aucune des deux branches : c’est un changement nouveau."
    },
    "g-git-q38": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Sans branche séparée, aucun contrôle ne s’intercale avant la mise en ligne."
    },
    "g-git-q39": {
      "type": "single",
      "correct": "a",
      "explanation": "La signature relie le commit au détenteur d’une clé ; elle ne dit rien de la qualité du code.",
      "whyWrong": {
        "d": "Le contenu reste lisible.",
        "b": "Un code signé peut être vulnérable.",
        "c": "Elle ne modifie pas le contenu."
      }
    },
    "g-git-q40": {
      "type": "short",
      "accepted": [
        ".gitignore",
        "gitignore"
      ],
      "explanation": "`.gitignore` s’applique aux fichiers non encore suivis et se versionne avec le projet."
    },
    "g-git-q41": {
      "type": "single",
      "correct": "b",
      "explanation": "L’identifiant d’un commit désigne un contenu précis, contrairement à une étiquette mobile.",
      "whyWrong": {
        "d": "Elle suit toute nouvelle version.",
        "c": "La branche avance à chaque commit.",
        "a": "Une étiquette de version peut être déplacée."
      }
    }
  },
};
