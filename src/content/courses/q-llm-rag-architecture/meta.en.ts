import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Secure architecture of LLMs and RAG systems: embeddings, vector databases and source control",
  "summary": "Understand how a language model works (tokens, context, inference), what embeddings and vector databases are, how a RAG system is built, where its attack surfaces lie, and how to separate users, control sources, evaluate answers and log without leaking.",
  "objectives": [
    "Explain how an LLM works: tokens, context window, inference, no memory of its own.",
    "Describe embeddings, similarity search and the role of a vector database.",
    "Sketch a RAG pipeline from ingestion to generation and place security controls at each step.",
    "Identify RAG-specific attacks: indirect injection, corpus poisoning, cross-user leakage, exfiltration through the output.",
    "Design an access control that applies to retrieval and not to the model.",
    "Evaluate a RAG system and log it without exposing sensitive data."
  ],
  "prerequisiteKnowledge": [
    "“Artificial intelligence and cybersecurity for beginners” course",
    "Notions of databases and APIs"
  ],
  "skills": {
    "ra-llm": "How an LLM works: tokens, context, inference",
    "ra-embed": "Embeddings and similarity search",
    "ra-vector": "Vector databases: isolation, rights and deletion",
    "ra-pipeline": "RAG pipeline and chunking",
    "ra-attaques": "Attack surfaces of a RAG system",
    "ra-acces": "Access control and separation in retrieval",
    "ra-eval": "Evaluation, observability and logging of a RAG"
  }
};
