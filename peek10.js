const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/main.cjs', 'utf8');
const hs = [...c.matchAll(/handle\(\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
console.log('ipc handlers:', hs.join(', '));
// how is openProject implemented (reads file from disk?)
let i = c.indexOf("dialog:openProject");
if (i === -1) i = c.indexOf('openProject');
console.log('--- openProject impl ---');
console.log(c.slice(i - 200, i + 700).replace(/\s+/g, ' '));
