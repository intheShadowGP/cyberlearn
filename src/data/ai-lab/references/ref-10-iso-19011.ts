import type { Reference } from './types';

/** Référence 10 sur 20. */
export const REF_10: Reference = {
  "id": "iso-19011",
  "title": {
    "fr": "ISO 19011:2018 – Lignes directrices pour l’audit des systèmes de management",
    "en": "ISO 19011:2018 – Guidelines for auditing management systems"
  },
  "issuer": {
    "fr": "ISO",
    "en": "ISO"
  },
  "url": "https://www.iso.org/standard/19011",
  "publishedOn": "2026-05",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "4e édition, 2026 (ISO 19011:2026) ; elle remplace la 3e édition de 2018 (ISO 19011:2018), indiquée retirée par iso.org",
    "en": "4th edition, 2026 (ISO 19011:2026); it replaces the 3rd edition of 2018 (ISO 19011:2018), shown as withdrawn by iso.org"
  },
  "language": "en",
  "domain": "iso27001",
  "labs": [
    "iso27001-audit"
  ],
  "jurisdiction": "INT",
  "nature": "good-practice",
  "authority": 4,
  "requirements": [
    {
      "loc": {
        "fr": "métadonnées uniquement",
        "en": "metadata only"
      },
      "fr": "Lignes directrices (non exigences) sur la gestion d’un programme d’audit, la conduite d’un audit et la compétence des auditeurs. Norme payante : rien n’est reproduit.",
      "en": "Guidelines (not requirements) on managing an audit programme, conducting an audit and auditor competence. Paid standard: nothing reproduced."
    }
  ],
  "limits": {
    "fr": "Lignes directrices non certifiables ; page iso.org inaccessible (HTTP 403) : édition non confirmée.",
    "en": "Non-certifiable guidelines; iso.org page inaccessible (HTTP 403): edition not confirmed."
  },
  "status": "superseded",
  "verification": {
    "fr": "Remplacée : la page iso.org renvoie HTTP 403 aux clients automatisés (aucun contournement tenté) ; le catalogue iso.org restitué par un moteur de recherche le 2026-12-15 indique ISO 19011:2026 (4e édition, publiée 2026-05) et l’édition 2018 retirée. Le barème AI Lab s’appuie sur des principes d’audit génériques, pas sur des clauses de l’une ou l’autre édition.",
    "en": "Superseded: the iso.org page returns HTTP 403 to automated clients (no bypass attempted); the iso.org catalogue returned by a search engine on 2026-12-15 lists ISO 19011:2026 (4th edition, published 2026-05) and the 2018 edition as withdrawn. The AI Lab grid relies on generic audit principles, not on clauses of either edition."
  }
};
