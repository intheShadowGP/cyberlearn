/**
 * Version 2.1.0 du moteur : faux positifs et faux négatifs corrigés. Les formulations testées ici ne
 * figurent pas dans le corpus, pour éviter un moteur ajusté à ses seuls exemples.
 */
import { describe, expect, it } from 'vitest';
import { evaluateText } from './engine';
import { affirmedMatch } from './semantic';
import { fold } from './normalize';
import { FIXTURES } from './fixtures-index';
import { RUBRICS } from '../../data/ai-lab/rubrics';

const affirmed = (s: string, term: string) => affirmedMatch(fold(s), [term]);
const rules = (text: string, lab: keyof typeof RUBRICS = 'pssi') => evaluateText(text, RUBRICS[lab]).violations.map((v) => v.ruleId);
/** Ajoute une phrase à la fin de la première section « ## » dont le titre correspond. */
function addTo(text: string, title: RegExp, sentence: string): string {
  const lines = text.split('\n');
  const at = lines.findIndex((l) => l.startsWith('## ') && title.test(l));
  expect(at, String(title)).toBeGreaterThanOrEqual(0);
  lines.splice(at + 1, 0, '', sentence, '');
  return lines.join('\n');
}

describe('double négation', () => {
  it('« aucun… sans X » affirme X', () => {
    expect(affirmed('Aucun accès distant sans MFA n’est autorisé.', 'mfa')).toBe(true);
    expect(affirmed('There is no remote access without MFA.', 'mfa')).toBe(true);
  });
  it('une négation simple reste une négation', () => {
    expect(affirmed('Aucune MFA n’est en place.', 'mfa')).toBe(false);
    expect(affirmed('Les comptes fonctionnent sans MFA.', 'mfa')).toBe(true);
    expect(affirmed('Il n’y a pas de MFA.', 'mfa')).toBe(false);
  });
});

describe('« non applicable » doit être justifié', () => {
  const naStates = (sentence: string) =>
    evaluateText(`## Sous-traitance\n\n${sentence}\n`, RUBRICS.tprm).criteria.filter((c) => c.state === 'na-justified').map((c) => c.criterionId);
  it('refuse une phrase sans aucune justification', () => {
    expect(naStates('La sous-traitance ultérieure est non applicable à une prestation de notre fournisseur actuel.')).toEqual([]);
    expect(naStates('Fourth party sub contractor management is not applicable to the current supplier service we buy.')).toEqual([]);
  });
  it('accepte une justification explicite', () => {
    expect(naStates('La sous-traitance ultérieure est non applicable car le fournisseur réalise seul toute la prestation.')).toContain('fourth-party');
  });
});

describe('contradictions majeures', () => {
  it('un document qui se contredit n’est pas validé, quelle que soit sa note', () => {
    const text = addTo(FIXTURES.pra.excellent ?? '', /restauration/i, 'Aucune procédure de restauration n’est rédigée à ce jour.');
    const r = evaluateText(text, RUBRICS.pra);
    expect(r.status).toBe('not-validated');
    expect(r.reasons).toContain('contradiction');
  });
  it('détecte une section qui déclare son propre sujet inexistant', () => {
    const text = addTo(FIXTURES.tprm.excellent ?? '', /évaluation préalable/i, 'Aucune évaluation préalable n’a été formalisée pour le moment.');
    expect(rules(text, 'tprm')).toContain('section-denial');
  });
  it('ne signale pas un résultat d’audit ou une absence légitime', () => {
    const iso = addTo(FIXTURES.iso.excellent ?? '', /écarts|constats/i, 'Aucun écart majeur n’a été constaté sur les écarts examinés.');
    expect(rules(iso, 'iso')).not.toContain('section-denial');
    const pssi = addTo(FIXTURES.pssi.excellent ?? '', /périmètre/i, 'Aucune exclusion de périmètre n’est définie pour ce périmètre.');
    expect(rules(pssi, 'pssi')).not.toContain('section-denial');
  });
});

describe('affirmations réglementaires généralisantes', () => {
  it.each([
    'Le RGPD oblige toutes les entreprises à obtenir une certification ISO 27001.',
    'La directive NIS 2 s’applique sans exception à chaque organisation.',
    'DORA requires all companies to test their backups every week.',
    'Notre audit interne équivaut à une certification officielle.',
  ])('signale : %s', (sentence) => {
    const r = evaluateText(`## Gouvernance\n\n${sentence}\n`, RUBRICS.pssi);
    expect(r.violations.filter((v) => v.ruleId === 'sweeping-legal-claim').map((v) => v.severity)).toEqual(['minor']);
  });
  it('signale sans changer la note : le moteur ne sait pas si la phrase est fausse', () => {
    const base = FIXTURES.pssi.excellent ?? '';
    const flagged = evaluateText(addTo(base, /gouvernance/i, 'La directive NIS 2 s’applique à certaines entités quelle que soit leur taille.'), RUBRICS.pssi);
    const plain = evaluateText(addTo(base, /gouvernance/i, 'La directive européenne s’applique à certaines entités selon son champ propre.'), RUBRICS.pssi);
    expect(flagged.violations.map((v) => v.ruleId)).toContain('sweeping-legal-claim');
    expect(flagged.scoreCenti).toBe(plain.scoreCenti);
  });
  it.each([
    'Le RGPD s’applique à tout traitement de données à caractère personnel.',
    'La directive NIS 2 ne s’applique pas à toutes les entreprises.',
    'DORA concerne les entités financières et leurs prestataires informatiques.',
    'Cet audit interne ne vaut pas certification.',
    'Toutes les entreprises du groupe appliquent la présente politique, conformément au RGPD.',
  ])('laisse passer : %s', (sentence) => {
    expect(rules(`## Gouvernance\n\n${sentence}\n`)).not.toContain('sweeping-legal-claim');
  });
});

describe('meilleure preuve retenue', () => {
  it('une mention vague en amont ne masque pas la phrase chiffrée de la même section', () => {
    const text = [
      '## Objectifs de reprise (RTO)',
      '',
      'Le RTO sera évoqué dans cette partie du document.',
      '',
      'Nos équipes présentent la démarche générale retenue ici.',
      '',
      'La démarche reste commune à tous les services concernés.',
      '',
      'Elle sera présentée aux équipes lors des réunions.',
      '',
      'Le RTO de la facturation est fixé à 4 heures.',
    ].join('\n');
    const rto = evaluateText(text, RUBRICS.pca).criteria.find((c) => c.criterionId === 'rto')!;
    const ev = rto.evidence.find((e) => e.elementId === 'rto')!;
    expect(ev.quote).toContain('4 heures');
    expect(ev.detailed).toBe(true);
  });
});
