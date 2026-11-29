// Rewrite duplicated template builders with unique archetypes.
// Only uses widget types + prop shapes already proven in templates.js.
import fs from 'fs';
const FILE = 'C:/Users/Wick/WickedImguiMaker/app/src/shared/templates.js';
let src = fs.readFileSync(FILE, 'utf8');

const ANIMS = ['fade','slideUp','slideLeft','pop','zoom','bounce','pulse','slideDown','slideRight'];
const an = i => ({anim:{type:ANIMS[i%ANIMS.length], delay:+((i%9)*0.05).toFixed(2), duration:0.45}});
const BGS = ['aurora','grid','matrix','stars','waves','hexagons','meteors','plasma','scanlines','vortex','dna','fireflies','ripples','sparks','glitch','tunnel','snow','bubbles','shapes','lightning','comet','fireworks','sakura','confetti','rings','hearts'];
const ACC = ['#00E0B8','#FF00FF','#00FFFF','#FFD700','#FF4757','#7C4DFF','#39FF88','#FF6B35','#4FC3F7','#E91E63','#8BC34A','#FF9800','#00BCD4','#CDDC39','#673AB7','#F44336','#2ECC71','#FF7F50'];

function jp(props) {
  if (!props || !Object.keys(props).length) return '{}';
  let s = JSON.stringify(props);
  s = s.replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:');
  s = s.replace(/"/g, "'");
  return s;
}
function emit(prefix, widgets) {
  return widgets.map((w, i) => {
    const [type, id, x, y, wd, h, text, props] = w;
    const textArg = (text === undefined || text === '') ? "''" : (typeof text === 'object' ? JSON.stringify(text) : "'" + text + "'");
    const propsStr = (type === 'colorpicker' && typeof text === 'object') ? '{}' : jp(props);
    const cpText = (type === 'colorpicker' && typeof text === 'object') ? JSON.stringify(text) : textArg;
    return "    y.pages[0].widgets.push(W('" + type + "','" + prefix + '_' + id + "'," + x + ',' + y + ',' + wd + ',' + h + ',' + cpText + ',' + propsStr + ',' + JSON.stringify(an(i)).replace(/"([a-zA-Z]+)":/g, '$1:').replace(/"/g, "'") + '));';
  }).join('\n');
}

// ---- Archetypes: each returns a widget array [type,id,x,y,w,h,text,props]
const Wt = (type, id, x, y, w, h, text, props) => [type, id, x, y, w, h, text, props || {}];

const ARCH = {
  controlDeck: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('tabs','tabs',20,56,260,28,t.tabs.join('|'),{variant:'pill'}),
    Wt('checkbox','opt1',20,96,126,20,t.opts[0],{value:true}),
    Wt('checkbox','opt2',158,96,122,20,t.opts[1],{value:false}),
    Wt('slider','amount',20,128,260,30,t.sliders[0],{min:0,max:100,value:t.v1}),
    Wt('colorpicker','col1',20,170,126,30,{value:t.accent}),
    Wt('colorpicker','col2',154,170,126,30,{value:t.accent2}),
    Wt('button','apply',20,214,126,32,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','reset',154,214,126,32,t.btns[1],{variant:'outline',bg:'#FFFFFF'}),
    Wt('statusbar','bar',20,260,260,20,t.status,{})
  ],
  statsGrid: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('text','k1',20,60,80,34,t.kpis[0],{fontSize:22,bold:true,color:t.accent}),
    Wt('text','k2',110,60,80,34,t.kpis[1],{fontSize:22,bold:true,color:t.accent2}),
    Wt('text','k3',200,60,80,34,t.kpis[2],{fontSize:22,bold:true,color:t.accent}),
    Wt('progress','p1',20,100,80,8,'',{value:t.p1}),
    Wt('progress','p2',110,100,80,8,'',{value:t.p2}),
    Wt('progress','p3',200,100,80,8,'',{value:t.p3}),
    Wt('progressring','ring',170,130,60,60,t.ring,{value:t.ringVal,max:100,thickness:5}),
    Wt('list','log',20,132,140,120,t.list.join('|'),{itemHeight:22}),
    Wt('button','go',20,266,126,30,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('statusbar','bar',154,272,126,18,t.status,{})
  ],
  wizardFlow: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('text','step',20,56,260,16,'Step 1 of 3 — '+t.steps[0],{fontSize:11,color:'#8B93A7',align:'center'}),
    Wt('input','f1',20,84,260,28,'',{placeholder:t.placeholders[0]}),
    Wt('input','f2',20,120,260,28,'',{placeholder:t.placeholders[1]}),
    Wt('combo','pick',20,156,260,28,t.combo,{}),
    Wt('switch','sw',20,196,200,20,t.opts[0],{on:true}),
    Wt('checkbox','chk',20,224,200,20,t.opts[1],{value:false}),
    Wt('button','back',20,256,80,30,'Back',{variant:'ghost',bg:'#FFFFFF'}),
    Wt('button','next',104,256,176,30,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2})
  ],
  masterDetail: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('panel','side',20,56,130,234,'',{rounding:8,shadow:true}),
    Wt('list','items',28,64,114,200,t.list.join('|'),{itemHeight:24}),
    Wt('searchbox','find',160,56,120,26,'',{placeholder:'Search...'}),
    Wt('chip','c1',160,92,58,22,t.chips[0],{}),
    Wt('chip','c2',224,92,56,22,t.chips[1],{}),
    Wt('text','detail',160,124,120,60,t.detail,{fontSize:10,color:'#8B93A7'}),
    Wt('hotkey','hk',160,192,120,22,t.keys[0],{}),
    Wt('button','use',160,224,120,28,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','back',160,258,120,24,t.btns[1],{variant:'ghost',bg:'#FFFFFF'})
  ],
  profileHub: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('avatar','ava',180,56,44,44,t.ava,{shape:'circle',accent:t.accent}),
    Wt('badge','b1',150,108,50,20,t.badges[0],{}),
    Wt('badge','b2',206,108,50,20,t.badges[1],{}),
    Wt('toggle','t1',30,60,170,20,t.opts[0],{checked:true,on:'On',off:'Off'}),
    Wt('toggle','t2',30,90,170,20,t.opts[1],{checked:false,on:'On',off:'Off'}),
    Wt('progress','xp',30,124,260,10,'',{value:t.p1}),
    Wt('text','xpLbl',30,140,260,14,t.sliders[0],{fontSize:10,color:'#8B93A7'}),
    Wt('list','feed',30,162,260,80,t.list.join('|'),{itemHeight:20}),
    Wt('button','save',30,252,260,30,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2})
  ],
  hotkeyBoard: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('panel','board',20,56,260,150,'',{rounding:10,shadow:true}),
    Wt('hotkey','k1',32,68,110,22,t.keys[0],{}),
    Wt('hotkey','k2',160,68,110,22,t.keys[1],{}),
    Wt('hotkey','k3',32,100,110,22,t.keys[2],{}),
    Wt('hotkey','k4',160,100,110,22,t.keys[3],{}),
    Wt('checkbox','c1',32,134,110,18,t.opts[0],{value:true}),
    Wt('checkbox','c2',160,134,110,18,t.opts[1],{value:true}),
    Wt('switch','sw',32,164,200,20,t.opts[2],{on:false}),
    Wt('slider','sens',20,218,260,28,t.sliders[0],{min:1,max:20,value:t.v1}),
    Wt('button','save',20,258,126,28,t.btns[0],{variant:'filled',bg:t.accent}),
    Wt('statusbar','bar',154,262,126,20,t.status,{})
  ],
  monitor: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('timeline','events',20,56,260,110,t.list.join('|'),{}),
    Wt('progress','p1',20,178,126,8,'',{value:t.p1}),
    Wt('progress','p2',154,178,126,8,'',{value:t.p2}),
    Wt('badge','b1',20,196,80,20,t.badges[0],{}),
    Wt('badge','b2',106,196,80,20,t.badges[1],{}),
    Wt('spinner','spin',226,214,34,34,'',{variant:'ring',color:t.accent,color2:t.accent2}),
    Wt('button','act',20,232,190,30,t.btns[0],{variant:'outline',bg:t.accent}),
    Wt('statusbar','bar',20,272,260,20,t.status,{})
  ],
  tuner: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('slider','s1',20,58,260,30,t.sliders[0],{min:0,max:t.m1,value:t.v1}),
    Wt('slider','s2',20,98,260,30,t.sliders[1],{min:0,max:100,value:t.v2}),
    Wt('slider','s3',20,138,260,30,t.sliders[2],{min:1,max:50,value:t.v3}),
    Wt('colorpicker','col1',20,180,126,30,{value:t.accent}),
    Wt('colorpicker','col2',154,180,126,30,{value:t.accent2}),
    Wt('checkbox','chk',20,222,240,18,t.opts[0],{value:true}),
    Wt('button','apply',20,250,190,30,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('progressring','ring',222,244,44,44,t.ring,{value:t.ringVal,max:100,thickness:4})
  ],
  queue: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('combo','filter',20,56,260,28,t.combo,{}),
    Wt('list','jobs',20,94,260,120,t.list.join('|'),{itemHeight:24}),
    Wt('input','add',20,222,200,26,'',{placeholder:t.placeholders[0]}),
    Wt('chip','c1',228,224,52,20,t.chips[0],{}),
    Wt('chip','c2',228,250,52,20,t.chips[1],{}),
    Wt('spinner','spin',20,256,28,28,'',{variant:'dots',color:t.accent,color2:t.accent2}),
    Wt('button','go',56,256,160,28,t.btns[0],{variant:'outline',bg:t.accent}),
    Wt('button','clear',222,276,58,20,t.btns[1],{variant:'ghost',bg:'#FFFFFF'})
  ],
  gate: (t) => [
    Wt('text','title',110,26,180,24,t.title,{fontSize:19,bold:true,color:t.accent,align:'center'}),
    Wt('text','sub',110,54,180,14,t.detail,{fontSize:10,color:'#8B93A7',align:'center'}),
    Wt('input','user',100,80,200,26,'',{placeholder:t.placeholders[0]}),
    Wt('password','pass',100,114,200,26,'',{placeholder:t.placeholders[1]}),
    Wt('checkbox','save',100,148,200,18,t.opts[0],{value:true}),
    Wt('button','enter',100,176,200,32,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('progressring','ring',70,176,36,36,t.ring,{value:t.ringVal,max:100,thickness:4}),
    Wt('badge','state',230,182,70,20,t.badges[0],{}),
    Wt('chip','tier',150,222,100,22,t.chips[0],{}),
    Wt('hotkey','panic',110,254,180,22,t.keys[0],{})
  ],
  shop: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('chip','bal',286,24,60,20,t.chips[0],{}),
    Wt('list','items',20,54,180,160,t.list.join('|'),{itemHeight:26}),
    Wt('combo','sort',210,54,70,26,'Sort|A|B|C',{}),
    Wt('slider','qty',210,94,70,26,t.sliders[0],{min:1,max:10,value:t.v1}),
    Wt('chip','c2',210,132,70,20,t.chips[1],{}),
    Wt('text','desc',210,160,70,80,t.detail,{fontSize:9,color:'#8B93A7'}),
    Wt('button','buy',20,226,126,30,t.btns[0],{variant:'filled',bg:t.accent}),
    Wt('button','cart',154,226,126,30,t.btns[1],{variant:'outline',bg:t.accent2}),
    Wt('statusbar','bar',20,266,260,20,t.status,{})
  ],
  alerts: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('badge','b1',20,56,120,24,t.badges[0],{}),
    Wt('badge','b2',150,56,130,24,t.badges[1],{}),
    Wt('switch','s1',20,94,220,20,t.opts[0],{on:true}),
    Wt('switch','s2',20,122,220,20,t.opts[1],{on:false}),
    Wt('checkbox','c1',20,150,220,18,t.opts[2],{value:false}),
    Wt('chip','c1',20,178,80,20,t.chips[0],{}),
    Wt('chip','c2',106,178,80,20,t.chips[1],{}),
    Wt('chip','c3',192,178,88,20,t.chips[2],{}),
    Wt('button','ack',20,210,260,30,t.btns[0],{variant:'outline',bg:t.accent}),
    Wt('statusbar','bar',20,252,260,20,t.status,{})
  ],
  mediaDeck: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('list','play',20,54,150,170,t.list.join('|'),{itemHeight:24}),
    Wt('progressring','ring',190,60,54,54,t.ring,{value:t.ringVal,max:100,thickness:5}),
    Wt('toggle','loop',182,126,110,20,t.opts[0],{checked:true,on:'On',off:'Off'}),
    Wt('slider','vol',182,154,110,26,t.sliders[0],{min:0,max:100,value:t.v1}),
    Wt('progress','pos',20,234,260,8,'',{value:t.p1}),
    Wt('button','play',20,252,126,28,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','stop',154,252,126,28,t.btns[1],{variant:'outline',bg:'#FFFFFF'}),
    Wt('statusbar','bar',20,286,260,16,t.status,{})
  ],
  locker: (t) => [
    Wt('text','title',110,24,180,24,t.title,{fontSize:19,bold:true,color:t.accent,align:'center'}),
    Wt('panel','card',100,56,200,220,'',{rounding:12,shadow:true}),
    Wt('avatar','ava',180,66,40,40,t.ava,{shape:'circle',accent:t.accent}),
    Wt('input','id',112,116,176,26,'',{placeholder:t.placeholders[0]}),
    Wt('password','key',112,150,176,26,'',{placeholder:t.placeholders[1]}),
    Wt('toggle','remember',112,184,176,20,t.opts[0],{checked:false,on:'On',off:'Off'}),
    Wt('hotkey','open',112,212,176,22,t.keys[0],{}),
    Wt('button','unlock',112,240,176,28,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','cancel',112,276,176,22,t.btns[1],{variant:'ghost',bg:'#FFFFFF'})
  ],
  toolbox: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('tabs','tabs',20,56,260,26,t.tabs.join('|'),{variant:'segment'}),
    Wt('list','tools',20,92,150,150,t.list.join('|'),{itemHeight:24}),
    Wt('combo','mode',180,92,100,26,t.combo,{}),
    Wt('slider','level',180,128,100,26,t.sliders[0],{min:0,max:100,value:t.v1}),
    Wt('switch','auto',180,162,100,20,t.opts[0],{on:true}),
    Wt('colorpicker','col',180,192,100,28,{value:t.accent}),
    Wt('button','run',20,254,126,30,t.btns[0],{variant:'filled',bg:t.accent}),
    Wt('statusbar','bar',154,258,126,20,t.status,{})
  ],
  splashRing: (t) => [
    Wt('text','title',110,70,180,28,t.title,{fontSize:22,bold:true,gradient:true,align:'center'}),
    Wt('spinner','spin',180,110,40,40,'',{variant:'ring',color:t.accent,color2:t.accent2}),
    Wt('progress','load',110,164,180,8,'',{value:t.p1}),
    Wt('badge','ver',160,182,80,18,t.badges[0],{}),
    Wt('text','foot',110,210,180,14,t.detail,{fontSize:10,color:'#8B93A7',align:'center'}),
    Wt('button','retry',130,234,140,26,t.btns[0],{variant:'ghost',bg:'#FFFFFF'})
  ],
  logView: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('searchbox','find',20,54,260,26,'',{placeholder:'Filter...'}),
    Wt('list','lines',20,90,260,110,t.list.join('|'),{itemHeight:20}),
    Wt('timeline','events',20,208,180,70,t.timeline.join('|'),{}),
    Wt('badge','lvl',210,208,70,20,t.badges[0],{}),
    Wt('chip','src',210,234,70,20,t.chips[0],{}),
    Wt('button','export',210,262,70,24,t.btns[0],{variant:'outline',bg:t.accent}),
    Wt('statusbar','bar',20,288,260,16,t.status,{})
  ],
  dualPane: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('panel','left',20,54,126,220,'',{rounding:8}),
    Wt('panel','right',154,54,126,220,'',{rounding:8}),
    Wt('list','src',28,62,110,150,t.list.join('|'),{itemHeight:22}),
    Wt('list','dst',162,62,110,150,t.list2.join('|'),{itemHeight:22}),
    Wt('slider','scale',28,224,110,26,t.sliders[0],{min:0,max:100,value:t.v1}),
    Wt('hotkey','swap',162,224,110,22,t.keys[0],{}),
    Wt('button','go',20,286,126,26,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','no',154,286,126,26,t.btns[1],{variant:'outline',bg:'#FFFFFF'})
  ],
  licenseHub: (t) => [
    Wt('text','title',110,22,180,24,t.title,{fontSize:18,bold:true,color:t.accent,align:'center'}),
    Wt('badge','plan',150,52,100,20,t.badges[0],{}),
    Wt('input','key',20,84,260,26,'',{placeholder:t.placeholders[0]}),
    Wt('checkbox','agree',20,118,260,18,t.opts[0],{value:false}),
    Wt('progress','check',20,144,260,8,'',{value:t.p1}),
    Wt('list','features',20,162,260,80,t.list.join('|'),{itemHeight:20}),
    Wt('button','redeem',20,252,126,30,t.btns[0],{variant:'gradient',bg:t.accent,bg2:t.accent2}),
    Wt('button','buy',154,252,126,30,t.btns[1],{variant:'outline',bg:t.accent2}),
    Wt('chip','state',120,290,60,16,t.chips[0],{}),
    Wt('statusbar','bar',190,290,90,16,t.status,{})
  ]
};

// ---- Specs: [fullId, prefix, pageTitle, archName, theme overrides]
const T = (title, tabs, opts, sliders, btns, status, list, extra) => ({title, tabs, opts, sliders, btns, status, list, ...(extra||{})});

const SPECS = [
  // --- Group 1: vitals (31) -> varied archetypes
  ['loader:game-health','vital','Vitals Monitor','monitor',{list:['00:00 session start','01:12 heal +35','02:40 damage -12','03:08 regen active'],badges:['HP 100%','Regen on'],p1:0.9,p2:0.45,btns:['Reset Vitals'],status:'vitals online - 144 fps'}],
  ['loader:game-armor','armor','Armor Workshop','tuner',{sliders:['Plate thickness','Durability','Weight'],m1:100,v1:75,v2:60,v3:12,opts:['Auto-repair on hit'],ring:'62%',ringVal:62,btns:['Forge Armor']}],
  ['loader:game-stamina','stam','Stamina Engine','controlDeck',{tabs:['Stamina','Sprint','Regen','Info'],opts:['Infinite sprint','Regen while moving'],sliders:['Stamina pool'],v1:80,btns:['Apply','Defaults'],status:'stamina engine ready'}],
  ['loader:game-hunger','hung','Hunger System','queue',{combo:'Food type|Meat|Fruit|Rations|Raw',list:['Meat x4 - +30 food','Fruit x7 - +12 food','Rations x2 - +50 food'],placeholders:['Search pantry...'],chips:['Fed','Full'],btns:['Consume','Clear'],spinnerDots:1}],
  ['loader:game-sanity','san','Sanity Monitor','statsGrid',{kpis:['MIND','FOCUS','NERVE'],p1:0.8,p2:0.55,p3:0.3,ring:'Mind 55%',ringVal:55,list:['Calm state','Whispers heard','Dark zone feared'],btns:['Restore'],status:'sanity 55% - stable'}],
  ['loader:game-bleeding','bled','Bleeding Control','alerts',{badges:['BLEEDING','Stage 2'],opts:['Auto bandage','Pause bleed in menu','Alert on heavy bleed'],chips:['Light','Heavy','Critical'],btns:['Bandage Now'],status:'2 wounds - bandages x3'}],
  ['loader:game-broken-bone','bone','Fracture Manager','wizardFlow',{steps:['Splint selection'],placeholders:['Which limb hurts?','Splint count'],combo:'Limb|Left arm|Right arm|Left leg|Right leg',opts:['Auto-splint','Walk it off (risky)'],btns:['Apply Splint']}],
  ['loader:game-concussion','conc','Head Trauma Panel','monitor',{list:['Vision blur active','Ringing ears','Balance reduced'],badges:['Mild','Monitored'],p1:0.35,p2:0.7,btns:['Rest & Recover'],status:'trauma level: mild'}],
  ['loader:game-disease','dise','Disease Clinic','masterDetail',{list:['Fever','Cough','Fatigue','Rash'],chips:['Viral','Bacterial'],detail:'Diagnosis: stage 1. Treatment available at clinic.',keys:['Cure Hotkey: H'],btns:['Treat','Quarantine']}],
  ['loader:game-debuff','debf','Debuff Center','logView',{list:['Slow -12% speed 30s','Weakness -10% dmg 45s','Blind 5s','Marked 60s'],timeline:['Debuff applied','Resist rolled','Stack 2'],badges:['3 active'],chips:['Magic'],btns:['Cleanse'],status:'cleanses ready: 2'}],
  ['loader:game-status','stat','Status Board','statsGrid',{kpis:['STR','AGI','INT'],p1:0.7,p2:0.4,p3:0.9,ring:'Power 70%',ringVal:70,list:['Buff: adrenaline','Debuff: tired','Neutral'],btns:['Optimize'],status:'status effects: 2'}],
  // --- magic library group
  ['loader:game-scrolls','scrl','Scroll Vault','masterDetail',{list:['Scroll of Fire','Scroll of Frost','Scroll of Ward','Scroll of Flight'],chips:['Common','Rare'],detail:'Arcane scrolls ready to inscribe. Ink level 80%.',keys:['Inscribe: R'],btns:['Inscribe','Burn']}],
  ['loader:game-tomes','tome','Tome Library','toolbox',{tabs:['Tomes','Chapters','Index','Info'],list:['Tome of Storms','Tome of Shadows','Tome of Light'],combo:'Element|Air|Earth|Fire|Water',sliders:['Reading level'],v1:40,opts:['Auto-study'],btns:['Study'],status:'3 tomes - 1 unread'}],
  ['loader:game-grimoires','grim','Grimoire Binder','dualPane',{list:['Fire Bolt','Ice Lance','Storm Call'],list2:['Bound: Fire Bolt','Empty slot','Empty slot'],sliders:['Bind power'],v1:65,keys:['Swap: Q'],btns:['Bind Spell','Unbind']}],
  ['loader:game-spellbook','spbk','Spellbook Reader','logView',{list:['Page 1: Ignite','Page 2: Frost Nova','Page 3: Blink','Page 4: Mirror'],timeline:['Opened book','Learned Ignite','Mana low'],badges:['4 pages'],chips:['Arcane'],btns:['Learn'],status:'book lvl 3 - arcane'}],
  // --- crafting professions (10)
  ['loader:game-smithing','smit','Smithing Bench','statsGrid',{kpis:['IRON','COAL','XP'],p1:0.6,p2:0.8,p3:0.35,ring:'Forge 35%',ringVal:35,list:['Sword - ready','Axe - 50%','Dagger - queued'],btns:['Forge Item'],status:'forge hot - 1200c'}],
  ['loader:game-crafting','crft','Crafting Station','queue',{combo:'Station|Workbench|Anvil|Altar',list:['Rope x2 - ready','Torch x5 - ready','Bandage - missing cloth'],placeholders:['Search recipes...'],chips:['4 ready','1 missing'],btns:['Craft All','Stop']}],
  ['loader:game-blacksmith','blks','Blacksmith Forge','controlDeck',{tabs:['Forge','Anvil','Quench','Info'],opts:['Auto-quench','Keep furnace lit'],sliders:['Furnace heat'],v1:85,btns:['Hammer Time','Douse'],status:'anvil ready'}],
  ['loader:game-engineer','engi','Engineering Bay','tuner',{sliders:['Turret damage','Deploy range','Cooldown'],m1:250,v1:120,v2:45,v3:8,opts:['Auto-repair turrets'],ring:'Turrets 3/5',ringVal:60,btns:['Deploy']}],
  ['loader:game-artificer','arti','Artificer Lab','masterDetail',{list:['Runed Gauntlet','Clockwork Bow','Arcane Lens'],chips:['Epic','Beta'],detail:'Infusion stability at 78%. Do not overcharge.',keys:['Infuse: F'],btns:['Infuse','Salvage']}],
  ['loader:game-runecrafter','rune','Runecrafter Desk','shop',{list:['Rune of Power - 2','Rune of Ward - 5','Rune of Speed - 1','Blank Rune - 20'],chips:['120 gold'],sliders:['Batch size'],v1:3,chips2:['Essence 14'],detail:'Chalk and essence stocked. Bind runes into gear here.',btns:['Craft Runes','Sell']}],
  ['loader:game-miner','mine','Mining Rig','monitor',{list:['Shaft A - iron found','Shaft B - coal found','Shaft C - collapsed'],badges:['3 claims','Depth 40m'],p1:0.5,p2:0.2,btns:['Dig Deeper'],status:'pickaxe 92% - ore 14'}],
  ['loader:game-smelter','smel','Smelter Control','controlDeck',{tabs:['Furnace','Output','Fuel','Info'],opts:['Continuous pour','Auto fuel feed'],sliders:['Temperature'],v1:90,btns:['Smelt','Cool Down'],status:'ingots ready: 6'}],
  ['loader:game-forger','forg','Weapon Forge','wizardFlow',{steps:['Blueprint select'],placeholders:['Weapon name','Enchant rune'],combo:'Blueprint|Longsword|Warhammer|Dagger',opts:['Masterwork attempt','Use coal x2'],btns:['Begin Forging']}],
  ['loader:game-sharpener','shrp','Sharpening Wheel','mediaDeck',{list:['Blade slots','Sword 92%','Axe 61%','Knife 40%'],ring:'Whet 61%',ringVal:61,opts:['Auto-oil'],sliders:['Wheel speed'],v1:70,p1:0.61,btns:['Sharpen','Halt'],status:'grinding - sparks 40%'}],
  // --- weapon masters (6)
  ['loader:game-blade-master','bldm','Blade Mastery Dojo','tuner',{sliders:['Blade reach','Swing speed','Crit chance'],m1:30,v1:18,v2:65,v3:22,opts:['Parry assist'],ring:'Mastery 72%',ringVal:72,btns:['Enter Dojo']}],
  ['loader:game-sword-master','swdm','Swordmaster Arena','statsGrid',{kpis:['DMG','SPD','COMBO'],p1:0.85,p2:0.7,p3:0.5,ring:'Rank A',ringVal:80,list:['Riposte ready','Feint unlocked','Guard broken'],btns:['Duel'],status:'streak x7 - rank A'}],
  ['loader:game-axe-master','axem','Axe Master Camp','controlDeck',{tabs:['Chops','Trees','Auras','Info'],opts:['Auto-chop','Wood magnet'],sliders:['Chop power'],v1:90,btns:['Chop','Rest'],status:'oak x12 - maple x4'}],
  ['loader:game-spear-master','sprm','Spear Master Range','tuner',{sliders:['Throw range','Pierce','Recall speed'],m1:60,v1:45,v2:30,v3:20,opts:['Auto-recall spear'],ring:'Accuracy 88%',ringVal:88,btns:['Train Throws']}],
  ['loader:game-bow-master','bowm','Bow Master Field','mediaDeck',{list:['Quiver: 24 arrows','Broadhead x12','Swift x8','Poison x4'],ring:'Draw 75%',ringVal:75,opts:['Steady aim'],sliders:['Draw strength'],v1:75,p1:0.4,btns:['Nock Arrow','Hold'],status:'wind 3mph - range 80m'}],
  ['loader:game-crossbow-master','crsm','Crossbow Bastion','hotkeyBoard',{keys:['Reload: R','Bolt: LMB','Scope: RMB','Swap: V'],opts:['Bolt reserve','Auto-crank','Scope sway help'],sliders:['Crank speed'],v1:12,btns:['Man the Wall'],status:'bolts x18 - wall held'}],
  // --- Group 2: minimal-style loaders (11, keeping loader:blank as-is)
  ['loader:minimal','mini','Minimal Loader','splashRing',{p1:0.42,badges:['v2.11'],detail:'loading assets - 42%',btns:['Retry']}],
  ['loader:update','updt','Updater','licenseHub',{badges:['v2.11.1 available'],placeholders:['Paste mirror URL'],opts:['Auto-install after download'],p1:0.15,list:['- repack core (12 MB)','+ new templates (4 MB)','+ bugfixes'],btns:['Download','Skip'],chips:['idle'],status:'0.6 MB/s - paused'}],
  ['loader:maintenance','mnt','Maintenance Mode','monitor',{list:['01:00 backup started','01:20 files verified','01:45 cleanup next'],badges:['SCHEDULED','Read only'],p1:0.65,p2:0.3,btns:['Notify Me'],status:'back online 03:00 UTC'}],
  ['loader:glow','glow','Glow Loader','splashRing',{p1:0.78,badges:['shimmer'],detail:'polishing pixels - 78%',btns:['Cancel']}],
  ['loader:circular','circ','Circular Loader','splashRing',{p1:0.55,badges:['ring mode'],detail:'spinning up - 55%',btns:['Hide']}],
  ['loader:matrix','mtx','Matrix Loader','logView',{list:['wake up neo','follow the white rabbit','knock knock neo','the lobby - 0 results'],timeline:['trace started','trace blocked','jackpot'],badges:['RED PILL'],chips:['ZION'],btns:['Jack In'],status:'signal 100% - 01001100'}],
  ['loader:retro','retro','Retro Loader','mediaDeck',{list:['TRACK 01 - chiptune','TRACK 02 - 8bit groove','TRACK 03 - coin op'],ring:'ROM 88%',ringVal:88,opts:['CRT scanlines'],sliders:['Volume'],v1:65,p1:0.33,btns:['INSERT COIN','GAME OVER'],status:'high score 204800'}],
  ['loader:synth','synth','Synthwave Loader','mediaDeck',{list:['Nightcall - 320kbps','Sunset Drive','Neon Boulevard'],ring:'Mix 52%',ringVal:52,opts:['VHS filter'],sliders:['Retro gain'],v1:52,p1:0.52,btns:['Press Play','Eject'],status:'outrun mode engaged'}],
  ['loader:neon','neon','Neon Loader','splashRing',{p1:0.9,badges:['NEON'],detail:'lights almost on - 90%',btns:['Skip Intro']}],
  ['loader:game-fly','fly','Flight Controls','hotkeyBoard',{keys:['Up: Space','Down: Ctrl','Boost: Shift','Land: F'],opts:['Ghost through walls','No fall damage','Auto-hover'],sliders:['Fly speed'],v1:14,btns:['Take Off'],status:'altitude 120m - speed 32'}],
  ['loader:game-esp-box','espb','Box ESP Studio','tuner',{sliders:['Box range','Line width','Opacity'],m1:300,v1:150,v2:2,v3:80,opts:['Show distance','Snap lines'],ring:'Targets 7',ringVal:70,btns:['Draw Boxes']}],
  // --- Group 3: survival (8)
  ['loader:game-oxygen','oxy','Oxygen Supply','statsGrid',{kpis:['O2','DEPTH','TIME'],p1:0.62,p2:0.4,p3:0.75,ring:'O2 62%',ringVal:62,list:['Tank 1 - full','Tank 2 - 24%','Rebreather on'],btns:['Surface'],status:'depth 22m - 4:12 left'}],
  ['loader:game-thirst','thst','Hydration Station','queue',{combo:'Drink|Water|Juice|Energy|Dirty',list:['Canteen 80%','Bottle 40%','Puddle - risky'],placeholders:['Search liquids...'],chips:['Hydrated','Parched'],btns:['Drink','Fill']}],
  ['loader:game-toxicity','tox','Toxicity Meter','monitor',{list:['Zone entered - toxic','Mask filter 60%','Antidote available'],badges:['TOXIC 34%','Mask on'],p1:0.34,p2:0.6,btns:['Use Antidote'],status:'air filter 60% - green zone near'}],
  ['loader:game-poison','poin','Poison Control','alerts',{badges:['POISONED','Dmg 2/s'],opts:['Slow heartbeat','Cure on timer','Vomit (gross but works)'],chips:['Mild','Bad','Lethal'],btns:['Cure Now'],status:'antidote x1 - 24s left'}],
  ['loader:game-potions','potn','Potion Shelf','shop',{list:['Health x3 - 50g','Mana x2 - 75g','Speed x5 - 25g','Invis x1 - 200g'],chips:['450 gold'],sliders:['Buy amount'],v1:2,chips2:['Belt 4/8'],detail:'Brewed fresh daily. Effects stack up to 3.',btns:['Buy','Brew']}],
  ['loader:game-elixirs','elix','Elixir Almanac','masterDetail',{list:['Elixir of Giants','Elixir of Breath','Philosopher Mix'],chips:['Legendary','Brewing'],detail:'Aged 30 days. Effects last a full raid cycle.',keys:['Quaff: E'],btns:['Quaff','Age More']}],
  ['loader:game-alchemy','alch','Alchemy Workbench','wizardFlow',{steps:['Recipe select'],placeholders:['Ingredient A','Ingredient B'],combo:'Base|Water|Oil|Mercury',opts:['Double batch','Use catalyst'],btns:['Brew Batch']}],
  ['loader:game-alchemist','alch2','Master Alchemist','toolbox',{tabs:['Cauldron','Recipes','Effects','Info'],list:['Transmute lead','Elixir queue','Distill moonwater'],combo:'Cauldron|Small|Large|Arcane',sliders:['Heat'],v1:60,opts:['Stir automatically'],btns:['Brew'],status:'cauldron 60% - no explosions'}],
  // --- Group 4: windows (3) + wizard
  ['window:filebrowser','fbrw','File Browser','masterDetail',{list:['.. (up)','projects/','dist/','assets/','notes.txt'],chips:['4 items','Sort A-Z'],detail:'C:\\Users\\Wick\\projects - double-click to open, right-click for menu.',keys:['Rename: F2'],btns:['Open','Up One Level']}],
  ['window:taskmanager','tskm','Task Manager','statsGrid',{kpis:['CPU 34%','RAM 61%','GPU 22%'],p1:0.34,p2:0.61,p3:0.22,ring:'Processes 148',ringVal:70,list:['wicked.exe 12%','discord.exe 8%','game.exe 41%'],btns:['End Task'],status:'uptime 2d 4h - 148 processes'}],
  ['window:notifications','ntfy','Notification Center','alerts',{badges:['3 new','1 app'],opts:['Do not disturb','Play sounds','Show previews'],chips:['App','System','Social'],btns:['Mark All Read'],status:'quiet hours 23:00 - 07:00'}],
  ['window:wizard','wiz','Setup Wizard','wizardFlow',{steps:['Welcome & language'],placeholders:['Your name','Workspace folder'],combo:'Language|English|Deutsch|Francais|Espanol',opts:['Launch tutorial','Send nothing (offline)'],btns:['Continue']}],
  // --- Group 5: enchant (3)
  ['loader:game-buff','buff','Buff Shrine','statsGrid',{kpis:['ATK','DEF','SPD'],p1:0.8,p2:0.5,p3:0.65,ring:'Blessed 80%',ringVal:80,list:['Strength +10 - 4:59','Shield +25 - 2:00','Haste +15% - 1:12'],btns:['Pray Again'],status:'shrine power 80% - next in 1h'}],
  ['loader:game-enchanting','ench','Enchanting Table','controlDeck',{tabs:['Weapon','Armor','Tools','Info'],opts:['Use lapis','Preserve item'],sliders:['Enchant level'],v1:30,btns:['Enchant','Close Book'],status:'bookshelves 15 - lvl 30 max'}],
  ['loader:game-jeweler','jewl','Jeweler Atelier','dualPane',{list:['Ruby - flawless','Sapphire - fine','Emerald - chipped'],list2:['Socket 1: Ruby','Socket 2: empty','Socket 3: empty'],sliders:['Cut precision'],v1:55,keys:['Socket: S'],btns:['Set Gem','Polish']}],
  // --- Group 7: dark/light (2)
  ['loader:darkmode','dkmd','Dark Mode Switch','profileHub',{ava:'DK',badges:['NIGHT','AMOLED'],opts:['True black','Dim accents'],p1:0.2,list:['Accent: #7C4DFF','Wallpaper: nebula','Widgets: dimmed'],btns:['Lights Out']}],
  ['loader:lightmode','ltmd','Light Mode Switch','profileHub',{ava:'LT',badges:['DAY','LCD'],opts:['Paper white','Bold text'],p1:0.85,list:['Accent: #FF6B35','Wallpaper: dawn','Widgets: crisp'],btns:['Sunrise']}],
  // --- Group 8: curse/magic (2)
  ['loader:game-curse','crse','Curse Breaker','alerts',{badges:['CURSED','Hex lvl 2'],opts:['Break on death','Reflect hex','Ward candles'],chips:['Voodoo','Blood','Moon'],btns:['Break Curse'],status:'hex 34% - candles lit: 3'}],
  ['loader:game-magic','magc','Magic Mastery','tuner',{sliders:['Mana regen','Spell power','Cast speed'],m1:100,v1:70,v2:55,v3:40,opts:['Arcane echo'],ring:'Mana 70%',ringVal:70,btns:['Channel']}],
  // --- Group 6: license loaders if any dupes
];

// Duplicate-key safety + apply variants so multiset never repeats within an archetype
const MODS = [
  null,
  (ws) => ws.map(w => w[1]==='opt2' ? ['switch','opt2',w[2],w[3],w[4],w[5],w[6],{on:true}] : w),
  (ws) => [...ws, Wt('badge','xtra',20,292,90,18,'Slot B',{})],
  (ws) => ws.map(w => w[1]==='col2' ? ['switch','col2',w[2],w[3],w[4],w[5],'Auto tint',{on:false}] : w),
  (ws) => [...ws, Wt('hotkey','xtra',120,292,140,18,'Quick Toggle: G',{})],
  (ws) => ws.map(w => w[0]==='spinner' ? ['progressring',w[1],w[2],w[3],w[4],w[5],'33%',{value:33,max:100,thickness:4}] : w),
];

const perArchCount = {};
const inserts = [];      // builders that don't exist yet -> append at end of BUILDERS
const sigSeen = new Map(); // multiset signature -> fullId (uniqueness guarantee)
const EXTRA_ROT = [['badge','xtra','Slot B',{}],['chip','xtra','Tag',{}],['hotkey','xtra','Quick: G',{}],['progressring','xtra','33%',{value:33,max:100,thickness:4}],['spinner','xtra','',{variant:'dots',color:'#00E0B8',color2:'#8B5CF6'}],['switch','xtra','Auto',{on:true}]];

for (const spec of SPECS) {
  const [fullId, prefix, pageTitle, archName, theme] = spec;
  const idx = perArchCount[archName] || 0;
  perArchCount[archName] = idx + 1;
  const t = {
    ...theme,
    title: theme.title || pageTitle,
    accent: theme.accent || ACC[(idx*5 + spec.length) % ACC.length],
    accent2: theme.accent2 || ACC[(idx*7 + 3) % ACC.length],
    tabs: theme.tabs || ['Main','Options','Colors','Info'],
    opts: theme.opts || ['Enable feature','Show overlay'],
    sliders: theme.sliders || ['Intensity'],
    btns: theme.btns || ['Apply','Cancel'],
    status: theme.status || 'ready - offline',
    list: theme.list || ['Item one','Item two','Item three'],
    chips: theme.chips || ['Tag A','Tag B'],
    keys: theme.keys || ['Hotkey: F1'],
    kpis: theme.kpis || ['100','200','300'],
    badges: theme.badges || ['Active','v2.11'],
    placeholders: theme.placeholders || ['Username','Password'],
    detail: theme.detail || 'Configure and apply.',
    combo: theme.combo || 'Choose|Option A|Option B|Option C',
    list2: theme.list2 || theme.list || ['Slot one','Slot two'],
    timeline: theme.timeline || theme.list || ['Start','Working','Done'],
    ava: theme.ava || 'WK',
    v1: theme.v1 ?? 50, v2: theme.v2 ?? 40, v3: theme.v3 ?? 25,
    m1: theme.m1 ?? 100,
    p1: theme.p1 ?? 0.5, p2: theme.p2 ?? 0.3, p3: theme.p3 ?? 0.6,
    ring: theme.ring || '66%', ringVal: theme.ringVal ?? 66,
  };
  const bg = theme.bg || BGS[(idx*3 + fullId.length) % BGS.length];
  let widgets = ARCH[archName](t);
  const mod = MODS[idx % MODS.length];
  if (mod && idx > 0) widgets = mod(widgets);

  // Guarantee unique type-multiset across all rewritten templates
  const sig = () => {
    const m = {};
    for (const w of widgets) m[w[0]] = (m[w[0]]||0)+1;
    return Object.entries(m).sort().map(([k,n])=>k+'x'+n).join(',');
  };
  let rot = 0;
  while (sigSeen.has(sig())) {
    const e = EXTRA_ROT[rot % EXTRA_ROT.length];
    widgets = [...widgets, Wt(e[0], e[1]+'_'+rot, 20, 316 + Math.floor(rot/8)*0, 90, 18, e[2], e[3])];
    rot++;
    if (rot > 12) { console.error('cannot dedupe', fullId); process.exit(1); }
  }
  sigSeen.set(sig(), fullId);

  const bgLine = "    y.background={effect:'" + bg + "',count:" + (12 + (idx*7)%36) + ',opacity:' + (0.15 + ((idx*3)%20)/100).toFixed(2) + '};';
  const body = [
    "  '" + fullId + "':function(y){",
    "    y.pages=[createPage('" + prefix + "','" + pageTitle + "')];",
    "    y.startPage='" + prefix + "';",
    bgLine,
    emit(prefix, widgets),
    '  }'
  ].join('\n');

  const re = new RegExp("'" + fullId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "':function\\(y\\)\\{[\\s\\S]*?\\n  \\},");
  if (re.test(src)) {
    src = src.replace(re, body + ',');
  } else {
    inserts.push(body);
    console.log('missing builder, will insert: ' + fullId);
  }
}

// Insert new builders at the end of the BUILDERS object
if (inserts.length) {
  const bEnd = src.indexOf('const USER_TEMPLATES_KEY');
  const head = src.slice(0, bEnd);
  const tail = src.slice(bEnd);
  const lastClose = head.lastIndexOf('\n};');
  if (lastClose === -1) { console.error('BUILDERS end not found'); process.exit(1); }
  src = head.slice(0, lastClose) + ',\n' + inserts.join(',\n') + '\n};' + tail;
}

fs.writeFileSync(FILE, src, 'utf8');
console.log('rewrote', SPECS.length, 'builders');
console.log('archetype usage:', JSON.stringify(perArchCount));
