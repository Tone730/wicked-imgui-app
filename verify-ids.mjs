import { TEMPLATES, buildFromTemplate } from './app/src/shared/templates.js';
let bad = 0;
let total = 0;
for (const type of ['window', 'loader']) {
  for (const t of TEMPLATES[type]) {
    total++;
    const p = buildFromTemplate({ name: t.id, type, language: 'cpp', template: t.id, preset: 'wicked', login: 'password' });
    const ids = p.pages.flatMap(pg => pg.widgets.map(w => w.id));
    const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    if (dup.length) { console.log('DUP in', type + ':' + t.id, '→', dup.join(',')); bad++; }
    const oob = p.pages.flatMap(pg => pg.widgets).filter(w => w.x < 0 || w.y < 0 || w.x + w.w > p.window.width + 2 || w.y + w.h > p.window.height + 2);
    if (oob.length) { console.log('OUT-OF-BOUNDS in', type + ':' + t.id, oob.length, 'widgets'); bad++; }
  }
}
console.log(bad ? bad + ' PROBLEM(S)' : 'all ' + total + ' templates: unique ids + in-bounds widgets');
process.exitCode = bad ? 1 : 0;
