const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
let i = c.indexOf("'inp_key'");
while (i !== -1) {
  console.log('--- at', i, ':', JSON.stringify(c.slice(Math.max(0, i - 120), i + 80)));
  i = c.indexOf("'inp_key'", i + 1);
}
// also show where 'loader:inp_key' builder sits
const b = c.indexOf("'loader:inp_key'");
if (b !== -1) console.log('builder key at', b, JSON.stringify(c.slice(b - 60, b + 120)));
