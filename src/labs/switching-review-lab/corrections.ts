import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "switching-review-lab",
  "questions": {
    "swl-q1": {
      "type": "single",
      "correct": "c",
      "explanation": "Le mode « dynamic desirable » propose activement un trunk : une machine qui répond à la négociation obtient l’accès à tous les VLAN autorisés. Un port de salle de réunion doit être fixé en mode access.",
      "whyWrong": {
        "a": "Aucune authentification 802.1X n’est configurée.",
        "b": "La commutation classique ne chiffre rien.",
        "d": "Le port est actif : quatre adresses y sont apprises."
      }
    },
    "swl-q2": {
      "type": "truefalse",
      "correct": true,
      "explanation": "Un poste unique présente en général une seule adresse. Plusieurs adresses sur un port d’accès appellent une vérification physique ; la virtualisation peut aussi l’expliquer."
    },
    "swl-q3": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "Le VLAN natif 1 non étiqueté facilite le saut de VLAN, et « allowed vlan all » transporte des VLAN inutiles à cet étage. On choisit un VLAN natif inutilisé et on liste les seuls VLAN nécessaires.",
      "whyWrong": {
        "b": "Fixer le mode évite justement la négociation.",
        "c": "La description n’a aucun effet sur le trafic."
      }
    },
    "swl-q4": {
      "type": "short",
      "accepted": [
        "bpduguard",
        "bpdu guard",
        "bpdu-guard"
      ],
      "explanation": "BPDU Guard met le port en erreur à la réception d’une BPDU, ce qui empêche un commutateur ajouté de perturber la topologie."
    }
  },
  "debrief": [
    {
      "t": "h",
      "text": "Ce qu’il fallait voir"
    },
    {
      "t": "list",
      "items": [
        "Gi0/2 : mode access, VLAN invité ou utilisateur, portfast et BPDU Guard, limitation du nombre d’adresses.",
        "Gi0/3 : ajouter BPDU Guard et une limite d’adresses, l’imprimante étant une cible facile à débrancher.",
        "Gi0/24 : VLAN natif inutilisé et liste explicite de VLAN."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Mesures à retenir",
      "text": "Un port d’accès se configure explicitement : mode, VLAN, protections. Les ports inutilisés sont fermés et placés dans un VLAN sans issue."
    }
  ]
};
