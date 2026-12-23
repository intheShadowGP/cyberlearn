import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "l-kubernetes-cluster-avance",
  "module": "L",
  "topics": [
    "L-kubernetes",
    "L-rbac-kubernetes",
    "L-politiques-reseau-kubernetes",
    "L-controle-d-admission-kubernetes",
    "L-secrets-management"
  ],
  "title": "Kubernetes avancé : sécuriser le cluster, les accès, le réseau et l’exécution",
  "level": 4,
  "durationMin": 140,
  "summary": "Auditer et durcir un cluster Kubernetes : architecture et plan de contrôle, RBAC et comptes de service, politiques réseau, contrôle d’admission et Pod Security Standards, secrets, détection à l’exécution, journalisation et revue d’un cluster volontairement mal configuré.",
  "objectives": [
    "Décrire l’architecture d’un cluster et les composants sensibles du plan de contrôle.",
    "Auditer des droits RBAC et des comptes de service selon le moindre privilège.",
    "Concevoir des politiques réseau avec refus par défaut, y compris pour la sortie et le DNS.",
    "Appliquer les profils Pod Security Standards et un contrôle d’admission.",
    "Protéger les secrets, les images et la chaîne d’exécution des charges de travail.",
    "Mener la revue d’un cluster mal configuré et prioriser la remédiation."
  ],
  "prerequisites": [
    "l-conteneurs-kubernetes"
  ],
  "prerequisiteKnowledge": [
    "Cours « Conteneurs et Kubernetes : isolation, images et durcissement »",
    "Notions de réseau et de contrôle d’accès"
  ],
  "skills": [
    {
      "id": "k8-arch",
      "label": "Architecture du cluster et composants sensibles",
      "level": 4
    },
    {
      "id": "k8-rbac",
      "label": "RBAC et comptes de service",
      "level": 4
    },
    {
      "id": "k8-reseau",
      "label": "Politiques réseau avec refus par défaut",
      "level": 4
    },
    {
      "id": "k8-admission",
      "label": "Contrôle d’admission et Pod Security Standards",
      "level": 4
    },
    {
      "id": "k8-secrets",
      "label": "Secrets, images et chaîne d’exécution",
      "level": 4
    },
    {
      "id": "k8-detect",
      "label": "Audit et détection à l’exécution",
      "level": 4
    },
    {
      "id": "k8-revue",
      "label": "Revue d’un cluster et remédiation",
      "level": 4
    }
  ],
  "sectionCount": 7,
  "questionCount": 42,
  "quizSize": 10
};
