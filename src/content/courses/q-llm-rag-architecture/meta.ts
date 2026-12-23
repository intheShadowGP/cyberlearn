import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "q-llm-rag-architecture",
  "module": "Q",
  "topics": [
    "Q-tokenisation-et-embeddings",
    "Q-bases-de-donnees-vectorielles",
    "Q-architecture-rag",
    "Q-llm",
    "Q-protection-des-donnees"
  ],
  "title": "Architecture sécurisée des LLM et des systèmes RAG : embeddings, bases vectorielles et contrôle des sources",
  "level": 3,
  "durationMin": 130,
  "summary": "Comprendre comment fonctionne un modèle de langage (jetons, contexte, inférence), ce que sont les embeddings et les bases vectorielles, comment est construit un système RAG, où se trouvent ses surfaces d’attaque, et comment cloisonner les utilisateurs, contrôler les sources, évaluer les réponses et journaliser sans fuite.",
  "objectives": [
    "Expliquer le fonctionnement d’un LLM : jetons, fenêtre de contexte, inférence, absence de mémoire propre.",
    "Décrire les embeddings, la recherche de similarité et le rôle d’une base vectorielle.",
    "Schématiser un pipeline RAG de l’ingestion à la génération et situer les contrôles de sécurité à chaque étape.",
    "Identifier les attaques propres au RAG : injection indirecte, empoisonnement du corpus, fuite entre utilisateurs, exfiltration par la sortie.",
    "Concevoir un contrôle d’accès qui s’applique à la récupération et non au modèle.",
    "Évaluer un système RAG et le journaliser sans exposer de données sensibles."
  ],
  "prerequisites": [
    "q-ia-initiation"
  ],
  "prerequisiteKnowledge": [
    "Cours « L’intelligence artificielle et la cybersécurité pour débutants »",
    "Notions de bases de données et d’API"
  ],
  "skills": [
    {
      "id": "ra-llm",
      "label": "Fonctionnement d’un LLM : jetons, contexte, inférence",
      "level": 3
    },
    {
      "id": "ra-embed",
      "label": "Embeddings et recherche de similarité",
      "level": 3
    },
    {
      "id": "ra-vector",
      "label": "Bases vectorielles : isolation, droits et suppression",
      "level": 3
    },
    {
      "id": "ra-pipeline",
      "label": "Pipeline RAG et découpage",
      "level": 3
    },
    {
      "id": "ra-attaques",
      "label": "Surfaces d’attaque d’un système RAG",
      "level": 3
    },
    {
      "id": "ra-acces",
      "label": "Contrôle d’accès et cloisonnement de la récupération",
      "level": 3
    },
    {
      "id": "ra-eval",
      "label": "Évaluation, observabilité et journalisation d’un RAG",
      "level": 3
    }
  ],
  "sectionCount": 8,
  "questionCount": 42,
  "quizSize": 10
};
