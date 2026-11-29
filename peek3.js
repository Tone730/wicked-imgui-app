const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
let i = c.indexOf('loader:inp_key');
while (i !== -1) {
  console.log('--- at', i, ':', JSON.stringify(c.slice(Math.max(0, i - 150), i + 100)));
  i = c.indexOf('loader:inp_key', i + 1);
}
if (i === -1 && c.indexOf('loader:inp_key') === -1) console.log('loader:inp_key NOT in file');
// count real builder keys again with a stricter anchor
const bSec = c.slice(c.indexOf('const BUILDERS='), c.indexOf('const USER_TEMPLATES_KEY'));
const keys = [...bSec.matchAll(/'(window|loader):([a-z0-9-]+)':function/g)].map(m => m[1] + ':' + m[2]);
console.log('builder keys (strict):', keys.length);
