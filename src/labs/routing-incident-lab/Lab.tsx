import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "ospf.txt", title: {"fr":"Interfaces OSPF du lien R1–R2","en":"OSPF interfaces of the R1–R2 link"}, text: "R1 eth1: area 0.0.0.0  hello 10  dead 40  mtu 1500  auth md5 key-id 2  type point-to-point\nR2 eth1: area 0.0.0.0  hello 10  dead 40  mtu 1500  auth md5 key-id 1  type point-to-point\nR1 log: 07:58:10 neighbor 10.0.12.2 state Down (dead timer expired)\nchangelog: 07:57 R1 rotation de cle OSPF (key-id 1 -> 2)" },
  { name: "bgp.txt", title: {"fr":"Vue d’un collecteur BGP","en":"View from a BGP collector"}, text: "prefixe            as-path                 origine   rpki\n192.0.2.0/24       64510 64501 64500       64500     valid\n192.0.2.128/25     64520 64666             64666     invalid\n192.0.2.0/24       64530 64502 64500       64500     valid\nROA: 192.0.2.0/24  AS64500  maxLength 24\nnotre AS: 64500" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
