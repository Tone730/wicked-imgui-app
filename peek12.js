const fs = require('fs');
const c2 = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/renderer/js/screens/home.js', 'utf8');
// find buttons that call openNewProject
let i = c2.indexOf("openNewProject(");
let count = 0;
while (i !== -1 && count < 4) {
  console.log('--- @' + i + ' ---');
  console.log(c2.slice(Math.max(0, i - 500), i + 200).replace(/\s+/g, ' '));
  console.log('');
  i = c2.indexOf("openNewProject(", i + 1);
  count++;
}
// touchRecent export?
const p = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/renderer/js/projects.js', 'utf8');
console.log('touchRecent defined:', p.includes('function touchRecent'), '| exported:', /export.*touchRecent/.test(p));
