import type { MsgKey } from '../i18n';

/** Disciplines CTF annoncées (V1.6.7). Aucune épreuve n'existe encore : la rubrique est en construction. */
export const CTF_DISCIPLINES = [
  'app-script',
  'app-systeme',
  'cracking',
  'cryptanalyse',
  'forensic',
  'programmation',
  'realiste',
  'reseau',
  'steganographie',
  'web-client',
  'web-serveur',
] as const;

export type CtfDiscipline = (typeof CTF_DISCIPLINES)[number];

export const isCtfDiscipline = (id: string): id is CtfDiscipline => (CTF_DISCIPLINES as readonly string[]).includes(id);
export const ctfName = (id: CtfDiscipline): MsgKey => `ctf.d.${id}` as MsgKey;
export const ctfDesc = (id: CtfDiscipline): MsgKey => `ctf.desc.${id}` as MsgKey;
