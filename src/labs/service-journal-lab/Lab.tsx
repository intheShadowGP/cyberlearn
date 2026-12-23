import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "collecteur.service", title: {"fr":"Unité systemd","en":"systemd unit"}, text: "[Unit]\nDescription=Collecteur de mesures\nAfter=network.target\n\n[Service]\nUser=collecteur\nExecStart=/usr/local/bin/collecteur --sortie /var/lib/collecteur/mesures.db\nRestart=always\nRestartSec=2\nNoNewPrivileges=yes\nProtectSystem=strict\nProtectHome=yes\nPrivateTmp=yes\n\n[Install]\nWantedBy=multi-user.target" },
  { name: "journal.txt", title: {"fr":"Extrait de journalctl -u collecteur","en":"journalctl -u collecteur extract"}, text: "12:00:01 systemd[1]: Started Collecteur de mesures.\n12:00:01 collecteur[4012]: chargement de la configuration /etc/collecteur.conf\n12:00:01 collecteur[4012]: erreur: ouverture /var/lib/collecteur/mesures.db: Read-only file system\n12:00:01 systemd[1]: collecteur.service: Main process exited, code=exited, status=1/FAILURE\n12:00:03 systemd[1]: collecteur.service: Scheduled restart job, restart counter is at 14.\n12:00:03 systemd[1]: Started Collecteur de mesures." },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
