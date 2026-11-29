// Analyze all templates for duplicates/similarity.
// Fingerprint = background effect + widget-type multiset + page count + widget count + title set.
import {TEMPLATES, buildFromTemplate} from './app/src/shared/templates.js';

function runBuilder(fullId) {
  const [type, id] = fullId.split(':');
  try {
    return buildFromTemplate({name:id, type, language:'cpp', template:id, preset:'wicked', login:'password'});
  } catch (e) {
    return {error: String(e.message||e), pages: [], background: {}};
  }
}

function fingerprint(y) {
  if (!y) return null;
  const types = {};
  const labels = [];
  const ids = [];
  for (const p of y.pages||[]) {
    for (const w of p.widgets||[]) {
      types[w.type] = (types[w.type]||0)+1;
      ids.push(w.id);
      if (typeof w.label==='string' && w.label) labels.push(w.label);
      if (typeof w.text==='string' && w.text) labels.push(w.text);
      if (typeof w.value==='string' && w.value) labels.push(w.value);
    }
  }
  return {
    bg: y.background?.effect || 'none',
    pages: (y.pages||[]).length,
    widgetCount: ids.length,
    types: Object.entries(types).sort().map(([t,n])=>t+'x'+n).join(','),
    labels: labels.sort().join('|'),
  };
}

const rows = [];
for (const [type, list] of Object.entries(TEMPLATES)) {
  for (const t of list) {
    const id = 'loader' === type ? t.id : t.id;
    const full = type+':'+t.id;
    const y = runBuilder(full);
    const fp = fingerprint(y);
    rows.push({full, name: t.id, ...fp});
  }
}

// Group by (bg + types) — structural duplicates
const groups = {};
for (const r of rows) {
  const key = r.bg+' :: '+r.types;
  (groups[key] = groups[key]||[]).push(r);
}

console.log('=== templates analyzed:', rows.length, '===');
let dupGroups = 0, dupTemplates = 0;
const sorted = Object.entries(groups).sort((a,b)=>b[1].length-a[1].length);
for (const [key, members] of sorted) {
  if (members.length < 2) continue;
  dupGroups++; dupTemplates += members.length;
  console.log('\nDUP GROUP ('+members.length+'): bg+types = '+key);
  for (const m of members) console.log('   '+m.full+'  [widgets:'+m.widgetCount+']');
}
console.log('\n=== structural dup groups:', dupGroups, 'covering', dupTemplates, 'templates ===');

// Also: identical label sets (content dupes even if bg differs)
const labelGroups = {};
for (const r of rows) {
  if (!r.labels) continue;
  (labelGroups[r.labels] = labelGroups[r.labels]||[]).push(r.full);
}
console.log('\n=== identical label-set groups ===');
for (const [labels, members] of Object.entries(labelGroups)) {
  if (members.length < 2) continue;
  console.log(members.length+'x: '+members.join(', '));
}
// stats: widget count distribution
const wc = rows.map(r=>r.widgetCount).sort((a,b)=>a-b);
console.log('\nwidget count min/median/max:', wc[0], wc[Math.floor(wc.length/2)], wc[wc.length-1]);
