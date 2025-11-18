
const { readFileContent } = require('./fileImport'); // ← { readFileContent } OBLIGATOIRE !
const fs = require('fs');
const path = require('path');

jest.mock('fs');

test('readFileContent lit un fichier avec fs.readFileSync', () => {
  const mockContent = 'Bonjour depuis le fichier !';
  fs.readFileSync.mockReturnValue(mockContent);

  const result = readFileContent('test.txt');

  expect(result).toBe(mockContent);
  expect(fs.readFileSync).toHaveBeenCalledWith(
    path.join(__dirname, 'test.txt'),
    'utf-8'
  );
});