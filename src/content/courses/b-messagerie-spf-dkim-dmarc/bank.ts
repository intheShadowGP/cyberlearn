import type { BankItem } from '../../bank';

export const bank: BankItem[] = [
  {
    "id": "mailauth-q1",
    "d": 1,
    "s": [
      "mail-spf"
    ],
    "p": "Que publie un enregistrement SPF ?",
    "t": "single",
    "o": [
      "Les serveurs autorisés à envoyer pour le domaine",
      "La clé publique servant à vérifier les signatures des messages",
      "Le traitement demandé pour les messages qui échouent",
      "La liste des destinataires autorisés à répondre au domaine"
    ],
    "e": "SPF énumère les adresses et serveurs autorisés pour le domaine d’enveloppe.",
    "w": {
      "1": "C’est le rôle de l’enregistrement DKIM.",
      "2": "C’est le rôle de DMARC.",
      "3": "Aucun de ces mécanismes ne fait cela."
    }
  },
  {
    "id": "mailauth-q2",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Sur quel domaine SPF est-il normalement évalué ?",
    "t": "single",
    "o": [
      "Celui de l’adresse d’enveloppe",
      "Celui de l’adresse affichée dans l’en-tête From",
      "Celui de l’adresse de réponse indiquée par l’auteur",
      "Celui du serveur DNS qui héberge la zone du destinataire"
    ],
    "e": "SPF porte sur l’identité d’enveloppe (ou HELO), pas sur ce que le lecteur voit.",
    "w": {
      "1": "SPF ignore cet en-tête ; DMARC fait le lien.",
      "2": "L’adresse de réponse n’est pas vérifiée.",
      "3": "Il n’intervient pas dans l’évaluation."
    }
  },
  {
    "id": "mailauth-q3",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Quel est l’effet de deux enregistrements SPF sur le même domaine ?",
    "t": "single",
    "o": [
      "Une erreur permanente à l’évaluation",
      "La fusion automatique des deux listes par le destinataire",
      "L’usage du seul enregistrement le plus récent dans la zone",
      "Un doublement de la limite des dix requêtes autorisées"
    ],
    "e": "La RFC 7208 interdit qu’une évaluation sélectionne plus d’un enregistrement. Ces deux identités peuvent différer.",
    "w": {
      "1": "Aucune fusion n’est prévue.",
      "2": "Le DNS n’a pas cette notion.",
      "3": "La limite reste la même."
    }
  },
  {
    "id": "mailauth-q4",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Combien de termes provoquant une requête DNS une évaluation SPF admet-elle au maximum ?",
    "t": "single",
    "o": [
      "Dix",
      "Deux",
      "Cinquante",
      "Aucune limite"
    ],
    "e": "Au-delà de dix, inclusions comprises, le résultat est une erreur permanente.",
    "w": {
      "1": "Deux est la limite recommandée des réponses vides.",
      "2": "La limite est bien plus basse.",
      "3": "Sans limite, on pourrait saturer le DNS."
    }
  },
  {
    "id": "mailauth-q5",
    "d": 1,
    "s": [
      "mail-spf"
    ],
    "p": "Publier `+all` à la fin d’un enregistrement SPF renforce la protection du domaine.",
    "t": "truefalse",
    "v": false,
    "e": "`+all` autorise n’importe quel serveur à envoyer : la protection disparaît."
  },
  {
    "id": "mailauth-q6",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Un transfert simple par un serveur tiers peut faire échouer SPF pour un message légitime.",
    "t": "truefalse",
    "v": true,
    "e": "Le serveur qui relaie ne figure pas dans la liste du domaine d’origine. Le courrier concerné n’est alors plus authentifié par SPF."
  },
  {
    "id": "mailauth-q7",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Par quelle chaîne commence un enregistrement SPF ?",
    "t": "short",
    "a": [
      "v=spf1"
    ],
    "ph": "v=...",
    "e": "La version `v=spf1` identifie l’enregistrement parmi les autres TXT du domaine."
  },
  {
    "id": "mailauth-q8",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Quelles pratiques réduisent le risque lié à un enregistrement SPF ?",
    "t": "multi",
    "o": [
      "Vérifier l’étendue de chaque include",
      "Retirer les prestataires abandonnés",
      "Surveiller le nombre de requêtes DNS",
      "Ajouter `+all` pour éviter les rejets",
      "Publier un second enregistrement de secours"
    ],
    "k": 3,
    "e": "Une liste courte, vérifiée et sous la limite de requêtes reste fiable.",
    "w": {
      "3": "Cela autorise tout le monde.",
      "4": "Cela provoque une erreur permanente."
    }
  },
  {
    "id": "mailauth-q9",
    "d": 1,
    "s": [
      "mail-dkim"
    ],
    "p": "Que permet de vérifier une signature DKIM ?",
    "t": "single",
    "o": [
      "Que les éléments signés n’ont pas changé",
      "Que l’auteur du message est une personne digne de confiance",
      "Que le message a été chiffré de bout en bout jusqu’au lecteur",
      "Que les pièces jointes ne contiennent aucun logiciel malveillant"
    ],
    "e": "La vérification confirme l’intégrité des parties signées par le détenteur de la clé.",
    "w": {
      "1": "La signature ne juge pas l’intention.",
      "2": "DKIM ne chiffre rien.",
      "3": "Aucune analyse de contenu n’est faite."
    }
  },
  {
    "id": "mailauth-q10",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Où le destinataire trouve-t-il la clé publique DKIM ?",
    "t": "single",
    "o": [
      "Dans le DNS, sous sélecteur et `_domainkey`",
      "Dans un certificat joint en clair à chaque message envoyé",
      "Dans l’en-tête Authentication-Results ajouté par l’expéditeur",
      "Dans un annuaire central géré par les fournisseurs de courrier"
    ],
    "e": "Les balises `s=` et `d=` permettent de construire le nom DNS de la clé. Une clé absente ou différente fait échouer la vérification.",
    "w": {
      "1": "La clé vient du DNS, pas du message.",
      "2": "Cet en-tête est ajouté à la réception.",
      "3": "Aucun annuaire central n’existe."
    }
  },
  {
    "id": "mailauth-q11",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "À quoi sert le sélecteur DKIM ?",
    "t": "single",
    "o": [
      "À publier plusieurs clés et les renouveler",
      "À choisir les destinataires qui recevront un message signé",
      "À définir la politique appliquée aux messages en échec",
      "À dresser la liste des adresses IP autorisées à envoyer"
    ],
    "e": "Le sélecteur permet une clé par service et un renouvellement sans coupure.",
    "w": {
      "1": "Il n’agit pas sur la distribution.",
      "2": "C’est DMARC qui le fait.",
      "3": "C’est la fonction de SPF."
    }
  },
  {
    "id": "mailauth-q12",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Quelle taille de clé RSA la RFC 8301 recommande-t-elle pour signer ?",
    "t": "single",
    "o": [
      "2048 bits ou plus",
      "512 bits",
      "768 bits",
      "1024 bits exactement"
    ],
    "e": "Au moins 1024 bits sont exigés et 2048 recommandés ; `rsa-sha1` est proscrit.",
    "w": {
      "1": "C’est bien trop faible et non accepté pour signer.",
      "2": "En dessous du minimum exigé.",
      "3": "C’est le minimum, pas la recommandation."
    }
  },
  {
    "id": "mailauth-q13",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Une liste de diffusion qui ajoute un pied de page peut invalider une signature DKIM.",
    "t": "truefalse",
    "v": true,
    "e": "La modification du corps signé change l’empreinte et la vérification échoue."
  },
  {
    "id": "mailauth-q14",
    "d": 3,
    "s": [
      "mail-dkim"
    ],
    "p": "La balise `l=` est recommandée car elle renforce l’intégrité du corps du message.",
    "t": "truefalse",
    "v": false,
    "e": "Elle ne signe qu’un début du corps et permet d’ajouter du contenu non signé."
  },
  {
    "id": "mailauth-q15",
    "d": 1,
    "s": [
      "mail-dkim"
    ],
    "p": "Quelle balise de la signature indique le domaine signataire ?",
    "t": "short",
    "a": [
      "d=",
      "d"
    ],
    "ph": "une lettre",
    "e": "La balise `d=` désigne le domaine qui revendique la signature. L’ancien sélecteur reste publié pendant la transition."
  },
  {
    "id": "mailauth-q16",
    "d": 2,
    "s": [
      "mail-dkim"
    ],
    "p": "Décrivez le renouvellement d’une clé DKIM sans perte de courrier.",
    "t": "open",
    "m": "Publier la nouvelle clé sous un nouveau sélecteur, attendre la propagation, signer avec elle, conserver l’ancienne le temps de la livraison des messages en transit, puis la retirer.",
    "c": [
      "Publie la nouvelle clé avant de l’utiliser",
      "Retire l’ancienne après un délai"
    ],
    "e": "La coexistence temporaire des deux clés évite les échecs de vérification."
  },
  {
    "id": "mailauth-q17",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelle condition suffit pour qu’un message réussisse DMARC ?",
    "t": "single",
    "o": [
      "SPF ou DKIM réussi et aligné avec From",
      "SPF et DKIM réussis, quel que soit le domaine concerné",
      "Une adresse d’enveloppe valide et une adresse de réponse identique",
      "Une signature valide de n’importe quel domaine présent dans le DNS"
    ],
    "e": "Un seul des deux mécanismes aligné sur le domaine affiché suffit.",
    "w": {
      "1": "L’alignement est obligatoire.",
      "2": "Ce ne sont pas les critères DMARC.",
      "3": "Le domaine doit être aligné."
    }
  },
  {
    "id": "mailauth-q18",
    "d": 1,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelle RFC définit DMARC depuis 2026 ?",
    "t": "single",
    "o": [
      "La RFC 9989",
      "La RFC 7489",
      "La RFC 7208",
      "La RFC 6376"
    ],
    "e": "La RFC 9989, publiée en mai 2026, rend obsolètes les RFC 7489 et 9091.",
    "w": {
      "1": "Elle est remplacée par la RFC 9989.",
      "2": "C’est la spécification de SPF.",
      "3": "C’est la spécification de DKIM."
    }
  },
  {
    "id": "mailauth-q19",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Que demande la politique `p=none` ?",
    "t": "single",
    "o": [
      "Aucun traitement particulier, avec observation",
      "Le rejet immédiat de tout message qui échoue à DMARC",
      "La mise en quarantaine des messages non signés par DKIM",
      "La désactivation des rapports envoyés au domaine"
    ],
    "e": "`p=none` permet de recevoir des rapports sans modifier le traitement du courrier.",
    "w": {
      "1": "C’est `p=reject`.",
      "2": "C’est `p=quarantine`, et le critère est DMARC.",
      "3": "Les rapports restent produits."
    }
  },
  {
    "id": "mailauth-q20",
    "d": 3,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quel est l’effet demandé par `p=reject; t=y` selon la RFC 9989 ?",
    "t": "single",
    "o": [
      "Appliquer la quarantaine aux échecs",
      "Rejeter deux fois plus de messages que sans la balise de test",
      "Ignorer entièrement l’enregistrement et ne produire aucun rapport",
      "Rejeter uniquement les messages des sous-domaines inexistants"
    ],
    "e": "En mode test, la politique appliquée est un niveau en dessous de celle annoncée.",
    "w": {
      "1": "Le test adoucit la politique.",
      "2": "Les rapports sont conservés.",
      "3": "Ce cas relève de `np`."
    }
  },
  {
    "id": "mailauth-q21",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "La RFC 9989 a supprimé la balise `pct` de DMARC.",
    "t": "truefalse",
    "v": true,
    "e": "L’application partielle par pourcentage a été retirée au profit du mode test."
  },
  {
    "id": "mailauth-q22",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "La politique DMARC oblige tout destinataire à rejeter les messages en échec.",
    "t": "truefalse",
    "v": false,
    "e": "C’est une demande du propriétaire du domaine ; le destinataire décide."
  },
  {
    "id": "mailauth-q23",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Que contiennent les rapports agrégés DMARC ?",
    "t": "single",
    "o": [
      "Des volumes et résultats par source",
      "La copie intégrale du texte de chaque message en échec",
      "Les mots de passe des comptes ayant envoyé les messages",
      "La liste des destinataires qui ont ouvert les courriels"
    ],
    "e": "Les rapports XML résument le nombre de messages et leurs résultats par adresse IP.",
    "w": {
      "1": "Ce ne sont pas des copies de messages.",
      "2": "Aucun secret n’est transmis.",
      "3": "Le suivi des lectures n’en fait pas partie."
    }
  },
  {
    "id": "mailauth-q24",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Sous quel nom est publié l’enregistrement DMARC d’un domaine ? (préfixe)",
    "t": "short",
    "a": [
      "_dmarc"
    ],
    "ph": "_...",
    "e": "Le nom est `_dmarc` suivi du domaine, avec un enregistrement TXT."
  },
  {
    "id": "mailauth-q25",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelle précaution prendre avant de publier `p=reject` ?",
    "t": "single",
    "o": [
      "Lire les rapports et aligner chaque émetteur",
      "Supprimer la signature DKIM des applications pour simplifier",
      "Publier un second enregistrement SPF pour les sauvegardes",
      "Demander aux destinataires de désactiver leurs filtres"
    ],
    "e": "Sans inventaire des émetteurs, des messages légitimes seraient refusés.",
    "w": {
      "1": "Cela casserait l’alignement.",
      "2": "Cela provoque une erreur.",
      "3": "Vous ne maîtrisez pas leurs filtres."
    }
  },
  {
    "id": "mailauth-q26",
    "d": 3,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelles actions protègent un domaine qui n’envoie jamais de courrier ?",
    "t": "multi",
    "o": [
      "Publier `v=spf1 -all`",
      "Publier une politique DMARC `p=reject`",
      "Ne rien publier pour rester discret",
      "Ajouter `+all` au SPF du domaine"
    ],
    "k": 2,
    "e": "Déclarer qu’aucun envoi n’est légitime facilite le refus des usurpations.",
    "w": {
      "2": "L’absence laisse l’usurpation plus facile.",
      "3": "Cela autorise n’importe qui."
    }
  },
  {
    "id": "mailauth-q27",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Quel en-tête Authentication-Results peut-on croire ?",
    "t": "single",
    "o": [
      "Celui ajouté par votre serveur de réception",
      "Le premier trouvé en bas du message, quel qu’en soit l’auteur",
      "Celui que l’expéditeur a recopié dans le corps du courriel",
      "N’importe lequel s’il contient au moins un résultat positif"
    ],
    "e": "Seul l’en-tête ajouté par une infrastructure de confiance est exploitable. La vigilance doit rester entière.",
    "w": {
      "1": "Il peut avoir été forgé.",
      "2": "Le corps n’est pas une preuve.",
      "3": "Un attaquant peut l’écrire."
    }
  },
  {
    "id": "mailauth-q28",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Un message réussit DMARC mais vient de `exernple.com`. Que conclure ?",
    "t": "single",
    "o": [
      "C’est un domaine ressemblant, à traiter comme suspect",
      "Le message est sûr puisque toutes les vérifications ont réussi",
      "DMARC est mal configuré chez le destinataire et doit être refait",
      "La signature DKIM a été copiée depuis le domaine d’origine"
    ],
    "e": "L’authentification porte sur le domaine réellement utilisé, même trompeur.",
    "w": {
      "1": "L’authentification vaut pour le domaine ressemblant.",
      "2": "Il a fonctionné comme prévu.",
      "3": "Rien ne l’indique ici."
    }
  },
  {
    "id": "mailauth-q29",
    "d": 1,
    "s": [
      "mail-analyse"
    ],
    "p": "Un message envoyé depuis une boîte légitime compromise peut réussir SPF, DKIM et DMARC.",
    "t": "truefalse",
    "v": true,
    "e": "Il utilise l’infrastructure autorisée : la détection doit chercher d’autres signes."
  },
  {
    "id": "mailauth-q30",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Quels éléments examiner dans un signalement suspect ?",
    "t": "multi",
    "o": [
      "Le domaine d’enveloppe et le From",
      "L’adresse de réponse",
      "Les résultats et domaines d’authentification",
      "La couleur de la signature affichée",
      "La longueur de l’objet du message"
    ],
    "k": 3,
    "e": "Les adresses et les résultats montrent d’où vient réellement le message.",
    "w": {
      "3": "Elle ne prouve rien.",
      "4": "Un objet court ou long n’indique rien sur l’origine réelle."
    }
  },
  {
    "id": "mailauth-q31",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Un fournisseur vous demande un paiement vers un nouveau compte par courriel authentifié. Que faites-vous ?",
    "t": "open",
    "m": "Vérifier par un canal connu et indépendant, sans utiliser les coordonnées du message ; suivre la procédure de changement de compte ; signaler le doute ; l’authentification ne couvre pas une boîte compromise.",
    "c": [
      "Vérifie par un canal indépendant",
      "Ne conclut pas à la sûreté du seul fait de DMARC"
    ],
    "e": "Une procédure humaine complète les contrôles techniques. La vérification humaine reste indispensable."
  },
  {
    "id": "mailauth-q32",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Pourquoi un résultat `spf=pass` ne suffit-il pas à valider un expéditeur ?",
    "t": "single",
    "o": [
      "Il peut concerner un autre domaine que From",
      "SPF ne fonctionne qu’entre deux serveurs de la même entreprise",
      "Le résultat expire avant que le lecteur ouvre son message",
      "Il est toujours écrit par l’expéditeur et non par le serveur"
    ],
    "e": "Sans alignement, le domaine validé peut être celui de l’attaquant.",
    "w": {
      "1": "SPF est utilisé entre organisations.",
      "2": "Il n’y a pas d’expiration de ce type.",
      "3": "Votre serveur l’évalue."
    }
  },
  {
    "id": "mailauth-q33",
    "d": 2,
    "s": [
      "mail-spf"
    ],
    "p": "Pourquoi préférer des adresses explicites au mécanisme `a` quand on maîtrise ses serveurs ?",
    "t": "single",
    "o": [
      "La liste ne change pas à l’insu de la politique",
      "Le mécanisme `a` est interdit par la spécification actuelle de SPF",
      "Les adresses explicites chiffrent les échanges entre les serveurs",
      "Les destinataires ignorent systématiquement le mécanisme `a` publié"
    ],
    "e": "Un enregistrement A modifié autoriserait un nouveau serveur sans relecture de la politique SPF.",
    "w": {
      "1": "Il est toujours défini.",
      "2": "SPF ne chiffre rien.",
      "3": "Ils l’évaluent."
    }
  },
  {
    "id": "mailauth-q34",
    "d": 3,
    "s": [
      "mail-dkim"
    ],
    "p": "Un prestataire signe avec son propre domaine. Quel est l’effet sur DMARC ?",
    "t": "single",
    "o": [
      "La signature valide ne compte pas, faute d’alignement",
      "Le message réussit DMARC puisque la signature est cryptographiquement valide",
      "Le destinataire remplace la signature par celle du domaine affiché",
      "La politique DMARC du prestataire s’applique à votre domaine"
    ],
    "e": "Il faut configurer la signature avec votre domaine pour que DKIM contribue à DMARC.",
    "w": {
      "1": "L’alignement est exigé.",
      "2": "Personne ne peut signer à votre place ainsi.",
      "3": "La politique est celle du domaine From."
    }
  },
  {
    "id": "mailauth-q35",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Avec l’alignement souple, quel cas est accepté ?",
    "t": "single",
    "o": [
      "Une signature d’un sous-domaine du domaine affiché",
      "Une signature d’un domaine ressemblant au domaine affiché",
      "Une signature de n’importe quel prestataire inscrit dans le SPF",
      "Aucune signature, si l’adresse de réponse appartient au domaine"
    ],
    "e": "Le mode souple compare les domaines organisationnels et accepte donc les sous-domaines.",
    "w": {
      "1": "Un domaine différent n’est jamais aligné.",
      "2": "Le SPF n’influence pas l’alignement DKIM.",
      "3": "L’adresse de réponse ne compte pas."
    }
  },
  {
    "id": "mailauth-q36",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "L’alignement strict exige que le domaine authentifié soit exactement celui de l’en-tête From.",
    "t": "truefalse",
    "v": true,
    "e": "Un sous-domaine ne suffit plus lorsque `adkim=s` ou `aspf=s` est publié."
  },
  {
    "id": "mailauth-q37",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Dans quel ordre lire les lignes Received pour suivre le trajet d’un message ?",
    "t": "single",
    "o": [
      "De bas en haut",
      "De haut en bas, chaque serveur écrivant à la fin",
      "Par ordre alphabétique des noms de serveurs",
      "Uniquement la ligne du milieu, qui est signée"
    ],
    "e": "Les serveurs ajoutent leur ligne au-dessus des précédentes. Les autres sources d’information ne la remplacent pas.",
    "w": {
      "1": "Chaque serveur ajoute sa ligne en haut.",
      "2": "Cet ordre n’a pas de sens ici.",
      "3": "Aucune ligne n’a ce statut."
    }
  },
  {
    "id": "mailauth-q38",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Des messages frauduleux réussissent DMARC avec votre domaine exact. Quelle hypothèse traiter d’abord ?",
    "t": "single",
    "o": [
      "Un compte, une application ou un prestataire compromis",
      "Une simple usurpation de l’en-tête From depuis un serveur inconnu",
      "Un domaine ressemblant enregistré par un fraudeur la veille",
      "Une erreur d’affichage du logiciel de lecture des destinataires"
    ],
    "e": "L’authentification réussie indique l’usage d’une infrastructure autorisée.",
    "w": {
      "1": "Elle échouerait à DMARC.",
      "2": "Le domaine exact est en cause.",
      "3": "DMARC ne dépend pas de l’affichage."
    }
  },
  {
    "id": "mailauth-q39",
    "d": 2,
    "s": [
      "mail-analyse"
    ],
    "p": "Une capture d’écran d’un message suffit à vérifier ses résultats d’authentification.",
    "t": "truefalse",
    "v": false,
    "e": "Il faut le message original avec ses en-têtes complets. La lecture inverse l’ordre chronologique."
  },
  {
    "id": "mailauth-q40",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelles conditions justifient de durcir la politique DMARC ?",
    "t": "multi",
    "o": [
      "Les sources connues sont conformes depuis des semaines",
      "Aucune source légitime ne reste inexpliquée",
      "Une grande campagne part le lendemain",
      "Les rapports n’ont jamais été ouverts"
    ],
    "k": 2,
    "e": "La décision s’appuie sur les rapports et sur un retour arrière préparé. Les rapports aident à identifier la source exacte.",
    "w": {
      "2": "C’est le pire moment pour changer.",
      "3": "Sans lecture, aucune base de décision."
    }
  },
  {
    "id": "mailauth-q41",
    "d": 2,
    "s": [
      "mail-dmarc"
    ],
    "p": "Quelle balise indique l’adresse des rapports agrégés ?",
    "t": "short",
    "a": [
      "rua",
      "rua="
    ],
    "ph": "trois lettres",
    "e": "La balise `rua` désigne où envoyer les rapports agrégés. Une image ne contient pas ces informations."
  },
  {
    "id": "mailauth-q42",
    "d": 3,
    "s": [
      "mail-analyse"
    ],
    "p": "Des clients reçoivent des factures qui semblent venir de vous. Décrivez votre démarche.",
    "t": "open",
    "m": "Obtenir les messages originaux, lire le domaine exact et les résultats, distinguer usurpation, domaine ressemblant et compromission, agir en conséquence, prévenir les clients et suivre les correctifs.",
    "c": [
      "Demande les en-têtes originaux",
      "Distingue les trois cas et adapte la réponse"
    ],
    "e": "La nature du domaine et les résultats orientent la réponse. Il faut aussi pouvoir revenir en arrière vite."
  }
];
