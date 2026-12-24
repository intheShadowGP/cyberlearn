import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "regles.txt", title: {"fr":"Règles prévues par le contrat","en":"Rules intended by the contract"}, text: "GET   /v1/factures/{id}      role=client  uniquement les factures de son organisation\nGET   /v1/factures/{id}/pdf  role=client  meme regle\nPATCH /v1/profil             role=client  champs autorises : nom, telephone\nGET   /v1/admin/export       role=admin   u-77 a le role \"client\" a 10:14:00" },
  { name: "passerelle.log", title: {"fr":"Journal de la passerelle (extrait)","en":"Gateway log (excerpt)"}, text: "heure     sub   org     requete                                  code  proprietaire\n10:14:01  u-12  alpine  GET /v1/factures/4101                    200   alpine\n10:14:05  u-31  boreal  GET /v1/factures/5003                    200   boreal\n10:14:09  u-77  alpine  GET /v1/factures/5001                    200   alpine\n10:14:09  u-77  alpine  GET /v1/factures/5002                    404   -\n10:14:10  u-77  alpine  GET /v1/factures/5003                    200   boreal\n10:14:10  u-77  alpine  GET /v1/factures/5004                    200   cirrus\n10:14:11  u-77  alpine  GET /v1/factures/5005                    403   cirrus\n10:14:11  u-77  alpine  GET /v1/factures/5006                    200   boreal\n10:14:12  u-77  alpine  GET /v1/factures/5007                    404   -\n10:14:12  u-77  alpine  GET /v1/factures/5008/pdf                200   cirrus\n10:14:30  u-12  alpine  PATCH /v1/profil {\"nom\":\"A. Roy\"}        200   alpine\n10:14:41  u-77  alpine  PATCH /v1/profil {\"role\":\"admin\"}        200   alpine\n10:15:02  u-77  alpine  GET /v1/admin/export                     200   -" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
