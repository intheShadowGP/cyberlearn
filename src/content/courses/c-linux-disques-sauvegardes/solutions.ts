import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "c-linux-disques-sauvegardes",
  "practice": {
    "lire-pile": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "`sda` → `sda2` (LUKS) → `secure` (volume ouvert, utilisé comme PV) → `vg0` → `vg0-data` (ext4) → `/srv/data`.",
            "`/boot` est en clair : quelqu’un ayant un accès physique peut modifier le chargeur ou l’image de démarrage, d’où l’intérêt du démarrage sécurisé.",
            "99 Go − 30 − 60 = environ 9 Go libres, utilisables pour étendre un volume ou créer un instantané."
          ]
        }
      ]
    },
    "plan-sauvegarde": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "RPO 24 heures, RTO 48 heures.",
            "Export quotidien de la base puis sauvegarde chiffrée des fichiers ; une copie locale, une copie distante en ajout seul, une rotation hors ligne hebdomadaire.",
            "Chaque trimestre, restauration sur une machine vierge, ouverture de l’application, comparaison du nombre d’enregistrements et durée notée."
          ]
        }
      ]
    },
    "labo-backup-restore": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "B : 29 heures de perte. C : environ six jours.",
            "Copie locale immuable pour le volume, test de restauration chronométré, clé hors ligne."
          ]
        }
      ]
    }
  }
};
