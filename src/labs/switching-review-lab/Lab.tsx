import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "switch.cfg", title: {"fr":"Configuration","en":"Configuration"}, text: "vlan 10\n name UTILISATEURS\nvlan 20\n name IMPRIMANTES\nvlan 99\n name ADMIN\n!\ninterface Gi0/1\n description poste-accueil\n switchport mode access\n switchport access vlan 10\n spanning-tree portfast\n spanning-tree bpduguard enable\n!\ninterface Gi0/2\n description salle-reunion\n switchport mode dynamic desirable\n!\ninterface Gi0/3\n description imprimante\n switchport mode access\n switchport access vlan 20\n!\ninterface Gi0/24\n description uplink-distribution\n switchport mode trunk\n switchport trunk native vlan 1\n switchport trunk allowed vlan all" },
  { name: "mac-table.txt", title: {"fr":"Table MAC","en":"MAC table"}, text: "Vlan  MAC Address     Type     Port\n10    0011.22aa.0001  DYNAMIC  Gi0/1\n1     0011.22bb.0002  DYNAMIC  Gi0/2\n1     0011.22bb.0003  DYNAMIC  Gi0/2\n1     0011.22bb.0004  DYNAMIC  Gi0/2\n1     0011.22bb.0005  DYNAMIC  Gi0/2\n20    0011.22cc.0006  DYNAMIC  Gi0/3" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
