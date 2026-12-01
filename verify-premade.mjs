import { buildPremade } from './app/src/shared/premade.js';
const o = buildPremade('omen');
console.log('premade omen:', o.pages.length, 'pages,', o.pages.reduce((a, p) => a + p.widgets.length, 0), 'widgets,', o.window.width + 'x' + o.window.height);
const s = buildPremade('shadow-seer');
console.log('premade shadow-seer:', s.pages.length, 'pages,', s.pages.reduce((a, p) => a + p.widgets.length, 0), 'widgets,', s.window.width + 'x' + s.window.height);
