import { createWidget } from './app/src/shared/model.js';
const types = ['text','button','input','password','checkbox','switch','toggle','slider','progress','combo','list','tabs','panel','image','spinner','progressring','avatar','badge','chip','timeline','searchbox','hotkey','statusbar','divider','separator','breadcrumb','stat','statcard','rating','stepper','taginput','iconbutton'];
for (const t of types) {
  try {
    const w = createWidget(t, 'x', 0, 0);
    console.log(t.padEnd(14), Object.keys(w.props).join(','));
  } catch (e) { console.log(t.padEnd(14), 'ERR', e.message); }
}
