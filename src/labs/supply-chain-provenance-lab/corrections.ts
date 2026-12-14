import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "supply-chain-provenance-lab",
  "questions": {
    "scprov-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Une signature atteste l’identité du signataire et l’intégrité du contenu signé. Elle ne dit ni où ni comment l’artefact a été construit. La provenance et l’identité attendue du pipeline apportent cette information.",
      "whyWrong": {
        "b": "Rien ne relie une clé personnelle au pipeline de construction.",
        "c": "La signature ne dit rien des vulnérabilités : c’est le rôle du SBOM et de l’analyse.",
        "d": "La relecture du code est un autre contrôle, non couvert par la signature."
      }
    },
    "scprov-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Le SBOM est l’inventaire des composants. La VEX (statuts tels que non affecté, affecté, en cours d’analyse) précise l’exploitabilité d’une vulnérabilité dans un produit donné, ce qui évite de traiter à l’identique toutes les alertes.",
      "whyWrong": {
        "b": "Les deux peuvent être signés ; la signature n’est pas ce qui les distingue.",
        "c": "Les deux concernent le logiciel et ses composants.",
        "d": "Le SBOM n’est pas une liste de vulnérabilités : c’est un inventaire."
      }
    },
    "scprov-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "La provenance décrit le contenu produit par la construction. Un condensat différent signifie que l’image déployée n’est pas celle qui a été attestée : substitution, reconstruction non tracée ou erreur de déploiement. On refuse et on enquête.",
      "whyWrong": {
        "b": "Deux condensats différents désignent des contenus différents.",
        "c": "Une différence de condensat invalide le lien entre provenance et image.",
        "d": "Une VEX concerne les vulnérabilités, pas l’identité du contenu."
      }
    },
    "scprov-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Un nom quasi identique à une bibliothèque populaire, publié par un éditeur sans historique, est un signe classique d’usurpation. Une licence courante ou un README ne prouvent rien : un paquet malveillant peut aussi les avoir.",
      "whyWrong": {
        "c": "Une licence courante ne dit rien de la légitimité du paquet.",
        "d": "Un README est facile à copier et n’atteste rien."
      }
    },
    "scprov-q5": {
      "type": "open",
      "model": "Décision : refus d’admission d’auth-gw:3.1.0 en production. Motif : la bibliothèque openssl-wrap 1.2.0 porte la vulnérabilité critique CVE-2099-0002 et la VEX est « en cours d’analyse » : le risque d’exploitation n’est pas écarté. Signature et provenance sont conformes, ce qui ne change pas ce constat. Action : demander au fournisseur une VEX conclusive ou une version corrigée, mettre à jour la dépendance, réévaluer l’admission dès réception ; consigner la décision, sa date et son auteur.",
      "criteria": [
        "La décision (refus ou suspension) est claire et motivée par la vulnérabilité sans VEX conclusive.",
        "La signature et la provenance valides sont distinguées du risque de vulnérabilité.",
        "Une action suivante (VEX conclusive, correctif, réévaluation) est proposée.",
        "La décision est tracée (date, auteur)."
      ],
      "explanation": "Une décision d’admission se consigne : décision, preuve, motif, action suivante."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "Aucune preuve ne suffit seule. La **signature** atteste l’identité du signataire, la **provenance** atteste comment et où l’artefact a été construit, le **SBOM** inventorie les composants et la **VEX** dit quelles vulnérabilités sont réellement exploitables. La décision d’admission combine ces preuves."
    },
    {
      "t": "list",
      "items": [
        "**Signature sans provenance** : on sait qui, pas comment.",
        "**Condensat différent** : l’artefact déployé n’est pas celui attesté.",
        "**Vulnérabilité listée** : à confronter à une VEX justifiée avant de refuser ou d’accepter.",
        "**Dépendance au nom suspect** : vérifier l’éditeur et l’historique avant toute admission."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limites du laboratoire",
      "text": "Les contrôles sont simulés sur des données fictives. Les niveaux SLSA, formats SBOM et VEX et outils de signature évoluent : vérifiez-les dans leur documentation officielle."
    }
  ]
};
