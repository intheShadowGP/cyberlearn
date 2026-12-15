import type { Reference } from './types';

/** Référence 20 sur 20. */
export const REF_20: Reference = {
  "id": "dora",
  "title": {
    "fr": "Règlement (UE) 2022/2554 (DORA) sur la résilience opérationnelle numérique du secteur financier, articles 12 et 30",
    "en": "Regulation (EU) 2022/2554 (DORA) on digital operational resilience for the financial sector, Articles 12 and 30 (French edition read)"
  },
  "issuer": {
    "fr": "Parlement européen et Conseil de l’UE",
    "en": "European Parliament and Council of the EU"
  },
  "url": "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
  "publishedOn": "2022-12-27",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "JO L 333 du 27.12.2022, p. 1–79",
    "en": "OJ L 333, 27.12.2022, pp. 1–79"
  },
  "language": "fr",
  "domain": "cross",
  "labs": [
    "pra-writing",
    "tprm"
  ],
  "jurisdiction": "EU",
  "nature": "legal-obligation",
  "authority": 1,
  "requirements": [
    {
      "loc": {
        "fr": "art. 12 §1 et §2",
        "en": "art. 12 §1 et §2"
      },
      "fr": "Les entités financières définissent et documentent des politiques de sauvegarde (portée, fréquence minimale selon la criticité) et des procédures de restauration ; les systèmes de sauvegarde ne compromettent pas la sécurité ; les procédures sont testées périodiquement.",
      "en": "Financial entities define and document backup policies (scope, minimum frequency by criticality) and restoration procedures; backup systems do not compromise security; procedures are tested periodically."
    },
    {
      "loc": {
        "fr": "art. 30 §1 et §2 a",
        "en": "art. 30 §1 et §2 a"
      },
      "fr": "Droits et obligations écrits dans un contrat unique incluant les niveaux de service ; description complète des services TIC et conditions de la sous-traitance d’un service qui soutient une fonction critique ou importante.",
      "en": "Rights and obligations in writing in a single contract including service levels; complete description of ICT services and conditions for subcontracting a service supporting a critical or important function."
    }
  ],
  "limits": {
    "fr": "Applicable aux entités financières (et à leurs prestataires TIC) ; hors secteur financier, il ne s’agit que d’une référence d’inspiration. Articles 12 et 30 partiellement relus.",
    "en": "Applies to financial entities (and their ICT providers); outside the financial sector it is only an inspirational reference. Articles 12 and 30 partly re-read."
  },
  "status": "partial",
  "verification": {
    "fr": "Texte français lu le 2026-12-15 dans le navigateur intégré : titre, référence du JO, articles 12 (§1 et début du §2) et 30 (§1 et §2 a). Date d’application (17 janvier 2025) consignée dans docs/FACT-CHECK.md (vérifiée le 2026-11-15), non relue ici.",
    "en": "French text read on 2026-12-15 in the built-in browser: title, OJ reference, Articles 12 (§1 and start of §2) and 30 (§1 and §2 a). Application date (17 January 2025) recorded in docs/FACT-CHECK.md (verified on 2026-11-15), not re-read here."
  }
};
