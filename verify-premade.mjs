import { buildPremade } from './app/src/shared/premade.js';
const p = buildPremade('omen');
const seen = new Map();
for (const pg of p.pages) for (const w of pg.widgets) {
  if (!seen.has(w.id)) seen.set(w.id, []);
  seen.get(w.id).push(pg.id + ':' + w.type);
}
for (const [id, where] of seen) if (where.length > 1) console.log('DUP', id, '→', where.join(' , '));
