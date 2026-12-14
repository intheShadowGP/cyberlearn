import { describe, expect, it } from 'vitest';
import { INJECTS, decisionPoints, gauges, scoreMessage, scoreRetex, totalScore } from './crisis';

const best = Object.fromEntries(INJECTS.map((i) => [i.id, i.options.find((o) => o.points === 2)!.id]));
const worst = Object.fromEntries(INJECTS.map((i) => [i.id, i.options.find((o) => o.points === 0)!.id]));
const good = 'Un incident informatique (rançongiciel) a été détecté ce matin. À ce stade, l’analyse est en cours et nous ne savons pas encore quelles données sont touchées. Nous avons isolé les systèmes et activé la cellule de crise. Merci de ne pas ouvrir de pièce jointe suspecte. Prochain point dans 4 heures.';

describe('laboratoire de crise cyber', () => {
  it('chaque inject a une seule meilleure option', () => {
    for (const i of INJECTS) expect(i.options.filter((o) => o.points === 2)).toHaveLength(1);
  });

  it('les meilleures décisions donnent 10 points, les pires 0', () => {
    expect(decisionPoints(best)).toBe(10);
    expect(decisionPoints(worst)).toBe(0);
    expect(decisionPoints({})).toBe(0);
  });

  it('les jauges restent entre 0 et 100 et reflètent les choix', () => {
    const b = gauges(best);
    const w = gauges(worst);
    expect(b.compliance).toBeGreaterThan(w.compliance);
    expect(b.trust).toBeGreaterThan(w.trust);
    for (const v of [...Object.values(b), ...Object.values(w)]) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(100); }
  });

  it('un message complet obtient tous les points', () => {
    expect(scoreMessage(good)).toMatchObject({ got: 6, max: 6, honest: true });
  });

  it('une promesse absolue non vérifiée retire le point d’honnêteté', () => {
    const s = scoreMessage(`${good} Aucune donnée n’a été volée.`);
    expect(s.honest).toBe(false);
    expect(s.got).toBe(5);
  });

  it('un message vide ou vague n’obtient rien', () => {
    expect(scoreMessage('').got).toBe(0);
    expect(scoreMessage('Tout va bien, restez calmes.').got).toBe(0);
  });

  it('le message en anglais est reconnu aussi', () => {
    const en = 'A ransomware attack was detected this morning. At this stage the investigation is ongoing. We have isolated systems and activated the crisis team. Please do not open suspicious attachments. Next update within 4 hours.';
    expect(scoreMessage(en).got).toBe(6);
  });

  it('le RETEX exige un échéancier dans les actions', () => {
    expect(scoreRetex({ worked: 'La cellule a tenu ses points toutes les deux heures.', failed: 'Le contact assureur manquait dans l’annuaire de crise.', actions: 'Compléter l’annuaire de crise sous 2 semaines, responsable RSSI.' }).got).toBe(3);
    expect(scoreRetex({ worked: 'La cellule a tenu ses points toutes les deux heures.', failed: 'Le contact assureur manquait dans l’annuaire de crise.', actions: 'Améliorer la préparation globalement et durablement.' }).got).toBe(2);
  });

  it('le total maximal vaut 19', () => {
    expect(totalScore(best, good, { worked: 'x'.repeat(25), failed: 'y'.repeat(25), actions: 'z'.repeat(25) + ' 1 mois' })).toEqual({ got: 19, max: 19 });
  });
});
