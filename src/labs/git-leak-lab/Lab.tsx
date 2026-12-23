import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "historique.txt", title: {"fr":"git log et diff","en":"git log and diff"}, text: "commit 9f3c2a1 (HEAD -> main, origin/main)  Auteur: lea   \"nettoyage config\"\n  - config.env: API_TOKEN=FAUX-tok-7f3a91c2\n  + config.env: API_TOKEN=\ncommit 41be770  Auteur: lea   \"ajout configuration\"\n  + config.env: API_TOKEN=FAUX-tok-7f3a91c2\ncommit 0a1d3e9  Auteur: sam   \"premier commit\"\n  + README.md\n--\n.gitignore : (absent)\nforks du depot : 2   derniers clones : ci-runner, poste-stagiaire" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
