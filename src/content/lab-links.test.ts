/** Liaisons cours ↔ laboratoires : existence, réciprocité et cohérence des niveaux, en français et en anglais. */
import { describe, expect, it } from 'vitest';
import { getCourse, getLab, LABS, COURSES, loadCourseBody } from './registry';

const LANGS = ['fr', 'en'] as const;

describe('liaisons cours ↔ laboratoires', () => {
  it('chaque cours lié par un laboratoire existe dans les deux langues', () => {
    const errors: string[] = [];
    for (const lab of LABS) {
      if (!lab.relatedCourses.length) errors.push(`${lab.id} : aucun cours lié`);
      for (const lang of LANGS) {
        if (!getLab(lab.id, lang)) errors.push(`${lab.id} : absent en ${lang}`);
        for (const c of lab.relatedCourses) if (!getCourse(c, lang)) errors.push(`${lab.id} → ${c} : cours absent en ${lang}`);
      }
    }
    expect(errors).toEqual([]);
  });

  it('un exercice qui ouvre un laboratoire appartient à un cours que ce laboratoire déclare', async () => {
    const errors: string[] = [];
    for (const course of COURSES) {
      for (const lang of LANGS) {
        const body = await loadCourseBody(course.id, lang);
        for (const p of body?.practice ?? []) {
          if (!p.labId) continue;
          const lab = LABS.find((l) => l.id === p.labId);
          if (!lab) errors.push(`${lang} ${course.id}/${p.id} : laboratoire inconnu`);
          else if (!lab.relatedCourses.includes(course.id)) errors.push(`${lang} ${course.id} → ${lab.id} : liaison non réciproque`);
        }
      }
    }
    expect(errors, errors.join('\n')).toEqual([]);
  }, 30_000);

  it('au moins un cours lié est à un niveau voisin de celui du laboratoire', () => {
    const errors = LABS.filter((lab) => !lab.relatedCourses.some((c) => Math.abs((COURSES.find((x) => x.id === c)?.level ?? 99) - lab.level) <= 1)).map((l) => l.id);
    expect(errors).toEqual([]);
  });
});
