import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "poste-etage1.txt", title: {"fr":"Poste sain (étage 1)","en":"Healthy machine (floor 1)"}, text: "IPv4 Address . . . : 10.20.1.34\nSubnet Mask  . . . : 255.255.255.0\nDefault Gateway  . : 10.20.1.1\nDHCP Server  . . . : 10.20.0.10\nDNS Servers  . . . : 10.20.0.53" },
  { name: "poste-etage2.txt", title: {"fr":"Poste en défaut (étage 2)","en":"Faulty machine (floor 2)"}, text: "IPv4 Address . . . : 10.20.2.57\nSubnet Mask  . . . : 255.255.255.0\nDefault Gateway  . : 10.20.2.1\nDHCP Server  . . . : 10.20.0.10\nDNS Servers  . . . : 10.20.9.53" },
  { name: "tests-etage2.txt", title: {"fr":"Tests depuis le poste en défaut","en":"Tests from the faulty machine"}, text: "> ping 10.20.2.1\nReply from 10.20.2.1: time<1ms\n> ping 10.20.0.80\nReply from 10.20.0.80: time=1ms\n> nslookup intranet.exemple.test\nDNS request timed out.\n*** Request to 10.20.9.53 timed-out\n> nslookup intranet.exemple.test 10.20.0.53\nAddress: 10.20.0.80\n> Test-NetConnection 10.20.0.80 -Port 443\nTcpTestSucceeded : True" },
  { name: "changements.log", title: {"fr":"Journal des changements","en":"Change log"}, text: "19:10  switch-etage2  mise a jour firmware, redemarrage, ports verifies\n19:40  dhcp 10.20.0.10  etendue 10.20.2.0/24 modifiee (options)\n20:05  pare-feu        aucune modification" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
