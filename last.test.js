const last = require('./last');

describe('Tests de la fonction last', () => {
  
  test('Si array est null, retourne []', () => {
    expect(last(null, 3)).toEqual([]);
  });

  test('Si n pas donné, retourne le dernier élément', () => {
    expect(last([1, 2, 3, 4])).toBe(4);
  });

  test('Retourne les 2 derniers éléments', () => {
    expect(last([1, 2, 3, 4], 2)).toEqual([3, 4]);
  });

  test('Si n > longueur, retourne tout', () => {
    expect(last([1, 2, 3], 10)).toEqual([1, 2, 3]);
  });
});