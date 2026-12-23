import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "certificats.txt", title: {"fr":"Relevé","en":"Scan"}, text: "id=1 service=www.boutique.example    SAN=www.boutique.example,boutique.example  fin=2026-06-04 renouvellement=manuel  emetteur=AC-publique\nid=2 service=api.boutique.example    SAN=api.boutique.example                   fin=2026-08-20 renouvellement=ACME    emetteur=AC-publique\nid=3 service=intranet.corp.example   SAN=srv-web01                              fin=2027-03-01 renouvellement=manuel  emetteur=AC-interne\nid=4 service=vpn.corp.example        SAN=vpn.corp.example                       fin=2026-11-30 renouvellement=manuel  emetteur=AC-publique\nid=5 service=ldap.corp.example       SAN=ldap.corp.example                      fin=2026-05-28 renouvellement=manuel  emetteur=AC-interne\nincident: la cle privee du certificat id=4 a ete retrouvee dans une sauvegarde accessible a un prestataire." },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
