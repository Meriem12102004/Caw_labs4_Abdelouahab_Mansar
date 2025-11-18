const { arrayToString, arrayJoin, arrayJoinEmpty } = require('./arrayConcat');

describe('Tests de concaténation de tableau', () => {
  
  const myColor = ["Red", "Green", "White", "Black"];
  
  test('toString() donne chaîne avec virgules', () => {
    expect(arrayToString(myColor)).toBe("Red,Green,White,Black");
  });

  test('join() donne chaîne avec virgules', () => {
    expect(arrayJoin(myColor)).toBe("Red,Green,White,Black");
  });

  test("join('') donne chaîne sans virgules", () => {
    expect(arrayJoinEmpty(myColor)).toBe("RedGreenWhiteBlack");
  });

  test('Fonctionne avec tableau vide', () => {
    expect(arrayToString([])).toBe("");
  });
});