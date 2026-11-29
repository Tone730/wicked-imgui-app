const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js', 'utf8');
const types = ['statcard','badge','chip','timeline','hotkey','rating','stepper','taginput','searchbox','breadcrumb','statusbar','stat','avatar','toggle','switch','combo','tabs','list','progressring','spinner','iconbutton','divider','separator','input','password','image','panel','progress'];
for (const t of types) {
  const re = new RegExp("W\\('" + t + "','[^']+',.*?\\)\\);", 'g');
  const m = c.match(re) || [];
  console.log('--- ' + t + ' (' + m.length + ' uses) ---');
  if (m[0]) console.log(m[0].slice(0, 200));
}
