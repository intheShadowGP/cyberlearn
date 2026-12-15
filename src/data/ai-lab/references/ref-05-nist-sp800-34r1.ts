import type { Reference } from './types';

/** Référence 05 sur 20. */
export const REF_5: Reference = {
  "id": "nist-sp800-34r1",
  "title": {
    "fr": "NIST SP 800-34 Rev. 1 : Contingency Planning Guide for Federal Information Systems (document en anglais)",
    "en": "NIST SP 800-34 Rev. 1: Contingency Planning Guide for Federal Information Systems"
  },
  "issuer": {
    "fr": "NIST (États-Unis)",
    "en": "NIST (United States)"
  },
  "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
  "publishedOn": "2010-05",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "Révision 1 (mai 2010)",
    "en": "Revision 1 (May 2010)"
  },
  "language": "en",
  "domain": "continuity",
  "labs": [
    "pca-writing",
    "pra-writing",
    "pssi-writing"
  ],
  "jurisdiction": "US",
  "nature": "good-practice",
  "authority": 4,
  "requirements": [
    {
      "loc": {
        "fr": "chapitre 3",
        "en": "chapter 3"
      },
      "fr": "Processus de planification de contingence : politique, analyse d’impact sur l’activité (BIA, section 3.2), mesures préventives, stratégies de reprise, plan, tests et maintenance.",
      "en": "Contingency planning process: policy, business impact analysis (BIA, section 3.2), preventive controls, recovery strategies, plan, testing and maintenance."
    },
    {
      "loc": {
        "fr": "chapitre 4",
        "en": "chapter 4"
      },
      "fr": "Phases d’un plan : activation et notification, reprise (recovery), reconstitution.",
      "en": "Phases of a plan: activation and notification, recovery, reconstitution."
    },
    {
      "loc": {
        "fr": "annexe B",
        "en": "appendix B"
      },
      "fr": "Modèle d’analyse d’impact (BIA) en annexe.",
      "en": "Sample BIA and BIA template in an appendix."
    }
  ],
  "limits": {
    "fr": "Rédigé pour les systèmes d’information fédéraux américains ; ancien (2010) et à adapter ; aucune valeur d’obligation en France.",
    "en": "Written for US federal information systems; dated (2010) and to be adapted; no binding value in France."
  },
  "status": "verified",
  "verification": {
    "fr": "PDF téléchargé et texte extrait le 2026-12-15 (page de titre « May 2010 », sommaire, phases du plan, annexe B). Le détail des chapitres n’a pas été relu en entier.",
    "en": "PDF downloaded and text extracted on 2026-12-15 (title page “May 2010”, table of contents, plan phases, appendix B). Chapter details were not all re-read."
  }
};
