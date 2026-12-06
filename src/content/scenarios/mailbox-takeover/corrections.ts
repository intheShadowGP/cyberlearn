import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "mailbox-takeover",
  "questions": {
    "sc-mbt-q1": {
      "type": "short",
      "accepted": [
        "docs-partage.example.invalid",
        "https://docs-partage.example.invalid/connexion"
      ],
      "explanation": "Le lien du bouton pointe vers **docs-partage.example.invalid**, un domaine qui n'est pas celui de la messagerie mais qui affiche une page de connexion identique : c'est le premier indice d'hameçonnage.",
      "refs": [
        "Source 1 (courriel reçu)"
      ]
    },
    "sc-mbt-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "À 16 h 40, la victime a saisi ses identifiants et approuvé la MFA sur la fausse page, qui relayait la connexion réelle. L'attaquant a récupéré le **jeton de session** et l'a rejoué à 16 h 52 : la MFA n'est pas redemandée puisqu'elle est déjà « satisfaite » dans la session.",
      "whyWrong": {
        "a": "Aucun mot de passe n’est demandé à 16 h 52 : il n’a pas été deviné.",
        "b": "`192.0.2.55` est une adresse jamais vue, pas celle du réseau habituel.",
        "d": "Le journal montre une MFA approuvée à 16 h 40 : elle n’était pas désactivée."
      },
      "refs": [
        "MITRE ATT&CK T1539 (Steal Web Session Cookie) ; hameçonnage de type adversaire au milieu"
      ]
    },
    "sc-mbt-q3": {
      "type": "single",
      "correct": "d",
      "explanation": "Un consentement OAuth avec accès hors connexion délivre un **jeton de rafraîchissement** : l'application garde l'accès au courrier tant que le consentement n'est pas révoqué, même si le mot de passe change. C'est un mécanisme de persistance.",
      "whyWrong": {
        "a": "Un consentement ne touche pas à la MFA.",
        "b": "L’accès hors connexion signifie justement qu’elle agit sans session ouverte.",
        "c": "Les permissions accordées incluent la lecture et l’écriture du courrier, pas seulement le profil."
      },
      "refs": [
        "MITRE ATT&CK T1528 (Steal Application Access Token) ; T1098.003 (Additional Cloud Roles)"
      ]
    },
    "sc-mbt-q4": {
      "type": "truefalse",
      "correct": false,
      "explanation": "Réinitialiser le mot de passe ne révoque ni les **sessions** déjà ouvertes, ni le **consentement** de l'application, ni les **règles de boîte** (redirection). Il faut aussi révoquer les sessions et jetons, retirer le consentement et supprimer les règles.",
      "refs": [
        "Sources 2 et 3"
      ]
    },
    "sc-mbt-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Déplacer les messages contenant « facture » ou « virement » vers un dossier peu consulté, marqués lus, **masque les réponses** des clients ; la redirection de tout le courrier vers une adresse externe permet de **suivre les échanges** de facturation. C'est la préparation d'une fraude au virement (compromission de messagerie professionnelle).",
      "whyWrong": {
        "a": "Les règles ne suppriment aucun message : elles les déplacent ou les copient.",
        "c": "Le dossier « Flux RSS » et le marquage comme lu cachent les messages : ce n’est pas du classement utile.",
        "d": "Ces règles ne bloquent rien : elles redirigent le courrier légitime."
      },
      "refs": [
        "MITRE ATT&CK T1114.003 (Email Forwarding Rule) ; T1564.008 (Email Hiding Rules)"
      ]
    },
    "sc-mbt-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "La remédiation coupe **tous** les accès (sessions, jetons, consentement, règles), puis traite l'impact : informer les destinataires et vérifier les demandes de virement. Désactiver la MFA affaiblirait le compte au moment où il est le plus exposé.",
      "whyWrong": {
        "a": "Désactiver la MFA expose davantage le compte : à l’inverse, on réinitialise et renforce les facteurs."
      },
      "refs": [
        "NIST SP 800-61r2, phases « Éradication » et « Rétablissement »"
      ]
    },
    "sc-mbt-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "Les facteurs liés au site légitime (clés de sécurité, passkeys) ne fonctionnent pas sur une fausse page, et limiter les consentements empêche la persistance par application. Allonger les mots de passe n'aide pas (la session est volée), bloquer les pays se contourne, et la formation seule ne suffit pas.",
      "whyWrong": {
        "a": "Le mot de passe n’a pas été deviné : le contournement vient du vol de session.",
        "b": "La formation aide mais ne peut pas être la seule parade face à une fausse page très convaincante.",
        "c": "Un attaquant peut utiliser une adresse locale ; le blocage par pays est contournable et pénalise les voyageurs."
      },
      "refs": [
        "Bonnes pratiques : authentification résistante à l’hameçonnage (FIDO2)"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstitution.** Un courriel d'hameçonnage mène `c.moreau` vers une fausse page de connexion (source 1). La page relaie la connexion réelle : la MFA est approuvée, l'attaquant rejoue la **session volée** (16 h 52), obtient un **consentement OAuth** durable (17 h 03) et pose deux **règles de boîte** (17 h 10) avant d'envoyer 214 faux courriels le lendemain matin."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Accès initial** : hameçonnage par lien (T1566.002).",
        "**Contournement de la MFA** : vol et rejeu d’un jeton de session (T1539).",
        "**Persistance** : consentement d’application avec accès hors connexion (T1528).",
        "**Dissimulation et collecte** : règles de masquage et de redirection (T1564.008, T1114.003).",
        "**Impact** : envoi massif de faux courriels, risque de fraude au virement."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "La démarche : comprendre **comment la MFA a été contournée**, puis chercher **tous** les mécanismes de persistance (sessions, consentements, règles) avant de rendre le compte à son propriétaire. Un simple changement de mot de passe laisse l'attaquant en place."
    },
    {
      "t": "p",
      "text": "**Prévention** : facteurs résistants à l'hameçonnage, consentement d'applications restreint ou soumis à validation, alertes sur les règles de redirection et sur les connexions depuis un nouvel appareil, sensibilisation ciblée sur les faux partages de documents."
    }
  ]
};
