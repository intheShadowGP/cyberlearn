import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "ci.yml", title: {"fr":"Flux de travail (syntaxe GitHub Actions)","en":"Workflow (GitHub Actions syntax)"}, text: "on:\n  pull_request_target:\n    types: [opened, synchronize]\npermissions: write-all\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with:\n          ref: ${{ github.event.pull_request.head.sha }}\n      - uses: tiers-exemple/setup-outil@main\n      - run: echo \"Titre : ${{ github.event.pull_request.title }}\"\n      - run: npm install && npm test\n        env:\n          NPM_TOKEN: ${{ secrets.NPM_TOKEN }}" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
