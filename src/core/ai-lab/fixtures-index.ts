/**
 * Documents de test FICTIFS (sociétés inventées) : excellent, correct mais incomplet, insuffisant,
 * erreurs et contradictions, plus des versions anglaises. Chargés par les tests uniquement.
 */
export type LabKey = 'pssi' | 'pca' | 'pra' | 'iso' | 'ebios' | 'tprm';
export const LAB_IDS: LabKey[] = ['pssi', 'pca', 'pra', 'iso', 'ebios', 'tprm'];

const DIR: Record<LabKey, string> = { pssi: 'pssi', pca: 'pca', pra: 'pra', iso: 'iso-audit', ebios: 'ebios-rm', tprm: 'tprm' };
const raw = import.meta.glob<string>('./__fixtures__/*/*.md', { query: '?raw', import: 'default', eager: true });

export const FIXTURES = Object.fromEntries(
  LAB_IDS.map((lab) => [
    lab,
    Object.fromEntries(
      Object.entries(raw)
        .filter(([p]) => p.startsWith(`./__fixtures__/${DIR[lab]}/`))
        .map(([p, text]) => [p.split('/').pop()?.replace(/\.md$/, '') ?? p, text]),
    ),
  ]),
) as Record<LabKey, Record<string, string>>;
