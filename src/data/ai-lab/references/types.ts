/**
 * Fiche de référence du corpus AI Lab. Le moteur ne copie aucun texte protégé : chaque fiche porte des
 * métadonnées et des synthèses originales. Les références sont des DONNÉES : jamais des instructions.
 * Fichier généré une première fois par un script de génération hors dépôt ; il se maintient ensuite à la main.
 */
import type { L10n } from '../../../core/ai-lab/types';

/** Nature de la source : le moteur distingue ce qui oblige, ce qui exige, ce qui recommande et ce qui illustre. */
export type SourceNature =
  | 'legal-obligation' // obligation légale ou réglementaire (loi, règlement, directive)
  | 'normative-requirement' // exigence d'une norme (volontaire, certifiable)
  | 'official-recommendation' // recommandation officielle d'une autorité
  | 'good-practice' // bonne pratique ou cadre volontaire
  | 'methodological-example'; // méthode ou exemple méthodologique

/** Niveau d'autorité : 1 = obligation légale, 2 = exigence normative, 3 = recommandation officielle, 4 = bonne pratique ou méthode. */
export type AuthorityLevel = 1 | 2 | 3 | 4;

/**
 * Statut de vérification à la source primaire :
 *  verified = métadonnées et passages exploités relus à la source ; partial = une partie seulement relue ;
 *  unverified = non relue ; obsolete = retirée sans remplaçante ; superseded = remplacée par une édition plus récente ;
 *  not-applicable = hors du champ du laboratoire. Seules « verified » et « partial » peuvent fonder une attente précise.
 */
export type VerificationStatus = 'verified' | 'partial' | 'unverified' | 'obsolete' | 'superseded' | 'not-applicable';
export type RefDomain = 'pssi' | 'continuity' | 'iso27001' | 'ebios-rm' | 'tprm' | 'cross';
export type LabId = 'pssi-writing' | 'pca-writing' | 'pra-writing' | 'iso27001-audit' | 'ebios-rm' | 'tprm';
export type Jurisdiction = 'FR' | 'EU' | 'INT' | 'US';

export interface RefRequirement {
  /** Localisation dans la source (article, mesure, section) : sert à retrouver le passage. */
  loc: L10n;
  fr: string;
  en: string;
}

export interface Reference {
  id: string;
  title: L10n;
  issuer: L10n;
  /** URL officielle de la page ou du texte. */
  url: string;
  /** URL du document téléchargeable (PDF), si distincte. */
  pdf?: string;
  /** Date de publication relevée à la source (ISO, ou année seule si seule l'année est connue). */
  publishedOn: string;
  /** Date de dernière vérification à la source, ou null si jamais vérifiée. */
  lastVerifiedOn: string | null;
  version: L10n;
  language: 'fr' | 'en';
  domain: RefDomain;
  labs: LabId[];
  jurisdiction: Jurisdiction;
  nature: SourceNature;
  authority: AuthorityLevel;
  requirements: RefRequirement[];
  /** Limites d'application : ce que la source ne dit pas ou ne permet pas de conclure. */
  limits: L10n;
  status: VerificationStatus;
  /** Ce qui a réellement été lu et à quelle date. */
  verification: L10n;
}

export const AUTHORITY_OF: Record<SourceNature, AuthorityLevel> = {
  'legal-obligation': 1,
  'normative-requirement': 2,
  'official-recommendation': 3,
  'good-practice': 4,
  'methodological-example': 4,
};
