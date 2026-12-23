import { describe, expect, it } from 'vitest';
import { filterLines } from './datasetFilter';

describe('filtre des pièces d’un laboratoire', () => {
  const lines = ['10:00 ACCEPT 10.0.0.1', '10:01 DROP 10.0.0.2', '10:02 drop 10.0.0.1'];

  it('sans requête, tout est conservé', () => {
    expect(filterLines(lines, '   ')).toEqual(lines);
  });
  it('tous les mots doivent être présents, sans tenir compte de la casse', () => {
    expect(filterLines(lines, 'drop 10.0.0.1')).toEqual(['10:02 drop 10.0.0.1']);
  });
  it('aucune correspondance', () => {
    expect(filterLines(lines, 'reject')).toEqual([]);
  });
});
