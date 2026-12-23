// Fichier GÉNÉRÉ par `npm run banks` à partir de bank.ts — ne pas modifier à la main.
import type { CourseCorrections } from '../../types';

export const corrections: CourseCorrections = {
  courseId: "b-messagerie-spf-dkim-dmarc",
  questions: {
    "mailauth-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "SPF énumère les adresses et serveurs autorisés pour le domaine d’enveloppe.",
      "whyWrong": {
        "b": "C’est le rôle de l’enregistrement DKIM.",
        "d": "C’est le rôle de DMARC.",
        "c": "Aucun de ces mécanismes ne fait cela."
      }
    },
    "mailauth-q2": {
      "type": "single",
      "correct": "b",
      "explanation": "SPF porte sur l’identité d’enveloppe (ou HELO), pas sur ce que le lecteur voit.",
      "whyWrong": {
        "d": "SPF ignore cet en-tête ; DMARC fait le lien.",
        "c": "L’adresse de réponse n’est pas vérifiée.",
        "a": "Il n’intervient pas dans l’évaluation."
      }
    },
    "mailauth-q3": {
      "type": "single",
      "correct": "c",
      "explanation": "La RFC 7208 interdit qu’une évaluation sélectionne plus d’un enregistrement. Ces deux identités peuvent différer.",
      "whyWrong": {
        "d": "Aucune fusion n’est prévue.",
        "a": "Le DNS n’a pas cette notion.",
        "b": "La limite reste la même."
      }
    },
    "mailauth-q4": {
      "type": "single",
      "correct": "d",
      "explanation": "Au-delà de dix, inclusions comprises, le résultat est une erreur permanente.",
      "whyWrong": {
        "b": "Deux est la limite recommandée des réponses vides.",
        "a": "La limite est bien plus basse.",
        "c": "Sans limite, on pourrait saturer le DNS."
      }
    },
    "mailauth-q5": {
      "type": "truefalse",
      "correct": false,
      "explanation": "`+all` autorise n’importe quel serveur à envoyer : la protection disparaît."
    },
    "mailauth-q6": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Le serveur qui relaie ne figure pas dans la liste du domaine d’origine. Le courrier concerné n’est alors plus authentifié par SPF."
    },
    "mailauth-q7": {
      "type": "short",
      "accepted": [
        "v=spf1"
      ],
      "explanation": "La version `v=spf1` identifie l’enregistrement parmi les autres TXT du domaine."
    },
    "mailauth-q8": {
      "type": "multi",
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Une liste courte, vérifiée et sous la limite de requêtes reste fiable.",
      "whyWrong": {
        "e": "Cela autorise tout le monde.",
        "b": "Cela provoque une erreur permanente."
      }
    },
    "mailauth-q9": {
      "type": "single",
      "correct": "d",
      "explanation": "La vérification confirme l’intégrité des parties signées par le détenteur de la clé.",
      "whyWrong": {
        "b": "La signature ne juge pas l’intention.",
        "c": "DKIM ne chiffre rien.",
        "a": "Aucune analyse de contenu n’est faite."
      }
    },
    "mailauth-q10": {
      "type": "single",
      "correct": "a",
      "explanation": "Les balises `s=` et `d=` permettent de construire le nom DNS de la clé. Une clé absente ou différente fait échouer la vérification.",
      "whyWrong": {
        "b": "La clé vient du DNS, pas du message.",
        "d": "Cet en-tête est ajouté à la réception.",
        "c": "Aucun annuaire central n’existe."
      }
    },
    "mailauth-q11": {
      "type": "single",
      "correct": "b",
      "explanation": "Le sélecteur permet une clé par service et un renouvellement sans coupure.",
      "whyWrong": {
        "d": "Il n’agit pas sur la distribution.",
        "c": "C’est DMARC qui le fait.",
        "a": "C’est la fonction de SPF."
      }
    },
    "mailauth-q12": {
      "type": "single",
      "correct": "c",
      "explanation": "Au moins 1024 bits sont exigés et 2048 recommandés ; `rsa-sha1` est proscrit.",
      "whyWrong": {
        "d": "C’est bien trop faible et non accepté pour signer.",
        "a": "En dessous du minimum exigé.",
        "b": "C’est le minimum, pas la recommandation."
      }
    },
    "mailauth-q13": {
      "type": "truefalse",
      "correct": true,
      "explanation": "La modification du corps signé change l’empreinte et la vérification échoue."
    },
    "mailauth-q14": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Elle ne signe qu’un début du corps et permet d’ajouter du contenu non signé."
    },
    "mailauth-q15": {
      "type": "short",
      "accepted": [
        "d=",
        "d"
      ],
      "explanation": "La balise `d=` désigne le domaine qui revendique la signature. L’ancien sélecteur reste publié pendant la transition."
    },
    "mailauth-q16": {
      "type": "open",
      "model": "Publier la nouvelle clé sous un nouveau sélecteur, attendre la propagation, signer avec elle, conserver l’ancienne le temps de la livraison des messages en transit, puis la retirer.",
      "criteria": [
        "Publie la nouvelle clé avant de l’utiliser",
        "Retire l’ancienne après un délai"
      ],
      "explanation": "La coexistence temporaire des deux clés évite les échecs de vérification."
    },
    "mailauth-q17": {
      "type": "single",
      "correct": "c",
      "explanation": "Un seul des deux mécanismes aligné sur le domaine affiché suffit.",
      "whyWrong": {
        "d": "L’alignement est obligatoire.",
        "a": "Ce ne sont pas les critères DMARC.",
        "b": "Le domaine doit être aligné."
      }
    },
    "mailauth-q18": {
      "type": "single",
      "correct": "b",
      "explanation": "La RFC 9989, publiée en mai 2026, rend obsolètes les RFC 7489 et 9091.",
      "whyWrong": {
        "c": "Elle est remplacée par la RFC 9989.",
        "a": "C’est la spécification de SPF.",
        "d": "C’est la spécification de DKIM."
      }
    },
    "mailauth-q19": {
      "type": "single",
      "correct": "a",
      "explanation": "`p=none` permet de recevoir des rapports sans modifier le traitement du courrier.",
      "whyWrong": {
        "d": "C’est `p=reject`.",
        "b": "C’est `p=quarantine`, et le critère est DMARC.",
        "c": "Les rapports restent produits."
      }
    },
    "mailauth-q20": {
      "type": "single",
      "correct": "d",
      "explanation": "En mode test, la politique appliquée est un niveau en dessous de celle annoncée.",
      "whyWrong": {
        "b": "Le test adoucit la politique.",
        "c": "Les rapports sont conservés.",
        "a": "Ce cas relève de `np`."
      }
    },
    "mailauth-q21": {
      "type": "truefalse",
      "correct": true,
      "explanation": "L’application partielle par pourcentage a été retirée au profit du mode test."
    },
    "mailauth-q22": {
      "type": "truefalse",
      "correct": false,
      "explanation": "C’est une demande du propriétaire du domaine ; le destinataire décide."
    },
    "mailauth-q23": {
      "type": "single",
      "correct": "c",
      "explanation": "Les rapports XML résument le nombre de messages et leurs résultats par adresse IP.",
      "whyWrong": {
        "a": "Ce ne sont pas des copies de messages.",
        "d": "Aucun secret n’est transmis.",
        "b": "Le suivi des lectures n’en fait pas partie."
      }
    },
    "mailauth-q24": {
      "type": "short",
      "accepted": [
        "_dmarc"
      ],
      "explanation": "Le nom est `_dmarc` suivi du domaine, avec un enregistrement TXT."
    },
    "mailauth-q25": {
      "type": "single",
      "correct": "a",
      "explanation": "Sans inventaire des émetteurs, des messages légitimes seraient refusés.",
      "whyWrong": {
        "d": "Cela casserait l’alignement.",
        "b": "Cela provoque une erreur.",
        "c": "Vous ne maîtrisez pas leurs filtres."
      }
    },
    "mailauth-q26": {
      "type": "multi",
      "correct": [
        "b",
        "d"
      ],
      "explanation": "Déclarer qu’aucun envoi n’est légitime facilite le refus des usurpations.",
      "whyWrong": {
        "a": "L’absence laisse l’usurpation plus facile.",
        "c": "Cela autorise n’importe qui."
      }
    },
    "mailauth-q27": {
      "type": "single",
      "correct": "b",
      "explanation": "Seul l’en-tête ajouté par une infrastructure de confiance est exploitable. La vigilance doit rester entière.",
      "whyWrong": {
        "d": "Il peut avoir été forgé.",
        "a": "Le corps n’est pas une preuve.",
        "c": "Un attaquant peut l’écrire."
      }
    },
    "mailauth-q28": {
      "type": "single",
      "correct": "d",
      "explanation": "L’authentification porte sur le domaine réellement utilisé, même trompeur.",
      "whyWrong": {
        "c": "L’authentification vaut pour le domaine ressemblant.",
        "a": "Il a fonctionné comme prévu.",
        "b": "Rien ne l’indique ici."
      }
    },
    "mailauth-q29": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Il utilise l’infrastructure autorisée : la détection doit chercher d’autres signes."
    },
    "mailauth-q30": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Les adresses et les résultats montrent d’où vient réellement le message.",
      "whyWrong": {
        "a": "Elle ne prouve rien.",
        "e": "Un objet court ou long n’indique rien sur l’origine réelle."
      }
    },
    "mailauth-q31": {
      "type": "open",
      "model": "Vérifier par un canal connu et indépendant, sans utiliser les coordonnées du message ; suivre la procédure de changement de compte ; signaler le doute ; l’authentification ne couvre pas une boîte compromise.",
      "criteria": [
        "Vérifie par un canal indépendant",
        "Ne conclut pas à la sûreté du seul fait de DMARC"
      ],
      "explanation": "Une procédure humaine complète les contrôles techniques. La vérification humaine reste indispensable."
    },
    "mailauth-q32": {
      "type": "single",
      "correct": "d",
      "explanation": "Sans alignement, le domaine validé peut être celui de l’attaquant.",
      "whyWrong": {
        "a": "SPF est utilisé entre organisations.",
        "c": "Il n’y a pas d’expiration de ce type.",
        "b": "Votre serveur l’évalue."
      }
    },
    "mailauth-q33": {
      "type": "single",
      "correct": "a",
      "explanation": "Un enregistrement A modifié autoriserait un nouveau serveur sans relecture de la politique SPF.",
      "whyWrong": {
        "c": "Il est toujours défini.",
        "d": "SPF ne chiffre rien.",
        "b": "Ils l’évaluent."
      }
    },
    "mailauth-q34": {
      "type": "single",
      "correct": "b",
      "explanation": "Il faut configurer la signature avec votre domaine pour que DKIM contribue à DMARC.",
      "whyWrong": {
        "a": "L’alignement est exigé.",
        "d": "Personne ne peut signer à votre place ainsi.",
        "c": "La politique est celle du domaine From."
      }
    },
    "mailauth-q35": {
      "type": "single",
      "correct": "c",
      "explanation": "Le mode souple compare les domaines organisationnels et accepte donc les sous-domaines.",
      "whyWrong": {
        "a": "Un domaine différent n’est jamais aligné.",
        "b": "Le SPF n’influence pas l’alignement DKIM.",
        "d": "L’adresse de réponse ne compte pas."
      }
    },
    "mailauth-q36": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un sous-domaine ne suffit plus lorsque `adkim=s` ou `aspf=s` est publié."
    },
    "mailauth-q37": {
      "type": "single",
      "correct": "c",
      "explanation": "Les serveurs ajoutent leur ligne au-dessus des précédentes. Les autres sources d’information ne la remplacent pas.",
      "whyWrong": {
        "a": "Chaque serveur ajoute sa ligne en haut.",
        "d": "Cet ordre n’a pas de sens ici.",
        "b": "Aucune ligne n’a ce statut."
      }
    },
    "mailauth-q38": {
      "type": "single",
      "correct": "b",
      "explanation": "L’authentification réussie indique l’usage d’une infrastructure autorisée.",
      "whyWrong": {
        "d": "Elle échouerait à DMARC.",
        "a": "Le domaine exact est en cause.",
        "c": "DMARC ne dépend pas de l’affichage."
      }
    },
    "mailauth-q39": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Il faut le message original avec ses en-têtes complets. La lecture inverse l’ordre chronologique."
    },
    "mailauth-q40": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "La décision s’appuie sur les rapports et sur un retour arrière préparé. Les rapports aident à identifier la source exacte.",
      "whyWrong": {
        "c": "C’est le pire moment pour changer.",
        "b": "Sans lecture, aucune base de décision."
      }
    },
    "mailauth-q41": {
      "type": "short",
      "accepted": [
        "rua",
        "rua="
      ],
      "explanation": "La balise `rua` désigne où envoyer les rapports agrégés. Une image ne contient pas ces informations."
    },
    "mailauth-q42": {
      "type": "open",
      "model": "Obtenir les messages originaux, lire le domaine exact et les résultats, distinguer usurpation, domaine ressemblant et compromission, agir en conséquence, prévenir les clients et suivre les correctifs.",
      "criteria": [
        "Demande les en-têtes originaux",
        "Distingue les trois cas et adapte la réponse"
      ],
      "explanation": "La nature du domaine et les résultats orientent la réponse. Il faut aussi pouvoir revenir en arrière vite."
    }
  },
};
