import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-routage-dynamique-ospf-bgp",
  "practice": {
    "adjacence": {
      "blocks": [
        {
          "t": "p",
          "text": "Les Hello sont échangés dans les deux sens et les paramètres de voisinage concordent : le problème se situe lors de l’échange des bases."
        },
        {
          "t": "p",
          "text": "La différence de MTU est la cause probable : alignez les deux interfaces sur la valeur correcte du lien, après avoir vérifié l’équipement intermédiaire. Ignorer le contrôle de MTU masquerait le défaut."
        },
        {
          "t": "p",
          "text": "Confirmez avec l’état Full, la présence des routes attendues et un test de bout en bout avec un paquet de grande taille."
        }
      ]
    },
    "fuite": {
      "blocks": [
        {
          "t": "p",
          "text": "Il réannoncera à chaque fournisseur les routes apprises de l’autre et se proposera comme transit entre eux."
        },
        {
          "t": "p",
          "text": "La sortie ne doit autoriser que 203.0.113.0/24 sur chaque voisin, avec un refus implicite du reste."
        },
        {
          "t": "p",
          "text": "Garde-fous : une limite maximale de préfixes en entrée, une politique d’entrée explicite, et la supervision externe des annonces."
        }
      ]
    },
    "cas-changement-routage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "La préférence locale agit sur la sortie de votre réseau ; elle se vérifie dans la table BGP puis par des destinations témoins.",
            "Le retour arrière est déclenché par un seuil défini à l’avance, pas par une impression."
          ]
        }
      ]
    }
  }
};
