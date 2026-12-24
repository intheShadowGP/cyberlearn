import { describe, expect, it } from 'vitest';
import { courseGaps } from './gaps';
import { scoreQuiz, type QuestionResult } from './quiz';

const r = (questionId: string, points: number, graded = true): QuestionResult => ({ questionId, points, graded, verdict: points === 1 ? 'correct' : 'incorrect', skills: [] });

describe('lacunes par cours après un examen', () => {
  const owners = new Map([['a1', 'a'], ['a2', 'a'], ['b1', 'b'], ['c1', 'c'], ['c2', 'c']]);

  it('ne retient que les cours sous le seuil, du plus faible au moins faible', () => {
    const score = scoreQuiz([r('a1', 1), r('a2', 0), r('b1', 0), r('c1', 1), r('c2', 1)]);
    expect(courseGaps(score, owners)).toEqual([
      { courseId: 'b', points: 0, total: 1 },
      { courseId: 'a', points: 1, total: 2 },
    ]);
  });

  it('ignore les questions non notées et les questions sans cours connu', () => {
    expect(courseGaps(scoreQuiz([r('a1', 0, false), r('inconnue', 0)]), owners)).toEqual([]);
  });
});
