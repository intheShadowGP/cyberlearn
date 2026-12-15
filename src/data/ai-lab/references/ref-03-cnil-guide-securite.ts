import type { Reference } from './types';

/** Référence 03 sur 20. */
export const REF_3: Reference = {
  "id": "cnil-guide-securite",
  "title": {
    "fr": "Guide de la sécurité des données personnelles",
    "en": "Personal data security guide (document in French)"
  },
  "issuer": {
    "fr": "CNIL",
    "en": "CNIL"
  },
  "url": "https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles-nouvelle-edition-2024",
  "pdf": "https://www.cnil.fr/sites/default/files/2026-05/cnil_guide_securite_personnelle.pdf",
  "publishedOn": "2024",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "Version 2024, mise à jour 2026 (mention de la page de titre du PDF)",
    "en": "Version 2024, updated 2026 (title page mention of the PDF)"
  },
  "language": "fr",
  "domain": "pssi",
  "labs": [
    "pssi-writing",
    "tprm"
  ],
  "jurisdiction": "FR",
  "nature": "official-recommendation",
  "authority": 3,
  "requirements": [
    {
      "loc": {
        "fr": "présentation",
        "en": "presentation"
      },
      "fr": "Accompagne les organismes dans la mise en place de mesures de sécurité pour protéger les données personnelles ; s’adresse notamment aux délégués à la protection des données et aux responsables de la sécurité.",
      "en": "Helps organisations put in place security measures to protect personal data; addressed notably to data protection officers and security managers."
    },
    {
      "loc": {
        "fr": "page de présentation",
        "en": "presentation page"
      },
      "fr": "L’obligation de sécurité des traitements, inscrite dans la loi depuis 1978, est renforcée par le RGPD.",
      "en": "The security obligation for processing, in French law since 1978, is reinforced by the GDPR."
    }
  ],
  "limits": {
    "fr": "Guide de la CNIL : explique comment appliquer l’article 32 du RGPD, sans créer d’obligation propre.",
    "en": "CNIL guide: explains how to apply GDPR Article 32 without creating obligations of its own."
  },
  "status": "partial",
  "verification": {
    "fr": "Page lue et PDF téléchargé le 2026-12-15 (page de titre : « Version 2024, mise à jour 2026 »). Les fiches thématiques n’ont pas été relues ; date de première publication de l’édition non confirmée (2024 d’après le titre de page).",
    "en": "Page read and PDF downloaded on 2026-12-15 (title page: “Version 2024, updated 2026”). Thematic sheets were not re-read; first publication date of the edition not confirmed (2024 from the page title)."
  }
};
