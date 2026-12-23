import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "capture.txt", title: {"fr":"Extrait de capture","en":"Capture extract"}, text: "09:14:01.002 IP 10.0.20.15.53122 > 10.0.0.53.53: 4411+ A? intranet.corp.example.\n09:14:01.004 IP 10.0.0.53.53 > 10.0.20.15.53122: 4411 1/0/0 A 10.0.5.10\n09:14:01.010 IP 10.0.20.15.49801 > 10.0.5.10.443: Flags [S], seq 1001\n09:14:02.020 IP 10.0.20.15.49801 > 10.0.5.10.443: Flags [S], seq 1001\n09:14:04.040 IP 10.0.20.15.49801 > 10.0.5.10.443: Flags [S], seq 1001\n09:14:08.080 IP 10.0.20.15.49801 > 10.0.5.10.443: Flags [S], seq 1001\n09:14:09.100 IP 10.0.20.15.53130 > 10.0.0.53.53: 4412+ A? fichiers.corp.exemple.\n09:14:09.103 IP 10.0.0.53.53 > 10.0.20.15.53130: 4412 NXDomain 0/1/0\n09:14:11.200 IP 10.0.20.15.49805 > 10.0.5.11.8080: Flags [S], seq 2001\n09:14:11.201 IP 10.0.5.11.8080 > 10.0.20.15.49805: Flags [R.], seq 0, ack 2002\n09:14:13.300 IP 10.0.20.15.49810 > 10.0.5.12.443: Flags [S], seq 3001\n09:14:13.302 IP 10.0.5.12.443 > 10.0.20.15.49810: Flags [S.], seq 9001, ack 3002\n09:14:13.303 IP 10.0.20.15.49810 > 10.0.5.12.443: Flags [.], ack 9002\n09:14:13.310 IP 10.0.20.15.49810 > 10.0.5.12.443: Flags [P.], length 517" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
