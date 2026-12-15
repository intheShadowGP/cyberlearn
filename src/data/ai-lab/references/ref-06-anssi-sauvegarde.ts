import type { Reference } from './types';

/** Référence 06 sur 20. */
export const REF_6: Reference = {
  "id": "anssi-sauvegarde",
  "title": {
    "fr": "Les essentiels : sauvegarde des systèmes d’information",
    "en": "Back to basics: IT backup"
  },
  "issuer": {
    "fr": "ANSSI",
    "en": "ANSSI"
  },
  "url": "https://messervices.cyber.gouv.fr/guides/sauvegarde-des-systemes-dinformation",
  "pdf": "https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_sauvegarde-si_v1.1.pdf",
  "publishedOn": "2023-12-06",
  "lastVerifiedOn": "2026-12-15",
  "version": {
    "fr": "V1.1 (12/23)",
    "en": "V1.1 (12/23)"
  },
  "language": "fr",
  "domain": "continuity",
  "labs": [
    "pra-writing",
    "pca-writing",
    "pssi-writing"
  ],
  "jurisdiction": "FR",
  "nature": "official-recommendation",
  "authority": 3,
  "requirements": [
    {
      "loc": {
        "fr": "construire et protéger",
        "en": "build and protect"
      },
      "fr": "Définir une politique de sauvegarde identifiant les données critiques et la fréquence ; traiter sauvegarde et restauration comme des opérations d’administration sensibles ; rendre l’infrastructure de sauvegarde indépendante des annuaires de production ; contrôler les accès pour que les sauvegardes ne soient ni modifiées ni altérées.",
      "en": "Define a backup policy identifying critical data and frequency; treat backup and restoration as sensitive administration operations; make backup infrastructure independent of production directories; control access so backups are neither modified nor altered."
    },
    {
      "loc": {
        "fr": "anticiper et réagir",
        "en": "anticipate and respond"
      },
      "fr": "Définir une stratégie de restauration en lien avec le plan de reprise d’activité ; réaliser régulièrement des tests de restauration et des sauvegardes hors ligne ; prévoir une procédure d’isolation d’urgence ; restaurer depuis des sources de confiance, car les sauvegardes peuvent contenir les vecteurs de compromission.",
      "en": "Define a restoration strategy tied to the recovery plan; run restoration tests and offline backups regularly; provide an emergency isolation procedure; restore from trusted sources, because backups may contain the compromise vectors."
    }
  ],
  "limits": {
    "fr": "Fiche de synthèse d’une page : elle donne des principes, pas de valeurs chiffrées (fréquence, rétention).",
    "en": "A one-page summary sheet: it gives principles, not quantified values (frequency, retention)."
  },
  "status": "verified",
  "verification": {
    "fr": "Page éditeur lue (publiée le 6 décembre 2023) ; PDF téléchargé et lu en entier le 2026-12-15 (V1.1 12/23). La version anglaise a une page propre, non relue.",
    "en": "Publisher page read (published 6 December 2023); PDF downloaded and read in full on 2026-12-15 (V1.1 12/23). The English edition has its own page, not re-read."
  }
};
