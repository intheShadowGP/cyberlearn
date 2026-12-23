import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "ruleset.nft", title: {"fr":"Jeu de règles","en":"Ruleset"}, text: "table inet filter {\n  chain input {\n    type filter hook input priority 0; policy drop;\n    ct state established,related accept\n    ct state invalid drop\n    iif \"lo\" accept\n    tcp dport { 22, 443 } accept\n    ip saddr 10.0.99.0/24 tcp dport 22 accept\n    ip protocol icmp accept\n  }\n}" },
  { name: "paquets.txt", title: {"fr":"Paquets d’essai (nouvelles connexions)","en":"Test packets (new connections)"}, text: "P1  src=203.0.113.40   tcp dport=22\nP2  src=10.0.99.12     tcp dport=22\nP3  src=203.0.113.40   tcp dport=443\nP4  src=203.0.113.40   tcp dport=5432\nP5  src=2001:db8::40   icmpv6 echo-request" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
