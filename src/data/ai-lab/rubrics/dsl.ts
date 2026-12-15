/** Aides de rédaction des barèmes : notation compacte, résultat identique à un objet écrit à la main. */
import type { Criterion, Criticality, ExpectedElement, QualityKind } from '../../../core/ai-lab/types';

/** Élément attendu : identifiant, libellé FR, libellé EN, radicaux repliés séparés par « | ». */
export const el = (id: string, fr: string, en: string, terms: string): ExpectedElement => ({ id, label: { fr, en }, terms: terms.split('|') });

interface CritInput {
  id: string;
  fr: string;
  en: string;
  dfr: string;
  den: string;
  w: number;
  crit?: Criticality;
  block?: boolean;
  hints: string;
  els: ExpectedElement[];
  minEl: number;
  q: QualityKind[];
  minQ: number;
  words: number;
  na?: boolean;
  src: string[];
  tfr: string;
  ten: string;
}

export function crit(i: CritInput): Criterion {
  return {
    id: i.id,
    name: { fr: i.fr, en: i.en },
    description: { fr: i.dfr, en: i.den },
    weight: i.w,
    criticality: i.crit ?? 'major',
    blocking: i.block,
    headingHints: i.hints.split('|'),
    elements: i.els,
    minElements: i.minEl,
    quality: i.q,
    minQuality: i.minQ,
    minWords: i.words,
    naAllowed: i.na,
    sources: i.src,
    tip: { fr: i.tfr, en: i.ten },
  };
}
