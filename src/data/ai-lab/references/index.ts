import type { Reference } from './types';
import { REF_1 } from './ref-01-anssi-hygiene-2017';
import { REF_2 } from './ref-02-nist-csf-2-0';
import { REF_3 } from './ref-03-cnil-guide-securite';
import { REF_4 } from './ref-04-anssi-cartographie-si';
import { REF_5 } from './ref-05-nist-sp800-34r1';
import { REF_6 } from './ref-06-anssi-sauvegarde';
import { REF_7 } from './ref-07-anssi-crise-cyber';
import { REF_8 } from './ref-08-iso-22301';
import { REF_9 } from './ref-09-iso-27001';
import { REF_10 } from './ref-10-iso-19011';
import { REF_11 } from './ref-11-iso-27007';
import { REF_12 } from './ref-12-anssi-ebios-rm';
import { REF_13 } from './ref-13-anssi-amrae-risque-numerique';
import { REF_14 } from './ref-14-anssi-homologation';
import { REF_15 } from './ref-15-nist-sp800-161r1';
import { REF_16 } from './ref-16-enisa-supply-chain';
import { REF_17 } from './ref-17-eba-third-party';
import { REF_18 } from './ref-18-nis2';
import { REF_19 } from './ref-19-rgpd';
import { REF_20 } from './ref-20-dora';

export * from './types';

/** Corpus de référence : 20 documents, ordre du catalogue (voir docs/AI_LAB_REFERENCE_CATALOG.md). */
export const REFERENCES: Reference[] = [
  REF_1,
  REF_2,
  REF_3,
  REF_4,
  REF_5,
  REF_6,
  REF_7,
  REF_8,
  REF_9,
  REF_10,
  REF_11,
  REF_12,
  REF_13,
  REF_14,
  REF_15,
  REF_16,
  REF_17,
  REF_18,
  REF_19,
  REF_20,
];

export const REFERENCE_BY_ID: ReadonlyMap<string, Reference> = new Map(REFERENCES.map((r) => [r.id, r]));
