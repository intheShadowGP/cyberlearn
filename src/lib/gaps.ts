import { PASS_THRESHOLD, type QuizScore } from './quiz';

export interface CourseGap {
  courseId: string;
  points: number;
  total: number;
}

/** Cours sous le seuil de réussite dans un sujet, du plus faible au moins faible. */
export function courseGaps(score: QuizScore, owners: ReadonlyMap<string, string>): CourseGap[] {
  const byCourse = new Map<string, CourseGap>();
  for (const r of score.results) {
    const courseId = owners.get(r.questionId);
    if (!courseId || !r.graded) continue;
    const g = byCourse.get(courseId) ?? { courseId, points: 0, total: 0 };
    g.points += r.points;
    g.total += 1;
    byCourse.set(courseId, g);
  }
  return [...byCourse.values()]
    .filter((g) => (g.points / g.total) * 100 < PASS_THRESHOLD)
    .map((g) => ({ ...g, points: Math.round(g.points * 10) / 10 }))
    .sort((a, b) => a.points / a.total - b.points / b.total);
}
