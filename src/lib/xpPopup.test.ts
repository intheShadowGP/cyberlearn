import { describe, expect, it } from 'vitest';
import { buildXpEvent, XP_COUNTED } from './xpPopup';
import { RANKS, rankOf } from './gamification';

describe('annonce d’XP', () => {
  it('calcule le gain, le rang actuel et l’XP manquante pour le rang suivant', () => {
    const e = buildXpEvent('course', 100, 180);
    expect(e.gained).toBe(80);
    expect(e.total).toBe(180);
    expect(e.rankIndex).toBe(2);
    expect(e.missing).toBe(RANKS[2]!.min - 180);
    expect(e.nextRank).toBe(rankOf(RANKS[2]!.min).name);
  });

  it('ne donne jamais de gain négatif', () => {
    expect(buildXpEvent('lab', 500, 300).gained).toBe(0);
  });

  it('au rang maximal, aucune XP manquante', () => {
    const e = buildXpEvent('exam', 0, 9000);
    expect(e.missing).toBeNull();
    expect(e.nextRank).toBeNull();
  });

  it('AI Lab, VM Lab et CTF : aucune règle d’XP inventée (gain nul, non compté)', () => {
    for (const k of ['ailab', 'vmlab', 'ctf'] as const) {
      expect(XP_COUNTED[k]).toBe(false);
      const e = buildXpEvent(k, 0, 1000);
      expect(e.counted).toBe(false);
      expect(e.gained).toBe(0);
    }
  });

  it('cours, laboratoire, examen et révision rapportent de l’XP', () => {
    for (const k of ['course', 'lab', 'exam', 'review'] as const) expect(XP_COUNTED[k]).toBe(true);
  });
});
