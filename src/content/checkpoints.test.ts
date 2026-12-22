/** Points de contrôle : références valides, et tirage noté qui reste assez varié une fois ces questions écartées. */
import { describe, expect, it } from 'vitest';
import type { BankItem } from './bank';
import { CHECKPOINTS } from './checkpoints';
import type { CourseBody, CourseMeta } from './types';

const banks = import.meta.glob<{ bank: BankItem[] }>('./courses/*/bank.ts', { eager: true });
const bodies = import.meta.glob<{ body: CourseBody }>('./courses/*/body.ts', { eager: true });
const metas = import.meta.glob<{ meta: CourseMeta }>('./courses/*/meta.ts', { eager: true });

describe('points de contrôle des leçons', () => {
  it('chaque référence vise un cours, une section et une question existants, sans doublon', () => {
    const errors: string[] = [];
    for (const [id, sections] of Object.entries(CHECKPOINTS)) {
      const bank = banks[`./courses/${id}/bank.ts`]?.bank;
      const body = bodies[`./courses/${id}/body.ts`]?.body;
      if (!bank || !body) { errors.push(`${id} : cours inconnu`); continue; }
      const known = new Set(body.lesson.sections.map((s) => s.id));
      const seen = new Set<string>();
      for (const [section, ids] of Object.entries(sections)) {
        if (!known.has(section)) errors.push(`${id} : section inconnue ${section}`);
        for (const q of ids) {
          const item = bank.find((b) => b.id === q);
          if (!item) errors.push(`${id} : question inconnue ${q}`);
          else if (!['single', 'multi', 'truefalse'].includes(item.t)) errors.push(`${id} : ${q} n’est pas corrigeable immédiatement`);
          if (seen.has(q)) errors.push(`${id} : ${q} utilisée deux fois`);
          seen.add(q);
        }
      }
    }
    expect(errors, errors.join('\n')).toEqual([]);
  });

  it('il reste au moins deux fois la taille du tirage en questions notées', () => {
    const errors: string[] = [];
    for (const [id, sections] of Object.entries(CHECKPOINTS)) {
      const used = Object.values(sections).flat().length;
      const size = metas[`./courses/${id}/meta.ts`]!.meta.quizSize;
      const left = banks[`./courses/${id}/bank.ts`]!.bank.length - used;
      if (left < size * 2) errors.push(`${id} : ${left} questions pour un tirage de ${size}`);
    }
    expect(errors, errors.join('\n')).toEqual([]);
  });
});
