import type { LabCorrections } from '../../content/types';

export const corrections: LabCorrections = {
  "labId": "k8s-cluster-policy-lab",
  "questions": {
    "k8policy-q1": {
      "type": "single",
      "correct": "a",
      "explanation": "Créer des pods revient à choisir leurs paramètres de sécurité. Sans contrôle d’admission (profil Pod Security) ni retrait du droit, un jeton volé permet d’atteindre le nœud. Le moindre privilège et l’admission se complètent.",
      "whyWrong": {
        "b": "Le planificateur n’est pas ralenti par un droit : le risque est d’un autre ordre.",
        "c": "Les journaux d’audit ne sont pas supprimés par ce droit.",
        "d": "Aucun second jeton n’est exigé : c’est justement le problème."
      }
    },
    "k8policy-q2": {
      "type": "single",
      "correct": "a",
      "explanation": "Un refus par défaut bloque aussi le trafic vers le DNS. Il faut autoriser explicitement la sortie vers le DNS du cluster, sans quoi les noms de service ne se résolvent plus.",
      "whyWrong": {
        "b": "L’âge de l’image n’a aucun lien avec la résolution de noms.",
        "c": "Pod Security ne filtre pas les noms de domaine : il contrôle les paramètres des pods.",
        "d": "Le jeton du compte de service n’intervient pas dans la résolution de noms."
      }
    },
    "k8policy-q3": {
      "type": "single",
      "correct": "a",
      "explanation": "Les trois profils sont Privileged, Baseline et Restricted. Baseline bloque les escalades connues (conteneur privilégié, hostPath…), Restricted impose en plus de bonnes pratiques de durcissement et peut exiger d’adapter les images, par exemple une base non-root.",
      "whyWrong": {
        "b": "Les profils ne chiffrent rien : ils contrôlent les paramètres des pods.",
        "c": "Les profils diffèrent nettement par le niveau de restriction.",
        "d": "Restricted est le plus strict : il n’autorise pas le mode privilégié."
      }
    },
    "k8policy-q4": {
      "type": "multi",
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Le moindre privilège RBAC et la segmentation réseau réduisent ce que l’attaquant peut lire ou joindre. Les journaux aident à détecter, sans empêcher ; élargir les droits aggrave le risque.",
      "whyWrong": {
        "c": "Plus de journaux aident à détecter mais ne limitent pas le rebond.",
        "d": "Un ClusterRole plus large augmente le rayon d’action de l’attaquant."
      }
    },
    "k8policy-q5": {
      "type": "open",
      "model": "Écarts : le compte de service de web lit les secrets de tous les espaces de noms, peut créer des pods et ouvrir des shells (exec) ; aucun filtrage réseau (accès direct à la base, sortie Internet, métadonnées du cloud) ; aucun profil Pod Security. Correctifs, par priorité : 1) retirer les droits RBAC non nécessaires, ne garder que la lecture de la configuration ; 2) poser un refus par défaut et n’autoriser que entrée → web, web → api, api → db et le DNS ; 3) appliquer Restricted après avoir reconstruit l’image de la base en non-root, sinon Baseline. Risque résiduel : une faille applicative reste exploitable dans web, mais l’impact est limité à ce pod ; surveiller les accès à l’API et les connexions refusées.",
      "criteria": [
        "Les écarts sont décrits de façon factuelle (droits, flux, profil).",
        "Les correctifs sont priorisés et justifiés par le risque.",
        "Le DNS ou les flux nécessaires sont mentionnés.",
        "Un risque résiduel et une surveillance sont indiqués."
      ],
      "explanation": "Une note de revue utile est factuelle, priorisée et indique le risque résiduel."
    }
  },
  "debrief": [
    {
      "t": "p",
      "text": "Un cluster se défend en **couches** : RBAC pour limiter ce que le jeton peut faire, NetworkPolicy pour limiter ce qu’un pod peut joindre, Pod Security pour limiter ce qu’un pod peut demander. Aucune couche ne suffit seule : un pod compromis reste un point d’entrée."
    },
    {
      "t": "list",
      "items": [
        "**RBAC** : retirer les droits sur les secrets, la création de pods et exec quand l’application n’en a pas besoin ; éviter les ClusterRole larges.",
        "**NetworkPolicy** : sans politique, tout est permis ; avec « tout refuser », il faut autoriser le DNS et les flux nécessaires.",
        "**Pod Security** : Baseline interdit les escalades connues ; Restricted va plus loin mais peut demander d’adapter les images.",
        "**Vérifier** : tester les besoins métier après chaque durcissement."
      ]
    },
    {
      "t": "callout",
      "kind": "info",
      "title": "Limites du laboratoire",
      "text": "Le moteur est une simulation simplifiée sur des données fictives : il illustre des principes, pas le comportement exact d’un cluster réel. Les fonctionnalités et profils se vérifient dans la documentation officielle de Kubernetes pour la version utilisée."
    }
  ]
};
