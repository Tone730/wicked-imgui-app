const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
// buildFromTemplate body
const b = c.indexOf('export function buildFromTemplate');
console.log(JSON.stringify(c.slice(b, b + 1200)));
