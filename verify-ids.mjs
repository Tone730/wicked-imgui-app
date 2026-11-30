// verify unique widget ids in the two template builders + premades
import { TEMPLATES, buildFromTemplate } from './app/src/shared/templates.js';
import { buildPremade } from './app/src/shared/premade.js';
let bad = 0;
for (const id of ['shadow-seer', 'omen']) {
  for (const type of ['window']) {
    const p = buildFromTemplate({ name: id, type, language: 'cpp', template: id, preset: 'wicked', login: 'password' });
    const ids = p.pages.flatMap(pg => pg.widgets.map(w => w.id));
    const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    console.log('template', type + ':' + id, '| widgets', ids.length, '| dups:', dup.length ? dup.join(',') : 'none');
    if (dup.length) bad++;
  }
  const q = buildPremade(id);
  const qids = q.pages.flatMap(pg => pg.widgets.map(w => w.id));
  const qdup = qids.filter((x, i) => qids.indexOf(x) !== i);
  console.log('premade', id, '| widgets', qids.length, '| dups:', qdup.length ? qdup.join(',') : 'none');
  if (qdup.length) bad++;
}
console.log(bad ? 'DUPLICATES FOUND' : 'all ids unique');
process.exitCode = bad ? 1 : 0;
