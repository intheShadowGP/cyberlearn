import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "network-outage-lab",
  "questions": {
    "netl-q1": {
      "type": "single",
      "correct": "d",
      "explanation": "Ils valident le chemin IP pour ICMP, sans rien dire du nom ni du service.",
      "whyWrong": {
        "a": "ICMP ne teste pas un service web.",
        "b": "Les ping visent des adresses.",
        "c": "Un pare-feu peut autoriser ICMP et filtrer d’autres flux."
      }
    },
    "netl-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Le DNS distribué ne répond pas, le DNS correct répond, et l’étendue a été modifiée à 19 h 40.",
      "whyWrong": {
        "b": "L’adressage et la passerelle sont corrects.",
        "c": "La connexion TCP au port 443 réussit.",
        "d": "Le serveur d’un autre réseau est joint."
      }
    },
    "netl-q3": {
      "type": "truefalse",
      "correct": false,
      "explanation": "La proximité dans le temps suggère une piste, les tests la contredisent : lien et voisinage fonctionnent."
    },
    "netl-q4": {
      "type": "single",
      "correct": "c",
      "explanation": "Les options sont fournies avec le bail : seul un renouvellement du bail applique la correction.",
      "whyWrong": {
        "d": "Aucun matériel n’est en cause.",
        "a": "Un résolveur n’exclut pas des postes pour cela.",
        "b": "La passerelle route, elle ne résout pas pour eux."
      }
    },
    "netl-q5": {
      "type": "multi",
      "correct": [
        "a",
        "d"
      ],
      "explanation": "On vérifie la configuration distribuée puis le symptôme d’origine.",
      "whyWrong": {
        "b": "Le pare-feu n’est pas en cause.",
        "c": "Ce journal a permis le diagnostic."
      }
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
        "Chemin IP et port 443 fonctionnels : le service n’est pas en cause.",
        "Le serveur DNS distribué (`10.20.9.53`) ne répond pas ; `10.20.0.53` répond.",
        "L’étendue de l’étage a été modifiée la veille : l’option DNS est erronée."
      ]
    },
    {
      "t": "callout",
      "kind": "key",
      "title": "Correction et prévention",
      "text": "Corriger l’option, renouveler les baux, vérifier depuis un poste de l’étage, puis ajouter un contrôle de relecture des changements d’étendue et une supervision de la résolution."
    }
  ]
};
