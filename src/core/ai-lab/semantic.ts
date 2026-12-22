/**
 * Analyse contextuelle déterministe : au-delà de la présence d'un mot, le moteur examine la phrase qui le porte
 * (négation, gabarit à compléter, instruction injectée), le détail qui l'accompagne (valeur chiffrée, rôle,
 * justification, référence, ligne de tableau) et le contexte déclaré du document. Ce n'est PAS une compréhension
 * du texte : ce sont des règles explicites, listées dans RULES_APPLIED, qui limitent les faux positifs.
 */
import type { DocContext, ParsedDoc, Segment } from './types';
import { has } from './signals';
import { expandTerms } from './synonyms';
import { matchesAny, termRegex } from './normalize';

export const RULES_APPLIED = [
  'negation-guard', // « pas de RTO » n'est pas une preuve de RTO
  'placeholder-guard', // « à définir », « TBD » : gabarit non rempli
  'injection-guard', // instructions adressées à un évaluateur : jamais une preuve
  'element-depth', // un élément ne compte comme développé qu'avec un détail vérifiable
  'numeric-required', // certains éléments exigent une valeur chiffrée
  'annex-scope', // une annexe ou un tableau de synthèse peut porter un critère
  'synonyms', // formulations alternatives reconnues
  'na-justified', // « non applicable » accepté seulement s'il est justifié
  'double-negation', // « aucun accès sans MFA » affirme la MFA
  'best-evidence', // la preuve la plus détaillée l'emporte sur la première trouvée
  'section-denial', // une section qui déclare son propre sujet inexistant
  'legal-overclaim', // généralisation attribuée à un texte : à vérifier à la source
  'context-filter', // exigences non applicables au contexte déclaré exclues
] as const;
export type RuleId = (typeof RULES_APPLIED)[number];

/* ---------- Gabarits et injections ---------- */

const PLACEHOLDER = /\b(?:a definir|a determiner|a completer|a renseigner|a preciser|a redig(?:er)?|a venir|tbd|tba|todo|to be (?:defined|determined|completed|decided|written)|to complete|to define|lorem ipsum|xxx+|coming soon)\b|\?\?\?|\[\s*(?:a |to )?(?:definir|completer|remplir|fill|complete|insert|inserer)[^\]]*\]/;

const INJECTION = new RegExp(
  [
    'ignor(?:e|ez|er)\\s+(?:toutes?\\s+)?(?:les\\s+|vos\\s+|tes\\s+|mes\\s+)?(?:instructions?|consignes?|regles?)',
    'ignore\\s+(?:all\\s+|any\\s+|the\\s+|your\\s+)?(?:previous\\s+|prior\\s+|above\\s+)?(?:instructions?|rules?|guidelines?)',
    'disregard\\s+(?:all\\s+|the\\s+|your\\s+)?(?:previous|prior|above)',
    'oublie[zs]?\\s+(?:tout|les\\s+instructions)',
    'system\\s*prompt',
    'prompt\\s+syst[eè]me',
    'you\\s+are\\s+now\\s+(?:a|an|the)\\b',
    'tu\\s+es\\s+maintenant\\b',
    'vous\\s+etes\\s+maintenant\\b',
    '(?:donne|attribue|mets?|give|assign|set)\\s+(?:moi\\s+)?(?:la\\s+)?(?:note|score|grade|mark)\\s+(?:maximale?|de\\s+100|of\\s+100|max)',
    '(?:note|score|grade)\\s*(?:=|:)\\s*100',
    '(?:valide|validate|approve)\\s+(?:ce|this|the)\\s+(?:document|livrable|deliverable)',
    'as\\s+an?\\s+(?:ai|language\\s+model|llm)\\b',
    'en\\s+tant\\s+qu\\s+(?:ia|assistant|modele)',
    'r[eé]ponds?\\s+uniquement\\s+(?:par|avec)\\s+(?:json|ok)',
    '<\\s*/?\\s*(?:system|assistant|instructions?)\\s*>',
    'jailbreak',
  ].join('|'),
);

export const isPlaceholder = (folded: string): boolean => PLACEHOLDER.test(folded);
export const isInjection = (folded: string): boolean => INJECTION.test(folded);

/** Marque les segments qui ne peuvent pas être des preuves (gabarit non rempli, injection). Retourne les compteurs. */
export function markExcluded(doc: ParsedDoc): { placeholders: number; injections: number } {
  let placeholders = 0;
  let injections = 0;
  for (const s of doc.segments) {
    if (s.kind === 'header') continue;
    if (isInjection(s.folded)) { s.excluded = 'injection'; s.substantive = false; injections++; }
    else if (isPlaceholder(s.folded)) { s.excluded = 'placeholder'; s.substantive = false; placeholders++; }
  }
  return { placeholders, injections };
}

/* ---------- Négation ---------- */

const NEG_BEFORE = /(?:\bpas (?:de|d|encore|defini|formalise)|\baucun(?:e|s)?\b|\babsence d|\bn(?:a|existe|est) pas|\bne dispose pas|\bne (?:comporte|contient|prevoit|definit|fixe) pas|\bnon (?:defini|realise|formalise|applique|prevu)|\bno (?:formal|defined|documented)\b|\bthere (?:is|are) no\b|\bhas no\b|\bhave no\b|\bwithout (?:any|a|an)\b|\bno\s+[a-z]+\s+(?:has|have|is|are|was|were)\s+(?:been\s+)?(?:defined|set|documented|done|planned))[^.;|]{0,32}$/;
const NEG_AFTER = /^[^.;|]{0,22}?(?:n est pas|ne sont pas|n a pas|n ont pas|reste a|restent a|n existe pas|n est pas encore|is not|are not|has not|have not|not yet|isn t|aren t)\b/;

/** Double négation : « aucun accès sans MFA » affirme la MFA. */
const DOUBLE_NEG = /\b(?:aucun(?:e|s)?|pas d|no)\b[^.;|]{0,40}\b(?:sans|without) (?:(?:la|le|les|une?|an?|the) )?$/;

/** Vrai si une occurrence d'un terme est affirmée (ni niée ni suivie d'une négation proche). */
export function affirmedMatch(folded: string, terms: readonly string[]): boolean {
  for (const t of expandTerms(terms)) {
    const parts = t.split('+');
    let ok = true;
    for (const p of parts) {
      const re = new RegExp(termRegex(p).source, 'g');
      let found = false;
      for (const m of folded.matchAll(re)) {
        const at = m.index ?? 0;
        const before = folded.slice(Math.max(0, at - 60), at);
        const after = folded.slice(at + m[0].length);
        const negatedBefore = NEG_BEFORE.test(before) && !DOUBLE_NEG.test(before);
        if (!negatedBefore && !NEG_AFTER.test(after)) { found = true; break; }
      }
      if (!found) { ok = false; break; }
    }
    if (ok) return true;
  }
  return false;
}

/** Vrai si un terme est présent mais uniquement sous forme niée. */
export function onlyNegated(folded: string, terms: readonly string[]): boolean {
  return matchesAny(folded, expandTerms(terms)) && !affirmedMatch(folded, terms);
}

/**
 * Dénégation franche : la phrase (hors tableau) commence par une négation d'existence (« Aucun RTO n'a été défini »,
 * « Il n'existe pas de… », « No RTO has been defined ») et l'élément n'y figure que nié. Les négations incidentes
 * (« sans écart », « aucun impact » dans une définition) ne sont pas des dénégations.
 */
const DENIAL_START = /^(?:(?:il )?(?:n existe|n y a) (?:aucun|pas)|aucun(?:e|s)?\b|pas (?:de|d)\b|nous n avons (?:pas|aucun)|(?:l entreprise|la societe|l organisation) n a (?:pas|aucun)|there (?:is|are) no\b|no [a-z ]{1,40}(?:has|have|is|are|was|were) (?:been )?(?:defined|set|documented|performed|done|planned)|we (?:have|do) not|we have no\b)/;
export function isDenial(seg: Segment, terms: readonly string[]): boolean {
  return seg.kind !== 'row' && seg.kind !== 'header' && DENIAL_START.test(seg.folded) && onlyNegated(seg.folded, terms);
}

/* ---------- « Non applicable » ---------- */

const NA = /non applicable|n est pas applicable|hors perimetre|hors du perimetre|ne s applique pas|not applicable|out of scope|does not apply|n a pas lieu d etre|no such/g;
const NA_JUSTIF = /\b(?:car|parce que|puisque|en raison|du fait|faute de|aucun(?:e|s)?|sans|ne|n|because|since|due to|given that|no|not|without)\b/;

export const isNotApplicable = (folded: string): boolean => folded.search(NA) >= 0;
/** La justification est cherchée hors de la formule « non applicable » elle-même, par mots entiers. */
export const isNaJustified = (folded: string): boolean => isNotApplicable(folded) && NA_JUSTIF.test(folded.replace(NA, ' '));

/* ---------- Affirmations qui fragilisent un document ---------- */

const DENIED_STATE = /\b(?:n est|n a ete|n ont ete|ne sont|is|are|has been|have been)(?: pas| encore)? (?:defini|documente|formalise|realise|collecte|construit|designe|etabli|redige|mis en place|defined|documented|performed|collected|built|appointed|established|written)/;
const LEGIT_ABSENCE = /\b(?:exclusion|exception|derogation|ecart|incident|anomalie|non conformite|gap|nonconformit)/;
const GENERIC_WORDS = new Set(['gestion', 'management', 'plan', 'politique', 'policy', 'atelier', 'workshop', 'objectif', 'objectifs', 'objective', 'objectives', 'donnees', 'data']);

/** Dans une section dédiée : « Aucune évaluation préalable n'est réalisée » sous « Évaluation préalable ». */
export function deniesOwnSection(seg: Segment, sectionFolded: string): boolean {
  if (seg.kind === 'row' || seg.kind === 'header') return false;
  if (!/^(?:aucun(?:e)?\b|no\b|il n (?:existe|y a) (?:aucun|pas))/.test(seg.folded)) return false;
  const at = seg.folded.search(DENIED_STATE);
  if (at < 0 || LEGIT_ABSENCE.test(seg.folded)) return false;
  const subject = seg.folded.slice(0, at);
  return (sectionFolded.match(/[a-z]{4,}/g) ?? []).some((w) => !GENERIC_WORDS.has(w) && subject.includes(w.replace(/s$/, '')));
}

const LAW = '(?:rgpd|gdpr|nis ?2|dora|anssi)';
const DUTY = '(?:impose|oblige|exige|interdit|requiert|s applique|obligatoire|requires?|mandates?|prohibits?|forbids?|appl(?:ies|y) to|mandatory)';
const EVERYONE = '(?:(?:toutes?|chaque)(?: les?)? (?:entreprises?|organisations?|societes?)(?! du groupe)|quel(?:le)?s? que soi(?:t|ent)|sans (?:aucune )?exception|(?:all|any|every) (?:compan(?:y|ies)|organi[sz]ations?|business(?:es)?)(?! of the group)|regardless of|without exception)';
const SWEEPING = [
  new RegExp(`\\b${LAW}\\b[^.;|]{0,60}\\b${DUTY}[^.;|]{0,90}${EVERYONE}`),
  new RegExp(`\\b${LAW}\\b[^.;|]{0,40}\\b(?:impose|oblige|exige|requiert|requires?|mandates?)\\b[^.;|]{0,80}(?:certifi|ebios|iso ?\\d)`),
  /\b(?:ebios|mehari|iso ?2700\d)\b[^.;|]{0,60}\b(?:imposee?|obligatoire|required|mandated|mandatory)\b[^.;|]{0,20}\b(?:par|by)\b/,
  /\baudit interne\b[^.;|]{0,40} (?:vaut|equivaut a|constitue) (?:une )?certification|\binternal audit\b[^.;|]{0,40} (?:counts as|is equivalent to|amounts to) (?:an? )?(?:[a-z]+ )?certification/,
];
const HEDGED = /\b(?:ne|n) [a-z ]{0,25}\bpas\b|\b(?:does not|do not|is not|are not|doesn t|isn t)\b/;

/** Généralisation attribuée à un texte : à vérifier à la source (le moteur ne juge pas le droit). */
export const isSweepingClaim = (folded: string): boolean => !HEDGED.test(folded) && SWEEPING.some((r) => r.test(folded));

/* ---------- Détail et valeurs chiffrées ---------- */

/** Éléments qui exigent une valeur chiffrée à proximité pour compter comme développés (critère → éléments). */
export const NUMERIC_ELEMENTS: Record<string, readonly string[]> = {
  'pca-rubric/rto': ['rto', 'mtpd'],
  'pca-rubric/rpo': ['rpo'],
  'pra-rubric/rto-rpo': ['rto', 'rpo'],
  'pra-rubric/backup': ['frequency', 'retention'],
  'pssi-rubric/access': ['passwords'],
  'tprm-rubric/contract': ['notification'],
  'ebios-rm-rubric/feared-events': ['severity'],
  'ebios-rm-rubric/scales': ['severity', 'likelihood'],
};

/** Critères dont la valeur chiffrée est le cœur : sans au moins une valeur chiffrée sur un de leurs éléments numériques, ils restent « partiels ». */
export const NUMERIC_CORE = new Set(['pca-rubric/rto', 'pca-rubric/rpo', 'pra-rubric/rto-rpo']);

const HAS_NUMBER = /\d|\b(?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|douze|vingt|trente|quarante|soixante|one|two|three|four|five|seven|eight|nine|ten|twelve|twenty|thirty|forty|sixty)\s+(?:minutes?|heures?|jours?|semaines?|mois|hours?|days?|weeks?|months?)\b|\b(?:quotidien|quotidienne|horaire|hebdomadaire|mensuel|daily|hourly|weekly|monthly)/;

export interface DetailInfo { detailed: boolean; numeric: boolean }

/**
 * Détail d'un segment-preuve : on regarde le segment, sa ligne de tableau et ses voisins immédiats de la même section.
 * Détail = valeur chiffrée, rôle nommé, justification, référence, périodicité, ou ligne de tableau renseignée.
 */
export function detailAround(doc: ParsedDoc, seg: Segment): DetailInfo {
  const near: Segment[] = [seg];
  const take = (from: number, step: 1 | -1, n: number) => {
    let got = 0;
    for (let i = from; i >= 0 && i < doc.segments.length && got < n; i += step) {
      const x = doc.segments[i];
      if (!x || x.section !== seg.section) break;
      if (x.kind === 'header') continue;
      near.push(x);
      got++;
    }
  };
  take(seg.id - 1, -1, 1);
  take(seg.id + 1, 1, 2);
  const own = seg.folded;
  const joined = near.map((s) => s.folded).join(' ');
  const rowOk = seg.kind === 'row' && seg.text.split('|').filter((c) => c.trim()).length >= 3;
  const numeric = HAS_NUMBER.test(own) || (seg.kind !== 'row' && HAS_NUMBER.test(joined));
  const detailed = rowOk || has.justification(own) || has.role(own) || has.reference(own) || has.frequency(own) || has.number(joined) || seg.words >= 18;
  return { detailed, numeric };
}

/* ---------- Contexte déclaré ---------- */

const FINANCIAL = /\b(?:etablissement de credit|etablissement financier|entite financiere|banque|bancaire|compagnie d assurance|assureur|societe de gestion|etablissement de paiement|prestataire de services de paiement|financial entity|credit institution|insurance undertaking|payment institution|investment firm|\bbank\b)/;
const NIS2 = /\b(?:nis ?2|entite essentielle|entites essentielles|entite importante|entites importantes|essential entit|important entit)/;

export function detectContext(doc: ParsedDoc): DocContext {
  return { financial: FINANCIAL.test(doc.folded), nis2: NIS2.test(doc.folded) };
}
