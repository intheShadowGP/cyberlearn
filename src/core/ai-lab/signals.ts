/**
 * Détecteurs de signaux de qualité. Ce sont des indicateurs de forme (valeur chiffrée, rôle nommé,
 * justification, référence, périodicité) : ils attestent qu'un texte est précis, jamais qu'il est juste.
 * Les textes sont repliés (minuscules, sans accents) avant d'arriver ici.
 */
import type { ParsedDoc, QualityKind } from './types';

const UNIT = '(?:minutes?|min|secondes?|seconds?|heures?|hours?|hrs?|h|jours?|jour ouvres?|days?|j|semaines?|weeks?|mois|months?|ans?|years?|annees?)';
export const DURATION = new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${UNIT}(?![a-z])`, 'g');
const NUMBER = /\d+(?:[.,]\d+)?\s*(?:%|pour ?cent|percent|caracteres?|characters?|k?o\b|go\b|to\b|gb|tb|mb|utilisateurs?|users?|sites?|serveurs?|servers?|fournisseurs?|suppliers?|vendors?)|\d+(?:[.,]\d+)?\s*(?:minutes?|min|heures?|hours?|hrs?|h|jours?|days?|j|semaines?|weeks?|mois|months?|ans?|years?)(?![a-z])|\b(?:tier|niveau|level|n)\s?\d\b/;
const ROLE = /\b(?:rssi|ciso|dsi|cio|dpo|dpd|ceo|cto|coo|pdg|dg|drh|daf|rsi|rpca|rpra|directeur|directrice|directeurs|director|responsable|owner|proprietaire|manager|pilote|comite|committee|cellule de crise|crisis (?:cell|team)|equipe|team|auditeur|auditor|chef de|head of|administrateur|administrator|referent|sponsor|direction generale|executive|acheteur|achats|procurement|juridique|legal|risk manager)/;
const JUSTIF = /\b(?:car|parce que|puisque|afin de|afin que|en raison de|du fait de|dans le but de|de maniere a|de facon a|pour (?:eviter|garantir|limiter|reduire|assurer|permettre|proteger|repondre)|permet(?:tant)? de|justifi|ce qui (?:permet|garantit|limite|evite)|because|since|in order to|so that|due to|therefore|which (?:allows|ensures|limits|prevents)|rationale|given that|as a result|this ensures|to (?:ensure|avoid|limit|reduce|protect|meet))/;
const REFERENCE = /\b(?:iso(?:\s*\/?\s*iec)?\s*\d{4,5}|27001|27002|27005|27007|22301|19011|22313|nis ?2|rgpd|gdpr|dora|anssi|nist|cnil|enisa|eba|ebios|loi |decret|directive|reglement|article \d+|art\.? ?\d+|annexe a|annex a|\ba\.\d+(?:\.\d+)?|\bsp ?800|\bcsf\b|code penal|code de la defense|lpm|rgs|pssi|secnumcloud|hds|pci)/;
const FREQUENCY = /\b(?:annuel(?:le)?s?|annuellement|trimestriel(?:le)?s?|semestriel(?:le)?s?|mensuel(?:le)?s?|hebdomadaire|quotidien(?:ne)?s?|journalier|biannuel|tous les \d*\s*\w+|chaque (?:annee|mois|trimestre|semestre|semaine|jour|an)|au moins (?:une fois|\d+)|(?:once|twice) (?:a|per) (?:year|month|quarter|week)|annual(?:ly)?|quarterly|monthly|weekly|daily|every \d*\s*\w+|each (?:year|month|quarter|week)|at least (?:once|every|yearly|annually))/;

export const has = {
  number: (f: string) => NUMBER.test(f),
  role: (f: string) => ROLE.test(f),
  justification: (f: string) => JUSTIF.test(f),
  reference: (f: string) => REFERENCE.test(f),
  frequency: (f: string) => FREQUENCY.test(f),
};

/** Durées (en minutes) trouvées dans un texte replié. */
export function durationsMinutes(f: string): number[] {
  const out: number[] = [];
  for (const m of f.matchAll(DURATION)) {
    const v = Number((m[1] ?? '0').replace(',', '.'));
    const u = m[0].slice((m[1] ?? '').length).trim();
    let mult = 1;
    if (/^(secondes?|seconds?)/.test(u)) mult = 1 / 60;
    else if (/^(minutes?|min)/.test(u)) mult = 1;
    else if (/^(heures?|hours?|hrs?|h)$/.test(u)) mult = 60;
    else if (/^(jours?|days?|j)/.test(u)) mult = 1440;
    else if (/^(semaines?|weeks?)/.test(u)) mult = 10080;
    else if (/^(mois|months?)/.test(u)) mult = 43200;
    else if (/^(ans?|years?|annees?)/.test(u)) mult = 525600;
    out.push(Math.round(v * mult));
  }
  return out;
}

/** Détecte les indicateurs demandés dans un ensemble de segments repliés ; `table` est fourni à part. */
export function detectQuality(folded: string[], wanted: QualityKind[], hasTable: boolean, listItems: number): QualityKind[] {
  const joined = folded.join(' \n ');
  const found: QualityKind[] = [];
  for (const k of wanted) {
    if (k === 'number' && has.number(joined)) found.push(k);
    else if (k === 'role' && has.role(joined)) found.push(k);
    else if (k === 'justification' && has.justification(joined)) found.push(k);
    else if (k === 'reference' && has.reference(joined)) found.push(k);
    else if (k === 'frequency' && has.frequency(joined)) found.push(k);
    else if (k === 'table' && hasTable) found.push(k);
    else if (k === 'list' && listItems >= 3) found.push(k);
  }
  return found;
}

export function docHasNumbers(doc: ParsedDoc): boolean {
  return has.number(doc.folded);
}
