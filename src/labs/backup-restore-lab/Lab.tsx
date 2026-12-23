import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "sauvegardes.txt", title: {"fr":"Inventaire des copies","en":"Backup inventory"}, text: "copie=A support=NAS-bureau   date=jeu12-01:00 acces=admin-domaine immuable=non etat=chiffre\ncopie=B support=cloud-objet  date=mer11-02:00 acces=cle-dediee    immuable=30j  etat=ok\ncopie=C support=disque-usb   date=ven06-18:00 acces=hors-ligne    immuable=n/a  etat=ok\ncopie=D support=instantanes  date=jeu12-06:00 acces=admin-domaine immuable=non etat=supprimes" },
  { name: "test-restauration.log", title: {"fr":"Dernier test de restauration","en":"Last restore test"}, text: "2026-10-02 test copie=B volume=800Go duree_telechargement=11h20 verification_empreintes=ok\n2026-10-02 remarque: debit limite par le lien Internet (160 Mbit/s)\n2026-10-02 remarque: cle de dechiffrement de la sauvegarde conservee sur NAS-bureau" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
