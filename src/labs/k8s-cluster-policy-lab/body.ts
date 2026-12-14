import type { LabBody } from '../../content/types';

export const body: LabBody = {
  "labId": "k8s-cluster-policy-lab",
  "hints": [
    "Commencez par la question : que peut faire l’attaquant avec le seul jeton du compte de service de web ?",
    "Un droit qui n’est pas indispensable à web doit être retiré, pas seulement surveillé.",
    "Un refus par défaut est puissant mais bloque aussi des flux nécessaires : listez-les avant de l’activer."
  ],
  "questions": [
    {
      "id": "k8policy-q1",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-rbac"
      ],
      "prompt": "Pourquoi le droit « pods : create » sur le compte de service de web est-il dangereux en cas de compromission ?",
      "options": [
        {
          "id": "a",
          "text": "L’attaquant peut lancer un pod aux options qu’il choisit, par exemple privilégié ou avec un montage de l’hôte, si l’admission ne l’interdit pas"
        },
        {
          "id": "b",
          "text": "Il ralentit le planificateur de pods de tout le cluster"
        },
        {
          "id": "c",
          "text": "Il supprime automatiquement les journaux d’audit de l’espace de noms"
        },
        {
          "id": "d",
          "text": "Il oblige à fournir un second jeton d’authentification à chaque appel"
        }
      ]
    },
    {
      "id": "k8policy-q2",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-reseau"
      ],
      "prompt": "Après avoir activé « tout refuser » en cochant seulement web → api et api → db, web n’arrive plus à joindre api par son nom de service. Quelle est la cause la plus probable ?",
      "options": [
        {
          "id": "a",
          "text": "La résolution de noms est coupée parce que le DNS du cluster n’est plus autorisé en sortie"
        },
        {
          "id": "b",
          "text": "L’image de api est trop ancienne pour répondre"
        },
        {
          "id": "c",
          "text": "Le profil Restricted bloque tous les noms de domaine"
        },
        {
          "id": "d",
          "text": "Le compte de service de web a perdu son jeton"
        }
      ]
    },
    {
      "id": "k8policy-q3",
      "type": "single",
      "difficulty": 3,
      "skills": [
        "k8-admission"
      ],
      "prompt": "Quelle différence principale entre les profils Pod Security Baseline et Restricted ?",
      "options": [
        {
          "id": "a",
          "text": "Baseline interdit les élévations connues tout en restant compatible avec la plupart des applications ; Restricted ajoute des exigences de durcissement comme l’exécution sans root"
        },
        {
          "id": "b",
          "text": "Baseline chiffre les volumes alors que Restricted ne le fait pas"
        },
        {
          "id": "c",
          "text": "Les deux profils sont identiques, seul le nom diffère"
        },
        {
          "id": "d",
          "text": "Restricted autorise le mode privilégié sur simple demande"
        }
      ]
    },
    {
      "id": "k8policy-q4",
      "type": "multi",
      "difficulty": 3,
      "skills": [
        "k8-rbac",
        "k8-reseau"
      ],
      "prompt": "Lesquelles de ces mesures limitent le rebond d’un attaquant depuis le pod web compromis ?",
      "options": [
        {
          "id": "a",
          "text": "Retirer au compte de service les droits de lecture des secrets"
        },
        {
          "id": "b",
          "text": "Bloquer les flux web → db et web → métadonnées du cloud"
        },
        {
          "id": "c",
          "text": "Augmenter la taille des fichiers de journaux"
        },
        {
          "id": "d",
          "text": "Donner à web un ClusterRole plus large pour faciliter le débogage"
        }
      ]
    },
    {
      "id": "k8policy-q5",
      "type": "open",
      "difficulty": 3,
      "skills": [
        "k8-revue"
      ],
      "prompt": "Rédigez en 5 à 8 lignes la note de revue que vous joindriez à la demande de mise en production de cette application : écarts constatés, correctifs priorisés et risque résiduel."
    }
  ]
};
