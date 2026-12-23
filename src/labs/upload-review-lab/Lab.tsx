import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "upload.txt", title: {"fr":"Pseudo-code et configuration","en":"Pseudocode and configuration"}, text: "if request.file.content_type startsWith \"image/\":\n    name = request.file.filename\n    save(\"/var/www/public/avatars/\" + name, request.file.bytes)\n    if name endsWith \".svg\":\n        xml.parse(bytes, resolve_external_entities=true)\n# serveur web : /avatars/ servi sur le meme domaine que l'application\n# taille maximale : non definie" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
