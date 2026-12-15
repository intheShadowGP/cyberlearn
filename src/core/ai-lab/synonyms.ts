/**
 * Synonymes et formulations alternatives (FR/EN), repliés (minuscules, sans accents). Un terme attendu par un barème
 * qui figure dans un groupe est étendu à tout le groupe : « RTO » est aussi reconnu sous « durée maximale de
 * rétablissement ». Les groupes sont volontairement étroits : ils relient des formulations de même sens, pas des
 * thèmes voisins. Le terme composé « a+b » n'est jamais étendu.
 */
export const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ['rto', 'recovery time objective', 'duree maximale de retablissement', 'objectif de temps de reprise', 'objectifs de temps de reprise', 'delai de reprise cible', 'duree cible de reprise'],
  ['rpo', 'recovery point objective', 'perte de donnees maximale admissible', 'perte de donnees maximale', 'pdma', 'point de reprise cible'],
  ['dmia', 'mtpd', 'mtd', 'duree maximale d interruption admissible', 'interruption maximale admissible', 'maximum tolerable period of disruption', 'maximum tolerable downtime'],
  ['bia', 'analyse d impact sur l activite', 'analyse d impact', 'analyse des impacts', 'business impact analysis', 'etude d impact sur l activite'],
  ['mfa', 'authentification multifacteur', 'authentification multi facteur', 'authentification forte', 'double authentification', 'deuxieme facteur', '2fa', 'multi factor', 'multifactor', 'two factor'],
  ['moindre privilege', 'least privilege', 'droits strictement necessaires', 'droits minimaux', 'principe du besoin d en connaitre'],
  ['cellule de crise', 'comite de crise', 'cellule de gestion de crise', 'crisis cell', 'crisis team', 'crisis committee'],
  ['test de restauration', 'tests de restauration', 'essai de restauration', 'exercice de restauration', 'restoration test', 'restore test', 'recovery test'],
  ['mode degrade', 'fonctionnement degrade', 'degraded mode', 'degraded operation', 'fonctionnement dégrade'],
  ['sauvegarde hors ligne', 'sauvegarde deconnectee', 'copie hors ligne', 'offline backup', 'air gapped', 'air gap', 'sauvegarde immuable', 'immutable backup'],
  ['registre des fournisseurs', 'inventaire des fournisseurs', 'registre des prestataires', 'inventaire des prestataires', 'supplier register', 'vendor register', 'supplier inventory', 'third party register'],
  ['reversibilite', 'plan de sortie', 'strategie de sortie', 'exit plan', 'exit strategy', 'reversibility'],
  ['sous traitant ulterieur', 'sous traitance en cascade', 'quatrieme partie', 'fourth party', 'sub processor', 'sub contractor'],
  ['risque residuel', 'residual risk'],
  ['evenement redoute', 'evenements redoutes', 'feared event', 'feared events'],
  ['ecart', 'non conformite', 'constat', 'gap', 'non conformity', 'nonconformity', 'finding'],
];

const INDEX = new Map<string, readonly string[]>();
for (const g of SYNONYM_GROUPS) for (const m of g) INDEX.set(m, g);

const CACHE = new WeakMap<readonly string[], string[]>();

/** Termes attendus étendus à leurs synonymes (ordre stable, sans doublon). */
export function expandTerms(terms: readonly string[]): string[] {
  const hit = CACHE.get(terms);
  if (hit) return hit;
  const out: string[] = [];
  const seen = new Set<string>();
  const add = (t: string) => { if (!seen.has(t)) { seen.add(t); out.push(t); } };
  for (const t of terms) {
    add(t);
    if (t.includes('+')) continue;
    const g = INDEX.get(t.replace(/\$$/, ''));
    if (g) for (const m of g) add(t.endsWith('$') ? `${m}$` : m);
  }
  CACHE.set(terms, out);
  return out;
}
