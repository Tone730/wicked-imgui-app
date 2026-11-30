import fs from 'fs';
const pm = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/premade.js', 'utf8');
const i = pm.indexOf('function base(');
console.log(pm.slice(i, i + 1600));
const m = require('fs').readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/model.js', 'utf8');
const f = m.indexOf('export const FONTS');
console.log('--- FONTS ---');
console.log(m.slice(f, f + 400));
