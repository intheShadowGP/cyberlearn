import type { Reference } from './types';

/** Référence 04 sur 20. */
export const REF_4: Reference = {
  "id": "anssi-cartographie-si",
  "title": {
    "fr": "Cartographie du système d’information",
    "en": "Mapping the information system (document in French)"
  },
  "issuer": {
    "fr": "ANSSI",
    "en": "ANSSI"
  },
  "url": "https://messervices.cyber.gouv.fr/guides/cartographie-du-systeme-dinformation",
  "pdf": "https://messervices.cyber.gouv.fr/documents-guides/20181213_anssi_guide_cartographie_v1b.pdf",
  "publishedOn": "2018-11-21",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "v1b (nom du fichier PDF)",
    "en": "v1b (PDF file name)"
  },
  "language": "fr",
  "domain": "pssi",
  "labs": [
    "pssi-writing",
    "pca-writing",
    "pra-writing"
  ],
  "jurisdiction": "FR",
  "nature": "official-recommendation",
  "authority": 3,
  "requirements": [
    {
      "loc": {
        "fr": "niveaux de granularité",
        "en": "granularity levels"
      },
      "fr": "Trois niveaux de granularité : niveau 1 (informations indispensables), niveau 2 (importantes), niveau 3 (utiles).",
      "en": "Three granularity levels: level 1 (essential information), level 2 (important), level 3 (useful)."
    },
    {
      "loc": {
        "fr": "schémas",
        "en": "diagrams"
      },
      "fr": "Chaque schéma comporte un titre, une date et un numéro de version ; conserver une version papier en cas de coupure du réseau.",
      "en": "Each diagram carries a title, a date and a version number; keep a paper copy in case of network outage."
    }
  ],
  "limits": {
    "fr": "Guide méthodologique de cartographie ; il ne fixe pas d’objectifs de continuité.",
    "en": "A mapping methodology guide; it sets no continuity objectives."
  },
  "status": "verified",
  "verification": {
    "fr": "Page éditeur lue (publiée le 21 novembre 2018) ; PDF téléchargé et passages sur la granularité et la tenue des schémas relus le 2026-12-15.",
    "en": "Publisher page read (published 21 November 2018); PDF downloaded and the passages on granularity and diagram upkeep re-read on 2026-12-15."
  }
};
