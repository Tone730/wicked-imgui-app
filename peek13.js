const fs = require('fs');
const c2 = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/renderer/js/screens/home.js', 'utf8');
// find usages of A( (the new-project opener)
for (const pat of ['A({', 'A()', "btn.primary"]) {
  let i = c2.indexOf(pat);
  let n = 0;
  while (i !== -1 && n < 3) {
    console.log('--- ' + pat + ' @' + i + ' ---');
    console.log(c2.slice(Math.max(0, i - 300), i + 150).replace(/\s+/g, ' '));
    i = c2.indexOf(pat, i + 1); n++;
  }
}
