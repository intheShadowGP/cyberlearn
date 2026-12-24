import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-diagnostic-reseau",
  "practice": {
    "enonce": {
      "blocks": [
        {
          "t": "p",
          "text": "Qui, quoi, depuis quand, depuis où, qu’est-ce qui marche encore, et quel changement récent."
        },
        {
          "t": "p",
          "text": "Ping de la passerelle (lien et voisinage), résolution d’un nom (DNS), connexion TCP vers un service externe (chemin et filtrage)."
        }
      ]
    },
    "etage": {
      "blocks": [
        {
          "t": "p",
          "text": "On part des tests réussis pour borner la zone, puis on lit la configuration distribuée aux postes touchés et on la compare à celle d’un poste sain."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "Hypothèse : MTU réduite par le tunnel et messages ICMP filtrés. Prédiction : les petits paquets passent, les grands sans fragmentation échouent."
        },
        {
          "t": "p",
          "text": "Tester avec `ping -M do -s` en réduisant la taille. Corriger la MTU de l’interface du tunnel, ou ajuster la taille maximale de segment et laisser passer les messages ICMP nécessaires."
        }
      ]
    }
  }
};
