const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
// template ids from TEMPLATES
const tStart = c.indexOf('export const TEMPLATES=');
const bStart = c.indexOf('const BUILDERS=');
const tSec = c.slice(tStart, bStart);
const tmplIds = [...new Set([...tSec.matchAll(/'id':'([^']+)'/g)].map(m => m[1]))];
// builder keys
const bEnd = c.indexOf('const USER_TEMPLATES_KEY');
const bSec = c.slice(bStart, bEnd);
const bKeys = [...new Set([...bSec.matchAll(/'(window|loader):([^']+)':function/g)].map(m => m[1] + ':' + m[2]))];
console.log('template ids:', tmplIds.length, '| builders:', bKeys.length);
// which type does each id belong to? parse TEMPLATES object sections
function idsIn(section) { return [...new Set([...section.matchAll(/'id':'([^']+)'/g)].map(m => m[1]))]; }
const wSec = tSec.slice(0, tSec.indexOf("],'loader':"));
const lSec = tSec.slice(tSec.indexOf("],'loader':"));
const missing = [];
for (const id of idsIn(wSec)) if (!bKeys.includes('window:' + id)) missing.push('window:' + id);
for (const id of idsIn(lSec)) if (!bKeys.includes('loader:' + id)) missing.push('loader:' + id);
console.log('MISSING BUILDERS (' + missing.length + '):');
console.log(missing.join('\n'));
// also: builders with no template (orphans)
const orphan = bKeys.filter(k => !tmplIds.includes(k.split(':')[1]));
console.log('orphan builders (no template):', orphan.length, orphan.slice(0, 10).join(', '));
