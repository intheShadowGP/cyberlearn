import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "supply-chain-provenance-lab",
  "hints": [
    "Une signature valide prouve qui a signé, pas comment l’artefact a été construit ni ce qu’il contient.",
    "Comparez toujours le condensat de la provenance avec celui qui est réellement déployé.",
    "Une vulnérabilité listée dans un SBOM n’est pas forcément exploitable : cherchez la VEX et sa justification."
  ],
  "questions": [
    {
      "id": "scprov-q1",
      "type": "single",
      "difficulty": 2,
      "skills": [
        "sp-signature"
      ],
      "prompt": "Une image est signée avec la clé personnelle d’un développeur et ne s’accompagne d’aucune attestation de provenance. Que prouve exactement cette signature ?",
      "options": [
        {
          "id": "a",
          "text": "Seulement qui a signé, pas la façon dont l’artefact a été construit"
        },
        {
          "id": "b",
          "text": "Que l’image a été construite par le pipeline de l’organisation"
        },
        {
          "id": "c",
          "text": "Que l’image ne contient aucune vulnérabilité connue"
        },
        {
          "id": "d",
          "text": "Que le code source a été relu par deux personnes"
        }
      ]
    },
    {
      "id": "scprov-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "sp-sbom"
      ],
      "prompt": "Quelle différence fondamentale entre un SBOM et une VEX ?",
      "options": [
        {
          "id": "a",
          "text": "Le SBOM liste les composants d’un produit ; la VEX indique si une vulnérabilité les concernant est réellement exploitable dans ce produit"
        },
        {
          "id": "b",
          "text": "Le SBOM est signé et la VEX ne l’est jamais"
        },
        {
          "id": "c",
          "text": "Le SBOM décrit le matériel et la VEX décrit le réseau"
        },
        {
          "id": "d",
          "text": "Il n’y a aucune différence, les deux sont des listes de vulnérabilités"
        }
      ]
    },
    {
      "id": "scprov-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "sp-slsa"
      ],
      "prompt": "La provenance d’une image annonce le condensat sha256:0a0a, mais l’image déployée porte sha256:e5f6. Quelle conclusion est la plus prudente ?",
      "options": [
        {
          "id": "a",
          "text": "L’image a pu être remplacée après la construction : refuser et enquêter"
        },
        {
          "id": "b",
          "text": "Les deux condensats désignent le même contenu, il suffit d’accepter"
        },
        {
          "id": "c",
          "text": "La différence prouve que la provenance est valide"
        },
        {
          "id": "d",
          "text": "Il faut seulement ajouter une VEX pour accepter"
        }
      ]
    },
    {
      "id": "scprov-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "sp-deps",
        "sp-sbom"
      ],
      "prompt": "Quels indices évoquent une dépendance usurpée (typosquatting) dans un SBOM ?",
      "options": [
        {
          "id": "a",
          "text": "Un nom qui ne diffère que d’une lettre de celui d’une bibliothèque très utilisée"
        },
        {
          "id": "b",
          "text": "Un éditeur inconnu et une version 1.0.0 publiée très récemment"
        },
        {
          "id": "c",
          "text": "Une licence open source courante"
        },
        {
          "id": "d",
          "text": "La présence d’un fichier README"
        }
      ]
    },
    {
      "id": "scprov-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "sp-reponse"
      ],
      "prompt": "Rédigez en 4 à 6 lignes la décision que vous consigneriez pour auth-gw (vulnérabilité critique, VEX « en cours d’analyse ») : décision, motif et action suivante."
    }
  ]
};
