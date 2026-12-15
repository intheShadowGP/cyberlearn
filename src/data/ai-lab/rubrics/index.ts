import type { Rubric } from '../../../core/ai-lab/types';
import { PSSI_RUBRIC } from './pssi';
import { PCA_RUBRIC } from './pca';
import { PRA_RUBRIC } from './pra';
import { ISO_AUDIT_RUBRIC } from './iso-audit';
import { EBIOS_RM_RUBRIC } from './ebios-rm';
import { TPRM_RUBRIC } from './tprm';

export { PSSI_RUBRIC, PCA_RUBRIC, PRA_RUBRIC, ISO_AUDIT_RUBRIC, EBIOS_RM_RUBRIC, TPRM_RUBRIC };

/** Les six barèmes, par clé courte. */
export const RUBRICS = { pssi: PSSI_RUBRIC, pca: PCA_RUBRIC, pra: PRA_RUBRIC, iso: ISO_AUDIT_RUBRIC, ebios: EBIOS_RM_RUBRIC, tprm: TPRM_RUBRIC } as const;
export type RubricKey = keyof typeof RUBRICS;
export const RUBRIC_KEYS = Object.keys(RUBRICS) as RubricKey[];

/** Barème d'un laboratoire par identifiant de laboratoire. */
export function rubricForLab(labId: string): Rubric | undefined {
  return Object.values(RUBRICS).find((r) => r.labId === labId);
}
