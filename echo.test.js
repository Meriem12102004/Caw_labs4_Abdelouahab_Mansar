
const { exf } = require('./echo'); 

test('exf("hello", 3) affiche 3 fois "hello"', () => {
  const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  exf("hello", 3);
  expect(consoleSpy).toHaveBeenCalledTimes(3);
  expect(consoleSpy).toHaveBeenCalledWith("hello");
  consoleSpy.mockRestore();
});

test('exf("JS", 2) affiche 2 fois "JS"', () => {
  const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  exf("JS", 2);
  expect(consoleSpy).toHaveBeenCalledTimes(2);
  expect(consoleSpy).toHaveBeenCalledWith("JS");
  consoleSpy.mockRestore();
});