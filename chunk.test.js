
const chunk = require('./chunk');

describe('Tests de la fonction chunk', () => {
  
  test('Divise [1,2,3,4,5,6] en groupes de 2', () => {
    const result = chunk([1, 2, 3, 4, 5, 6], 2);
    expect(result).toEqual([[1, 2], [3, 4], [5, 6]]);
  });

  test('Divise [1,2,3,4,5] en groupes de 2 (reste 1)', () => {
    const result = chunk([1, 2, 3, 4, 5], 2);
    expect(result).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('Divise en groupes de 3', () => {
    const result = chunk([1, 2, 3, 4, 5, 6, 7, 8], 3);
    expect(result).toEqual([[1, 2, 3], [4, 5, 6], [7, 8]]);
  });

  test('Fonctionne avec tableau vide', () => {
    expect(chunk([], 2)).toEqual([]);
  });

  test('Size = 1', () => {
    expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
  });
});