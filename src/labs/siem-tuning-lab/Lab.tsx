import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "cas.txt", title: {"fr":"Cas de la journée","en":"Cases of the day"}, text: "cas=1 compte=svc-backup   source=10.0.3.4      echecs=120 comptes_vises=1  succes_apres=non verdict=mot_de_passe_expire\ncas=2 compte=j.martin     source=10.0.8.21     echecs=6   comptes_vises=1  succes_apres=oui verdict=faute_de_frappe\ncas=3 compte=a.petit      source=198.51.100.9  echecs=8   comptes_vises=1  succes_apres=oui verdict=attaque_reussie\ncas=4 compte=l.bernard    source=10.0.8.30     echecs=5   comptes_vises=1  succes_apres=oui verdict=faute_de_frappe\ncas=5 compte=svc-scan     source=10.0.3.9      echecs=60  comptes_vises=1  succes_apres=non verdict=script_mal_configure\ncas=6 compte=(multiples)  source=203.0.113.50  echecs=90  comptes_vises=45 succes_apres=non verdict=pulverisation\ncas=7 compte=c.robert     source=10.0.8.44     echecs=5   comptes_vises=1  succes_apres=oui verdict=faute_de_frappe\nnote: la regle actuelle compte les echecs PAR COMPTE ; le cas 6 fait 2 echecs par compte." },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
