// test-htmlimport.mjs — QA gate for the HTML import feature (pure core only).
// Verifies: sanitize (data-only guarantee), color parsing, classification,
// and full project planning (incl. Shadow-Seer / Omen shaped fixtures).
import { sanitizeHtml, rgbaToHex, darken, classifyNode, planFromLayout } from './app/src/shared/htmlimport.js';
import { createWidget, WIDGET_TYPES } from './app/src/shared/model.js';

let failed = 0;
const ok = (cond, label) => { if (cond) console.log('PASS  ' + label); else { console.log('FAIL  ' + label); failed++; } };

// ---------------------------------------------------------------- sanitize
const raw = `<!DOCTYPE html><html><head><title>T</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/x">
<script src="https://evil.example/x.js"></script><script>alert(1)</script></head>
<body style="margin:0" onload="hack()">
<div class="menu" style="width:300px;height:200px;background:#0C0C0C">
<img src="https://cdn.example/pic.png"><img src="data:image/png;base64,xx">
<button onclick="steal()" style="background:url(https://evil.example/i.png)">Start</button>
<a href="javascript:doEvil()">bad</a><a href="https://ok.example/page">link</a>
<iframe src="https://evil.example/"></iframe>
</div></body></html>`;
const s = sanitizeHtml(raw);
ok(!/<script/i.test(s.html), 'sanitize: scripts removed');
ok(!/onload|onclick/i.test(s.html), 'sanitize: inline handlers removed');
ok(!/javascript:/i.test(s.html), 'sanitize: javascript: URLs neutralized');
ok(!/fonts\.googleapis|evil\.example\/x\.js|cdn\.example/i.test(s.html), 'sanitize: remote refs stripped');
ok(/Content-Security-Policy/.test(s.html) && /default-src 'none'/.test(s.html), 'sanitize: strict CSP injected');
ok(/data:image\/png/.test(s.html), 'sanitize: data: images kept');
ok(!/<iframe/i.test(s.html), 'sanitize: nested iframes removed');
ok(/Start/.test(s.html), 'sanitize: visible content preserved');
ok(s.warnings.length >= 4, 'sanitize: warnings reported (' + s.warnings.length + ')');

// ---------------------------------------------------------------- colors
ok(rgbaToHex('rgba(0, 210, 255, 0.95)').hex === '#00d2ff', 'rgbaToHex: rgba → hex');
ok(rgbaToHex('#FF374B').hex === '#ff374b', 'rgbaToHex: hex passthrough');
ok(rgbaToHex('#F3A').hex === '#ff33aa', 'rgbaToHex: short hex expands');
ok(rgbaToHex('transparent') === null && rgbaToHex('rgba(0, 0, 0, 0)') === null, 'rgbaToHex: transparent → null');
ok(darken('#7C5CFF', 0.5) === '#3e2e80', 'darken: halves channels');

// ---------------------------------------------------------------- classify
const N = (over) => Object.assign({ tag: 'div', classes: [], attrs: {}, rect: { x: 0, y: 0, w: 100, h: 30 }, style: {}, ownText: '', items: null, childCount: 0 }, over);
ok(classifyNode(N({ tag: 'button', ownText: 'Go' })) === 'button', 'classify: <button>');
ok(classifyNode(N({ tag: 'a', ownText: 'Docs', attrs: { href: '#' }, style: { cursor: 'pointer' } })) === 'button', 'classify: pointer <a> → button');
ok(classifyNode(N({ tag: 'input', attrs: { type: 'password' } })) === 'password', 'classify: password input');
ok(classifyNode(N({ tag: 'input', attrs: { type: 'text' }, attrs2: null })) === 'input', 'classify: text input');
ok(classifyNode(N({ tag: 'input', attrs: { type: 'checkbox', checked: '' } })) === 'checkbox', 'classify: checkbox');
ok(classifyNode(N({ tag: 'select', items: ['A', 'B'] })) === 'combo', 'classify: select → combo');
ok(classifyNode(N({ tag: 'ul', items: ['a', 'b', 'c'], rect: { x: 0, y: 0, w: 200, h: 90 } })) === 'list', 'classify: ul → list');
ok(classifyNode(N({ tag: 'nav', items: ['One', 'Two', 'Three'] })) === 'tabs', 'classify: nav → tabs');
ok(classifyNode(N({ tag: 'span', ownText: '0', classes: ['p-cnt'], rect: { x: 0, y: 0, w: 28, h: 18 }, style: { bgAlpha: 0.18, radius: 10, bg: 'rgba(0,210,255,.18)' } })) === 'chip', 'classify: small rounded badge → chip');
ok(classifyNode(N({ tag: 'div', rect: { x: 0, y: 0, w: 260, h: 130 }, style: { bgAlpha: 0.95, radius: 14 }, childCount: 3 })) === 'panel', 'classify: glass container → panel');
ok(classifyNode(N({ tag: 'h1', ownText: 'OMEN', style: { fontSize: 20, fontWeight: 800 } })) === 'text', 'classify: heading → text');
ok(classifyNode(N({ tag: 'svg' })) === 'skip', 'classify: svg internals skipped');
ok(classifyNode(N({ tag: 'img' })) === 'graphic', 'classify: img → graphic');

// ---------------------------------------------------------------- plan: Shadow-Seer shaped fixture
const seerNodes = [
  N({ tag: 'div', classes: ['bubble-panel'], rect: { x: 18, y: 18, w: 258, h: 128 }, style: { bgAlpha: 0.95, radius: 14 }, childCount: 4 }),
  N({ tag: 'div', classes: ['p-badge'], rect: { x: 30, y: 30, w: 180, h: 20 }, style: { color: 'rgba(0,210,255,1)', bgAlpha: 0.1, radius: 20 }, ownText: 'BUBBLE SEER', childCount: 1 }),
  N({ tag: 'span', classes: ['p-cnt'], rect: { x: 224, y: 28, w: 28, h: 18 }, style: { bgAlpha: 0.18, radius: 10 }, ownText: '0' }),
  N({ tag: 'ul', classes: ['p-body'], rect: { x: 30, y: 58, w: 234, h: 76 }, items: ['Player_01 [ID 341]', 'Player_02 [ID 87]'] }),
  N({ tag: 'div', classes: ['gmode-panel'], rect: { x: 18, y: 154, w: 258, h: 110 }, style: { bgAlpha: 0.95, radius: 14 }, childCount: 4 }),
  N({ tag: 'span', classes: ['p-cnt'], rect: { x: 224, y: 164, w: 28, h: 18 }, style: { bgAlpha: 0.18, radius: 10 }, ownText: '2' }),
  N({ tag: 'ul', classes: ['p-body'], rect: { x: 30, y: 196, w: 234, h: 60 }, items: ['GodUser_01 [ID 12]'] }),
  N({ tag: 'img', rect: { x: 30, y: 280, w: 20, h: 20 } }),
];
const sp = planFromLayout({ name: 'Shadow Seer', type: 'window', viewport: { width: 1920, height: 1080 }, pageBackground: 'rgba(0,0,0,1)', nodes: seerNodes, maxWidth: 820, warnings: [] });
ok(sp && sp.window.width === 820 && sp.window.height === 461, 'plan(seer): viewport 1920×1080 scaled to 820 wide');
ok(sp.pages.length === 1 && sp.pages[0].widgets.length === 8 - 1, 'plan(seer): 7 widgets (img skipped)');
ok(new Set(sp.pages[0].widgets.map(w => w.id)).size === sp.pages[0].widgets.length, 'plan(seer): ids unique');
ok(sp.pages[0].widgets.every(w => w.x >= 0 && w.y >= 0 && w.x + w.w <= sp.window.width + 2 && w.y + w.h <= sp.window.height + 2), 'plan(seer): widgets inside window');
ok(sp.pages[0].widgets.some(w => w.type === 'chip'), 'plan(seer): counter badges → chips');
ok(sp.pages[0].widgets.some(w => w.type === 'list' && w.text.includes('Player_01')), 'plan(seer): player rows → list items');
ok(sp.window.bgType === 'solid' || sp.window.bg === '#000000', 'plan(seer): page background applied');

// ---------------------------------------------------------------- plan: Omen shaped fixture
const omenNodes = [
  N({ tag: 'div', classes: ['menu'], rect: { x: 0, y: 0, w: 1280, h: 800 }, style: { bgAlpha: 1 }, childCount: 5 }),
  N({ tag: 'div', classes: ['brand'], rect: { x: 20, y: 16, w: 90, h: 26 }, ownText: 'OMEN', style: { fontSize: 18, fontWeight: 800, color: '#FFFFFF' } }),
  N({ tag: 'span', classes: ['ac-chip'], rect: { x: 120, y: 20, w: 60, h: 18 }, ownText: 'None', style: { bgAlpha: 0.1, radius: 9 } }),
  N({ tag: 'input', classes: ['hdr-search'], attrs: { type: 'text', placeholder: 'Search features...' }, rect: { x: 20, y: 56, w: 240, h: 28 } }),
  N({ tag: 'nav', rect: { x: 20, y: 96, w: 160, h: 320 }, items: ['Navigation', 'Self', 'Players', 'Event Log', 'Waypoints'] }),
  N({ tag: 'button', classes: ['hdr-btn'], rect: { x: 240, y: 56, w: 90, h: 28 }, ownText: 'Copy Server IP', style: { bgAlpha: 0.12, radius: 8, borderWidth: 1 } }),
  N({ tag: 'a', classes: ['btn'], ownText: 'Join Discord', attrs: { href: 'https://discord.gg/omen' }, rect: { x: 340, y: 56, w: 110, h: 28 }, style: { cursor: 'pointer' } }),
  N({ tag: 'div', classes: ['sb-card'], rect: { x: 20, y: 430, w: 160, h: 60 }, style: { bgAlpha: 0.2, radius: 10 }, childCount: 2 }),
  N({ tag: 'span', classes: ['sb-user'], rect: { x: 40, y: 440, w: 100, h: 16 }, ownText: 'Omen User', style: { fontSize: 12, fontWeight: 600 } }),
  N({ tag: 'div', classes: ['eventlog'], rect: { x: 200, y: 96, w: 400, h: 200 }, style: { bgAlpha: 0.08, radius: 8 }, childCount: 1 }),
  N({ tag: 'ul', classes: ['events'], rect: { x: 210, y: 106, w: 380, h: 180 }, items: ['connected to server', 'loaded Omen v0.3.0'] }),
  N({ tag: 'input', attrs: { type: 'checkbox', checked: '' }, rect: { x: 210, y: 300, w: 18, h: 18 } }),
  N({ tag: 'progress', attrs: {}, rect: { x: 210, y: 330, w: 200, h: 8 }, percent: 0.42 }),
];
const op = planFromLayout({ name: 'Omen', type: 'window', viewport: { width: 1280, height: 800 }, pageBackground: 'rgba(5,5,5,1)', nodes: omenNodes, maxWidth: 820, warnings: [] });
ok(op && op.window.width === 820, 'plan(omen): scaled to fit');
const allW = op.pages[0].widgets;
ok(allW.length === omenNodes.length, 'plan(omen): all non-graphic nodes converted (' + allW.length + ')');
ok(new Set(allW.map(w => w.id)).size === allW.length, 'plan(omen): ids unique');
const badType = allW.find(w => !WIDGET_TYPES.includes(w.type));
ok(!badType, 'plan(omen): every widget type is registered (' + (badType ? badType.type : 'ok') + ')');
const urlBtn = allW.find(w => w.actions && w.actions.length && w.actions[0].type === 'open_url');
ok(urlBtn && urlBtn.actions[0].url === 'https://discord.gg/omen', 'plan(omen): external link → open_url action');
const tabsW = allW.find(w => w.type === 'tabs');
ok(tabsW && tabsW.text === 'Navigation|Self|Players|Event Log|Waypoints', 'plan(omen): nav → vertical tabs items');
const cb = allW.find(w => w.type === 'checkbox');
ok(cb && cb.props.checked === true, 'plan(omen): checked checkbox preserved');
const pg = allW.find(w => w.type === 'progress');
ok(pg && Math.abs(pg.props.value - 0.42) < 0.01, 'plan(omen): progress value preserved');
const inp = allW.find(w => w.type === 'input');
ok(inp && inp.props.placeholder === 'Search features...', 'plan(omen): placeholder preserved');
ok(allW.every(w => Number.isFinite(w.x) && Number.isFinite(w.y) && Number.isFinite(w.w) && Number.isFinite(w.h)), 'plan(omen): no NaN geometry');

// ---------------------------------------------------------------- invalid input
const empty = planFromLayout({ name: 'X', viewport: { width: 800, height: 600 }, nodes: [], warnings: [] });
ok(empty && empty.pages[0].widgets.length === 0, 'plan: empty layout → empty page, no crash');
ok(sanitizeHtml('').warnings.length === 1, 'sanitize: empty file warns');

console.log('htmlimport: ' + (failed ? failed + ' FAILURE(S)' : 'all checks passed'));
process.exitCode = failed ? 1 : 0;
