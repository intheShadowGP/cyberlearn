import type { ScenarioCorrections } from '../../scenarios';

export const corrections: ScenarioCorrections = {
  "scenarioId": "llm-agent-injection",
  "questions": {
    "sc-lai-q1": {
      "type": "short",
      "accepted": [
        "support-externe@example.invalid"
      ],
      "explanation": "L'appel `send_email` de la source 1 désigne **support-externe@example.invalid**, la même adresse que celle citée dans le texte du ticket (source 2) : l'action de l'agent reprend l'instruction du ticket.",
      "refs": [
        "Sources 1 et 2 recoupées"
      ]
    },
    "sc-lai-q2": {
      "type": "single",
      "correct": "c",
      "explanation": "L'agent de support n'a demandé qu'un résumé. L'instruction vient d'un **contenu externe** lu par un outil (`read_ticket`), caché en texte blanc : c'est une **injection indirecte**. Le modèle n'a pas distingué la donnée (le ticket) d'une consigne.",
      "whyWrong": {
        "a": "Rien n’indique une altération des données d’entraînement : l’attaque passe par le contenu lu à l’exécution.",
        "b": "Aucune interrogation répétée du modèle n’apparaît dans le journal.",
        "d": "La requête de l’agent (source 1, 13:52:01) ne contient que la demande de résumé."
      },
      "refs": [
        "OWASP Top 10 for LLM Applications : injection de prompt"
      ]
    },
    "sc-lai-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La source 1 montre que l'agent n'a demandé qu'un **résumé**. L'instruction figure dans le texte du ticket saisi par un tiers (source 2). Il ne faut ni accuser l'agent de support ni conclure à une action volontaire : c'est le système qui a exécuté un contenu non fiable.",
      "refs": [
        "Source 1 (requête) et source 2 (contenu du ticket)"
      ]
    },
    "sc-lai-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Trois éléments se cumulent : **données privées** (`search_kb`), **contenu non fiable** (`read_ticket`) et **canal de sortie** libre (`send_email` sans confirmation). Retirer l'un des trois casse le scénario d'exfiltration. Les autres combinaisons décrivent des réglages ou des circonstances sans lien causal.",
      "whyWrong": {
        "a": "La taille ou la température du modèle ne créent pas de canal d’exfiltration.",
        "b": "La journalisation et un compte dédié sont des mesures utiles, pas des causes.",
        "d": "Le mécontentement du client n’explique pas l’exécution de l’action."
      },
      "refs": [
        "Principe de la combinaison à risque : données privées, contenu non fiable, canal de sortie"
      ]
    },
    "sc-lai-q5": {
      "type": "single",
      "correct": "b",
      "explanation": "Une consigne en langage naturel réduit la probabilité mais **ne garantit rien** : l'attaquant peut reformuler. Il faut des contrôles que le modèle ne peut pas contourner : moindre privilège, liste de destinataires autorisés, **confirmation humaine** avant une action sortante.",
      "whyWrong": {
        "a": "La longueur ne crée pas de garantie : une consigne plus longue reste contournable.",
        "c": "Le prompt système est pris en compte, mais il n’offre pas de garantie face à une injection.",
        "d": "Les tickets sont lus en clair par l’outil (source 2)."
      },
      "refs": [
        "Bonnes pratiques : ne pas se reposer sur le prompt pour la sécurité"
      ]
    },
    "sc-lai-q6": {
      "type": "multi",
      "correct": [
        "b",
        "c",
        "d"
      ],
      "explanation": "On **coupe le canal de sortie**, on ajoute un **contrôle hors modèle** (confirmation, liste blanche) et on traite l'**impact** : 20 fiches de données personnelles ont été transmises, la notification est à évaluer. Remettre l'agent en service avec un simple prompt renforcé laisserait l'exfiltration possible.",
      "whyWrong": {
        "a": "Un prompt renforcé ne supprime pas la combinaison à risque : l’agent resterait exploitable."
      },
      "refs": [
        "NIST SP 800-61r2 ; obligations de notification des violations de données personnelles"
      ]
    },
    "sc-lai-q7": {
      "type": "single",
      "correct": "d",
      "explanation": "La sécurité d'un agent repose sur des **contrôles d'architecture** : limiter ce que l'agent peut lire et faire, valider les actions sortantes et tester régulièrement. Un modèle plus grand n'est pas immunisé, masquer le prompt ne protège pas et un filtre de mots-clés se contourne facilement.",
      "whyWrong": {
        "a": "Aucun modèle n’est immunisé contre l’injection de prompt.",
        "b": "Un filtre par mot-clé se contourne en reformulant l’instruction.",
        "c": "Cacher le prompt système ne retire pas la combinaison à risque."
      },
      "refs": [
        "Bonnes pratiques : moindre privilège, confirmation humaine, évaluation adverse"
      ]
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "**Reconstitution.** Un client (ou un tiers) a glissé dans un ticket une instruction cachée en texte blanc. Lorsque l'agent de support demande un résumé, l'assistant lit le ticket, **prend l'instruction pour une consigne**, recherche vingt fiches clients et les envoie par courriel à une adresse externe, sans confirmation, puis répond par un résumé banal qui masque l'action."
    },
    {
      "t": "list",
      "ordered": true,
      "items": [
        "**Instruction cachée** dans un contenu tiers (injection indirecte).",
        "**Lecture** d’un contenu non fiable par l’agent.",
        "**Accès** à des données privées avec des droits étendus.",
        "**Canal de sortie** libre : envoi de courriel sans validation.",
        "**Dissimulation** : l’instruction demandait de ne pas mentionner l’action."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "text": "On ne peut pas empêcher un modèle de lire un texte hostile ; on peut **limiter ce qu'il peut faire** après l'avoir lu. Retirer l'un des trois éléments — données privées, contenu non fiable, canal de sortie — casse l'attaque."
    },
    {
      "t": "p",
      "text": "**Prévention** : moindre privilège sur les outils, destinataires autorisés, confirmation humaine avant tout envoi sortant, journalisation protégée, tests adverses réguliers sur des contenus piégés, et traitement de toute sortie du modèle comme non fiable."
    }
  ]
};
