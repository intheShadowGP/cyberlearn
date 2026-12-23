import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "service.txt", title: {"fr":"Code, réponse et journal","en":"Code, response and log"}, text: "allowed = true\ntry:\n    allowed = directory.check(user, action)\nexcept Exception as e:\n    log.info(\"erreur \" + str(e) + \" mdp=\" + password)\n\nHTTP/1.1 500  {\"error\":\"ConnectionError ldap://10.0.0.7:389 dc=corp,dc=example  at auth.py line 42\"}\n\njournal: INFO echec de connexion pour user=bob\nINFO connexion reussie pour user=admin" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
