import type { ScenarioMeta } from '../../scenarios';

export const meta: ScenarioMeta = {
  "id": "ransomware-triage",
  "title": "Épreuve de démarche — Rançongiciel sur un partage de fichiers",
  "level": 2,
  "durationMin": 20,
  "module": "K",
  "context": "Vous êtes analyste d'astreinte d'une organisation fictive (société « Tessin »). Un jeudi à 10 h 08, plusieurs agents signalent des fichiers inaccessibles sur le partage commun. Vous disposez de trois sources pour qualifier l'incident, protéger ce qui peut l'être et préparer la reprise. Toutes les données sont fictives et synthétiques.",
  "objective": "Suivre la démarche face à un rançongiciel : retrouver le vecteur d'entrée et le processus chiffreur, reconnaître les actions qui préparent l'impact, confiner sans détruire de preuves, puis préparer une restauration sûre.",
  "relatedCourses": [
    "k-malware-initiation",
    "k-malware-analyse"
  ],
  "steps": [
    "Lisez le dossier (arbre de processus, activité sur les fichiers, état des sauvegardes).",
    "Répondez aux questions dans l’ordre : chacune prolonge le raisonnement de la précédente.",
    "La correction détaillée et le débriefing s’affichent après validation (réussite à 70 %)."
  ],
  "questionCount": 7
};
