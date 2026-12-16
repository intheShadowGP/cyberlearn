import { describe, expect, it } from 'vitest';
import { CTF_DISCIPLINES, ctfDesc, ctfName, isCtfDiscipline } from './ctf';
import { fr } from '../i18n/fr';
import { en } from '../i18n/en';

describe('disciplines CTF', () => {
  it('annoncent les onze disciplines demandées', () => {
    expect(CTF_DISCIPLINES).toHaveLength(11);
    expect(CTF_DISCIPLINES.map((d) => fr[ctfName(d)])).toEqual([
      'App - Script', 'App - Système', 'Cracking', 'Cryptanalyse', 'Forensic', 'Programmation',
      'Réaliste', 'Réseau', 'Stéganographie', 'Web - Client', 'Web - Serveur',
    ]);
  });

  it('ont un nom et une description dans les deux langues', () => {
    for (const d of CTF_DISCIPLINES) {
      for (const k of [ctfName(d), ctfDesc(d)]) {
        expect(fr[k], k).toBeTruthy();
        expect(en[k], k).toBeTruthy();
      }
    }
  });

  it('reconnaissent uniquement leurs identifiants', () => {
    expect(isCtfDiscipline('forensic')).toBe(true);
    expect(isCtfDiscipline('inconnue')).toBe(false);
  });
});
