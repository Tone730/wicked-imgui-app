const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
const tStart = c.indexOf('export const TEMPLATES=');
const bStart = c.indexOf('const BUILDERS=');
console.log('TEMPLATES region:', tStart, '->', bStart);
const tSec = c.slice(tStart, bStart);
// every id-like occurrence in TEMPLATES region with loose pattern
const ids = [...tSec.matchAll(/['"]?id['"]?\s*:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
const odd = ids.filter(x => /[A-Z_]/.test(x) || x.includes('_key') || x.includes('inp'));
console.log('total ids:', ids.length, '| suspicious:', odd.length);
console.log(odd.join('\n'));
// show context of first suspicious
if (odd.length) {
  const x = odd[0];
  const i = tSec.indexOf(x);
  console.log('ctx:', JSON.stringify(tSec.slice(Math.max(0, i - 150), i + 120)));
}
