import type { Reference } from './types';

/** Référence 11 sur 20. */
export const REF_11: Reference = {
  "id": "iso-27007",
  "title": {
    "fr": "ISO/IEC 27007:2020 – Lignes directrices pour l’audit des systèmes de management de la sécurité de l’information",
    "en": "ISO/IEC 27007:2020 – Guidelines for information security management systems auditing"
  },
  "issuer": {
    "fr": "ISO / IEC",
    "en": "ISO / IEC"
  },
  "url": "https://www.iso.org/standard/77802.html",
  "publishedOn": "2020",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "ISO/IEC 27007:2020 (3e édition) ; une 4e édition (ISO/IEC DIS 27007) est en projet",
    "en": "ISO/IEC 27007:2020 (3rd edition); a 4th edition (ISO/IEC DIS 27007) is under development"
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
      "fr": "Complète les lignes directrices générales d’audit pour les systèmes de management de la sécurité de l’information. Norme payante : rien n’est reproduit.",
      "en": "Complements the general audit guidelines for information security management systems. Paid standard: nothing reproduced."
    }
  ],
  "limits": {
    "fr": "Lignes directrices non certifiables ; page iso.org inaccessible (HTTP 403) : édition non confirmée.",
    "en": "Non-certifiable guidelines; iso.org page inaccessible (HTTP 403): edition not confirmed."
  },
  "status": "partial",
  "verification": {
    "fr": "Partiellement vérifié : la page iso.org renvoie HTTP 403 aux clients automatisés (aucun contournement tenté) ; l’édition 2020 (3e) et le projet DIS de 4e édition (iso.org/standard/92416) ont été relevés le 2026-12-15 dans le catalogue iso.org restitué par un moteur de recherche. Aucune clause lue.",
    "en": "Partially verified: the iso.org page returns HTTP 403 to automated clients (no bypass attempted); the 2020 (3rd) edition and the draft 4th edition (iso.org/standard/92416) were noted on 2026-12-15 from the iso.org catalogue returned by a search engine. No clause read."
  }
};
