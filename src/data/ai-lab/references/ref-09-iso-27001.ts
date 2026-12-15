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
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "ISO/IEC 27001:2022, avec l’amendement 1:2024 (action climatique)",
    "en": "ISO/IEC 27001:2022, with Amendment 1:2024 (climate action)"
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
  "status": "partial",
  "verification": {
    "fr": "Partiellement vérifié : la page iso.org renvoie HTTP 403 aux clients automatisés (aucun contournement tenté) ; l’édition 2022 et l’amendement 1:2024 (iso.org/standard/88435, publié 2024-02) ont été relevés le 2026-12-15 dans les fiches du catalogue iso.org restituées par un moteur de recherche. Aucune clause lue.",
    "en": "Partially verified: the iso.org page returns HTTP 403 to automated clients (no bypass attempted); the 2022 edition and Amendment 1:2024 (iso.org/standard/88435, published 2024-02) were noted on 2026-12-15 from iso.org catalogue entries returned by a search engine. No clause read."
  }
};
