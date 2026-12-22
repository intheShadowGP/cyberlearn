import type { CourseMeta } from '../../types';

export const meta: CourseMeta = {
  "id": "c-linux-disques-sauvegardes",
  "module": "C",
  "topics": [
    "C-securisation-des-serveurs",
    "C-automatisation",
    "C-analyse-systeme"
  ],
  "title": "Linux : disques, chiffrement et sauvegardes restaurables",
  "level": 2,
  "durationMin": 80,
  "summary": "Partitionner, monter, chiffrer avec LUKS, gérer des volumes LVM et construire une sauvegarde dont la restauration a réellement été testée.",
  "objectives": [
    "Lire la chaîne disque, partition, volume, système de fichiers et point de montage.",
    "Choisir des options de montage qui réduisent la surface d’attaque.",
    "Expliquer ce que protège, et ne protège pas, un chiffrement LUKS.",
    "Utiliser LVM pour agrandir un volume et prendre un instantané.",
    "Définir une stratégie de sauvegarde et prouver qu’elle permet de restaurer."
  ],
  "prerequisites": [],
  "prerequisiteKnowledge": [
    "Ligne de commande Linux et notions d’utilisateurs et de droits"
  ],
  "skills": [
    {
      "id": "c-stor-mount",
      "label": "Disques, systèmes de fichiers et montages",
      "level": 2
    },
    {
      "id": "c-stor-luks",
      "label": "Chiffrement de volumes avec LUKS",
      "level": 2
    },
    {
      "id": "c-stor-lvm",
      "label": "Volumes logiques et instantanés",
      "level": 2
    },
    {
      "id": "c-stor-backup",
      "label": "Stratégie de sauvegarde",
      "level": 2
    },
    {
      "id": "c-stor-restore",
      "label": "Restauration et vérification",
      "level": 2
    }
  ],
  "sectionCount": 6,
  "questionCount": 40,
  "quizSize": 10
};
