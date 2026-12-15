import type { Reference } from './types';

/** Référence 02 sur 20. */
export const REF_2: Reference = {
  "id": "nist-csf-2-0",
  "title": {
    "fr": "NIST Cybersecurity Framework (CSF) 2.0 (document en anglais)",
    "en": "The NIST Cybersecurity Framework (CSF) 2.0"
  },
  "issuer": {
    "fr": "NIST (États-Unis)",
    "en": "NIST (United States)"
  },
  "url": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
  "pdf": "https://doi.org/10.6028/NIST.CSWP.29",
  "publishedOn": "2024-02-26",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "CSWP 29, CSF 2.0",
    "en": "CSWP 29, CSF 2.0"
  },
  "language": "en",
  "domain": "pssi",
  "labs": [
    "pssi-writing"
  ],
  "jurisdiction": "US",
  "nature": "good-practice",
  "authority": 4,
  "requirements": [
    {
      "loc": {
        "fr": "CSF Core",
        "en": "CSF Core"
      },
      "fr": "Six fonctions : gouverner (GOVERN), identifier, protéger, détecter, répondre, rétablir ; la fonction GOVERN couvre la stratégie, les attentes et la politique de gestion du risque cyber de l’organisation.",
      "en": "Six functions: GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, RECOVER; GOVERN covers the organisation’s cybersecurity risk management strategy, expectations and policy."
    },
    {
      "loc": {
        "fr": "résumé",
        "en": "abstract"
      },
      "fr": "Le cadre décrit des résultats attendus, sans prescrire comment les atteindre.",
      "en": "The framework describes outcomes without prescribing how to achieve them."
    }
  ],
  "limits": {
    "fr": "Cadre volontaire américain, utilisable par toute organisation ; aucune valeur d’obligation en France.",
    "en": "A voluntary US framework usable by any organisation; no binding value in France."
  },
  "status": "verified",
  "verification": {
    "fr": "PDF téléchargé et texte extrait le 2026-12-15 (titre, date du 26 février 2024, résumé, fonctions de la section Core). Les catégories détaillées n’ont pas été relues.",
    "en": "PDF downloaded and text extracted on 2026-12-15 (title, 26 February 2024 date, abstract, Core functions). Detailed categories were not re-read."
  }
};
