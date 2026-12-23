import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "d-powershell-defense",
  "practice": {
    "inventaire": {
      "blocks": [
        {
          "t": "code",
          "lang": "powershell",
          "code": "Get-LocalGroupMember -SID S-1-5-32-544 | Select-Object Name, PrincipalSource"
        },
        {
          "t": "list",
          "items": [
            "Comparer les noms avec la liste de référence, par exemple avec Compare-Object.",
            "Vérifier qui l’a ajouté et pourquoi avant de le retirer, en préservant les traces."
          ]
        }
      ]
    },
    "analyser": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Un traitement de texte lance PowerShell, caché et encodé.",
            "Journalisation des blocs de script, ou décodage sans exécution en environnement isolé.",
            "Isoler le poste, préserver, chercher le document et d’autres destinataires."
          ]
        }
      ]
    },
    "labo-powershell-logging": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Téléchargement, dépôt, persistance, recherche de documents.",
            "Contrôle d’application, mode de langage contraint, filtrage des sorties réseau."
          ]
        }
      ]
    }
  }
};
