/**
 * Annonce d'une réussite : XP gagnée, rang actuel et XP manquante pour le rang suivant.
 *
 * L'XP restant dérivée de l'état enregistré (voir gamification.ts), l'XP gagnée est la différence entre
 * le total avant et après l'enregistrement du résultat — aucune règle d'XP n'est dupliquée ici.
 * Types sans règle d'XP (AI Lab, VM Lab, CTF) : `counted: false`, gain nul et mention explicite.
 */
import { computeXp, rankOf } from './gamification';
import { loadSnapshot } from './progress';
import { PASS_THRESHOLD } from './quiz';

export type XpKind = 'course' | 'lab' | 'ailab' | 'vmlab' | 'ctf' | 'review' | 'exam';

/** Types qui rapportent de l'XP aujourd'hui (les autres s'affichent avec un gain nul, sans règle inventée). */
export const XP_COUNTED: Record<XpKind, boolean> = { course: true, lab: true, exam: true, review: true, ailab: false, vmlab: false, ctf: false };

export interface XpEvent {
  id: number;
  kind: XpKind;
  counted: boolean;
  gained: number;
  total: number;
  rank: string;
  rankIndex: number;
  /** XP manquante pour le rang suivant ; `null` au rang maximal. */
  missing: number | null;
  nextRank: string | null;
}

type Listener = (e: XpEvent) => void;
const listeners = new Set<Listener>();
let seq = 0;

export function subscribeXp(l: Listener): () => void {
  listeners.add(l);
  return () => void listeners.delete(l);
}

/** Total d'XP courant : à lire AVANT d'enregistrer le résultat. */
export async function xpMark(): Promise<number> {
  try {
    return computeXp(await loadSnapshot()).total;
  } catch {
    return 0;
  }
}

export function buildXpEvent(kind: XpKind, before: number, after: number): Omit<XpEvent, 'id'> {
  const counted = XP_COUNTED[kind];
  const r = rankOf(after);
  return {
    kind,
    counted,
    gained: counted ? Math.max(0, after - before) : 0,
    total: after,
    rank: r.name,
    rankIndex: r.index,
    missing: r.next === null ? null : Math.max(0, r.next - after),
    nextRank: r.next === null ? null : rankOf(r.next).name,
  };
}

/** À appeler APRÈS l'enregistrement d'une réussite. Ne lève jamais : l'annonce ne doit pas gêner l'enregistrement. */
export async function announceXp(kind: XpKind, before: number): Promise<void> {
  try {
    const after = computeXp(await loadSnapshot()).total;
    const e: XpEvent = { id: ++seq, ...buildXpEvent(kind, before, after) };
    for (const l of listeners) l(e);
  } catch {
    /* sans effet */
  }
}

/** Seuil de réussite d'une évaluation (identique à la validation d'un cours). */
export const passed = (percent: number): boolean => percent >= PASS_THRESHOLD;
