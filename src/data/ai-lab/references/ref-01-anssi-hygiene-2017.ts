import type { Reference } from './types';

/** Référence 01 sur 20. */
export const REF_1: Reference = {
  "id": "anssi-hygiene-2017",
  "title": {
    "fr": "Guide d’hygiène informatique : renforcer la sécurité de son système d’information en 42 mesures",
    "en": "Guideline for a healthy information system: 42 measures (document in French)"
  },
  "issuer": {
    "fr": "ANSSI",
    "en": "ANSSI"
  },
  "url": "https://messervices.cyber.gouv.fr/guides/guide-dhygiene-informatique",
  "pdf": "https://messervices.cyber.gouv.fr/documents-guides/guide_hygiene_informatique_anssi.pdf",
  "publishedOn": "2017-01-23",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "Version 2.0 – septembre 2017 (page : « Publié le 23 janvier 2017 » ; première version en janvier 2013)",
    "en": "Version 2.0 – September 2017 (page: “Published on 23 January 2017”; first version January 2013)"
  },
  "language": "fr",
  "domain": "pssi",
  "labs": [
    "pssi-writing",
    "tprm",
    "ebios-rm"
  ],
  "jurisdiction": "FR",
  "nature": "official-recommendation",
  "authority": 3,
  "requirements": [
    {
      "loc": {
        "fr": "mesures 1 et 2",
        "en": "measures 1 and 2"
      },
      "fr": "Former les équipes opérationnelles et sensibiliser les utilisateurs aux bonnes pratiques.",
      "en": "Train operational teams and make users aware of good practice."
    },
    {
      "loc": {
        "fr": "mesure 6",
        "en": "measure 6"
      },
      "fr": "Organiser les procédures d’arrivée, de départ et de changement de fonction des utilisateurs.",
      "en": "Organise joiner, leaver and role-change procedures."
    },
    {
      "loc": {
        "fr": "présentation",
        "en": "presentation"
      },
      "fr": "Les 42 mesures forment un socle minimum, non exhaustif, à respecter pour protéger les informations de l’organisation.",
      "en": "The 42 measures form a minimum, non-exhaustive baseline to protect an organisation’s information."
    }
  ],
  "limits": {
    "fr": "Recommandation, non obligation légale ; socle minimal qui ne remplace ni une analyse de risques ni une PSSI.",
    "en": "A recommendation, not a legal obligation; a minimum baseline that replaces neither a risk analysis nor a policy."
  },
  "status": "verified",
  "verification": {
    "fr": "Page éditeur lue le 2026-12-15 (titre, date, description) ; PDF téléchargé et texte extrait (version 2.0, septembre 2017, titres de mesures 1, 2 et 6). Le contenu des 42 mesures n’a pas été relu en entier.",
    "en": "Publisher page read on 2026-12-15 (title, date, description); PDF downloaded and text extracted (version 2.0, September 2017, titles of measures 1, 2 and 6). The 42 measures were not all re-read."
  }
};
