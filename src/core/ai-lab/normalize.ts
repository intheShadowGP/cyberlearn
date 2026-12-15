/** Normalisation de texte : déterministe, sans dépendance, sans horloge ni aléa. */

const ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF\u00AD]/g;
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Texte « propre » : fins de ligne unifiées (CRLF → LF), caractères de contrôle et invisibles retirés, NFC. */
export function normalizeText(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(ZERO_WIDTH, '')
    .replace(CONTROL, '')
    .replace(/\t/g, ' ')
    .normalize('NFC');
}

/**
 * Neutralise les contenus actifs : les balises HTML (ouvrantes, fermantes, commentaires, instructions)
 * deviennent du texte inerte et les schémas d'URL exécutables sont désamorcés. Le texte n'est de toute
 * façon jamais interprété comme du HTML (rendu par éléments React), c'est une défense en profondeur.
 */
export function neutralizeActive(text: string): { text: string; count: number } {
  let count = 0;
  let out = text.replace(/<(?=[A-Za-z/!?])/g, () => {
    count++;
    return '‹';
  });
  out = out.replace(/\b(javascript|vbscript|data)\s*:/gi, (_m, s: string) => {
    count++;
    return `${s} ∶`;
  });
  return { text: out, count };
}

/** Repli pour la comparaison : minuscules, sans accents ni ligatures, apostrophes en espaces. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[’‘'`´]/g, ' ')
    .replace(/[\u00A0\u202F]/g, ' ')
    .replace(/(?<=[a-z0-9])-(?=[a-z0-9])/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(s: string): number {
  const m = s.match(/[\p{L}\p{N}]+/gu);
  return m ? m.length : 0;
}

/** Hachage FNV-1a 32 bits (hexadécimal) : empreinte reproductible d'un texte normalisé. */
export function hashText(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `${h.toString(16).padStart(8, '0')}-${s.length.toString(16)}`;
}

const REGEX_CACHE = new Map<string, RegExp>();

/** Expression pour un terme replié : début de mot imposé, fin de mot imposée seulement avec « $ ». */
export function termRegex(term: string): RegExp {
  let r = REGEX_CACHE.get(term);
  if (!r) {
    const end = term.endsWith('$');
    // Les espaces internes tolèrent un pluriel (« mots de passe », « plans de reprise »).
    const core = (end ? term.slice(0, -1) : term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ +/g, '(?:s|x)?\\s+');
    r = new RegExp(`(?<![a-z0-9])${core}${end ? '(?![a-z0-9])' : ''}`);
    REGEX_CACHE.set(term, r);
  }
  return r;
}

/** Un terme « a+b » exige la présence des deux radicaux dans le même segment. */
export const matchesTerm = (folded: string, term: string): boolean => term.split('+').every((p) => termRegex(p).test(folded));
export const matchesAny = (folded: string, terms: readonly string[]): boolean => terms.some((t) => matchesTerm(folded, t));

/** Mots-outils FR et EN : signe qu'un segment est une phrase et non une liste de mots-clés. */
export const STOPWORDS = new Set(
  ('le la les l un une des du de d et ou est sont etre a au aux en par pour sur avec dans que qui ne pas se ce ces son sa ses leur leurs il elle ils elles ' +
    'nous vous on plus tout toute tous cette entre sans sous chez comme afin car donc ainsi lors ' +
    'the of and to is are in for with by on that be a an as at from this these it its their or not which when each all ' +
    'will shall must should has have been was were can may if than then so').split(/\s+/),
);

export function tokens(folded: string): string[] {
  return folded.match(/[a-z0-9]+/g) ?? [];
}
