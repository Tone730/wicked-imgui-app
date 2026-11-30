const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/main.cjs', 'utf8');
// find where invoke channels are registered (maybe obfuscated). Search for 'pickFile'
let i = c.indexOf('pickFile');
while (i !== -1 && i < c.length) {
  console.log('--- pickFile @' + i + ' ---');
  console.log(c.slice(Math.max(0, i - 150), i + 400).replace(/\s+/g, ' '));
  i = c.indexOf('pickFile', i + 1);
  if (i > 30000) break;
}
