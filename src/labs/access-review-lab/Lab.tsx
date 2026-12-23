import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "comptes.csv", title: {"fr":"Comptes de l’application","en":"Application accounts"}, text: "compte,roles,derniere_connexion,mfa\na.moreau,saisie_paiement,2026-05-29,oui\nb.leroy,saisie_paiement+approbation_paiement,2026-05-30,oui\nc.simon,lecture,2025-11-02,non\nd.roux,administrateur,2026-05-31,non\nadmin,administrateur,2026-05-31,non\ne.faure,approbation_paiement,2026-05-20,oui" },
  { name: "rh.csv", title: {"fr":"Fichier des ressources humaines","en":"HR file"}, text: "identifiant,statut,service\na.moreau,present,comptabilite\nb.leroy,present,comptabilite (mutation de achats le 2026-02-01)\nc.simon,parti le 2025-11-15,comptabilite\nd.roux,present,informatique\ne.faure,present,direction financiere" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
