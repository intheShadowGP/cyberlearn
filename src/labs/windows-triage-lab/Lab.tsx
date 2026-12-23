import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "artefacts.txt", title: {"fr":"Artefacts exportés","en":"Exported artefacts"}, text: "2026-04-02T08:12:04Z MFT       creation C:\\Users\\lina\\Downloads\\facture.pdf.exe\n2026-04-02T08:12:04Z ADS       facture.pdf.exe:Zone.Identifier ZoneId=3 HostUrl=http://docs.invalid/f\n2026-04-02T08:13:30Z Prefetch  FACTURE.PDF.EXE-1A2B3C4D.pf  nombre_executions=1\n2026-04-02T08:13:34Z Securite  4698 tache planifiee creee \"\\MajPDF\" action=C:\\Users\\lina\\AppData\\Roaming\\upd.exe compte=lina\n2026-04-02T08:13:35Z MFT       creation C:\\Users\\lina\\AppData\\Roaming\\upd.exe\n2026-04-02T08:40:00Z Antivirus alerte sur upd.exe, mise en quarantaine\nnote: journal reseau du proxy non collecte" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
