import { describe, expect, it } from 'vitest';
import {
  POSITIONING_BANK,
  LEVEL_DRAW,
  LEVELS,
  placedLevel,
  TEST_SIZE,
  POSITIONING_PASS,
  buildPositioningTest,
  scorePositioning,
  type PositioningLevel,
  type PositioningQuestion,
} from './positioning';
import { POSITIONING_EN } from './positioning.en';

/** Générateur pseudo-aléatoire déterministe pour des tirages reproductibles. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

describe('banque de positionnement', () => {
  it('le total de la répartition vaut exactement 20 : 5 par niveau, validation complète à 16', () => {
    const total = Object.values(LEVEL_DRAW).reduce((a, b) => a + b, 0);
    expect(total).toBe(TEST_SIZE);
    expect(TEST_SIZE).toBe(20);
    expect(POSITIONING_PASS).toBe(16);
    for (const level of LEVELS) expect(LEVEL_DRAW[level], 'niveau ' + level).toBe(5);
  });

  it('chaque niveau contient au moins le double du tirage (tentatives disjointes possibles)', () => {
    for (const level of LEVELS) {
      const count = POSITIONING_BANK.filter((q) => q.level === level).length;
      expect(count, 'niveau ' + level).toBeGreaterThanOrEqual(LEVEL_DRAW[level] * 2);
    }
  });

  it('chaque question est bien formée (4 options, réponse correcte existante, id unique)', () => {
    const ids = new Set<string>();
    for (const q of POSITIONING_BANK) {
      expect(q.options).toHaveLength(4);
      expect(q.options.some((opt) => opt.id === q.correct)).toBe(true);
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
    }
  });

  it('la longueur des options ne trahit pas la bonne réponse (FR et EN)', () => {
    const langs: [string, (q: PositioningQuestion) => string[]][] = [
      ['fr', (q) => q.options.map((opt) => opt.text)],
      ['en', (q) => [...POSITIONING_EN[q.id]!.options]],
    ];
    for (const [lang, get] of langs) {
      let longest = 0;
      let shortest = 0;
      let ratio = 0;
      for (const q of POSITIONING_BANK) {
        // La bonne réponse est stockée en première position (id « a »), avant mélange.
        const texts = get(q);
        const good = texts[0]!.length;
        const others = texts.slice(1).map((t) => t.length);
        if (good > Math.max(...others)) longest++;
        if (good < Math.min(...others)) shortest++;
        ratio += good / (others.reduce((a, b) => a + b, 0) / others.length);
      }
      const n = POSITIONING_BANK.length;
      expect(longest / n, lang + ' : bonne réponse la plus longue').toBeLessThanOrEqual(0.4);
      expect(shortest / n, lang + ' : bonne réponse la plus courte').toBeLessThanOrEqual(0.4);
      expect(ratio / n, lang + ' : longueur relative moyenne').toBeGreaterThan(0.9);
      expect(ratio / n, lang + ' : longueur relative moyenne').toBeLessThan(1.15);
    }
  });
});

describe('buildPositioningTest', () => {
  it('tire exactement 20 questions : 5 débutant, 5 intermédiaire, 5 avancé, 5 expert', () => {
    const test = buildPositioningTest(seeded(42));
    expect(test).toHaveLength(TEST_SIZE);
    for (const level of LEVELS) {
      const n = test.filter((q) => q.level === level).length;
      expect(n, 'niveau ' + level).toBe(5);
    }
  });

  it('ne tire jamais deux fois la même question', () => {
    const test = buildPositioningTest(seeded(7));
    const ids = test.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('mélange les options : la bonne réponse n’est pas toujours « a »', () => {
    const test = buildPositioningTest(seeded(123));
    const letters = new Set(test.map((q) => q.correct));
    // Sur 20 questions, plusieurs positions correctes différentes doivent apparaître.
    expect(letters.size).toBeGreaterThan(1);
    // Les options restent étiquetées a–d par position.
    for (const q of test) expect(q.options.map((o) => o.id)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('une nouvelle tentative ne réutilise aucune question de la précédente', () => {
    const first = buildPositioningTest(seeded(1));
    const second = buildPositioningTest(seeded(999), first.map((q) => q.id));
    const overlap = second.filter((q) => first.some((f) => f.id === q.id));
    expect(overlap).toHaveLength(0);
  });
});

describe('scorePositioning', () => {
  const allCorrect = (qs: PositioningQuestion[]): Record<string, string> =>
    Object.fromEntries(qs.map((q) => [q.id, q.correct]));

  it('16 bonnes réponses valident l’accès complet', () => {
    const qs = buildPositioningTest(seeded(3));
    const answers = allCorrect(qs);
    for (const q of qs.slice(0, 4)) answers[q.id] = 'z'; // 4 fausses → 16/20
    const r = scorePositioning(qs, answers);
    expect(r.correct).toBe(16);
    expect(r.percent).toBe(80);
    expect(r.validated).toBe(true);
    expect(r.accessLevel).toBe(4);
    expect(r.questionIds).toHaveLength(20);
  });

  it('15 bonnes réponses ne valident pas l’accès complet mais ouvrent les niveaux 1 et 2', () => {
    const qs = buildPositioningTest(seeded(4));
    const answers = allCorrect(qs);
    for (const q of qs.slice(0, 5)) answers[q.id] = 'z';
    const r = scorePositioning(qs, answers);
    expect(r.correct).toBe(15);
    expect(r.validated).toBe(false);
    expect(r.accessLevel).toBe(2);
  });

  it('un sans-faute vaut 20/20 et valide', () => {
    const qs = buildPositioningTest(seeded(5));
    const r = scorePositioning(qs, allCorrect(qs));
    expect(r.correct).toBe(20);
    expect(r.percent).toBe(100);
    expect(r.validated).toBe(true);
  });

  it('un test tronqué (≠ 20 questions) ne peut pas valider', () => {
    const qs = buildPositioningTest(seeded(6)).slice(0, 14);
    const r = scorePositioning(qs, allCorrect(qs));
    expect(r.correct).toBe(14);
    expect(r.validated).toBe(false);
    expect(r.accessLevel).toBe(0);
  });
});

describe('niveau conseillé', () => {
  const answersFor = (qs: PositioningQuestion[], right: Record<PositioningLevel, number>): Record<string, string> => {
    const seen: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    return Object.fromEntries(qs.map((q) => {
      seen[q.level] = (seen[q.level] ?? 0) + 1;
      return [q.id, (seen[q.level] ?? 0) <= right[q.level] ? q.correct : 'z'];
    }));
  };

  it('placedLevel compte les niveaux consécutifs maîtrisés (3 sur 5), minimum 1', () => {
    expect(placedLevel([5, 5, 5, 5])).toBe(4);
    expect(placedLevel([5, 4, 3, 2])).toBe(3);
    expect(placedLevel([5, 2, 5, 5])).toBe(1);
    expect(placedLevel([2, 5, 5, 5])).toBe(1);
    expect(placedLevel([0, 0, 0, 0])).toBe(1);
  });

  it('scorePositioning renvoie les bonnes réponses par niveau et le niveau conseillé', () => {
    const qs = buildPositioningTest(seeded(11));
    const r = scorePositioning(qs, answersFor(qs, { 1: 5, 2: 4, 3: 3, 4: 1 }));
    expect(r.levels).toEqual([5, 4, 3, 1]);
    expect(r.placedLevel).toBe(3);
    expect(r.correct).toBe(13);
  });

  it('un sans-faute place au niveau expert', () => {
    const qs = buildPositioningTest(seeded(12));
    const r = scorePositioning(qs, Object.fromEntries(qs.map((q) => [q.id, q.correct])));
    expect(r.placedLevel).toBe(4);
    expect(r.levels).toEqual([5, 5, 5, 5]);
  });
});

describe('accès libre selon le score', () => {
  it('moins de 5 : aucun ; 5 à 15 : niveaux 1 et 2 ; 16 et plus : tout', async () => {
    const { accessLevelFor } = await import('./access');
    expect(accessLevelFor(0, 20)).toBe(0);
    expect(accessLevelFor(4, 20)).toBe(0);
    expect(accessLevelFor(5, 20)).toBe(2);
    expect(accessLevelFor(15, 20)).toBe(2);
    expect(accessLevelFor(16, 20)).toBe(4);
    expect(accessLevelFor(20, 20)).toBe(4);
    expect(accessLevelFor(20, 14)).toBe(0);
  });
});
