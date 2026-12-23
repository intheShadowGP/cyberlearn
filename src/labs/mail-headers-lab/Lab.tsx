import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "entetes.txt", title: {"fr":"En-têtes","en":"Headers"}, text: "Return-Path: <bounce@mailer-7.invalid>\nAuthentication-Results: mx.corp.example;\n  spf=pass smtp.mailfrom=mailer-7.invalid;\n  dkim=none;\n  dmarc=fail header.from=corp.example\nFrom: \"Direction Générale\" <dg@corp.example>\nReply-To: dg.corp@freemail.invalid\nTo: compta@corp.example\nSubject: Virement urgent avant 16h\nDate: Tue, 3 Mar 2026 14:52:10 +0100" },
  { name: "journaux.txt", title: {"fr":"Recherche dans la messagerie","en":"Mail log search"}, text: "14:52 recu   compta@corp.example\n14:52 recu   rh@corp.example\n14:52 recu   achats@corp.example\n15:05 envoi  achats@corp.example -> dg.corp@freemail.invalid\ndmarc publie pour corp.example: v=DMARC1; p=none; rua=mailto:dmarc@corp.example" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
