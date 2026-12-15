import type { Reference } from './types';

/** Référence 19 sur 20. */
export const REF_19: Reference = {
  "id": "rgpd",
  "title": {
    "fr": "Règlement (UE) 2016/679 (RGPD), articles 28 et 32",
    "en": "Regulation (EU) 2016/679 (GDPR), Articles 28 and 32 (French edition read)"
  },
  "issuer": {
    "fr": "Parlement européen et Conseil de l’UE",
    "en": "European Parliament and Council of the EU"
  },
  "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  "publishedOn": "2016-05-04",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "JO L 119 du 4.5.2016, p. 1–88",
    "en": "OJ L 119, 4.5.2016, pp. 1–88"
  },
  "language": "fr",
  "domain": "cross",
  "labs": [
    "pssi-writing",
    "tprm",
    "pra-writing"
  ],
  "jurisdiction": "EU",
  "nature": "legal-obligation",
  "authority": 1,
  "requirements": [
    {
      "loc": {
        "fr": "art. 32 §1",
        "en": "art. 32 §1"
      },
      "fr": "Le responsable du traitement et le sous-traitant mettent en œuvre des mesures appropriées, dont : pseudonymisation et chiffrement, confidentialité, intégrité, disponibilité et résilience, moyens de rétablir la disponibilité des données dans des délais appropriés, procédure de test régulier de l’efficacité.",
      "en": "The controller and processor implement appropriate measures, including: pseudonymisation and encryption, confidentiality, integrity, availability and resilience, means to restore data availability in good time, a process for regularly testing effectiveness."
    },
    {
      "loc": {
        "fr": "art. 28 §1 à 3",
        "en": "art. 28 §1 à 3"
      },
      "fr": "Le responsable du traitement ne fait appel qu’à des sous-traitants présentant des garanties suffisantes ; un sous-traitant ne recrute pas un autre sous-traitant sans autorisation écrite préalable ; le traitement est régi par un contrat.",
      "en": "The controller uses only processors providing sufficient guarantees; a processor does not engage another processor without prior written authorisation; processing is governed by a contract."
    }
  ],
  "limits": {
    "fr": "Règlement directement applicable ; seuls les articles 28 et 32 (extraits) et la référence du JO ont été relus ; l’article 33 (notification sous 72 heures) est consigné dans docs/FACT-CHECK.md, non relu ici.",
    "en": "A directly applicable regulation; only Articles 28 and 32 (extracts) and the OJ reference were re-read; Article 33 (72-hour notification) is recorded in docs/FACT-CHECK.md, not re-read here."
  },
  "status": "partial",
  "verification": {
    "fr": "Texte français lu le 2026-12-15 dans le navigateur intégré (EUR-Lex renvoie HTTP 202 aux clients automatisés) : titre, référence du JO, articles 28 (§1 à 3 en partie) et 32 (§1 à 3 en partie).",
    "en": "French text read on 2026-12-15 in the built-in browser (EUR-Lex returns HTTP 202 to automated clients): title, OJ reference, Articles 28 (§1 to 3 in part) and 32 (§1 to 3 in part)."
  }
};
