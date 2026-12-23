import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "f-televersement-fichiers",
  "practice": {
    "photo": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Taille, extension autorisée, signature, réencodage, dimensions.",
            "Stockage séparé hors racine web, identifiant aléatoire.",
            "Domaine distinct, nosniff, accès selon les règles du site."
          ]
        }
      ]
    },
    "audit": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Type annoncé cru, nom utilisé comme chemin, stockage dans la racine web, aucune taille.",
            "Liste d’autorisation et signature, nom aléatoire, stockage hors racine, limite.",
            "Fichier texte annoncé image refusé ; nom contenant ../ sans effet sur le chemin."
          ]
        }
      ]
    },
    "labo-upload-review": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Type, nom, emplacement, domaine et taille sont tous fautifs.",
            "Réencoder, renommer, isoler, limiter."
          ]
        }
      ]
    },
    "cas-terrain": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "On vérifie le contenu, on renomme, et on stocke hors de la racine servie.",
            "La distribution force le téléchargement et une durée de conservation est fixée."
          ]
        }
      ]
    }
  }
};
