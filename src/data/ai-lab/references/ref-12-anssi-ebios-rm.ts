import type { Reference } from './types';

/** Référence 12 sur 20. */
export const REF_12: Reference = {
  "id": "anssi-ebios-rm",
  "title": {
    "fr": "La méthode EBIOS Risk Manager – Le guide",
    "en": "EBIOS Risk Manager – The method (EN edition, version 1.0 of 2019)"
  },
  "issuer": {
    "fr": "ANSSI",
    "en": "ANSSI"
  },
  "url": "https://messervices.cyber.gouv.fr/guides/la-methode-ebios-risk-manager-le-guide",
  "pdf": "https://messervices.cyber.gouv.fr/documents-guides/250129_np_anssi_guide_ebios_fr_final_collection_WEB.pdf",
  "publishedOn": "2018-10-09",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "Version 1.5 – septembre 2024 (ANSSI-PA-048) pour le PDF français ; l’édition anglaise (page « EBIOS Risk Manager – The method (EN) ») est la version 1.0 publiée le 2019-11-18",
    "en": "Version 1.5 – September 2024 (ANSSI-PA-048) for the French PDF; the English edition (page “EBIOS Risk Manager – The method (EN)”) is version 1.0 published 2019-11-18"
  },
  "language": "fr",
  "domain": "ebios-rm",
  "labs": [
    "ebios-rm",
    "pssi-writing"
  ],
  "jurisdiction": "FR",
  "nature": "methodological-example",
  "authority": 4,
  "requirements": [
    {
      "loc": {
        "fr": "sommaire",
        "en": "contents"
      },
      "fr": "Démarche itérative en cinq ateliers : 1 cadrage et socle de sécurité, 2 sources de risque, 3 scénarios stratégiques, 4 scénarios opérationnels, 5 traitement du risque.",
      "en": "Iterative approach in five workshops: 1 scope and security baseline, 2 risk sources, 3 strategic scenarios, 4 operational scenarios, 5 risk treatment."
    },
    {
      "loc": {
        "fr": "ateliers",
        "en": "workshops"
      },
      "fr": "Chaque atelier reprend les éléments des précédents ; les résultats se rattachent par identifiants, ce qui distingue la méthode d’une simple matrice de risques.",
      "en": "Each workshop reuses the elements of the previous ones; results are tied together by identifiers, which sets the method apart from a plain risk matrix."
    }
  ],
  "limits": {
    "fr": "Méthode officielle de l’ANSSI : outil méthodologique, non obligation légale ; la version française (1.5) et la version anglaise (1.0) sont deux éditions différentes.",
    "en": "ANSSI’s official method: a methodological tool, not a legal obligation; the French (1.5) and English (1.0) editions are two different versions."
  },
  "status": "verified",
  "verification": {
    "fr": "Page éditeur lue (publiée le 9 octobre 2018) ; PDF français téléchargé le 2026-12-15 : sommaire des cinq ateliers et mention « Version 1.5 – Septembre 2024 » relus. Le texte des ateliers n’a pas été relu en entier.",
    "en": "Publisher page read (published 9 October 2018); French PDF downloaded on 2026-12-15: table of contents of the five workshops and the “Version 1.5 – September 2024” mention re-read. Workshop text not re-read in full."
  }
};
