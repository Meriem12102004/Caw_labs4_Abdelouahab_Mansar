
const { mean } = require('./notation');  

test('mean([15, 18, 12, 16, 14]) = 15', () => {
  expect(mean([15, 18, 12, 16, 14])).toBe(15);
});

test('mean([10, 20, 15, 18, 17]) = 16', () => {
  expect(mean([10, 20, 15, 18, 17])).toBe(16);
});

test('mean([]) retourne 0', () => {
  expect(mean([])).toBe(0);
});