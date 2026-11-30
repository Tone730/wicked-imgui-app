const fs = require('fs');
const p = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/premade.js', 'utf8');
console.log('--- exports ---');
console.log([...p.matchAll(/export (const|function) (\w+)/g)].map(m => m[1] + ' ' + m[2]).join(', '));
const i = p.indexOf('export const PREMADES');
console.log('--- PREMADES head ---');
console.log(p.slice(i, i + 900));
// one full entry sample: find 'branded' or first id
const j = p.indexOf("id:'");
console.log('--- first entry ---');
console.log(p.slice(Math.max(0, j - 200), j + 700));
const ic = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/renderer/js/icons.js', 'utf8');
console.log('--- icons ---');
for (const k of ['upload','import','file-code','download']) console.log(k, ic.includes("'" + k + "':") ? 'YES' : 'no');
