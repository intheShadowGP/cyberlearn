import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "declaration.txt", title: {"fr":"Affirmations et exigences internes","en":"Claims and internal requirements"}, text: "E1 Les acces sont revus chaque trimestre.                 declare : conforme\nE2 Les sauvegardes sont testees en restauration chaque semestre. declare : conforme\nE3 Les incidents sont journalises et revus.               declare : conforme\nE4 Les fournisseurs critiques sont evalues chaque annee.  declare : conforme" },
  { name: "preuves.txt", title: {"fr":"Dossier de preuves","en":"Evidence file"}, text: "P1 procedure_revue_acces.pdf   v2, approuvee 2024-01-10   (aucun compte rendu de revue joint)\nP2 rapport_restauration.pdf    date 2026-03-14  perimetre : serveur de fichiers seulement ; base clients non testee\nP3 registre_incidents.csv      42 entrees, derniere 2026-05-28, chacune avec date, responsable et cloture ; revue mensuelle signee 2026-05-05\nP4 liste_fournisseurs.xlsx     7 fournisseurs critiques ; evaluation datee 2025 pour 4, 2023 pour 3" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
