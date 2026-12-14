/**
 * Accès libre accordé par le test de positionnement (20 questions) :
 * - moins de 5 bonnes réponses : aucun accès libre, les prérequis s'appliquent partout ;
 * - de 5 à 15 : les cours de niveau 1 (débutant) et 2 (intermédiaire) sont libres,
 *   les niveaux 3 (avancé) et 4 (expert) exigent leurs prérequis ;
 * - 16 ou plus : tout le site est libre.
 * La valeur est le niveau de cours maximal accessible sans prérequis (0, 2 ou 4).
 */
export const ACCESS_TEST_SIZE = 20;
export const ACCESS_BASIC_MIN = 5;
export const ACCESS_FULL_MIN = 16;

export type AccessLevel = 0 | 2 | 4;

export function accessLevelFor(correct: number, total: number): AccessLevel {
  if (total !== ACCESS_TEST_SIZE) return 0;
  if (correct >= ACCESS_FULL_MIN) return 4;
  if (correct >= ACCESS_BASIC_MIN) return 2;
  return 0;
}
