import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "backup-restore-lab",
  "title": "La sauvegarde tient-elle face à un rançongiciel ?",
  "category": "systeme",
  "level": 2,
  "durationMin": 25,
  "module": "C",
  "offensive": false,
  "context": "Une PME exige de ne pas perdre plus de 24 heures de données (RPO) et de redémarrer en 8 heures (RTO). Un chiffrement par rançongiciel est détecté le jeudi 12 à 07:00 ; la compromission du compte d’administration remonte au lundi 9.",
  "objective": "Choisir un point de restauration digne de confiance et mesurer l’écart avec les objectifs.",
  "relatedCourses": [
    "c-linux-disques-sauvegardes",
    "k-rancongiciel-preparation"
  ],
  "steps": [
    "Lisez l’inventaire des copies et leurs protections.",
    "Écartez les copies que l’attaquant a pu atteindre.",
    "Comparez avec le journal du dernier test de restauration."
  ]
};
