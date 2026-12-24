import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-securite-mobile",
  "practice": {
    "inventaire": {
      "blocks": [
        {
          "t": "p",
          "text": "Les justificatifs restent jusqu’à l’envoi puis sont supprimés ; la position n’a pas à être conservée ; le jeton est protégé par le Keystore ou le trousseau."
        },
        {
          "t": "p",
          "text": "À vérifier : journaux, sauvegarde automatique, captures du sélecteur d’applications, rapports de plantage."
        }
      ]
    },
    "manifeste": {
      "blocks": [
        {
          "t": "p",
          "text": "Un composant exporté sans permission et le trafic en clair sont atteignables avec peu de conditions ; le mode débogage et la sauvegarde exposent les données locales."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "Révoquer et remplacer la clé, examiner les journaux du prestataire pour détecter un usage, informer les responsables. Une nouvelle version seule ne suffit pas."
        },
        {
          "t": "p",
          "text": "La clé secrète reste sur le serveur, qui appelle le prestataire après avoir authentifié l’utilisateur et vérifié le montant. Le serveur refuse les versions trop anciennes, et l’on remercie le chercheur en suivant la politique de divulgation."
        }
      ]
    }
  }
};
