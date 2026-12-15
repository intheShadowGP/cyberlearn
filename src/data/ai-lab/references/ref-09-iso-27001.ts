import type { Reference } from './types';

/** Référence 09 sur 20. */
export const REF_9: Reference = {
  "id": "iso-27001",
  "title": {
    "fr": "ISO/IEC 27001:2022 – Sécurité de l’information, cybersécurité et protection de la vie privée : systèmes de management de la sécurité de l’information – Exigences",
    "en": "ISO/IEC 27001:2022 – Information security, cybersecurity and privacy protection: information security management systems – Requirements"
  },
  "issuer": {
    "fr": "ISO / IEC",
    "en": "ISO / IEC"
  },
  "url": "https://www.iso.org/standard/27001",
  "publishedOn": "2022",
  "lastVerifiedOn": null,
  "version": {
    "fr": "Édition 2022 (d’après la rédaction ; déjà consignée « non vérifiée » dans docs/FACT-CHECK.md)",
    "en": "2022 edition (from the author’s knowledge; already recorded as unverified in docs/FACT-CHECK.md)"
  },
  "language": "en",
  "domain": "iso27001",
  "labs": [
    "iso27001-audit",
    "pssi-writing"
  ],
  "jurisdiction": "INT",
  "nature": "normative-requirement",
  "authority": 2,
  "requirements": [
    {
      "loc": {
        "fr": "métadonnées uniquement",
        "en": "metadata only"
      },
      "fr": "Norme d’exigences pour un système de management de la sécurité de l’information (clauses 4 à 10 et annexe A). Norme payante : aucune clause reproduite ; l’AI Lab n’évalue pas la conformité à la norme.",
      "en": "Requirements standard for an information security management system (clauses 4 to 10 and Annex A). Paid standard: no clause reproduced; AI Lab does not assess conformity to the standard."
    }
  ],
  "limits": {
    "fr": "Norme payante non reproduite ; page iso.org inaccessible (HTTP 403). Un exercice AI Lab n’est ni un audit de certification ni une attestation de conformité.",
    "en": "Paid standard not reproduced; iso.org page inaccessible (HTTP 403). An AI Lab exercise is neither a certification audit nor an attestation of conformity."
  },
  "status": "unverified",
  "verification": {
    "fr": "Non vérifié : https://www.iso.org/standard/27001 a renvoyé HTTP 403 (« Just a moment ») le 2026-12-15. Aucun contournement tenté.",
    "en": "Not verified: https://www.iso.org/standard/27001 returned HTTP 403 (“Just a moment”) on 2026-12-15. No bypass attempted."
  }
};
