import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "constat.txt", title: {"fr":"Brouillon","en":"Draft"}, text: "Titre : Faille critique !!!\nGravite : Critique\nDescription : on peut voir les factures des autres.\nPreuve : GET /factures/1043 avec le compte test-a renvoie la facture de Mme Dupont\n         (nom complet, adresse, IBAN FR76 ... affiches en entier dans la capture jointe)\nImpact : tout est compromis.\nCorrection : securiser l'application." },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
