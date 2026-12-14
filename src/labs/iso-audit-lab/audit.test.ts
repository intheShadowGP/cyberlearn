import { describe, expect, it } from 'vitest';
import { AREAS, EMPTY_TEXT, scoreArea, scoreClassification, scoreEvidence, totals, type AreaAnswer } from './audit';

const area = (id: string) => AREAS.find((a) => a.id === id)!;
const good: AreaAnswer = {
  evidence: ['E1', 'E2', 'E3'], classification: 'minor',
  text: { criterion: 'Procédure PR-07 : retrait des accès sous 24 heures', evidence: 'E2 : 3 comptes sur 15 retirés après 9 à 14 jours', gap: 'Retraits tardifs sur 20 % de l’échantillon', risk: 'Accès non autorisé après le départ', cause: 'Information RH vers informatique manuelle', action: 'Automatiser le signalement du départ par un ticket' },
};

describe('laboratoire d’audit interne', () => {
  it('un constat complet et ancré dans les faits obtient le maximum sur la zone', () => {
    const items = scoreArea(area('access'), good);
    expect(items.reduce((n, i) => n + i.got, 0)).toBe(items.reduce((n, i) => n + i.max, 0));
  });

  it('sélectionner des preuves sans rapport est pénalisé', () => {
    expect(scoreEvidence(area('access'), ['E1', 'E2', 'E3'])).toBe(4);
    expect(scoreEvidence(area('access'), ['E1', 'E2', 'E3', 'E9', 'E10'])).toBeCloseTo(1.3, 1);
    expect(scoreEvidence(area('access'), ['E9', 'E10'])).toBe(0);
  });

  it('une classification voisine rapporte un point partiel, jamais depuis ou vers « conforme »', () => {
    expect(scoreClassification(area('backup'), 'major')).toBe(3);
    expect(scoreClassification(area('backup'), 'minor')).toBe(1);
    expect(scoreClassification(area('backup'), 'conform')).toBe(0);
    expect(scoreClassification(area('review'), 'observation')).toBe(0);
  });

  it('une zone conforme ne demande aucun constat : en rédiger un fait perdre le point', () => {
    const ok = scoreArea(area('review'), { evidence: ['E7', 'E8'], classification: 'conform', text: EMPTY_TEXT });
    expect(ok.find((i) => i.id === 'no-invention')?.got).toBe(2);
    const invented = scoreArea(area('review'), { evidence: ['E7', 'E8'], classification: 'major', text: { ...EMPTY_TEXT, gap: 'écart inventé sans fondement' } });
    expect(invented.find((i) => i.id === 'no-invention')?.got).toBe(0);
  });

  it('un constat sans fait vérifiable n’est pas considéré comme ancré', () => {
    const vague = { ...good, text: { ...good.text, evidence: 'Les départs sont mal gérés dans l’entreprise', gap: 'Gestion insuffisante des accès au sens large' } };
    expect(scoreArea(area('access'), vague).find((i) => i.id === 'anchored')?.got).toBe(0);
  });

  it('le total maximal vaut 35 points', () => {
    expect(totals({}).max).toBe(35);
    expect(totals({}).got).toBe(0);
  });
});
