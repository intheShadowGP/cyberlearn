import type { LabMeta } from '../../content/types';

export const meta: LabMeta = {
  "id": "supply-chain-provenance-lab",
  "title": "Admettre ou refuser un artefact : signature, provenance, SBOM et VEX",
  "category": "cloud",
  "level": 4,
  "durationMin": 35,
  "module": "L",
  "offensive": false,
  "context": "Vous êtes responsable de la porte d’admission en production d’une chaîne de livraison. Six artefacts fictifs se présentent avec leur dossier de preuves : signature, attestation de provenance, nomenclature logicielle (SBOM) et déclarations d’exploitabilité (VEX). Certains sont sains, d’autres illustrent des compromissions réalistes.",
  "objective": "Décider d’accepter ou de refuser chaque artefact en combinant plusieurs preuves, et justifier le motif principal sans se fier à un contrôle isolé.",
  "relatedCourses": [
    "l-supply-chain-provenance",
    "l-devsecops-pipeline"
  ],
  "steps": [
    "Pour chaque artefact, lancez les contrôles de signature et de provenance, puis lisez le SBOM et les VEX.",
    "Décidez d’accepter ou de refuser et choisissez le motif principal.",
    "Lancez l’évaluation et lisez l’explication des écarts.",
    "Répondez aux questions et rédigez la décision motivée."
  ]
};
