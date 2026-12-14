import { describe, expect, it } from 'vitest';
import { ARTIFACTS, assess, grade, verifyProvenance, verifySignature, type Answer } from './artifacts';

describe('laboratoire d’admission d’artefacts', () => {
  it('calcule le verdict attendu pour chaque artefact', () => {
    expect(ARTIFACTS.map((a) => [a.id, assess(a).decision, assess(a).reason])).toEqual([
      ['shop-web', 'accept', 'clean'],
      ['billing-api', 'reject', 'identity-no-provenance'],
      ['report-svc', 'accept', 'vex-justified'],
      ['auth-gw', 'reject', 'vuln-unresolved'],
      ['batch-worker', 'reject', 'digest-mismatch'],
      ['notif-svc', 'reject', 'typosquat'],
    ]);
  });

  it('une signature valide ne suffit pas sans provenance ni identité attendue', () => {
    const a = ARTIFACTS.find((x) => x.id === 'billing-api')!;
    expect(verifySignature(a).valid).toBe(true);
    expect(verifyProvenance(a).present).toBe(false);
    expect(assess(a).decision).toBe('reject');
  });

  it('la provenance d’un autre condensat détecte une substitution', () => {
    const a = ARTIFACTS.find((x) => x.id === 'batch-worker')!;
    expect(verifyProvenance(a)).toMatchObject({ present: true, builderTrusted: true, digestMatches: false });
  });

  it('une vulnérabilité couverte par une VEX « non affecté » n’empêche pas l’admission', () => {
    const a = ARTIFACTS.find((x) => x.id === 'report-svc')!;
    expect(a.components.some((c) => c.vuln)).toBe(true);
    expect(assess(a).decision).toBe('accept');
  });

  it('note 2 points par artefact : décision et motif', () => {
    const perfect: Record<string, Answer> = Object.fromEntries(ARTIFACTS.map((a) => [a.id, assess(a)]));
    expect(grade(perfect)).toMatchObject({ points: 12, max: 12 });
    expect(grade({ ...perfect, 'auth-gw': { decision: 'accept', reason: 'clean' } }).points).toBe(10);
    expect(grade({ ...perfect, 'notif-svc': { decision: 'reject', reason: 'old-version' } }).points).toBe(11);
    expect(grade({}).points).toBe(0);
  });
});
