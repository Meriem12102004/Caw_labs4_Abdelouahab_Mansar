
const first = require('./first');

describe('Tests de la fonction first', () => {
  

  test('Si array est null, retourne []', () => {
    expect(first(null, 3)).toEqual([]);
  });

 
  test('Si n = 0, retourne []', () => {
    expect(first([1, 2, 3], 0)).toEqual([]);
  });

  
  test('Si n pas donné, retourne le premier élément', () => {
    expect(first([1, 2, 3])).toBe(1);
  });

 
  test('Retourne les 2 premiers éléments', () => {
    expect(first([1, 2, 3, 4, 5], 2)).toEqual([1, 2]);
  });

 
  test('Si n > longueur, retourne tout', () => {
    expect(first([1, 2], 10)).toEqual([1, 2]);
  });
});