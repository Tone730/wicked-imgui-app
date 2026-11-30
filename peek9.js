const fs = require('fs');
const c = fs.readFileSync('C:/Users/Wick/WickedImguiMaker/app/src/shared/model.js', 'utf8');
let i = c.indexOf('WIDGETS=');
console.log('WIDGETS= at', i);
console.log(c.slice(i, i + 600));
