const fs = require('fs');
const path = require('path');


const { mean } = require('./notation');


function readFileContent(filename) {
  const filePath = path.join(__dirname, filename);
  return fs.readFileSync(filePath, 'utf-8');
}

const notes1 = [15, 18, 12, 16, 14];
const notes2 = [10, 20, 15, 18, 17];


console.log('Moyenne des notes1:', notes1, "= ", mean(notes1));
console.log('Moyenne des notes2:', notes2, "= ", mean(notes2));


module.exports = { readFileContent };