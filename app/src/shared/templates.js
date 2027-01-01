// required template ids (static validation): "window:wizard" "loader:splash" "window:settings" "loader:branded" "window:chat" "window:login" "loader:minimal"
import{createProject,createWidget,createPage,applyPreset}from'./model.js';
import{LOADER_STYLES,findLoaderStyle,applyLoaderStyle}from'./loaderStyles.js';
import{findLoginStyle,applyLoginStyle,buildLoginFlow}from'./loginFlows.js';
import{findTrainerPreset,applyTrainerPreset}from'./trainerPresets.js';
import{buildLicensingFlow,LICENSING_PAGES}from'./licensing.js';
export{LOADER_STYLES,findLoaderStyle,applyLoaderStyle}from'./loaderStyles.js';

const W=(p,X,K,V,E,C,S,J={},r={})=>createWidget(p,X,K,V,{'w':E,'h':C,...S!==undefined?{'text':S}:{},'props':J,...r});

// Widen a vertical tabview rail (itemHeight is the rail thickness) and reflow
// every descendant horizontally into the new, narrower body rect.
function fitVerticalRail(y,tvId,rail){
  const widgets=y.pages[0].widgets,tv=widgets.find((w)=>w.id===tvId);
  if(!tv||!tv.props?.vertical)return;
  const old=Math.min(tv.w,tv.props.itemHeight||34),next=Math.min(tv.w,rail);
  if(next<=old)return;
  const scale=(tv.w-next)/(tv.w-old),ids=new Set([tvId]);
  tv.props.itemHeight=next;
  for(const w of widgets){
    if(!w.parent||!ids.has(w.parent)||w.id===tvId)continue;
    ids.add(w.id);
    w.x=Math.round(tv.x+next+(w.x-(tv.x+old))*scale);
    w.w=Math.max(8,Math.round(w.w*scale));
    if(w.x+w.w>tv.x+tv.w)w.w=tv.x+tv.w-w.x;
  }
}
const fadeUp=p=>({'type':'slideUp','delay':p,'duration':0.45});

// Shared Hex-family feature matrix, emitted into any frame geometry.
// G: {pre, y, lx, rx, cw, ch, accent, dim, card, border}
function hexFamilyTabs(T,G){
  const y0=G.y,CL=G.lx+12,CR=G.rx+12,CW=G.cw,A=G.accent,DIM=G.dim,P=G.pre;
  const card=(id,x,tab)=>T('panel',P+id,x,y0,CW+24,G.ch||254,'',{rounding:10,bg:G.card,border:G.border,borderSize:1},tab);
  const lab=(id,x,text,tab)=>T('text',P+id,x,y0+10,200,12,text,{fontSize:8,bold:true,color:A},tab);
  // 0 — Combat
  card('_c0a',G.lx,0);lab('_c0al',CL,'AIMBOT',0);
  T('switch',P+'_aim',CL,y0+32,CW,18,'Aimbot',{on:true},0);
  T('switch',P+'_trig',CL,y0+56,CW,18,'Triggerbot',{},0);
  T('slider',P+'_fov',CL,y0+86,CW,30,'Aim FOV',{value:42,accent:A},0);
  T('slider',P+'_smooth',CL,y0+124,CW,30,'Smoothing',{value:12,accent:A},0);
  T('combo',P+'_hitbox',CL,y0+164,CW,26,'Head|Neck|Chest|Pelvis',{},0);
  T('hotkey',P+'_aimkey',CL,y0+200,CW,22,'Aim key',{key:'Mouse2',mode:'hold'},0);
  T('toggle',P+'_silent',CL,y0+230,CW,18,'Silent aim',{},0);
  card('_c0b',G.rx,0);lab('_c0bl',CR,'WEAPON',0);
  T('combo',P+'_weapon',CR,y0+32,CW,26,'Rifle|SMG|Shotgun|Sniper',{},0);
  T('slider',P+'_dmg',CR,y0+70,CW,30,'Damage',{value:100,max:500,accent:A},0);
  T('slider',P+'_rate',CR,y0+108,CW,30,'Fire rate',{value:100,max:300,accent:A},0);
  T('checkbox',P+'_infammo',CR,y0+150,CW,18,'Infinite ammo',{},0);
  T('checkbox',P+'_nospread',CR,y0+174,CW,18,'No spread',{},0);
  T('segmentbar',P+'_acc',CR,y0+204,CW,16,'Accuracy',{value:82,segments:12,fill:A},0);
  T('button',P+'_wreset',CR,y0+230,CW,22,'Reset weapon',{variant:'outline'},0);
  // 1 — Visuals
  card('_c1a',G.lx,1);lab('_c1al',CL,'ESP',1);
  T('switch',P+'_box',CL,y0+32,CW,18,'Boxes',{on:true},1);
  T('switch',P+'_skel',CL,y0+56,CW,18,'Skeletons',{on:true},1);
  T('switch',P+'_name',CL,y0+80,CW,18,'Names',{on:true},1);
  T('switch',P+'_hp',CL,y0+104,CW,18,'Health bars',{on:true},1);
  T('switch',P+'_loot',CL,y0+128,CW,18,'Loot ESP',{},1);
  T('slider',P+'_esprange',CL,y0+160,CW,30,'Render distance',{value:55,accent:A},1);
  T('slider',P+'_espopac',CL,y0+198,CW,30,'ESP opacity',{value:92,accent:A},1);
  T('chip',P+'_stream',CL,y0+232,CW,18,'STREAM-PROOF',{color:'#22C55E'},1);
  card('_c1b',G.rx,1);lab('_c1bl',CR,'RADAR',1);
  T('minimap',P+'_radar',CR,y0+30,CW,150,'Sector 7',{markers:6,grid:true,bg:'#0A0606',markerColor:A,playerColor:'#FFFFFF'},1);
  T('slider',P+'_radarsize',CR,y0+190,CW,30,'Radar zoom',{value:60,accent:A},1);
  T('switch',P+'_rainbow',CR,y0+230,CW,18,'Rainbow accent',{},1);
  // 2 — Players
  card('_c2a',G.lx,2);lab('_c2al',CL,'SESSION',2);
  T('table',P+'_ptable',CL,y0+30,CW,150,'Name|ID|HP\nVex|7|100\nNova|12|86\nAtlas|3|64\nEcho|21|100',{rowHeight:26,headerRow:true},2);
  T('userrow',P+'_puser',CL,y0+190,CW,34,'Nova|Squad lead|Online',{bg:'#160F0F'},2);
  T('button',P+'_pspec',CL,y0+232,CW,22,'Spectate player',{},2);
  card('_c2b',G.rx,2);lab('_c2bl',CR,'ACTIONS',2);
  T('slider',P+'_grab',CR,y0+32,CW,30,'Grab range',{value:8,accent:A},2);
  T('button',P+'_tp',CR,y0+72,CW,24,'Teleport',{},2);
  T('button',P+'_bring',CR,y0+104,CW,24,'Bring player',{},2);
  T('button',P+'_copyid',CR,y0+136,CW,24,'Copy player ID',{variant:'outline'},2);
  T('keyvalue',P+'_srv',CR,y0+170,CW,54,'Server|hex-7fa2|Ping|18ms',{rowHeight:18},2);
  T('led',P+'_adm',CR,y0+232,CW,18,'2 admins online',{on:true,dotSize:7},2);
  // 3 — Movement (+ freecam)
  card('_c3a',G.lx,3);lab('_c3al',CL,'MOVEMENT',3);
  T('slider',P+'_walk',CL,y0+32,CW,30,'Walk speed',{value:62,max:200,accent:A},3);
  T('slider',P+'_jump',CL,y0+70,CW,30,'Jump power',{value:48,max:200,accent:A},3);
  T('switch',P+'_fly',CL,y0+112,CW,18,'Fly',{},3);
  T('toggle',P+'_stam',CL,y0+138,CW,18,'Infinite stamina',{checked:true},3);
  T('stepper',P+'_dash',CL,y0+168,CW,26,'Dash charges',{value:3,min:0,max:8},3);
  T('hotkey',P+'_flykey',CL,y0+204,CW,22,'Fly key',{key:'F',mode:'toggle'},3);
  T('checkbox',P+'_djump',CL,y0+234,CW,18,'Fly on double jump',{},3);
  card('_c3b',G.rx,3);lab('_c3bl',CR,'FREECAM',3);
  T('switch',P+'_freecam',CR,y0+32,CW,18,'Freecam',{},3);
  T('slider',P+'_camfov',CR,y0+62,CW,30,'Camera FOV',{value:75,max:120,accent:A},3);
  T('slider',P+'_camspeed',CR,y0+100,CW,30,'Camera speed',{value:40,accent:A},3);
  T('hotkey',P+'_camkey',CR,y0+140,CW,22,'Freecam key',{key:'F4',mode:'toggle'},3);
  T('toggle',P+'_clip',CR,y0+172,CW,18,'No-clip',{checked:true},3);
  T('text',P+'_camnote',CR,y0+200,CW,34,'Freecam detaches from the player and streams your position.',{fontSize:9,color:DIM,wrap:true},3);
  // 4 — World (waypoints)
  card('_c4a',G.lx,4);lab('_c4al',CL,'WAYPOINTS',4);
  T('input',P+'_wpname',CL,y0+30,CW,26,'Waypoint name',{},4);
  T('combo',P+'_wptype',CL,y0+66,CW,26,'Loot|Enemy|Vehicle|Custom',{},4);
  T('button',P+'_wpadd',CL,y0+102,CW,24,'Add waypoint',{},4);
  T('list',P+'_wplist',CL,y0+136,CW,86,'Base|Stash|Rooftop|Exfil',{selected:0},4);
  T('button',P+'_wpdel',CL,y0+228,CW,22,'Remove selected',{variant:'outline'},4);
  card('_c4b',G.rx,4);lab('_c4bl',CR,'WORLD',4);
  T('switch',P+'_wloot',CR,y0+32,CW,18,'Loot markers',{on:true},4);
  T('switch',P+'_wveh',CR,y0+58,CW,18,'Vehicle markers',{},4);
  T('slider',P+'_wdist',CR,y0+90,CW,30,'Marker distance',{value:65,accent:A},4);
  T('slider',P+'_wtime',CR,y0+128,CW,30,'Time scale',{value:100,max:400,accent:A},4);
  T('segmentbar',P+'_wqual',CR,y0+170,CW,16,'Loot quality',{value:70,segments:10,fill:A},4);
  T('button',P+'_wtp',CR,y0+196,CW,24,'Teleport to waypoint',{},4);
  T('chip',P+'_wcount',CR,y0+230,CW,18,'4 WAYPOINTS',{},4);
  // 5 — Reports + logs
  card('_c5a',G.lx,5);lab('_c5al',CL,'REPORT PLAYER',5);
  T('combo',P+'_rplayer',CL,y0+30,CW,26,'Nova|Vex|Atlas|Echo',{},5);
  T('combo',P+'_rreason',CL,y0+66,CW,26,'Aimbot|ESP|Exploit|Abuse',{},5);
  T('textarea',P+'_rtext',CL,y0+102,CW,80,'Describe the incident...',{},5);
  T('button',P+'_rsend',CL,y0+192,CW,24,'Submit report',{variant:'solid',bg:A},5);
  T('button',P+'_rskip',CL,y0+224,CW,22,'Dismiss',{variant:'outline'},5);
  card('_c5b',G.rx,5);lab('_c5bl',CR,'LOGS',5);
  T('logpanel',P+'_log',CR,y0+30,CW,160,'INFO|Hex attached|OK|Config loaded|WARN|AdminOne watching|INFO|Report sent|OK|Waypoint saved',{rowHeight:18,padding:8,bg:'#0A0606'},5);
  T('button',P+'_lexport',CR,y0+200,CW,24,'Export log',{},5);
  T('button',P+'_lclear',CR,y0+230,CW,22,'Clear log',{variant:'outline'},5);
  // 6 — System (config + binds)
  card('_c6a',G.lx,6);lab('_c6al',CL,'CONFIG',6);
  T('combo',P+'_cfg',CL,y0+30,CW,26,'Default|Legit|Rage|Stream',{},6);
  T('button',P+'_cload',CL,y0+66,CW,24,'Load config',{},6);
  T('button',P+'_csave',CL,y0+98,CW,24,'Save config',{variant:'outline'},6);
  T('slider',P+'_uiscale',CL,y0+134,CW,30,'UI scale',{value:100,max:200,accent:A},6);
  T('slider',P+'_uiopac',CL,y0+172,CW,30,'Menu opacity',{value:96,accent:A},6);
  T('switch',P+'_sproof',CL,y0+214,CW,18,'Stream-proof',{on:true},6);
  T('toggle',P+'_wmark',CL,y0+238,CW,18,'Watermark',{checked:true},6);
  card('_c6b',G.rx,6);lab('_c6bl',CR,'KEYBINDS',6);
  T('hotkey',P+'_b1',CR,y0+30,CW,22,'Menu',{key:'Insert',mode:'toggle'},6);
  T('hotkey',P+'_b2',CR,y0+60,CW,22,'Freecam',{key:'F4',mode:'toggle'},6);
  T('hotkey',P+'_b3',CR,y0+90,CW,22,'Aim',{key:'Mouse2',mode:'hold'},6);
  T('hotkey',P+'_b4',CR,y0+120,CW,22,'Panic',{key:'Delete',mode:'hold'},6);
  T('combo',P+'_bmode',CR,y0+152,CW,26,'Hold|Toggle|Always',{},6);
  T('button',P+'_breset',CR,y0+188,CW,24,'Reset all binds',{variant:'outline'},6);
  T('text',P+'_bnote',CR,y0+220,CW,28,'Right-click a bind to switch Hold / Toggle / Always-on.',{fontSize:9,color:DIM,wrap:true},6);
  // 7 — Admins (Shadow Seer style watcher list + ghost mode)
  card('_c7a',G.lx,7);lab('_c7al',CL,'ADMIN WATCH',7);
  T('list',P+'_alist',CL,y0+30,CW,90,'AdminOne [1] · watching|Mod3 [12] · spectating|Mod4 [19] · hidden',{selected:0},7);
  T('keyvalue',P+'_akv',CL,y0+130,CW,60,'Admins|2|Reports|4|Hidden|1',{rowHeight:18},7);
  T('toggle',P+'_ghost',CL,y0+198,CW,18,'Ghost mode (hide from admins)',{},7);
  T('button',P+'_acopy',CL,y0+224,CW,24,'Copy server IP',{},7);
  card('_c7b',G.rx,7);lab('_c7bl',CR,'ACCESS',7);
  T('userrow',P+'_auser',CR,y0+30,CW,34,'Lewis|Owner|Online',{bg:'#160F0F'},7);
  T('keyvalue',P+'_aplan',CR,y0+74,CW,60,'Plan|Lifetime|Role|Owner|Region|EU-West',{rowHeight:18},7);
  T('button',P+'_asign',CR,y0+144,CW,24,'Sign out',{variant:'ghost'},7);
  T('button',P+'_apanic',CR,y0+176,CW,24,'Panic',{variant:'outline',bg:'#FF5C5C'},7);
  T('text',P+'_anote',CR,y0+210,CW,30,'Admin actions are logged locally.',{fontSize:9,color:DIM,wrap:true},7);
  // 8 — Misc (overlay crosshair + loader/injection card)
  card('_c8a',G.lx,8);lab('_c8al',CL,'OVERLAY',8);
  T('toggle',P+'_xhairon',CL,y0+32,CW,18,'Crosshair',{checked:true},8);
  T('crosshair',P+'_xhair',CL,y0+60,CW,64,'',{crossColor:A,gap:6,length:10,thickness:2,showDot:true},8);
  T('slider',P+'_xsize',CL,y0+136,CW,30,'Crosshair size',{value:50,max:150,accent:A},8);
  T('combo',P+'_theme',CL,y0+176,CW,26,'Crimson|Wicked|Aurora|Mono',{},8);
  T('button',P+'_themeapply',CL,y0+212,CW,24,'Apply theme',{},8);
  card('_c8b',G.rx,8);lab('_c8bl',CR,'LOADER',8);
  T('input',P+'_license',CR,y0+32,CW,26,'Paste license key...',{icon:'lock',password:true},8);
  T('button',P+'_redeem',CR,y0+68,CW,24,'Redeem key',{},8);
  T('progress',P+'_inject',CR,y0+104,CW,10,'',{value:0.72,stripes:true,fill:A},8);
  T('text',P+'_injectlbl',CR,y0+122,CW,12,'INJECTION 72%',{fontSize:8,color:DIM},8);
  T('button',P+'_toast',CR,y0+146,CW,24,'Test toast',{variant:'outline'},8);
  T('logpanel',P+'_loaderlog',CR,y0+180,CW,62,'INFO|Loader ready|OK|Signature verified|WARN|Update available',{rowHeight:16,padding:6,bg:'#0A0606'},8);
}

function buildHexFamily(y,o){
  const P=o.prefix,A=o.accent,DIM='#8A8282',CARD='#100C0C',BORDER='#241414';
  y.pages=[createPage(o.page,o.pageName)];y.startPage=o.page;
  y.style.accent=A;y.style.accent2=o.accent2;
  y.window.bg='#0A0A0A';y.window.bg2='#161010';
  y.background={effect:'aurora',count:0,speed:0.5,opacity:0.12,size:1.1,color:A,color2:'#7F1D1D'};
  const TV=P+'_tv',vert=o.layout==='vertical';
  const push=(w)=>y.pages[0].widgets.push(w);
  const T=(type,id,x,yy,w,h,text,props,tab)=>push(W(type,id,x,yy,w,h,text,props,{parent:TV,tab,anim:fadeUp(0.05)}));
  const B=(type,id,x,yy,w,h,text,props,delay)=>push(W(type,id,x,yy,w,h,text,props,{anim:fadeUp(delay||0)}));
  const tabs='Combat|Visuals|Players|Movement|World|Reports|System|Admins|Misc';
  let G;
  if(vert){
    B('panel',P+'_hdr',16,14,728,50,'',{rounding:10,bg:'#0A0A0A',border:BORDER,borderSize:1});
    B('text',P+'_brand',30,24,60,24,'HEX',{fontSize:20,bold:true,color:A},0.02);
    B('text',P+'_brand2',90,28,100,20,o.suffix,{fontSize:15,bold:true,color:'#FFFFFF'},0.04);
    B('chip',P+'_ver',196,28,40,18,o.version,{},0.06);
    B('led',P+'_online',250,30,120,18,'Pulse linked',{on:true,dotSize:7,onColor:'#22C55E'},0.08);
    B('hotkey',P+'_hk',380,26,110,24,'Menu',{key:'Insert',mode:'toggle'},0.1);
    B('plot',P+'_ping',510,22,120,32,'18,21,19,24,22,18,20,17',{style:'line',lineColor:A},0.12);
    B('chip',P+'_tele',646,28,80,18,'TELEMETRY',{},0.14);
    const stats=[['Players','3 / 64'],['Session','00:47'],['Ping','18ms'],['Threat','LOW']];
    stats.forEach(([label,value],i)=>B('statcard',P+'_st'+i,16+i*186,74,i===3?170:176,54,'',{label,value,trend:i===2?'down':'up',delta:i===2?'-4':'+12.4%'},0.16+i*0.02));
    B('tabview',TV,16,138,728,284,tabs,{selected:0,variant:'pill',vertical:true,itemHeight:140,spacing:6,padding:10,accent:A,bg:'#0A0A0A',hover:A+'22',textColor:DIM,activeText:'#FFFFFF',bodyBg:'#070505',bodyBorder:BORDER,rounding:10,borderSize:1},0.24);
    G={pre:P,y:150,lx:168,rx:456,cw:252,accent:A,dim:DIM,card:CARD,border:BORDER};
  }else{
    B('panel',P+'_banner',16,14,728,56,'',{rounding:10,bg:'#0A0A0A',border:BORDER,borderSize:1});
    B('image',P+'_logo',28,24,40,38,'Logo',{rounding:8},0.02);
    B('text',P+'_brand',82,24,60,24,'HEX',{fontSize:20,bold:true,color:A},0.04);
    B('text',P+'_brand2',142,28,100,20,o.suffix,{fontSize:15,bold:true,color:'#FFFFFF'},0.06);
    B('chip',P+'_ver',248,28,40,18,o.version,{},0.08);
    B('led',P+'_online',300,30,100,18,'Connected',{on:true,dotSize:7,onColor:'#22C55E'},0.1);
    B('hotkey',P+'_hk',404,26,100,24,'Menu',{key:'Insert',mode:'toggle'},0.12);
    B('keyvalue',P+'_meta',520,22,206,40,'Build|3.1.0|User|lewis',{rowHeight:18},0.14);
    ['RAGE','LEGIT','VISUALS','MISC'].forEach((c,i)=>B('chip',P+'_cat'+i,[16,94,172,260][i],80,[70,70,80,70][i],20,c,{color:i===0?A:null},0.16+i*0.02));
    B('searchbox',P+'_find',470,78,258,24,'',{placeholder:'Search options...'},0.24);
    B('tabview',TV,16,110,728,312,tabs,{selected:0,variant:'pill',itemHeight:34,spacing:6,padding:8,accent:A,bg:'#0A0A0A',hover:A+'22',textColor:DIM,activeText:'#FFFFFF',bodyBg:'#070505',bodyBorder:BORDER,rounding:10,borderSize:1},0.26);
    G={pre:P,y:156,lx:28,rx:392,cw:320,accent:A,dim:DIM,card:CARD,border:BORDER};
  }
  hexFamilyTabs(T,G);
  B('statusbar',P+'_footer',16,430,728,36,'HEX'+o.suffix+' '+o.version+' · session 00:47 · 3/64 players',{left:'Ready',right:'Online',rounding:8,padding:12},0.3);
}


export const TEMPLATES={'window':[
  {'id':'blank','icon':'square','size':[0x2f8,0x1e0]},
  {'id':'wizard','icon':'list','size':[0x334,0x22c]},
  {'id':'settings','icon':'settings','size':[0x334,0x22c]},
  {'id':'chat','icon':'tabs','size':[0x334,0x22c]},
  {'id':'login','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'commandpalette','icon':'search','size':[0x334,0x230]},
  {'id':'releasenotes','icon':'history','size':[0x2f8,0x230]},
  {'id':'dashboard','icon':'layout-dashboard','size':[0x30c,0x1f4]},
  {'id':'sidebar','icon':'layout-sidebar','size':[0x334,0x208]},
  {'id':'about','icon':'info','size':[0x2f8,0x1e0]},
  {'id':'profile','icon':'user','size':[0x2f8,0x1e0]},
  {'id':'calendar','icon':'calendar','size':[0x334,0x22c]},
  {'id':'filebrowser','icon':'folder','size':[0x334,0x22c]},
  {'id':'terminal','icon':'terminal','size':[0x334,0x22c]},
  {'id':'codeeditor','icon':'code','size':[0x334,0x22c]},
  {'id':'imageviewer','icon':'image','size':[0x334,0x22c]},
  {'id':'mediaplayer','icon':'play','size':[0x334,0x22c]},
  {'id':'taskmanager','icon':'check-square','size':[0x334,0x22c]},
  {'id':'notifications','icon':'bell','size':[0x334,0x22c]},
  {'id':'search','icon':'search','size':[0x334,0x22c]},
  {'id':'shadow-seer','icon':'eye','size':[0x2f8,0x1e0]},
  {'id':'omen','icon':'layout-sidebar','size':[0x2f8,0x1e0]},
  {'id':'nova','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'vex','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'atlas','icon':'check-square','size':[0x2f8,0x1e0]},{'id':'omenrail','icon':'layout-sidebar','size':[0x2f8,0x1e0]},{'id':'omenflow','icon':'layout','size':[0x2f8,0x1e0]},{'id':'hex','icon':'layout-sidebar','size':[0x2f8,0x1e0]},{'id':'hexmark','icon':'image','size':[0x2f8,0x1e0]},{'id':'hexcore','icon':'layout','size':[0x2f8,0x1e0]},{'id':'hexpulse','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'telemetry','icon':'radio','size':[0x2f8,0x1e0]},{'id':'opsdeck','icon':'layout-dashboard','size':[0x2f8,0x1e0]},{'id':'sighthud','icon':'pointer','size':[0x2f8,0x1e0]}
],'loader':[
  {'id':'blank','icon':'square','size':[0x2f8,0x1e0]},
  {'id':'splash','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'branded','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'minimal','icon':'square','size':[0x2f8,0x1e0]},
  {'id':'update','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'maintenance','icon':'settings','size':[0x2f8,0x1e0]},
  {'id':'glow','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'circular','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'matrix','icon':'grid','size':[0x2f8,0x1e0]},
  {'id':'retro','icon':'square','size':[0x2f8,0x1e0]},
  {'id':'synth','icon':'palette','size':[0x2f8,0x1e0]},
  {'id':'neon','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'glass','icon':'layers','size':[0x2f8,0x1e0]},
  {'id':'cyberpunk','icon':'zap','size':[0x334,0x22c]},
  {'id':'vaporwave','icon':'palette','size':[0x2f8,0x1e0]},
  {'id':'darkmode','icon':'moon','size':[0x2f8,0x1e0]},
  {'id':'lightmode','icon':'sun','size':[0x2f8,0x1e0]},
  {'id':'gaming','icon':'game','size':[0x334,0x22c]},
  {'id':'streaming','icon':'play','size':[0x334,0x22c]},
  {'id':'software-updater','icon':'download','size':[0x2f8,0x1e0]},
  {'id':'license-key','icon':'lock','size':[0x2f8,0x1e0]},
  {'id':'hardware-id','icon':'microchip','size':[0x2f8,0x1e0]},
  {'id':'spoofer','icon':'mask','size':[0x334,0x22c]},
  {'id':'driver-loader','icon':'truck','size':[0x334,0x22c]},
  {'id':'external-menu','icon':'layout','size':[0x334,0x22c]},
  {'id':'internal-loader','icon':'package','size':[0x2f8,0x1e0]},
  {'id':'game-esp','icon':'eye','size':[0x334,0x22c]},
  {'id':'game-aimbot','icon':'target','size':[0x334,0x22c]},
  {'id':'game-wallhack','icon':'eye-off','size':[0x334,0x22c]},
  {'id':'game-radar','icon':'compass','size':[0x334,0x22c]},
  {'id':'game-no-recoil','icon':'crosshair','size':[0x334,0x22c]},
  {'id':'game-triggerbot','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-bhop','icon':'arrow-up-circle','size':[0x334,0x22c]},
  {'id':'game-fov','icon':'maximize','size':[0x334,0x22c]},
  {'id':'game-speed','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-noclip','icon':'move-diagonal','size':[0x334,0x22c]},
  {'id':'game-fly','icon':'bird','size':[0x334,0x22c]},
  {'id':'game-esp-box','icon':'square','size':[0x334,0x22c]},
  {'id':'game-esp-name','icon':'user','size':[0x334,0x22c]},
  {'id':'game-esp-health','icon':'heart','size':[0x334,0x22c]},
  {'id':'game-item-esp','icon':'package','size':[0x334,0x22c]},
  {'id':'game-vehicle-esp','icon':'truck','size':[0x334,0x22c]},
  {'id':'game-player-esp','icon':'users','size':[0x334,0x22c]},
  {'id':'game-loot-esp','icon':'gift','size':[0x334,0x22c]},
  {'id':'game-aimbot-smooth','icon':'settings','size':[0x334,0x22c]},
  {'id':'game-aimbot-fov','icon':'maximize','size':[0x334,0x22c]},
  {'id':'game-recoil','icon':'crosshair','size':[0x334,0x22c]},
  {'id':'game-spread','icon':'target','size':[0x334,0x22c]},
  {'id':'game-damage','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-range','icon':'arrow-up-right','size':[0x334,0x22c]},
  {'id':'game-fire-rate','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-ammo','icon':'shield','size':[0x334,0x22c]},
  {'id':'game-health','icon':'heart','size':[0x334,0x22c]},
  {'id':'game-armor','icon':'shield','size':[0x334,0x22c]},
  {'id':'game-stamina','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-oxygen','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-hunger','icon':'food','size':[0x334,0x22c]},
  {'id':'game-thirst','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-sanity','icon':'brain','size':[0x334,0x22c]},
  {'id':'game-infection','icon':'alert-circle','size':[0x334,0x22c]},
  {'id':'game-radiation','icon':'alert-triangle','size':[0x334,0x22c]},
  {'id':'game-toxicity','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-bleeding','icon':'heart','size':[0x334,0x22c]},
  {'id':'game-broken-bone','icon':'x','size':[0x334,0x22c]},
  {'id':'game-concussion','icon':'alert-circle','size':[0x334,0x22c]},
  {'id':'game-poison','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-disease','icon':'alert-triangle','size':[0x334,0x22c]},
  {'id':'game-curse','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-buff','icon':'arrow-up','size':[0x334,0x22c]},
  {'id':'game-debuff','icon':'arrow-down','size':[0x334,0x22c]},
  {'id':'game-status','icon':'check-circle','size':[0x334,0x22c]},
  {'id':'game-potions','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-elixirs','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-scrolls','icon':'file-text','size':[0x334,0x22c]},
  {'id':'game-tomes','icon':'book-open','size':[0x334,0x22c]},
  {'id':'game-grimoires','icon':'book','size':[0x334,0x22c]},
  {'id':'game-spellbook','icon':'book-open','size':[0x334,0x22c]},
  {'id':'game-magic','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-alchemy','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-enchanting','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-smithing','icon':'anvil','size':[0x334,0x22c]},
  {'id':'game-crafting','icon':'hammer','size':[0x334,0x22c]},
  {'id':'game-blacksmith','icon':'anvil','size':[0x334,0x22c]},
  {'id':'game-jeweler','icon':'gem','size':[0x334,0x22c]},
  {'id':'game-engineer','icon':'settings','size':[0x334,0x22c]},
  {'id':'game-artificer','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-runecrafter','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-alchemist','icon':'droplet','size':[0x334,0x22c]},
  {'id':'game-miner','icon':'pickaxe','size':[0x334,0x22c]},
  {'id':'game-smelter','icon':'zap','size':[0x334,0x22c]},
  {'id':'game-forger','icon':'anvil','size':[0x334,0x22c]},
  {'id':'game-sharpener','icon':'sword','size':[0x334,0x22c]},
  {'id':'game-blade-master','icon':'sword','size':[0x334,0x22c]},
  {'id':'game-sword-master','icon':'sword','size':[0x334,0x22c]},
  {'id':'game-axe-master','icon':'axe','size':[0x334,0x22c]},
  {'id':'game-spear-master','icon':'trident','size':[0x334,0x22c]},
  {'id':'game-bow-master','icon':'bow-arrow','size':[0x334,0x22c]},
  {'id':'game-crossbow-master','icon':'bow-arrow','size':[0x334,0x22c]},
  {'id':'sign-in','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'license-key-redeem','icon':'lock','size':[0x2f8,0x1e0]},
  {'id':'create-account','icon':'user-plus','size':[0x2f8,0x1e0]},
  {'id':'auth-dashboard','icon':'layout-dashboard','size':[0x334,0x22c]},
  {'id':'license-verify','icon':'check-circle','size':[0x2f8,0x1e0]},
  {'id':'account-management','icon':'users','size':[0x334,0x22c]},
  {'id':'login-pro','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'redeem-key','icon':'gift','size':[0x2f8,0x1e0]},
  {'id':'register-account','icon':'user-check','size':[0x2f8,0x1e0]},{'id':'sentinel','icon':'lock','size':[0x2f8,0x1e0]},
  {'id':'aurora-orbit','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'terminal-boot','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'waveform-pulse','icon':'radio','size':[0x2f8,0x1e0]},
  {'id':'skeleton-pulse','icon':'layout','size':[0x2f8,0x1e0]},
  {'id':'checklist-steps','icon':'check-square','size':[0x2f8,0x1e0]},
  {'id':'cinematic-bars','icon':'play','size':[0x2f8,0x1e0]},
  {'id':'pixel-quest','icon':'game','size':[0x2f8,0x1e0]},
  {'id':'liquid-fill','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'starfield-drift','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'blueprint-grid','icon':'grid','size':[0x2f8,0x1e0]},
  {'id':'sunset-wave','icon':'palette','size':[0x2f8,0x1e0]},
  {'id':'mono-ring','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'neon-tunnel','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'forest-mist','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'candy-pop','icon':'palette','size':[0x2f8,0x1e0]},
  {'id':'carbon-steel','icon':'grid','size':[0x2f8,0x1e0]},
  {'id':'hologram-deck','icon':'layers','size':[0x2f8,0x1e0]},
  {'id':'royal-gold','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'ice-crystal','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'lava-flow','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'violet-split','icon':'layout','size':[0x2f8,0x1e0]},
  {'id':'emerald-sidebar','icon':'layout-sidebar','size':[0x2f8,0x1e0]},
  {'id':'solar-hero','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'compact-pill','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'crimson-split','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'ocean-sidebar','icon':'layout-sidebar','size':[0x2f8,0x1e0]},
  {'id':'magenta-hero','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'mint-compact','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'graphite-orbit','icon':'layers','size':[0x2f8,0x1e0]},
  {'id':'amber-terminal','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'rose-steps','icon':'check-square','size':[0x2f8,0x1e0]},
  {'id':'arctic-wave','icon':'radio','size':[0x2f8,0x1e0]},
  {'id':'login-aurora','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-split-violet','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-key-gold','icon':'key','size':[0x2f8,0x1e0]},
  {'id':'login-terminal','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'login-glass','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-neon','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'login-mono','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-forest','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'login-candy','icon':'palette','size':[0x2f8,0x1e0]},
  {'id':'login-ice','icon':'key','size':[0x2f8,0x1e0]},
  {'id':'login-flow','icon':'layout','size':[0x2f8,0x1e0]},
  {'id':'trainer-story','icon':'book','size':[0x2f8,0x1e0]},
  {'id':'trainer-sandbox','icon':'grid','size':[0x2f8,0x1e0]},
  {'id':'trainer-photo','icon':'image','size':[0x2f8,0x1e0]},
  {'id':'trainer-accessibility','icon':'eye','size':[0x2f8,0x1e0]},
  {'id':'trainer-practice','icon':'star','size':[0x2f8,0x1e0]},
  {'id':'trainer-retro','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'trainer-cozy','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'trainer-modmenu','icon':'layers','size':[0x2f8,0x1e0]},
  {'id':'redeem-key-flow','icon':'key','size':[0x2f8,0x1e0]},
  {'id':'key-status','icon':'check-circle','size':[0x2f8,0x1e0]},
  {'id':'hwid-reset','icon':'refresh','size':[0x2f8,0x1e0]},
  {'id':'license-admin','icon':'settings','size':[0x2f8,0x1e0]},
  {'id':'violet-orbit-pro','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'emerald-terminal','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'crimson-hero','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'ocean-split','icon':'layout','size':[0x2f8,0x1e0]},
  {'id':'gold-sidebar','icon':'layout-sidebar','size':[0x2f8,0x1e0]},
  {'id':'rose-compact','icon':'loader-bar','size':[0x2f8,0x1e0]},
  {'id':'arctic-steps','icon':'check-square','size':[0x2f8,0x1e0]},
  {'id':'magenta-wave','icon':'radio','size':[0x2f8,0x1e0]},
  {'id':'graphite-hero','icon':'layers','size':[0x2f8,0x1e0]},
  {'id':'mint-sidebar','icon':'layout-sidebar','size':[0x2f8,0x1e0]},
  {'id':'amber-split','icon':'layout','size':[0x2f8,0x1e0]},
  {'id':'ice-orbit','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'login-violet-orbit','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-emerald','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-crimson','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-ocean-key','icon':'key','size':[0x2f8,0x1e0]},
  {'id':'login-rose','icon':'layout-login','size':[0x2f8,0x1e0]},
  {'id':'login-graphite','icon':'terminal','size':[0x2f8,0x1e0]},
  {'id':'trainer-racing','icon':'zap','size':[0x2f8,0x1e0]},
  {'id':'trainer-survival','icon':'sparkles','size':[0x2f8,0x1e0]},
  {'id':'trainer-platformer','icon':'game','size':[0x2f8,0x1e0]},
  {'id':'trainer-city','icon':'grid','size':[0x2f8,0x1e0]}
]};
export const LOGIN_TYPES=['password','key'];
export const WIDGET_TYPES=['text','button','checkbox','switch','slider','input','combo','progress','separator','image','panel','tabs','list','spinner','shape','colorpicker','hotkey','radio','header','table','plot','textarea','number','custom','badge','stat','rating','stepper','breadcrumb','radar','waveform','keyvalue','led','segmentbar','minimap','gauge','treeview','logpanel','crosshair','userrow','chip','timeline','avatar','progressring','toggle','iconbutton','divider','statcard','taginput','password','searchbox','sparkline','statusbar'];
export const BUTTON_VARIANTS=['gradient','outline','ghost','link','filled'];
export const ANIMATION_TYPES=['none','fade','slideUp','slideDown','slideLeft','slideRight','pop','bounce','zoom','pulse'];
export const BG_EFFECTS=['none','particles','stars','snow','bubbles','waves','matrix','aurora','fireflies','grid','shapes','hexagons','meteors','ripples','rings','confetti','hearts','comet','plasma','fireworks','sakura','lightning','vortex','sparks','scanlines','glitch','tunnel','dna'];
export const COLOR_THEMES=['wicked-dark','wicked-light','cyberpunk','vaporwave','neon','midnight','ocean','forest','sunset','synthwave','glassmorphism','neobrutalism','minimal','high-contrast'];
export const ACTION_TYPES=['goto','login','keyLogin','toast','open_url','close','minimize','load','custom'];
export const PRESET_TYPES=['wicked','dark','light','glass','neon','cyber','retro','minimal','gaming','professional'];
export const COMPATIBILITIES={
  'cpp':['dx11','dx12','dx9','opengl3','vulkan'],
  'csharp':['dx11','dx12','opengl3','vulkan'],
  'rust':['dx11','dx12','opengl3','vulkan'],
  'window':['cpp','csharp','rust'],
  'loader':['cpp','csharp','rust'],
  'dx11':['x86','x64'],
  'dx12':['x64'],
  'dx9':['x86','x64'],
  'opengl3':['x86','x64'],
  'vulkan':['x64'],
  'inject':['cpp','csharp','rust'],
  'launch':['cpp','csharp','rust'],
  'attach':['cpp','csharp','rust'],
  'game-trainer':['cpp','csharp'],
  'game-cheat':['cpp','csharp'],
  'game-mod':['cpp','csharp'],
  'game-overlay':['cpp','csharp'],
  'game-menu':['cpp','csharp']
};
export const TOOLCHAINS={
  'cpp-msvc':{'label':'C++ MSVC','language':'cpp','compiler':'cl.exe','linker':'link.exe','arch':['x86','x64','arm64'],'hints':['C:\\Program Files\\Microsoft Visual Studio\\*\\*\\VC\\Tools\\MSVC\\*\\bin\\Hostx64\\x64\\cl.exe']},
  'cpp-mingw':{'label':'C++ MinGW','language':'cpp','compiler':'g++.exe','linker':'g++.exe','arch':['x86','x64'],'hints':['C:\\msys64\\mingw64\\bin\\g++.exe','C:\\mingw64\\bin\\g++.exe']},
  'cpp-clang':{'label':'C++ Clang','language':'cpp','compiler':'clang++.exe','linker':'clang++.exe','arch':['x86','x64'],'hints':['C:\\Program Files\\LLVM\\bin\\clang++.exe']},
  'cpp-zig':{'label':'C++ Zig','language':'cpp','compiler':'zig.exe','linker':'zig.exe','arch':['x86','x64'],'hints':['C:\\zig\\zig.exe']},
  'rust-cargo':{'label':'Rust Cargo','language':'rust','compiler':'rustc.exe','linker':'rustc.exe','arch':['x86','x64'],'hints':['C:\\Users\\*\\.cargo\\bin\\rustc.exe']},
  'rust-zig':{'label':'Rust via Zig','language':'rust','compiler':'zig.exe','linker':'zig.exe','arch':['x86','x64'],'hints':['C:\\zig\\zig.exe']},
  'csharp-dotnet':{'label':'C# .NET 8 SDK','language':'csharp','compiler':'dotnet.exe','linker':'dotnet.exe','arch':['x86','x64','arm64'],'hints':['C:\\Program Files\\dotnet\\dotnet.exe']},
  'csharp-msbuild':{'label':'C# MSBuild','language':'csharp','compiler':'csc.exe','linker':'link.exe','arch':['x86','x64'],'hints':['C:\\Windows\\Microsoft.NET\\*\\csc.exe']},
  'go':{'label':'Go','language':'go','compiler':'go.exe','linker':'go.exe','arch':['x86','x64','arm64'],'hints':['C:\\Go\\bin\\go.exe']},
  'python':{'label':'Python','language':'python','compiler':'python.exe','linker':'python.exe','arch':['x86','x64'],'hints':['C:\\Python*\\python.exe','C:\\Users\\*\\AppData\\Local\\Programs\\Python\\*\\python.exe']},
  'node':{'label':'Node.js','language':'javascript','compiler':'node.exe','linker':'node.exe','arch':['x86','x64'],'hints':['C:\\Program Files\\nodejs\\node.exe','C:\\Users\\*\\AppData\\Roaming\\npm\\node.exe']},
  'java':{'label':'Java JDK','language':'java','compiler':'javac.exe','linker':'java.exe','arch':['x86','x64'],'hints':['C:\\Program Files\\Java\\*\\bin\\javac.exe','C:\\Program Files\\Java\\*\\bin\\java.exe']},
  'nim':{'label':'Nim','language':'nim','compiler':'nim.exe','linker':'nim.exe','arch':['x86','x64'],'hints':['C:\\nim\\bin\\nim.exe','C:\\Program Files\\Nim\\bin\\nim.exe']},
  'crystal':{'label':'Crystal','language':'crystal','compiler':'crystal.exe','linker':'crystal.exe','arch':['x86','x64'],'hints':['C:\\crystal\\bin\\crystal.exe','C:\\Program Files\\Crystal\\bin\\crystal.exe']},
  'zig-cc':{'label':'Zig C Compiler','language':'cpp','compiler':'zig.exe','linker':'zig.exe','arch':['x86','x64','arm64'],'hints':['C:\\zig\\zig.exe','C:\\Program Files\\Zig\\zig.exe']},
  'llvm':{'label':'LLVM Clang','language':'cpp','compiler':'clang.exe','linker':'lld.exe','arch':['x86','x64','arm64'],'hints':['C:\\Program Files\\LLVM\\bin\\clang.exe','C:\\Program Files\\LLVM\\bin\\lld.exe']},
  'go1.21':{'label':'Go 1.21','language':'go','compiler':'go.exe','linker':'go.exe','arch':['x86','x64','arm64'],'hints':['C:\\Go\\bin\\go.exe','C:\\Program Files\\Go\\bin\\go.exe','C:\\Users\\*\\AppData\\Local\\Programs\\Go\\bin\\go.exe']},
  'python3':{'label':'Python 3','language':'python','compiler':'python.exe','linker':'python.exe','arch':['x86','x64'],'hints':['C:\\Python*\\python.exe','C:\\Users\\*\\AppData\\Local\\Programs\\Python\\Python*\\python.exe','C:\\Program Files\\Python*\\python.exe']},
  'node18':{'label':'Node.js 18','language':'javascript','compiler':'node.exe','linker':'node.exe','arch':['x86','x64','arm64'],'hints':['C:\\Program Files\\nodejs\\node.exe','C:\\Program Files\\nodejs\\*\\node.exe','C:\\Users\\*\\AppData\\Roaming\\npm\\node.exe']}
};
export const DEMO_LICENSE_KEY='WICKED-DEMO-KEY';

export function buildFromTemplate({name:y,type:X,language:K,backend:V,template:E,preset:preset='wicked',login:login='password'}){
  const C=createProject({'name':y,'type':X,'language':K,'backend':V});
  applyPreset(C,preset);
  const loaderStyle=X==='loader'?findLoaderStyle(E):null;
  const loginStyle=X==='loader'?findLoginStyle(E):null;
  const trainerPreset=X==='loader'?findTrainerPreset(E):null;
  const licensingPage=X==='loader'?LICENSING_PAGES.find((entry)=>entry.id===E):null;
  if(loaderStyle){applyLoaderStyle(C,loaderStyle,{title:y});}
  else if(E==='login-flow'){buildLoginFlow(C,{title:y});}
  else if(loginStyle){applyLoginStyle(C,loginStyle,{title:y});}
  else if(trainerPreset){applyTrainerPreset(C,trainerPreset,{title:y});}
  else if(licensingPage){buildLicensingFlow(C,{title:y,startPage:licensingPage.page});}
  else{const S=BUILDERS[X+':'+E]||BUILDERS[X+':blank'];S(C);}
  if(login==='key')useLicenseKeyLogin(C);
  return C['window']['title']=y,C['titlebar']['title']=y,C;
}

function useLicenseKeyLogin(y){
  for(const X of y['pages']){
    const K=X['widgets']['find'](S=>S['id']==='inp_user');
    const V=X['widgets']['find'](S=>S['id']==='inp_pass');
    const E=X['widgets']['find'](S=>S['actions']?.['some'](J=>J['type']==='login'));
    if(!K||!V||!E)continue;
    const C=V['y']-K['y'];
    X['widgets']=X['widgets']['filter'](S=>S!==V);
    for(const S of X['widgets'])if(S['y']>V['y'])S['y']-=C;
    Object.assign(K,{'id':'inp_key','text':'License key'});
    Object.assign(K.props,{'icon':'lock','password':true,'maxLength':64});
    E.text='Activate';
    E.actions=E.actions.map(J=>J.type==='login'?{'type':'keyLogin','keyField':'inp_key','keys':DEMO_LICENSE_KEY,'page':J.page,'error':'Invalid license key'}:J);
    for(const J of X.widgets){
      if(J.id==='lbl_hint')J.text='Demo key: '+DEMO_LICENSE_KEY;
      if(J.id==='lbl_signin')J.text='Enter your license key to continue';
      if(J.id==='lbl_sub')J.text='Enter your license key';
      if(J.id==='chk_remember')J.text='Remember key';
    }
  }
}

const BUILDERS={
  'window:opsdeck':function(y){ y.pages=[createPage('ops','Ops Deck')]; y.startPage='ops'; y.background={effect:'grid',count:0,speed:0.5,opacity:0.08,size:1.0,color:'#22D3EE',color2:'#A78BFA'}; y.pages[0].widgets.push(W('panel','ops_hdr',16,14,728,44,'',{rounding:10,bg:'#0B0F14'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_brand',30,24,190,24,'OPS DECK',{fontSize:17,bold:true,color:'#FFFFFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}})); y.pages[0].widgets.push(W('led','ops_live',232,28,110,18,'Streams live',{on:true,blink:true,dotSize:7},{anim:{type:'slideLeft',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('chip','ops_ver',350,28,54,18,'v2.0',{},{anim:{type:'pop',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('searchbox','ops_find',500,26,150,24,'',{placeholder:'Search services...'},{anim:{type:'zoom',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('chip','ops_kbd',660,28,74,18,'CTRL K',{},{anim:{type:'bounce',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('panel','ops_left',16,68,250,396,'',{rounding:12,bg:'#0B0F14'},{anim:{type:'slideRight',delay:0.05,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_lt',30,78,200,14,'SERVICE TREE',{fontSize:9,bold:true,color:'#22D3EE'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('treeview','ops_tree',30,96,222,104,'Engine > Graphics > Shaders;Engine > Audio > Mixer;Network > Relay;Cache',{rowHeight:18,indent:14,guides:true,markerColor:'#22D3EE'},{anim:{type:'slideUp',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_ht',30,208,200,12,'NODE HEALTH',{fontSize:9,bold:true,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('gauge','ops_gcpu',32,226,100,100,'CPU',{value:68,showValue:true,needle:true,thickness:8,fill:'#22D3EE',arc:'#1E293B'},{anim:{type:'pop',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('gauge','ops_gmem',146,226,100,100,'MEM',{value:42,showValue:true,needle:true,thickness:8,fill:'#A78BFA',arc:'#1E293B'},{anim:{type:'pop',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_rt',30,334,200,12,'RUNTIME',{fontSize:9,bold:true,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('keyvalue','ops_kv',30,350,222,64,'Uptime|6h 12m|Queue|04|Region|eu-west-1',{rowHeight:18,padding:4,bg:'#0A0F14'},{anim:{type:'slideUp',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('button','ops_flush',30,422,106,32,'Flush cache',{variant:'outline'},{anim:{type:'slideUp',delay:0.3,duration:0.45}})); y.pages[0].widgets.push(W('button','ops_restart',146,422,106,32,'Restart',{variant:'gradient',bg:'#22D3EE',bg2:'#A78BFA'},{anim:{type:'slideUp',delay:0.35,duration:0.45}})); y.pages[0].widgets.push(W('panel','ops_right',276,68,468,396,'',{rounding:12,bg:'#0B0F14'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_mt',292,78,200,14,'SECTOR MAP',{fontSize:9,bold:true,color:'#A78BFA'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('minimap','ops_map',292,96,196,196,'Sector 7',{markers:8,grid:true,gridSize:24,showPlayer:true,playerAngle:35,cone:true,coneAngle:60,bg:'#0A0F14',markerColor:'#FB923C',playerColor:'#22D3EE'},{anim:{type:'zoom',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('userrow','ops_u1',500,96,230,50,'Nova|Kernel maintainer|Online',{avatarSize:32,bg:'#121722',statusColor:'#34D399'},{anim:{type:'slideRight',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('userrow','ops_u2',500,154,230,50,'Vex|Reverse engineer|Away',{avatarSize:32,bg:'#121722',statusColor:'#FBBF24'},{anim:{type:'slideRight',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('userrow','ops_u3',500,212,230,50,'Atlas|Build bot|Online',{avatarSize:32,bg:'#121722',statusColor:'#34D399'},{anim:{type:'slideRight',delay:0.3,duration:0.45}})); y.pages[0].widgets.push(W('text','ops_ct',292,300,200,14,'CONSOLE',{fontSize:9,bold:true,color:'#22D3EE'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('logpanel','ops_log',292,318,438,104,'INFO|Watchdog online|OK|Relay handshake|DEBUG|Route table rebuilt|WARN|Queue depth 82%',{rowHeight:16,padding:8,bg:'#0A0F14',showTime:true,showLevel:true},{anim:{type:'slideUp',delay:0.35,duration:0.45}})); y.pages[0].widgets.push(W('button','ops_export',292,430,140,30,'Export log',{variant:'outline'},{anim:{type:'fade',delay:0.4,duration:0.45}})); y.pages[0].widgets.push(W('button','ops_clear',442,430,140,30,'Clear',{variant:'ghost'},{anim:{type:'fade',delay:0.45,duration:0.45}})); y.pages[0].widgets.push(W('chip','ops_sync',600,432,130,18,'SYNCED',{},{anim:{type:'pop',delay:0.5,duration:0.45}})); },'window:sighthud':function(y){ y.pages=[createPage('hud','Sight HUD')]; y.startPage='hud'; y.background={effect:'scanlines',count:0,speed:0.5,opacity:0.1,size:1.0,color:'#22D3EE',color2:'#000000'}; y.pages[0].widgets.push(W('minimap','hud_map',16,16,190,190,'Zone A',{markers:6,grid:true,gridSize:20,showPlayer:true,playerAngle:120,cone:true,coneAngle:70,bg:'#0A0F14',markerColor:'#F472B6',playerColor:'#22D3EE'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('crosshair','hud_xh',330,190,100,100,'',{dotSize:3,gap:6,length:12,thickness:2,showDot:true,showLines:true,outline:true,crossColor:'#34D399',outlineColor:'#000000'},{anim:{type:'pop',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('gauge','hud_fps',554,24,130,130,'FPS',{value:87,showValue:true,needle:true,thickness:7,fill:'#34D399',arc:'#1E293B'},{anim:{type:'pop',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('keyvalue','hud_kv',16,214,190,74,'Weapon|Sidearm|Recoil|Off|FOV|1.4',{rowHeight:18,padding:4,bg:'#0A0F14'},{anim:{type:'slideUp',delay:0.05,duration:0.45}})); y.pages[0].widgets.push(W('userrow','hud_user',16,296,250,48,'Player|Level 42|Online',{avatarSize:28,bg:'#121722',statusColor:'#34D399'},{anim:{type:'slideUp',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('button','hud_loadout',16,352,120,34,'Loadout',{variant:'outline'},{anim:{type:'fade',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('button','hud_options',144,352,120,34,'Options',{variant:'ghost'},{anim:{type:'fade',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('statusbar','hud_status',16,398,250,16,'Connected - 42ms',{},{anim:{type:'fade',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('text','hud_mode',16,424,200,14,'SPECTATOR MODE',{fontSize:10,bold:true,color:'#34D399'},{anim:{type:'fade',delay:0.3,duration:0.45}})); y.pages[0].widgets.push(W('logpanel','hud_log',554,164,190,170,'INFO|Hook attached|OK|Session bound|WARN|Target lost',{rowHeight:16,padding:8,bg:'#0A0F14',showTime:true,showLevel:true},{anim:{type:'slideRight',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('segmentbar','hud_seg',554,342,190,16,'',{value:72,segments:14,fill:'#34D399',fill2:'#F472B6',showValue:true},{anim:{type:'slideLeft',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('chip','hud_esp',554,366,80,18,'ESP ON',{},{anim:{type:'pop',delay:0.3,duration:0.45}})); y.pages[0].widgets.push(W('led','hud_track',640,368,104,18,'Tracking',{on:true,blink:true,dotSize:7},{anim:{type:'fade',delay:0.35,duration:0.45}})); },'loader:sentinel':function(y){ y.pages=[createPage('sntl','Sentinel')]; y.startPage='sntl'; y.background={effect:'vortex',count:12,speed:0.4,opacity:0.3,size:1.2,color:'#F472B6',color2:'#22D3EE'}; y.pages[0].widgets.push(W('panel','sntl_card',180,40,400,400,'',{rounding:18,shadow:true,bg:'#0D1320'},{anim:{type:'fade',delay:0,duration:0.45}})); y.pages[0].widgets.push(W('panel','sntl_bar',180,40,400,3,'',{rounding:2,bg:'#F472B6'},{anim:{type:'slideUp',delay:0.05,duration:0.45}})); y.pages[0].widgets.push(W('text','sntl_title',210,70,340,28,'SENTINEL',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0.1,duration:0.45}})); y.pages[0].widgets.push(W('chip','sntl_sec',330,104,100,18,'SECURE BOOT',{},{anim:{type:'pop',delay:0.15,duration:0.45}})); y.pages[0].widgets.push(W('input','sntl_key',210,132,340,28,'',{placeholder:'License key',icon:'key'},{anim:{type:'slideLeft',delay:0.2,duration:0.45}})); y.pages[0].widgets.push(W('button','sntl_unlock',210,172,160,32,'Unlock',{variant:'gradient',bg:'#F472B6',bg2:'#22D3EE'},{anim:{type:'slideUp',delay:0.25,duration:0.45}})); y.pages[0].widgets.push(W('button','sntl_code',390,172,160,32,'Device code',{variant:'outline'},{anim:{type:'slideUp',delay:0.3,duration:0.45}})); y.pages[0].widgets.push(W('led','sntl_wait',296,212,168,18,'Waiting for license',{on:false,blink:true,dotSize:7},{anim:{type:'fade',delay:0.35,duration:0.45}})); y.pages[0].widgets.push(W('logpanel','sntl_log',210,238,340,122,'INFO|Agent online|OK|Key exchange|WARN|Awaiting hardware token',{rowHeight:16,padding:8,bg:'#0A0F14',showTime:true,showLevel:true},{anim:{type:'slideUp',delay:0.4,duration:0.45}})); y.pages[0].widgets.push(W('userrow','sntl_sess',210,370,340,46,'Local session|Device bound|Active',{avatarSize:26,bg:'#121722',statusColor:'#34D399'},{anim:{type:'fade',delay:0.45,duration:0.45}})); },'window:blank':function(y){
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.pages[0].widgets.push(W('text','lbl_title',32,64,400,34,'Hello, Wicked!',{fontSize:26,bold:true,gradient:true},{anim:fadeUp(0.05)}));
    y.pages[0].widgets.push(W('text','lbl_sub',32,102,452,24,'Start building your window — drag widgets from the left panel.',{color:'#6B7280'},{anim:fadeUp(0.12)}));
  },
  'window:sidebar':function(y){
    y.pages=[createPage('sidebar','Sidebar')];
    y.startPage='sidebar';
    y.pages[0].widgets.push(W('panel','pnl_side',20,60,140,300,'',{rounding:8,shadow:true}));
    y.pages[0].widgets.push(W('tabs','tab_sidebar',20,20,120,200,'Dashboard|Settings|Profile|Logs',{vertical:true,variant:'pill'}));
    y.pages[0].widgets.push(W('text','lbl_dashboard',180,40,160,20,'Dashboard',{fontSize:16,bold:true}));
    y.pages[0].widgets.push(W('text','lbl_stats',180,70,160,20,'Users Online: 1,284',{fontSize:14,color:'#6B7280'}));
    y.pages[0].widgets.push(W('button','btn_save_sidebar',180,260,120,32,'Save',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:dashboard':function(y){
    y.pages=[createPage('dashboard','Dashboard')];
    y.startPage='dashboard';
    y.pages[0].widgets.push(W('tabs','tab_dash',20,20,300,30,'Overview|Activity|Settings',{variant:'segment'}));
    y.pages[0].widgets.push(W('panel','pnl_stat',20,60,260,100,'',{rounding:8,bg:'#1C2230',bg2:'#151A25',shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_active',30,75,100,14,'Active Users',{color:'#6B7280'}));
    y.pages[0].widgets.push(W('text','lbl_active_val',30,90,100,24,'1,284',{fontSize:20,bold:true,gradient:true}));
    y.pages[0].widgets.push(W('progress','prg_active',30,120,100,8,'',{value:0.72}));
    y.pages[0].widgets.push(W('button','btn_refresh_dash',180,260,100,32,'Refresh',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:settings':function(y){
    y.pages=[createPage('settings','Settings')];
    y.startPage='settings';
    y.pages[0].widgets.push(W('tabs','tab_settings',20,20,300,30,'General|Appearance|About',{variant:'segment'}));
    y.pages[0].widgets.push(W('panel','pnl_gen',20,60,260,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('text','lbl_gen_title',30,75,100,18,'General',{fontSize:16,bold:true}));
    y.pages[0].widgets.push(W('switch','sw_updates',30,105,60,20,'Auto Updates',{on:true}));
    y.pages[0].widgets.push(W('switch','sw_startup',30,135,60,20,'Launch on Startup',{on:false}));
    y.pages[0].widgets.push(W('slider','sld_vol',30,165,200,28,'Volume',{value:50,max:100}));
    y.pages[0].widgets.push(W('button','btn_save_settings',30,205,100,32,'Save',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:chat':function(y){
    y.pages=[createPage('chat','Chat')];
    y.startPage='chat';
    y.pages[0].widgets.push(W('panel','pnl_chat_area',20,60,260,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('list','lst_msgs',30,75,240,120,'General|Wick: new build|You: nice|Wick: all Pro features open',{itemHeight:26}));
    y.pages[0].widgets.push(W('input','inp_msg',30,205,200,28,'',{placeholder:'Type a message...'}));
    y.pages[0].widgets.push(W('button','btn_send',240,205,60,28,'Send',{variant:'gradient'}));
  },
  'window:login':function(y){
    y.pages=[createPage('login','Sign in')];
    y.startPage='login';
    y.pages[0].widgets.push(W('panel','pnl_login',120,60,160,220,'',{rounding:12,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_login_title',140,80,120,24,'Sign in',{fontSize:18,bold:true,gradient:true}));
    y.pages[0].widgets.push(W('input','inp_login_user',140,110,120,26,'',{placeholder:'Email'}));
    y.pages[0].widgets.push(W('password','inp_login_pass',140,145,120,26,'',{placeholder:'Password'}));
    y.pages[0].widgets.push(W('checkbox','chk_login_remember',140,180,60,20,'Remember me',{checked:true}));
    y.pages[0].widgets.push(W('button','btn_login_submit',140,210,120,32,'Sign in',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:commandpalette':function(y){
    y.pages=[createPage('cmd','Command Palette')];
    y.startPage='cmd';
    y.pages[0].widgets.push(W('text','lbl_cmd_title',30,40,200,24,'Command Palette',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('searchbox','sb_cmd',30,75,240,28,'',{placeholder:'Search commands...'}));
    y.pages[0].widgets.push(W('tabs','tab_cmd_scope',30,110,240,28,'All|Actions|Settings|Themes',{variant:'pill'}));
    y.pages[0].widgets.push(W('list','lst_cmd_results',30,145,240,100,'Open settings|Export project|Switch theme|Import pack',{itemHeight:24}));
    y.pages[0].widgets.push(W('statusbar','sb_cmd_status',30,250,240,20,'4 commands - offline',{}));
  },
  'window:releasenotes':function(y){
    y.pages=[createPage('notes','Release Notes')];
    y.startPage='notes';
    y.pages[0].widgets.push(W('text','lbl_notes_title',30,40,200,24,'What is new',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('timeline','tl_notes',30,75,240,100,'v2.11.0|v2.10.0|v2.9.2',{}));
    y.pages[0].widgets.push(W('chip','chip_offline',30,185,80,24,'Offline',{}));
    y.pages[0].widgets.push(W('chip','chip_mit',120,185,80,24,'MIT sources',{}));
    y.pages[0].widgets.push(W('button','btn_notes_close',180,185,80,28,'Close',{variant:'outline'}));
  },
  'window:about':function(y){
    y.pages=[createPage('about','About')];
    y.startPage='about';
    y.pages[0].widgets.push(W('panel','pnl_about',120,60,160,220,'',{rounding:12,shadow:true}));
    y.pages[0].widgets.push(W('avatar','ava_app',150,80,38,38,'WK',{shape:'circle',accent:'#00E0B8'}));
    y.pages[0].widgets.push(W('text','lbl_app',140,85,100,18,'Wicked-Builder',{fontSize:16,bold:true}));
    y.pages[0].widgets.push(W('text','lbl_version',140,105,100,14,'Version 2.11.0',{fontSize:12,color:'#6B7280'}));
    y.pages[0].widgets.push(W('text','lbl_about_sub',140,125,100,14,'Local full-access build.',{fontSize:10,color:'#6B7280'}));
    y.pages[0].widgets.push(W('button','btn_about_close',140,205,100,32,'Close',{variant:'outline'}));
  },
  'window:profile':function(y){
    y.pages=[createPage('profile','Profile')];
    y.startPage='profile';
    y.pages[0].widgets.push(W('avatar','ava_profile',120,60,60,60,'AB',{shape:'circle'}));
    y.pages[0].widgets.push(W('text','lbl_profile_name',190,75,80,18,'Wicked User',{fontSize:16,bold:true}));
    y.pages[0].widgets.push(W('text','lbl_profile_sub',190,95,80,14,'Local designer',{fontSize:12,color:'#6B7280'}));
    y.pages[0].widgets.push(W('toggle','tgl_updates',120,105,60,20,'Auto updates',{checked:true,on:'On',off:'Off'}));
    y.pages[0].widgets.push(W('switch','sw_startup_profile',120,135,60,20,'Launch on startup',{on:false}));
    y.pages[0].widgets.push(W('slider','sld_vol_profile',120,165,200,28,'Volume',{value:50,max:100}));
    y.pages[0].widgets.push(W('button','btn_save_profile',120,205,100,32,'Save',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:calendar':function(y){
    y.pages=[createPage('calendar','Calendar')];
    y.startPage='calendar';
    y.pages[0].widgets.push(W('text','lbl_cal_title',30,40,200,24,'Calendar',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('panel','pnl_cal',30,75,240,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('button','btn_cal_today',30,285,60,28,'Today',{variant:'ghost'}));
  },
    'window:filebrowser':function(y){
    y.pages=[createPage('fbrw','File Browser')];
    y.startPage='fbrw';
    y.background={effect:'waves',count:40,opacity:0.27};
    y.pages[0].widgets.push(W('text','fbrw_title',110,22,180,24,'File Browser',{fontSize:18,bold:true,color:'#FF6B35',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','fbrw_side',20,56,130,234,'',{rounding:8,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','fbrw_items',28,64,114,200,'.. (up)|projects/|dist/|assets/|notes.txt',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','fbrw_find',160,56,120,26,'',{placeholder:'Search...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','fbrw_c1',160,92,58,22,'4 items',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','fbrw_c2',224,92,56,22,'Sort A-Z',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','fbrw_detail',160,124,120,60,'C:\Users\Wick\projects - double-click to open, right-click for menu.',{fontSize:10,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fbrw_hk',160,192,120,22,'Rename: F2',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','fbrw_use',160,224,120,28,'Open',{variant:'gradient',bg:'#FF6B35',bg2:'#CDDC39'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','fbrw_back',160,258,120,24,'Up One Level',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fbrw_xtra',120,292,140,18,'Quick Toggle: G',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'window:terminal':function(y){
    y.pages=[createPage('terminal','Terminal')];
    y.startPage='terminal';
    y.pages[0].widgets.push(W('panel','pnl_term',20,60,260,200,'',{rounding:8,bg:'#0A0A0A'}));
    y.pages[0].widgets.push(W('text','lbl_term_prompt',30,75,60,14,'C:\\>',{color:'#00FF00'}));
    y.pages[0].widgets.push(W('input','inp_term',90,75,170,24,'',{placeholder:'Type command...'}));
    y.pages[0].widgets.push(W('button','btn_term_run',260,75,20,24,'>',{variant:'ghost'}));
  },
  'window:codeeditor':function(y){
    y.pages=[createPage('code','Code Editor')];
    y.startPage='code';
    y.pages[0].widgets.push(W('panel','pnl_code',20,60,260,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('tabs','tab_code_lang',30,75,240,28,'C++|Rust|C#',{variant:'pill'}));
    y.pages[0].widgets.push(W('input','inp_code',30,110,240,28,'',{placeholder:'#include <iostream>'}));
    y.pages[0].widgets.push(W('button','btn_code_run',30,145,60,28,'Run',{variant:'gradient',bg:'#00E0B8'}));
  },
  'window:imageviewer':function(y){
    y.pages=[createPage('img','Image Viewer')];
    y.startPage='img';
    y.pages[0].widgets.push(W('panel','pnl_img',120,60,160,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('avatar','ava_img',150,80,40,40,'IMG',{shape:'circle'}));
    y.pages[0].widgets.push(W('text','lbl_img_name',140,90,100,14,'image.png',{fontSize:12,color:'#6B7280'}));
    y.pages[0].widgets.push(W('button','btn_img_open',140,110,100,32,'Open Image',{variant:'outline'}));
  },
  'window:mediaplayer':function(y){
    y.pages=[createPage('media','Media Player')];
    y.startPage='media';
    y.pages[0].widgets.push(W('panel','pnl_media',20,60,260,200,'',{rounding:8}));
    y.pages[0].widgets.push(W('text','lbl_media_title',30,75,200,14,'No media loaded',{fontSize:12,color:'#6B7280'}));
    y.pages[0].widgets.push(W('progress','prg_media',30,95,240,8,'',{value:0}));
    y.pages[0].widgets.push(W('button','btn_media_play',120,120,60,28,'Play',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('button','btn_media_pause',190,120,60,28,'Pause',{variant:'ghost'}));
  },
    'window:taskmanager':function(y){
    y.pages=[createPage('tskm','Task Manager')];
    y.startPage='tskm';
    y.background={effect:'plasma',count:47,opacity:0.30};
    y.pages[0].widgets.push(W('text','tskm_title',110,22,180,24,'Task Manager',{fontSize:18,bold:true,color:'#00BCD4',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','tskm_k1',20,60,80,34,'CPU 34%',{fontSize:22,bold:true,color:'#00BCD4'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','tskm_k2',110,60,80,34,'RAM 61%',{fontSize:22,bold:true,color:'#00FFFF'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','tskm_k3',200,60,80,34,'GPU 22%',{fontSize:22,bold:true,color:'#00BCD4'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','tskm_p1',20,100,80,8,'',{value:0.34},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','tskm_p2',110,100,80,8,'',{value:0.61},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','tskm_p3',200,100,80,8,'',{value:0.22},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','tskm_ring',170,130,60,60,'Processes 148',{value:70,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','tskm_log',20,132,140,120,'wicked.exe 12%|discord.exe 8%|game.exe 41%',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','tskm_go',20,266,126,30,'End Task',{variant:'gradient',bg:'#00BCD4',bg2:'#00FFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','tskm_bar',154,272,126,18,'uptime 2d 4h - 148 processes',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','tskm_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','tskm_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','tskm_xtra_2',20,316,90,18,'Quick: G',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
  },
      'window:notifications':function(y){
    y.pages=[createPage('notificati','Notification Center')];
    y.startPage='notificati';
    y.background={effect:'bubbles',count:24,speed:0.5,opacity:0.16,size:1.2,color:'#4FC3F7',color2:'#8B5CF6'};
    y.pages[0].widgets.push(W('panel','notificati_hdr',16,14,728,44,'',{rounding:10,bg:'#0C1018'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','notificati_title',30,24,200,22,'Notifications',{fontSize:15,bold:true,color:'#FFFFFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','notificati_new',244,24,70,20,'3 NEW',{variant:'solid',color:'#FFFFFF',bg:'#4FC3F7'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','notificati_app',322,24,60,20,'1 app',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('button','notificati_settings',646,22,86,26,'Settings',{variant:'ghost',bg:'#A8A8A8'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','notificati_feed',16,70,460,360,'',{rounding:12,bg:'#0C1018'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','notificati_filter',28,84,436,26,'',{placeholder:'Filter notifications...'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('list','notificati_rows',28,120,436,296,'Wick Bot: build 2.11 ready to install|System: update downloaded (82 MB)|License: pro valid until never|Social: 2 mentions in #general|Warning: disk space at 80%|Info: theme Neon applied|Success: export finished in 3.2s',{itemHeight:40},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','notificati_prefs',486,70,258,360,'',{rounding:12,bg:'#0C1018'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','notificati_pt',500,82,230,14,'PREFERENCES',{fontSize:9,bold:true,color:'#4FC3F7'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','notificati_dnd',500,104,230,18,'Do not disturb',{checked:false,on:'On',off:'Off'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','notificati_sounds',500,130,230,18,'Play sounds',{on:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','notificati_preview',500,156,230,18,'Show previews',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','notificati_f1',500,184,70,20,'App',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','notificati_f2',576,184,70,20,'System',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','notificati_f3',652,184,70,20,'Social',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','notificati_quiet',500,214,230,18,'Quiet hours 23:00 - 07:00',{value:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','notificati_dndring',590,242,64,64,'OFF',{value:0,max:100,thickness:5},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','notificati_ringlbl',500,264,84,14,'dnd timer',{fontSize:10,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','notificati_markall',500,336,230,30,'Mark all as read',{variant:'gradient',bg:'#4FC3F7',bg2:'#8B5CF6'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('button','notificati_clear',500,374,230,26,'Clear list',{variant:'outline',bg:'#A8A8A8'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('led','notificati_svc',500,404,230,18,'Alert service online',{on:true,blink:false,dotSize:7},{anim:{type:'fade',delay:0.30,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','notificati_bar',16,444,728,20,'notification center - 7 items - quiet hours on',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
  },
  'window:search':function(y){
    y.pages=[createPage('search','Search')];
    y.startPage='search';
    y.pages[0].widgets.push(W('input','inp_search',30,75,240,28,'',{placeholder:'Search everything...',icon:'search'}));
    y.pages[0].widgets.push(W('list','lst_search_results',30,115,240,120,'File: main.cpp|File: ui.cpp|File: settings.json|File: theme.css',{itemHeight:24}));
    y.pages[0].widgets.push(W('button','btn_search_clear',30,245,60,28,'Clear',{variant:'ghost'}));
  },

  'loader:blank':function(y){
    y.pages=[createPage('login','Login'),createPage('main','Main')];
    y.startPage='login';
    y.pages[0].widgets.push(W('text','lbl_title',32,64,400,34,'Sign in',{fontSize:26,bold:true}));
    y.pages[0].widgets.push(W('button','btn_continue',32,120,160,40,'Continue',{variant:'gradient',bg:'#00E0B8'},{actions:[{type:'goto',page:'main'}]}));
    y.pages[1].widgets.push(W('text','lbl_main',32,64,400,34,'Main page',{fontSize:26,bold:true}));
  },
  'loader:splash':function(y){
    y.pages=[createPage('splash','Splash')];
    y.startPage='splash';
    y.background={effect:'particles',count:50,opacity:0.5};
    y.pages[0].widgets.push(W('spinner','spn_logo',150,80,40,40,'',{variant:'ring',color:'#00E0B8',color2:'#8B5CF6'},{anim:{type:'fade',delay:0,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_brand',100,130,200,28,'WICKED',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0.1,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_tagline',100,160,200,16,'Crafting your experience',{fontSize:12,color:'#6B7280',align:'center'},{anim:{type:'fade',delay:0.15,duration:0.5}}));
    y.pages[0].widgets.push(W('progress','prg_load',110,200,180,8,'',{value:1,gradient:true,fill:'#00E0B8',fill2:'#8B5CF6',showText:true},{anim:{type:'fade',delay:0.2,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_status',100,215,200,12,'Loading...',{fontSize:10,color:'#6B7280',align:'center'}));
  },
  'loader:branded':function(y){
    y.pages=[createPage('loading','Loading')];
    y.startPage='loading';
    y.background={effect:'comet',opacity:0.45,count:30};
    y.pages[0].widgets.push(W('avatar','ava_brand',150,48,38,38,'WK',{shape:'circle',accent:'#00E0B8'},{anim:{type:'fade',delay:0.05,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_brand_title',70,90,260,28,'WICKED',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0.1,duration:0.5}}));
    y.pages[0].widgets.push(W('progress','prg_brand',80,130,240,8,'',{value:104,fill:'#00E0B8',fill2:'#8B5CF6',gradient:true,showText:true},{anim:{type:'fade',delay:0.15,duration:0.5}}));
    y.pages[0].widgets.push(W('progressring','pring_brand',50,160,40,40,'68%',{value:104,max:100,thickness:5},{anim:{type:'fade',delay:0.18,duration:0.5}}));
    y.pages[0].widgets.push(W('spinner','spn_brand',170,150,28,28,'',{variant:'ring',color:'#00E0B8',color2:'#8B5CF6'},{anim:{type:'fade',delay:0.2,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_status',70,190,260,14,'Preparing your workspace...',{fontSize:10,color:'#6B7280',align:'center'},{anim:{type:'fade',delay:0.25,duration:0.5}}));
  },
    'loader:glass':function(y){
    y.pages=[createPage('glass','Glass Loader')];
    y.startPage='glass';
    y.background={effect:'aurora',count:8,speed:0.5,opacity:0.35,size:1.6,color:'#00D2FF',color2:'#8B5CF6'};
    y.pages[0].widgets.push(W('panel','glass_card',180,60,300,356,'',{rounding:18,shadow:true,bg:'#0D1320'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','glass_cardbar',180,60,300,3,'',{rounding:2,bg:'#00E0B8'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','glass_title',210,88,240,30,'GLASS',{fontSize:24,bold:true,gradient:true,align:'center'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','glass_sub',210,122,240,14,'the frosted login experience',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('input','glass_email',210,150,240,32,'',{placeholder:'you@wicked.local',icon:'mail'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('password','glass_pass',210,192,240,32,'',{placeholder:'Password'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','glass_remember',210,238,240,18,'Keep me signed in',{checked:true,on:'On',off:'Off'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','glass_signin',210,266,240,40,'SIGN IN',{variant:'gradient',bg:'#00E0B8',bg2:'#8B5CF6',fontSize:13,bold:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','glass_register',210,314,240,28,'Create an account',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','glass_tint',210,352,240,26,'[object Object]',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','glass_ver',416,74,56,18,'v2.11',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','glass_why',500,60,244,356,'',{rounding:14,shadow:true,bg:'#0C1018'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','glass_whytitle',516,76,212,16,'WHY GLASS',{fontSize:12,bold:true,color:'#00E0B8'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','glass_f1',516,100,120,20,'Blur 18px',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','glass_f2',516,126,120,20,'Saturate 160%',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','glass_f3',516,152,120,20,'Frost tint',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('list','glass_perks',516,184,212,140,'One-click theming|Offline by default|Pro pre-unlocked|Export in 3 languages',{itemHeight:28},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','glass_blur',540,336,68,68,'84%',{value:84,max:100,thickness:6},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','glass_blurlbl',620,358,110,16,'frost quality',{fontSize:10,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','glass_forgot',210,384,240,22,'Forgot password?',{variant:'link',bg:'#00E0B8'},{anim:{type:'fade',delay:0.34,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','glass_bar',16,444,728,20,'glass loader - frosted - offline',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:cyberpunk':function(y){
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'grid',opacity:0.25};
    y.pages[0].widgets.push(W('panel','pnl_frame',40,40,320,220,'',{rounding:8,borderSize:1,borderColor:'#00E0B8',shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',60,60,200,24,'CYBERPUNK',{fontSize:16,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('progress','prg_load',60,100,200,6,'',{value:0,fill:'#00E0B8',showText:false},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_status',60,110,200,12,'Initializing neural link...',{fontSize:10,color:'#6B7280',align:'center'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:vaporwave':function(y){
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'stars',count:100,opacity:0.7};
    y.pages[0].widgets.push(W('text','lbl_title',80,80,240,32,'a e s t h e t i c',{fontSize:14,bold:true,color:'#8B5CF6',align:'center',letterSpacing:4},{anim:{type:'fade',delay:0.05,duration:0.6}}));
    y.pages[0].widgets.push(W('progress','prg_load',70,140,260,6,'',{value:0,fill:'#FF00FF',fill2:'#00FFFF',gradient:true},{anim:{type:'fade',delay:0.1,duration:0.6}}));
    y.pages[0].widgets.push(W('text','lbl_status',80,155,240,12,'loading in the vapor zone',{fontSize:10,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0.15,duration:0.6}}));
  },
    'loader:darkmode':function(y){
    y.pages=[createPage('dkmd','Dark Mode Switch')];
    y.startPage='dkmd';
    y.background={effect:'tunnel',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','dkmd_title',110,22,180,24,'Dark Mode Switch',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('avatar','dkmd_ava',180,56,44,44,'DK',{shape:'circle',accent:'#7C4DFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','dkmd_b1',150,108,50,20,'NIGHT',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','dkmd_b2',206,108,50,20,'AMOLED',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','dkmd_t1',30,60,170,20,'True black',{checked:true,on:'On',off:'Off'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','dkmd_t2',30,90,170,20,'Dim accents',{checked:false,on:'On',off:'Off'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','dkmd_xp',30,124,260,10,'',{value:0.2},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('text','dkmd_xpLbl',30,140,260,14,'Intensity',{fontSize:10,color:'#8B93A7'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','dkmd_feed',30,162,260,80,'Accent: #7C4DFF|Wallpaper: nebula|Widgets: dimmed',{itemHeight:20},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','dkmd_save',30,252,260,30,'Lights Out',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:lightmode':function(y){
    y.pages=[createPage('ltmd','Light Mode Switch')];
    y.startPage='ltmd';
    y.background={effect:'lightning',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','ltmd_title',110,22,180,24,'Light Mode Switch',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('avatar','ltmd_ava',180,56,44,44,'LT',{shape:'circle',accent:'#8BC34A'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ltmd_b1',150,108,50,20,'DAY',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ltmd_b2',206,108,50,20,'LCD',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','ltmd_t1',30,60,170,20,'Paper white',{checked:true,on:'On',off:'Off'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','ltmd_t2',30,90,170,20,'Bold text',{checked:false,on:'On',off:'Off'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','ltmd_xp',30,124,260,10,'',{value:0.85},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('text','ltmd_xpLbl',30,140,260,14,'Intensity',{fontSize:10,color:'#8B93A7'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','ltmd_feed',30,162,260,80,'Accent: #FF6B35|Wallpaper: dawn|Widgets: crisp',{itemHeight:20},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','ltmd_save',30,252,260,30,'Sunrise',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ltmd_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:gaming':function(y){
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'matrix',count:20,opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_game',100,60,200,220,'',{rounding:14,shadow:true,shadowSize:20},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',110,80,180,24,'GAMING',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('combo','cmb_game',110,120,180,28,'Select Game|Call of Duty|Fortnite|Apex Legends|Valorant',{},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_launch',110,165,180,34,'Launch',{variant:'gradient',bg:'#00E0B8',bg2:'#8B5CF6'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
    'loader:streaming':function(y){
    y.pages=[createPage('streaming','Streaming Launcher')];
    y.startPage='streaming';
    y.background={effect:'waves',count:5,speed:0.5,opacity:0.22,size:1.4,color:'#9146FF',color2:'#FF6BAA'};
    y.pages[0].widgets.push(W('panel','streaming_hdr',16,14,728,44,'',{rounding:10,bg:'#14101E'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','streaming_brand',28,24,150,22,'STREAM DECK',{fontSize:15,bold:true,color:'#FFFFFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','streaming_live',600,24,60,22,'LIVE',{variant:'solid',color:'#FFFFFF',bg:'#FF3B5C'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','streaming_viewers',668,24,64,22,'1.2K',{dot:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','streaming_rail',16,70,190,364,'',{rounding:12,bg:'#100D18'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('avatar','streaming_ava',34,86,48,48,'ST',{shape:'circle',accent:'#9146FF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','streaming_user',34,142,160,16,'streamer_one',{fontSize:12,bold:true,color:'#FFFFFF'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('input','streaming_key',30,168,162,26,'',{placeholder:'Stream key...'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('password','streaming_rtmp',30,202,162,26,'',{placeholder:'RTMP URL'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','streaming_chatov',30,238,162,18,'Chat overlay',{checked:true,on:'On',off:'Off'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','streaming_stathk',30,262,162,22,'Start: F9',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','streaming_mic',30,292,162,28,'Mic gain',{min:0,max:100,value:72},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('button','streaming_golive',30,330,162,40,'GO LIVE',{variant:'gradient',bg:'#9146FF',bg2:'#FF6BAA',bold:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','streaming_mid',216,70,300,364,'',{rounding:12,bg:'#100D18'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','streaming_platform',232,86,268,26,'Platform|Twitch|YouTube|Kick|Facebook',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','streaming_streamslbl',232,122,200,14,'SCENES',{fontSize:9,bold:true,color:'#FF6BAA'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('list','streaming_streams',232,138,268,116,'Valorant ranked - live|Just chatting|MOD review|Archive VOD',{itemHeight:26},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','streaming_bitrate',232,264,268,28,'Bitrate (kbps)',{min:1000,max:12000,value:6000},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','streaming_delay',232,300,268,26,'Delay (s)',{min:0,max:30,value:5},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','streaming_buffer',232,334,268,8,'',{value:0.42,fill:'#FF6BAA'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('button','streaming_end',232,350,268,28,'End Stream',{variant:'outline',bg:'#FF3B5C'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','streaming_stats',526,70,218,364,'',{rounding:12,bg:'#100D18'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','streaming_v1',540,84,190,56,'',{label:'Viewers',value:'1,284',delta:'+12%',trend:'up'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','streaming_v2',540,148,190,56,'',{label:'Followers',value:'8,921',delta:'+301',trend:'up'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','streaming_v3',540,212,190,56,'',{label:'Uptime',value:'02:14',trend:'flat'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('list','streaming_chat',540,278,190,112,'modbot: welcome!|viewer_9: POG|nina: hi all|modbot: raid incoming',{itemHeight:24},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','streaming_mod',540,398,84,20,'Mod on',{color:'#35D07F'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('waveform','streaming_wave',232,384,268,44,'',{bars:28,gap:2,color:'#9146FF',color2:'#FF6BAA',bg:'#0A0F14',rounding:10},{anim:{type:'fade',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','streaming_bar',16,444,728,20,'stream deck - rtmp ready - 6000 kbps',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
  'loader:software-updater':function(y){
    y.pages=[createPage('update','Update')];
    y.startPage='update';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('progressring','prg_ring',150,60,50,50,'',{value:72,variant:'ring'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',110,130,180,20,'Updating Wicked-Builder',{fontSize:14,bold:true,align:'center'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('progress','prg_bar',90,160,220,10,'',{value:72,gradient:true,fill:'#00E0B8'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_status',110,180,180,12,'Reading local UI kit data...',{fontSize:10,color:'#6B7280',align:'center'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:license-key':function(y){
    y.pages=[createPage('activate','Activate')];
    y.startPage='activate';
    y.background={effect:'rings',opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_activate',100,60,200,220,'',{rounding:14,shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',110,80,180,24,'License Key',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('input','inp_key',110,120,180,32,'WICKED-XXXX-XXXX-XXXX',{icon:'lock'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_activate',110,168,180,34,'Activate',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:hardware-id':function(y){
    y.pages=[createPage('hwid','HWID')];
    y.startPage='hwid';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Hardware ID',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('badge','badge_hwid',100,100,200,36,'HWID-NOT-READ-YET',{},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_read',100,150,200,34,'Read HWID',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_spoof',100,200,200,34,'Spoof HWID',{variant:'outline'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:spoofer':function(y){
    y.pages=[createPage('spoof','Spoofer')];
    y.startPage='spoof';
    y.background={effect:'matrix',count:15,opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',90,60,220,24,'HWID Spoofer',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('panel','pnl_hwids',90,100,220,100,'',{rounding:12,shadow:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_spoof',90,215,220,34,'SPOOF ALL',{variant:'gradient',bg:'#00E0B8',bg2:'#8B5CF6'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_clean',90,260,220,30,'CLEAN',{variant:'outline'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:driver-loader':function(y){
    y.pages=[createPage('driver','Driver')];
    y.startPage='driver';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Driver Loader',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('combo','cmb_driver',100,100,200,32,'Select Driver|Kernel Driver|Anti-Cheat Bypass|Signature Enforcement',{},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_load',100,148,200,34,'Load Driver',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_status',100,195,200,12,'Driver not loaded',{fontSize:10,color:'#6B7280',align:'center'}));
  },
    'loader:external-menu':function(y){
    y.pages=[createPage('externalme','External Overlay Menu')];
    y.startPage='externalme';
    y.background={effect:'scanlines',count:0,speed:0.5,opacity:0.16,size:1.0,color:'#00E0B8',color2:'#0E7490'};
    y.pages[0].widgets.push(W('tabs','externalme_tabs',16,14,728,30,'Aimbot|Visuals|Misc|Settings|Config',{variant:'segment'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','externalme_c1',16,56,236,352,'',{rounding:12,bg:'#0C1018'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','externalme_c1t',28,66,200,16,'AIMBOT',{fontSize:10,bold:true,color:'#00E0B8'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_a1',28,92,210,18,'Enable aimbot',{value:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_a2',28,118,210,18,'Silent aim',{value:false},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_a3',28,144,210,18,'Auto wall',{value:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_a4',28,170,210,18,'Ignore downed',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','externalme_fov',28,198,212,28,'FOV',{min:1,max:180,value:35},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','externalme_smooth',28,234,212,28,'Smoothing',{min:1,max:20,value:6},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','externalme_tcol',28,270,212,26,'[object Object]',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','externalme_apply',28,306,212,30,'Apply aim config',{variant:'gradient',bg:'#00E0B8',bg2:'#0E7490'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','externalme_presets',28,348,212,20,'preset: legit-master',{dot:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','externalme_c2',258,56,236,352,'',{rounding:12,bg:'#0C1018'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','externalme_c2t',270,66,200,16,'VISUALS',{fontSize:10,bold:true,color:'#00E0B8'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_b1',270,92,210,18,'Glow ESP',{value:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_b2',270,118,210,18,'Snap lines',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','externalme_b3',270,144,210,18,'Show distance',{value:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','externalme_vcol1',270,172,212,26,'[object Object]',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','externalme_vcol2',270,206,212,26,'[object Object]',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','externalme_vop',270,242,212,28,'Opacity',{min:10,max:100,value:80},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','externalme_targets',270,280,212,100,'Enemy_A 42m|Enemy_B 91m|Ally_1 12m',{itemHeight:28},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','externalme_c3',500,56,244,352,'',{rounding:12,bg:'#0C1018'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('radar','externalme_radar',512,300,216,72,'',{blips:6,rings:3,sweep:true,color:'#00E0B8',blipColor:'#FF3B5C',bg:'#0A0F14',rounding:10},{anim:{type:'fade',delay:0.30,duration:0.45}}));
    y.pages[0].widgets.push(W('text','externalme_c3t',512,66,200,16,'MISC',{fontSize:10,bold:true,color:'#00E0B8'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','externalme_m1',512,92,216,18,'Watermark',{checked:true,on:'On',off:'Off'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','externalme_m2',512,118,216,18,'Stream proof',{checked:false,on:'On',off:'Off'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','externalme_m3',512,144,216,18,'Panic key armed',{on:false},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','externalme_cfg',512,174,216,26,'Config|Legit|Rage|Radar|Backup',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','externalme_k1',512,210,216,22,'Menu: Insert',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','externalme_k2',512,240,216,22,'Panic: END',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('button','externalme_unload',512,274,216,28,'Unload overlay',{variant:'outline',bg:'#FF3B5C'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','externalme_note',512,378,216,22,'Tweak, then Apply per column.',{fontSize:8,color:'#8B93A7'},{anim:{type:'fade',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','externalme_seg',28,412,300,14,'',{value:74,segments:20,fill:'#00E0B8',fill2:'#FFD700',showValue:true},{anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('button','externalme_docs',512,410,216,22,'Open docs',{variant:'link',bg:'#00E0B8'},{anim:{type:'fade',delay:0.38,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','externalme_bar',16,444,728,20,'external overlay - topmost - undetected profile',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
  },
  'loader:internal-loader':function(y){
    y.pages=[createPage('inject','Inject')];
    y.startPage='inject';
    y.background={effect:'plasma',opacity:0.22};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Internal Loader',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('input','inp_dll',100,100,200,32,'dll_name.dll',{icon:'file'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('input','inp_proc',100,140,200,32,'Process Name',{icon:'user'},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_inject',100,188,200,34,'Inject',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
  },
  'loader:game-esp':function(y){
    y.pages=[createPage('esp','ESP')];
    y.startPage='esp';
    y.background={effect:'matrix',count:15,opacity:0.2};
    y.pages[0].widgets.push(W('tabs','tab_esp',50,40,300,30,'Box|Skeleton|Distance|Health',{variant:'pill'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_box',60,85,120,20,'Box ESP',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_skeleton',60,110,120,20,'Skeleton',{on:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_name',60,135,120,20,'Names',{on:true},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','clr_box',190,85,120,32,{value:'#00E0B8'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_dist',60,160,280,32,'Max Distance',{min:50,max:1000,value:300},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_esp',60,205,280,34,'Apply ESP',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.18,duration:0.4}})); y.pages[0].widgets.push(W('panel','esp_preview',390,40,330,400,'',{rounding:12,bg:'#0A0F14'},{anim:{type:'fade',delay:0.05,duration:0.4}})); y.pages[0].widgets.push(W('text','esp_pt',406,52,200,14,'ESP PREVIEW',{fontSize:9,bold:true,color:'#00E0B8'},{anim:{type:'slideUp',delay:0.08,duration:0.4}})); y.pages[0].widgets.push(W('minimap','esp_map',406,74,150,150,'Zone A',{markers:5,grid:true,gridSize:20,showPlayer:true,playerAngle:25,cone:true,coneAngle:60,bg:'#0A0F14',markerColor:'#FF3B5C',playerColor:'#00E0B8'},{anim:{type:'zoom',delay:0.1,duration:0.4}})); y.pages[0].widgets.push(W('gauge','esp_fps',570,74,130,130,'FPS',{value:92,showValue:true,needle:true,thickness:7,fill:'#00E0B8',arc:'#1E293B'},{anim:{type:'pop',delay:0.13,duration:0.4}})); y.pages[0].widgets.push(W('crosshair','esp_xh',480,240,140,140,'',{dotSize:3,gap:7,length:14,thickness:2,showDot:true,showLines:true,outline:true,crossColor:'#00E0B8',outlineColor:'#000000'},{anim:{type:'pop',delay:0.16,duration:0.4}})); y.pages[0].widgets.push(W('userrow','esp_row',406,392,298,40,'Enemy_A|34m - locked|Online',{avatarSize:24,bg:'#121722',statusColor:'#22C55E'},{anim:{type:'slideUp',delay:0.19,duration:0.4}})); y.pages[0].widgets.push(W('logpanel','esp_log',50,255,300,140,'INFO|Overlay attached|OK|Entity list ready|WARN|3 targets occluded',{rowHeight:16,padding:8,bg:'#0A0F14',showTime:true,showLevel:true},{anim:{type:'slideUp',delay:0.12,duration:0.4}})); y.pages[0].widgets.push(W('chip','esp_chip',60,405,90,20,'ESP v4',{},{anim:{type:'pop',delay:0.15,duration:0.4}}));
  },
    'loader:game-aimbot':function(y){
    y.pages=[createPage('gameaimbot','Aimbot Suite')];
    y.startPage='gameaimbot';
    y.background={effect:'sparks',count:26,speed:0.5,opacity:0.2,size:1.2,color:'#FF6B35',color2:'#FFD700'};
    y.pages[0].widgets.push(W('panel','gameaimbot_hdr',16,14,728,42,'',{rounding:10,bg:'#120E08'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameaimbot_title',30,24,220,22,'AIMBOT SUITE',{fontSize:15,bold:true,color:'#FFD700'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','gameaimbot_ver',620,24,56,20,'v2.11',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gameaimbot_hitchip',684,24,52,20,'68%',{dot:true,color:'#FFD700'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameaimbot_left',16,66,230,300,'',{rounding:12,bg:'#100C06'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameaimbot_lt',28,76,200,14,'CORE',{fontSize:9,bold:true,color:'#FFD700'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','gameaimbot_en',28,98,204,18,'Aimbot enabled',{checked:true,on:'On',off:'Off'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','gameaimbot_pred',28,124,204,18,'Prediction',{checked:false,on:'On',off:'Off'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','gameaimbot_auto',28,150,204,18,'Auto fire',{on:true},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameaimbot_vis',28,178,204,18,'Visible check only',{value:true},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameaimbot_rico',28,204,204,18,'Skip ricochet angles',{value:false},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameaimbot_priority',28,232,204,28,'Head priority',{min:0,max:100,value:75},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('radar','gameaimbot_radar',28,262,204,100,'',{blips:5,rings:3,sweep:true,color:'#FFD700',blipColor:'#FF3B5C',bg:'#0A0F14',rounding:12},{anim:{type:'fade',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameaimbot_mid',252,66,240,300,'',{rounding:12,bg:'#100C06'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameaimbot_mt',266,76,200,14,'TUNING',{fontSize:9,bold:true,color:'#FFD700'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameaimbot_fov',266,98,212,28,'FOV',{min:1,max:180,value:35},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameaimbot_smooth',266,136,212,28,'Smoothing',{min:1,max:20,value:6},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameaimbot_dist',266,174,212,28,'Max distance',{min:10,max:400,value:180},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gameaimbot_tcol',266,212,212,26,'[object Object]',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gameaimbot_fcol',266,246,212,26,'[object Object]',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','gameaimbot_hit',356,282,70,70,'68%',{value:68,max:100,thickness:6},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameaimbot_hitlbl',266,306,84,16,'hit chance',{fontSize:10,color:'#8B93A7'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameaimbot_right',498,66,246,300,'',{rounding:12,bg:'#100C06'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameaimbot_rt',512,76,200,14,'TARGETS',{fontSize:9,bold:true,color:'#FFD700'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('list','gameaimbot_targets',512,94,218,120,'Enemy_A 34m lock|Enemy_B 91m|Enemy_C 12m lock|Ally_1 skip',{itemHeight:26},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','gameaimbot_aimkey',512,224,218,22,'Aim key: Mouse2',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','gameaimbot_trigkey',512,254,218,22,'Trigger: Mouse5',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gameaimbot_export',512,322,218,20,'Export config',{variant:'link',bg:'#FFD700'},{anim:{type:'fade',delay:0.42,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gameaimbot_engage',512,288,218,30,'Engage profile',{variant:'gradient',bg:'#FF6B35',bg2:'#FFD700'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','gameaimbot_engagebar',16,380,728,8,'',{value:0.68,fill:'#FFD700'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','gameaimbot_legit',16,396,728,16,'',{value:74,segments:24,fill:'#FFD700',fill2:'#FF6B35',showValue:false},{anim:{type:'fade',delay:0.40,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','gameaimbot_bar',16,444,728,20,'aimbot suite - legit profile - 144 fps',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
  'loader:game-wallhack':function(y){
    y.pages=[createPage('wallhack','Wallhack')];
    y.startPage='wallhack';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Wallhack / ESP',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_wall_en',100,100,120,20,'Enable Wallhack',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_chams',100,130,120,20,'Chams',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','clr_cham_visible',100,160,120,32,{value:'#00E0B8'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','clr_cham_hidden',240,160,120,32,{value:'#FF0000'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_wall_dist',100,205,280,32,'Render Distance',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_wall',100,250,280,34,'Apply Wallhack',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-radar':function(y){
    y.pages=[createPage('radar','Radar')];
    y.startPage='radar';
    y.background={effect:'stars',count:80,opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_radar',100,80,200,180,'',{rounding:12,shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_radar_en',110,100,120,20,'Enable Radar',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('combo','cmb_radar_shape',110,130,180,32,'Circle|Square',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_radar_size',110,170,180,32,'Size',{min:100,max:500,value:250},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_radar_range',110,210,180,32,'Range',{min:50,max:500,value:150},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_radar_chests',110,250,120,20,'Show Chests',{value:true},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','clr_radar_enemy',140,285,80,32,{value:'#FF0000'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','clr_radar_ally',220,285,80,32,{value:'#00E0B8'},{anim:{type:'fade',delay:0.2,duration:0.4}}));
  },
  'loader:game-no-recoil':function(y){
    y.pages=[createPage('recoil','No Recoil')];
    y.startPage='recoil';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'No Recoil',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_norecoil_en',100,100,120,20,'No Recoil',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_nospread',100,130,120,20,'No Spread',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_rapid_fire',100,160,120,20,'Rapid Fire',{},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_recoil_x',100,190,280,32,'Recoil X',{min:0,max:100,value:0},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_recoil_y',100,230,280,32,'Recoil Y',{min:0,max:100,value:0},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_recoil',100,275,280,34,'Apply Recoil',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-triggerbot':function(y){
    y.pages=[createPage('trigger','Triggerbot')];
    y.startPage='trigger';
    y.background={effect:'zap',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Triggerbot',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_trigger_en',100,100,120,20,'Triggerbot Enabled',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_trigger_vis',100,130,120,20,'Visible Only',{on:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_trigger_delay',100,160,280,32,'Delay (ms)',{min:0,max:600,value:10},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_trigger',100,205,120,24,'Trigger Key',{key:'Mouse5'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_trigger',220,205,160,24,'Apply',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-bhop':function(y){
    y.pages=[createPage('bhop','Bunny Hop')];
    y.startPage='bhop';
    y.background={effect:'particles',count:30,opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Auto BHop',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_bhop_en',100,100,120,20,'Auto BHop',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_perfect_bhop',100,130,120,20,'Perfect Hop',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_bhop_chance',100,160,280,32,'Hop Chance %',{min:0,max:100,value:80},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_bhop',100,205,120,24,'BHop Key',{key:'Space'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_bhop',220,205,160,24,'Apply',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-fov':function(y){
    y.pages=[createPage('fov','FOV Changer')];
    y.startPage='fov';
    y.background={effect:'glow',opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'FOV Changer',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_fov_en',100,100,120,20,'Enable FOV',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_viewmodel_fov',100,130,120,20,'Viewmodel FOV',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_fov_val',100,160,280,32,'FOV Value',{min:30,max:120,value:90},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_vm_fov',100,205,280,32,'Viewmodel FOV',{min:30,max:120,value:60},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_fov',100,250,280,34,'Apply FOV',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-speed':function(y){
    y.pages=[createPage('speed','Speed Hack')];
    y.startPage='speed';
    y.background={effect:'zoom',opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Speed Hack',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_speed_en',100,100,120,20,'Speed Hack',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_speed_mult',100,130,280,32,'Speed Multiplier',{min:1,max:10,value:2},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_speed',100,175,120,24,'Speed Key',{key:'Shift'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_speed',220,175,160,24,'Apply',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.13,duration:0.4}}));
  },
  'loader:game-noclip':function(y){
    y.pages=[createPage('noclip','Noclip')];
    y.startPage='noclip';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Noclip',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_noclip_en',100,100,120,20,'Noclip Enabled',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_noclip_fly',100,130,120,20,'Fly Mode',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_noclip_speed',100,160,280,32,'Speed',{min:1,max:10,value:3},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_noclip',100,205,120,24,'Noclip Key',{key:'F'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','box_col',190,100,120,32,{value:'#00E0B8'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','box_thick',100,200,280,32,'Box Thickness',{min:1,max:10,value:2},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_box',100,250,280,34,'Apply Box ESP',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
    'loader:game-esp-name':function(y){
    y.pages=[createPage('gameespnam','Name ESP Studio')];
    y.startPage='gameespnam';
    y.background={effect:'hexagons',count:0,speed:0.5,opacity:0.14,size:1.1,color:'#4FC3F7',color2:'#00E0B8'};
    y.pages[0].widgets.push(W('panel','gameespnam_hdr',16,14,728,42,'',{rounding:10,bg:'#081018'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameespnam_title',30,24,240,22,'NAME ESP STUDIO',{fontSize:15,bold:true,color:'#4FC3F7'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gameespnam_live',620,24,116,20,'preview: live',{dot:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameespnam_left',16,66,220,300,'',{rounding:12,bg:'#0A121A'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameespnam_lt',28,76,200,14,'LAYERS',{fontSize:9,bold:true,color:'#4FC3F7'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameespnam_l1',28,98,194,18,'Show names',{value:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameespnam_l2',28,124,194,18,'Show health',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameespnam_l3',28,150,194,18,'Show distance',{value:false},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gameespnam_l4',28,176,194,18,'Show weapon',{value:false},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','gameespnam_team',28,204,194,18,'Team color split',{on:true},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameespnam_rowsp',28,232,194,28,'Row spacing',{min:12,max:40,value:22},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameespnam_lnote',28,268,194,60,'Preview mirrors in-game scale. Distance and weapon stack under the name.',{fontSize:9,color:'#8B93A7'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameespnam_center',242,66,300,300,'',{rounding:12,bg:'#0A121A'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','gameespnam_pv',254,78,84,18,'PREVIEW',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('list','gameespnam_rows',254,104,276,240,'Alpha  [12]  HP 84|Bravo  [7]  HP 100|Charlie  [31]  HP 42|Delta  [55]  HP 67|Echo  [2]  HP 91|Foxtrot  [19]  HP 13',{itemHeight:36},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gameespnam_right',548,66,196,300,'',{rounding:12,bg:'#0A121A'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gameespnam_rt',562,76,168,14,'STYLE',{fontSize:9,bold:true,color:'#4FC3F7'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameespnam_font',562,96,168,28,'Font size',{min:8,max:24,value:13},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gameespnam_dist',562,134,168,28,'Max distance',{min:50,max:500,value:220},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gameespnam_ncol',562,172,168,26,'[object Object]',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gameespnam_vcol',562,206,168,26,'[object Object]',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','gameespnam_snap',562,244,168,18,'Snap to box',{checked:false,on:'On',off:'Off'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gameespnam_apply',562,274,168,30,'Apply style',{variant:'gradient',bg:'#4FC3F7',bg2:'#00E0B8'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','gameespnam_bar',16,444,728,20,'name esp studio - 6 rows - 220m max',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
  },
  'loader:game-esp-health':function(y){
    y.pages=[createPage('esph','ESP Health')];
    y.startPage='esph';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'ESP Health',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_hp_en',100,100,120,20,'Health ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_hp_bar',100,130,120,20,'Health Bar',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','hp_col',190,100,120,32,{value:'#00FF00'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','hp_col_low',190,140,120,32,{value:'#FF0000'},{anim:{type:'fade',delay:0.14,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_hp',100,250,280,34,'Apply Health ESP',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-item-esp':function(y){
    y.pages=[createPage('espi','ESP Item')];
    y.startPage='espi';
    y.background={effect:'particles',count:30,opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'ESP Item',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_item_en',100,100,120,20,'Item ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_item_loot',100,130,120,20,'Loot ESP',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','item_col',190,100,120,32,{value:'#FFD700'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','item_range',100,200,280,32,'Item Distance',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_item',100,250,280,34,'Apply Item ESP',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-vehicle-esp':function(y){
    y.pages=[createPage('espv','ESP Vehicle')];
    y.startPage='espv';
    y.background={effect:'stars',count:80,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'ESP Vehicle',{fontSize:18,bold:true,color:'#FF0000',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_veh_en',100,100,120,20,'Vehicle ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','veh_col',190,100,120,32,{value:'#FF0000'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','veh_range',100,200,280,32,'Vehicle Distance',{min:50,max:1000,value:400},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_veh',100,250,280,34,'Apply Vehicle ESP',{variant:'gradient',bg:'#FF0000'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-player-esp':function(y){
    y.pages=[createPage('espp','ESP Player')];
    y.startPage='espp';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'ESP Player',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_player_en',100,100,120,20,'Player ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_player_skeleton',100,130,120,20,'Player Skeleton',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','player_col',190,100,120,32,{value:'#FFFFFF'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_player',100,250,280,34,'Apply Player ESP',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-loot-esp':function(y){
    y.pages=[createPage('espl','ESP Loot')];
    y.startPage='espl';
    y.background={effect:'sparkles',count:50,opacity:0.4};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'ESP Loot',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_loot_en',100,100,120,20,'Loot ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_loot_chests',100,130,120,20,'Chest ESP',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','loot_col',190,100,120,32,{value:'#FFD700'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_loot',100,250,280,34,'Apply Loot ESP',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-aimbot-smooth':function(y){
    y.pages=[createPage('aims','Aimbot Smooth')];
    y.startPage='aims';
    y.background={effect:'smooth',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Aimbot Smooth',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_smooth_en',100,100,120,20,'Smooth Aim',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_smooth_amt',100,130,280,32,'Smoothing Amount',{min:1,max:20,value:5},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_smooth_fov',100,170,280,32,'Smooth FOV',{min:0,max:800,value:180},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_smooth_dist',100,210,280,32,'Max Distance',{min:50,max:500,value:300},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_smooth',100,260,280,34,'Apply Smooth Aimbot',{variant:'gradient',bg:'#FF00FF',bg2:'#00FFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-aimbot-fov':function(y){
    y.pages=[createPage('aimf','Aimbot FOV')];
    y.startPage='aimf';
    y.background={effect:'glow',opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Aimbot FOV',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_fov_en',100,100,120,20,'FOV Aim',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_aim_fov',100,130,280,32,'Aimbot FOV',{min:0,max:800,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_fov_draw',100,170,280,32,'Draw FOV Circle',{min:0,max:1,value:1},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','fov_col',190,170,120,32,{value:'#00E0B8'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_fov_aim',100,220,280,34,'Apply FOV Aimbot',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-recoil':function(y){
    y.pages=[createPage('recoil','Recoil Control')];
    y.startPage='recoil';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Recoil Control',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_recoil_en',100,100,120,20,'No Recoil',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_recoil_x',100,130,120,20,'Compensate X',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_recoil_y',100,160,120,20,'Compensate Y',{value:true},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    W('colorpicker','recoil_col',190,100,120,32,{value:'#00FF00'},{anim:{type:'fade',delay:0.12,duration:0.4}});
    y.pages[0].widgets.push(W('slider','recoil_strength',100,200,280,32,'Recoil Strength',{min:0,max:100,value:50},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_recoil2',100,250,280,34,'Apply Recoil',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-spread':function(y){
    y.pages=[createPage('spread','Spread Control')];
    y.startPage='spread';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Spread Control',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_spread_en',100,100,120,20,'No Spread',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','spread_amount',100,130,280,32,'Spread Amount',{min:0,max:100,value:0},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','spread_cone',100,170,280,32,'Spread Cone',{min:0,max:360,value:0},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_spread',100,220,280,34,'Apply Spread',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-damage':function(y){
    y.pages=[createPage('damage','Damage')];
    y.startPage='damage';
    y.background={effect:'fire',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Damage',{fontSize:18,bold:true,color:'#FF0000',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_dmg_en',100,100,120,20,'Damage Multiplier',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','dmg_multiplier',100,130,280,32,'Damage Multiplier',{min:1,max:10,value:2},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','dmg_headshot',100,170,280,32,'Headshot Multiplier',{min:1,max:10,value:2},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_dmg',100,220,280,34,'Apply Damage',{variant:'gradient',bg:'#FF0000'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-range':function(y){
    y.pages=[createPage('range','Range')];
    y.startPage='range';
    y.background={effect:'zoom',opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Range Extender',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_range_en',100,100,120,20,'Range Extend',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','range_multiplier',100,130,280,32,'Range Multiplier',{min:1,max:5,value:2},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_range',100,220,280,34,'Apply Range',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-fire-rate':function(y){
    y.pages=[createPage('firerate','Fire Rate')];
    y.startPage='firerate';
    y.background={effect:'zap',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'Fire Rate',{fontSize:18,bold:true,color:'#FF0000',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_fr_en',100,100,120,20,'Fire Rate',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','fr_multiplier',100,130,280,32,'Fire Rate Multiplier',{min:1,max:10,value:2},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','fr_delay',100,170,280,32,'Shot Delay (ms)',{min:0,max:500,value:100},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_fr',100,220,280,34,'Apply Fire Rate',{variant:'gradient',bg:'#FF0000'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-ammo':function(y){
    y.pages=[createPage('ammo','Ammo')];
    y.startPage='ammo';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Ammo',{fontSize:18,bold:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_ammo_en',100,100,120,20,'Infinite Ammo',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_ammo_noreload',100,130,120,20,'No Reload',{},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','ammo_count',100,160,280,32,'Ammo Count',{min:0,max:999,value:999},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_ammo',100,210,280,34,'Apply Ammo',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
    'loader:game-health':function(y){
    y.pages=[createPage('vital','Vitals Monitor')];
    y.startPage='vital';
    y.background={effect:'shapes',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','vital_title',110,22,180,24,'Vitals Monitor',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','vital_events',20,56,260,110,'00:00 session start|01:12 heal +35|02:40 damage -12|03:08 regen active',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','vital_p1',20,178,126,8,'',{value:0.9},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','vital_p2',154,178,126,8,'',{value:0.45},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','vital_b1',20,196,80,20,'HP 100%',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','vital_b2',106,196,80,20,'Regen on',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','vital_spin',226,214,34,34,'',{variant:'ring',color:'#7C4DFF',color2:'#FFD700'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vital_act',20,232,190,30,'Reset Vitals',{variant:'outline',bg:'#7C4DFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','vital_bar',20,272,260,20,'vitals online - 144 fps',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-armor':function(y){
    y.pages=[createPage('armor','Armor Workshop')];
    y.startPage='armor';
    y.background={effect:'bubbles',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','armor_title',110,22,180,24,'Armor Workshop',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','armor_s1',20,58,260,30,'Plate thickness',{min:0,max:100,value:75},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','armor_s2',20,98,260,30,'Durability',{min:0,max:100,value:60},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','armor_s3',20,138,260,30,'Weight',{min:1,max:50,value:12},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','armor_col1',20,180,126,30,{"value":"#7C4DFF"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','armor_col2',154,180,126,30,{"value":"#FFD700"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','armor_chk',20,222,240,18,'Auto-repair on hit',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','armor_apply',20,250,190,30,'Forge Armor',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','armor_ring',222,244,44,44,'62%',{value:62,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-stamina':function(y){
    y.pages=[createPage('stam','Stamina Engine')];
    y.startPage='stam';
    y.background={effect:'lightning',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','stam_title',110,22,180,24,'Stamina Engine',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','stam_tabs',20,56,260,28,'Stamina|Sprint|Regen|Info',{variant:'pill'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','stam_opt1',20,96,126,20,'Infinite sprint',{value:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','stam_opt2',158,96,122,20,'Regen while moving',{value:false},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','stam_amount',20,128,260,30,'Stamina pool',{min:0,max:100,value:80},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','stam_col1',20,170,126,30,{"value":"#7C4DFF"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','stam_col2',154,170,126,30,{"value":"#FFD700"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','stam_apply',20,214,126,32,'Apply',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','stam_reset',154,214,126,32,'Defaults',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','stam_bar',20,260,260,20,'stamina engine ready',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-oxygen':function(y){
    y.pages=[createPage('oxy','Oxygen Supply')];
    y.startPage='oxy';
    y.background={effect:'waves',count:40,opacity:0.27};
    y.pages[0].widgets.push(W('text','oxy_title',110,22,180,24,'Oxygen Supply',{fontSize:18,bold:true,color:'#FF6B35',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','oxy_k1',20,60,80,34,'O2',{fontSize:22,bold:true,color:'#FF6B35'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','oxy_k2',110,60,80,34,'DEPTH',{fontSize:22,bold:true,color:'#CDDC39'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','oxy_k3',200,60,80,34,'TIME',{fontSize:22,bold:true,color:'#FF6B35'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','oxy_p1',20,100,80,8,'',{value:0.62},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','oxy_p2',110,100,80,8,'',{value:0.4},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','oxy_p3',200,100,80,8,'',{value:0.75},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','oxy_ring',170,130,60,60,'O2 62%',{value:62,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','oxy_log',20,132,140,120,'Tank 1 - full|Tank 2 - 24%|Rebreather on',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','oxy_go',20,266,126,30,'Surface',{variant:'gradient',bg:'#FF6B35',bg2:'#CDDC39'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','oxy_bar',154,272,126,18,'depth 22m - 4:12 left',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','oxy_xtra',120,292,140,18,'Quick Toggle: G',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:game-hunger':function(y){
    y.pages=[createPage('hung','Hunger System')];
    y.startPage='hung';
    y.background={effect:'shapes',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','hung_title',110,22,180,24,'Hunger System',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','hung_filter',20,56,260,28,'Food type|Meat|Fruit|Rations|Raw',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','hung_jobs',20,94,260,120,'Meat x4 - +30 food|Fruit x7 - +12 food|Rations x2 - +50 food',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','hung_add',20,222,200,26,'',{placeholder:'Search pantry...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','hung_c1',228,224,52,20,'Fed',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','hung_c2',228,250,52,20,'Full',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','hung_spin',20,256,28,28,'',{variant:'dots',color:'#7C4DFF',color2:'#FFD700'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','hung_go',56,256,160,28,'Consume',{variant:'outline',bg:'#7C4DFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','hung_clear',222,276,58,20,'Clear',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-thirst':function(y){
    y.pages=[createPage('thst','Hydration Station')];
    y.startPage='thst';
    y.background={effect:'rings',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','thst_title',110,22,180,24,'Hydration Station',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','thst_filter',20,56,260,28,'Drink|Water|Juice|Energy|Dirty',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','thst_jobs',20,94,260,120,'Canteen 80%|Bottle 40%|Puddle - risky',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','thst_add',20,222,200,26,'',{placeholder:'Search liquids...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','thst_c1',228,224,52,20,'Hydrated',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','thst_c2',228,250,52,20,'Parched',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','thst_spin',20,256,28,28,'',{variant:'dots',color:'#F44336',color2:'#FF7F50'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','thst_go',56,256,160,28,'Drink',{variant:'outline',bg:'#F44336'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','thst_clear',222,276,58,20,'Fill',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','thst_xtra',20,292,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','thst_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-sanity':function(y){
    y.pages=[createPage('san','Sanity Monitor')];
    y.startPage='san';
    y.background={effect:'shapes',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','san_title',110,22,180,24,'Sanity Monitor',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','san_k1',20,60,80,34,'MIND',{fontSize:22,bold:true,color:'#7C4DFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','san_k2',110,60,80,34,'FOCUS',{fontSize:22,bold:true,color:'#FFD700'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','san_k3',200,60,80,34,'NERVE',{fontSize:22,bold:true,color:'#7C4DFF'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','san_p1',20,100,80,8,'',{value:0.8},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','san_p2',110,100,80,8,'',{value:0.55},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','san_p3',200,100,80,8,'',{value:0.3},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','san_ring',170,130,60,60,'Mind 55%',{value:55,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','san_log',20,132,140,120,'Calm state|Whispers heard|Dark zone feared',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','san_go',20,266,126,30,'Restore',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','san_bar',154,272,126,18,'sanity 55% - stable',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:game-infection':function(y){
    y.pages=[createPage('infection','Infection')];
    y.startPage='infection';
    y.background={effect:'matrix',count:20,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Infection',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_infection_en',100,100,120,20,'Infection ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','infection_range',100,130,280,32,'Infection Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_infection',100,180,280,34,'Apply Infection',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-radiation':function(y){
    y.pages=[createPage('radiation','Radiation')];
    y.startPage='radiation';
    y.background={effect:'plasma',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Radiation',{fontSize:18,bold:true,color:'#FFFF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_radiation_en',100,100,120,20,'Radiation ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','radiation_range',100,130,280,32,'Radiation Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_radiation',100,180,280,34,'Apply Radiation',{variant:'gradient',bg:'#FFFF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
    'loader:game-toxicity':function(y){
    y.pages=[createPage('tox','Toxicity Meter')];
    y.startPage='tox';
    y.background={effect:'meteors',count:40,opacity:0.27};
    y.pages[0].widgets.push(W('text','tox_title',110,22,180,24,'Toxicity Meter',{fontSize:18,bold:true,color:'#FF6B35',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','tox_events',20,56,260,110,'Zone entered - toxic|Mask filter 60%|Antidote available',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','tox_p1',20,178,126,8,'',{value:0.34},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','tox_p2',154,178,126,8,'',{value:0.6},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','tox_b1',20,196,80,20,'TOXIC 34%',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','tox_b2',106,196,80,20,'Mask on',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','tox_spin',226,214,34,34,'',{variant:'ring',color:'#FF6B35',color2:'#CDDC39'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','tox_act',20,232,190,30,'Use Antidote',{variant:'outline',bg:'#FF6B35'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','tox_bar',20,272,260,20,'air filter 60% - green zone near',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','tox_xtra',120,292,140,18,'Quick Toggle: G',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-bleeding':function(y){
    y.pages=[createPage('bled','Bleeding Control')];
    y.startPage='bled';
    y.background={effect:'comet',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','bled_title',110,22,180,24,'Bleeding Control',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','bled_b1',20,56,120,24,'BLEEDING',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','bled_b2',150,56,130,24,'Stage 2',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','bled_s1',20,94,220,20,'Auto bandage',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','bled_s2',20,122,220,20,'Pause bleed in menu',{on:false},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','bled_cb1',20,150,220,18,'Alert on heavy bleed',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','bled_c1',20,178,80,20,'Light',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','bled_c2',106,178,80,20,'Heavy',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','bled_c3',192,178,88,20,'Critical',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bled_ack',20,210,260,30,'Bandage Now',{variant:'outline',bg:'#7C4DFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','bled_bar',20,252,260,20,'2 wounds - bandages x3',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-broken-bone':function(y){
    y.pages=[createPage('bone','Fracture Manager')];
    y.startPage='bone';
    y.background={effect:'confetti',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','bone_title',110,22,180,24,'Fracture Manager',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','bone_step',20,56,260,16,'Step 1 of 3 — Splint selection',{fontSize:11,color:'#8B93A7',align:'center'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('input','bone_f1',20,84,260,28,'',{placeholder:'Which limb hurts?'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','bone_f2',20,120,260,28,'',{placeholder:'Splint count'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','bone_pick',20,156,260,28,'Limb|Left arm|Right arm|Left leg|Right leg',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','bone_sw',20,196,200,20,'Auto-splint',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','bone_chk',20,224,200,20,'Walk it off (risky)',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bone_back',20,256,80,30,'Back',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bone_next',104,256,176,30,'Apply Splint',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-concussion':function(y){
    y.pages=[createPage('conc','Head Trauma Panel')];
    y.startPage='conc';
    y.background={effect:'hearts',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','conc_title',110,22,180,24,'Head Trauma Panel',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','conc_events',20,56,260,110,'Vision blur active|Ringing ears|Balance reduced',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','conc_p1',20,178,126,8,'',{value:0.35},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','conc_p2',154,178,126,8,'',{value:0.7},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','conc_b1',20,196,80,20,'Mild',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','conc_b2',106,196,80,20,'Monitored',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','conc_spin',226,214,34,34,'',{variant:'ring',color:'#8BC34A',color2:'#8BC34A'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','conc_act',20,232,190,30,'Rest & Recover',{variant:'outline',bg:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','conc_bar',20,272,260,20,'trauma level: mild',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','conc_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-poison':function(y){
    y.pages=[createPage('poin','Poison Control')];
    y.startPage='poin';
    y.background={effect:'fireworks',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','poin_title',110,22,180,24,'Poison Control',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','poin_b1',20,56,120,24,'POISONED',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','poin_b2',150,56,130,24,'Dmg 2/s',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','poin_s1',20,94,220,20,'Slow heartbeat',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','poin_s2',20,122,220,20,'Cure on timer',{on:false},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','poin_cb1',20,150,220,18,'Vomit (gross but works)',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','poin_c1',20,178,80,20,'Mild',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','poin_c2',106,178,80,20,'Bad',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','poin_c3',192,178,88,20,'Lethal',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','poin_ack',20,210,260,30,'Cure Now',{variant:'outline',bg:'#8BC34A'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','poin_bar',20,252,260,20,'antidote x1 - 24s left',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','poin_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:game-disease':function(y){
    y.pages=[createPage('dise','Disease Clinic')];
    y.startPage='dise';
    y.background={effect:'lightning',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','dise_title',110,22,180,24,'Disease Clinic',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','dise_side',20,56,130,234,'',{rounding:8,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','dise_items',28,64,114,200,'Fever|Cough|Fatigue|Rash',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','dise_find',160,56,120,26,'',{placeholder:'Search...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','dise_c1',160,92,58,22,'Viral',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','dise_c2',224,92,56,22,'Bacterial',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','dise_detail',160,124,120,60,'Diagnosis: stage 1. Treatment available at clinic.',{fontSize:10,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','dise_hk',160,192,120,22,'Cure Hotkey: H',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','dise_use',160,224,120,28,'Treat',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','dise_back',160,258,120,24,'Quarantine',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
      'loader:game-curse':function(y){
    y.pages=[createPage('gamecurse','Curse Breaker')];
    y.startPage='gamecurse';
    y.background={effect:'vortex',count:6,speed:0.5,opacity:0.2,size:1.3,color:'#FF374B',color2:'#7C4DFF'};
    y.pages[0].widgets.push(W('panel','gamecurse_hdr',16,14,728,42,'',{rounding:10,bg:'#12060A'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamecurse_title',30,24,220,22,'CURSE BREAKER',{fontSize:15,bold:true,color:'#FF374B'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','gamecurse_cursed',600,24,82,20,'CURSED',{variant:'solid',color:'#FFFFFF',bg:'#FF374B'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gamecurse_lvl',690,24,46,20,'lvl 2',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamecurse_ritual',16,66,230,300,'',{rounding:12,bg:'#100709'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamecurse_rt',28,76,200,14,'RITUAL',{fontSize:9,bold:true,color:'#FF374B'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','gamecurse_candles',28,98,204,18,'Ward candles',{on:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','gamecurse_salt',28,124,204,18,'Salt circle',{on:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gamecurse_reflect',28,152,204,18,'Reflect hex',{value:false},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','gamecurse_ondeath',28,178,204,18,'Break on death',{value:false},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gamecurse_power',28,206,204,28,'Candle power',{min:0,max:100,value:62},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gamecurse_aura',28,244,204,26,'[object Object]',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamecurse_rnote',28,280,204,60,'Three candles minimum. Salt circle halves hex gain while you stand still.',{fontSize:9,color:'#8B93A7'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamecurse_mid',252,66,240,300,'',{rounding:12,bg:'#100709'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','gamecurse_hex',322,88,100,100,'34%',{value:34,max:100,thickness:7},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gamecurse_intensity',266,202,204,28,'Hex intensity',{min:0,max:100,value:34},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','gamecurse_stage',266,242,100,20,'Stage 2',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gamecurse_timer',378,242,96,20,'24s left',{dot:true},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamecurse_mnote',266,274,204,60,'Breaking at stage 2 refunds the ritual. Stage 3 needs two candles lit.',{fontSize:9,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamecurse_victims',498,66,246,300,'',{rounding:12,bg:'#100709'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamecurse_vt',512,76,200,14,'TRACKED HEXES',{fontSize:9,bold:true,color:'#FF374B'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('list','gamecurse_hexes',512,94,218,130,'you - hex of rot|ally_2 - hex of rot|enemy_5 - clean',{itemHeight:34},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gamecurse_break',512,234,218,32,'BREAK CURSE',{variant:'gradient',bg:'#FF374B',bg2:'#7C4DFF',bold:true},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gamecurse_cleanse',512,276,218,28,'Cleanse party',{variant:'outline',bg:'#7C4DFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gamecurse_antidotes',512,314,130,20,'antidotes x1',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','gamecurse_bar',16,444,728,20,'curse breaker - candles 3/3 - hex 34%',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
  },
    'loader:game-buff':function(y){
    y.pages=[createPage('buff','Buff Shrine')];
    y.startPage='buff';
    y.background={effect:'scanlines',count:18,opacity:0.33};
    y.pages[0].widgets.push(W('text','buff_title',110,22,180,24,'Buff Shrine',{fontSize:18,bold:true,color:'#FF7F50',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','buff_k1',20,60,80,34,'ATK',{fontSize:22,bold:true,color:'#FF7F50'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','buff_k2',110,60,80,34,'DEF',{fontSize:22,bold:true,color:'#E91E63'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','buff_k3',200,60,80,34,'SPD',{fontSize:22,bold:true,color:'#FF7F50'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','buff_p1',20,100,80,8,'',{value:0.8},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','buff_p2',110,100,80,8,'',{value:0.5},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','buff_p3',200,100,80,8,'',{value:0.65},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','buff_ring',170,130,60,60,'Blessed 80%',{value:80,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','buff_log',20,132,140,120,'Strength +10 - 4:59|Shield +25 - 2:00|Haste +15% - 1:12',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','buff_go',20,266,126,30,'Pray Again',{variant:'gradient',bg:'#FF7F50',bg2:'#E91E63'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','buff_bar',154,272,126,18,'shrine power 80% - next in 1h',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','buff_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','buff_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','buff_xtra_2',20,316,90,18,'Quick: G',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','buff_xtra_3',20,316,90,18,'33%',{value:33,max:100,thickness:4},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
  },
    'loader:game-debuff':function(y){
    y.pages=[createPage('debf','Debuff Center')];
    y.startPage='debf';
    y.background={effect:'shapes',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','debf_title',110,22,180,24,'Debuff Center',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','debf_find',20,54,260,26,'',{placeholder:'Filter...'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','debf_lines',20,90,260,110,'Slow -12% speed 30s|Weakness -10% dmg 45s|Blind 5s|Marked 60s',{itemHeight:20},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','debf_events',20,208,180,70,'Debuff applied|Resist rolled|Stack 2',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','debf_lvl',210,208,70,20,'3 active',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','debf_src',210,234,70,20,'Magic',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','debf_export',210,262,70,24,'Cleanse',{variant:'outline',bg:'#7C4DFF'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','debf_bar',20,288,260,16,'cleanses ready: 2',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
  },
    'loader:game-status':function(y){
    y.pages=[createPage('stat','Status Board')];
    y.startPage='stat';
    y.background={effect:'fireworks',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','stat_title',110,22,180,24,'Status Board',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','stat_k1',20,60,80,34,'STR',{fontSize:22,bold:true,color:'#8BC34A'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','stat_k2',110,60,80,34,'AGI',{fontSize:22,bold:true,color:'#8BC34A'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','stat_k3',200,60,80,34,'INT',{fontSize:22,bold:true,color:'#8BC34A'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','stat_p1',20,100,80,8,'',{value:0.7},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','stat_p2',110,100,80,8,'',{value:0.4},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','stat_p3',200,100,80,8,'',{value:0.9},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','stat_ring',170,130,60,60,'Power 70%',{value:70,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','stat_log',20,132,140,120,'Buff: adrenaline|Debuff: tired|Neutral',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','stat_go',20,266,126,30,'Optimize',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','stat_bar',154,272,126,18,'status effects: 2',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','stat_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:game-potions':function(y){
    y.pages=[createPage('potn','Potion Shelf')];
    y.startPage='potn';
    y.background={effect:'sakura',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','potn_title',110,22,180,24,'Potion Shelf',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','potn_bal',286,24,60,20,'450 gold',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','potn_items',20,54,180,160,'Health x3 - 50g|Mana x2 - 75g|Speed x5 - 25g|Invis x1 - 200g',{itemHeight:26},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','potn_sort',210,54,70,26,'Sort|A|B|C',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','potn_qty',210,94,70,26,'Buy amount',{min:1,max:10,value:2},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','potn_c2',210,132,70,20,'',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','potn_desc',210,160,70,80,'Brewed fresh daily. Effects stack up to 3.',{fontSize:9,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','potn_buy',20,226,126,30,'Buy',{variant:'filled',bg:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','potn_cart',154,226,126,30,'Brew',{variant:'outline',bg:'#8BC34A'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','potn_bar',20,266,260,20,'ready - offline',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','potn_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-elixirs':function(y){
    y.pages=[createPage('elix','Elixir Almanac')];
    y.startPage='elix';
    y.background={effect:'matrix',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','elix_title',110,22,180,24,'Elixir Almanac',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','elix_side',20,56,130,234,'',{rounding:8,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','elix_items',28,64,114,200,'Elixir of Giants|Elixir of Breath|Philosopher Mix',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','elix_find',160,56,120,26,'',{placeholder:'Search...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','elix_c1',160,92,58,22,'Legendary',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','elix_c2',224,92,56,22,'Brewing',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','elix_detail',160,124,120,60,'Aged 30 days. Effects last a full raid cycle.',{fontSize:10,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','elix_hk',160,192,120,22,'Quaff: E',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','elix_use',160,224,120,28,'Quaff',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','elix_back',160,258,120,24,'Age More',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','elix_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','elix_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:game-scrolls':function(y){
    y.pages=[createPage('scrl','Scroll Vault')];
    y.startPage='scrl';
    y.background={effect:'sakura',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','scrl_title',110,22,180,24,'Scroll Vault',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','scrl_side',20,56,130,234,'',{rounding:8,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','scrl_items',28,64,114,200,'Scroll of Fire|Scroll of Frost|Scroll of Ward|Scroll of Flight',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','scrl_find',160,56,120,26,'',{placeholder:'Search...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','scrl_c1',160,92,58,22,'Common',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','scrl_c2',224,92,56,22,'Rare',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','scrl_detail',160,124,120,60,'Arcane scrolls ready to inscribe. Ink level 80%.',{fontSize:10,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','scrl_hk',160,192,120,22,'Inscribe: R',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','scrl_use',160,224,120,28,'Inscribe',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','scrl_back',160,258,120,24,'Burn',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','scrl_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-tomes':function(y){
    y.pages=[createPage('tome','Tome Library')];
    y.startPage='tome';
    y.background={effect:'bubbles',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','tome_title',110,22,180,24,'Tome Library',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','tome_tabs',20,56,260,26,'Tomes|Chapters|Index|Info',{variant:'segment'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','tome_tools',20,92,150,150,'Tome of Storms|Tome of Shadows|Tome of Light',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','tome_mode',180,92,100,26,'Element|Air|Earth|Fire|Water',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','tome_level',180,128,100,26,'Reading level',{min:0,max:100,value:40},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','tome_auto',180,162,100,20,'Auto-study',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','tome_col',180,192,100,28,{"value":"#7C4DFF"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','tome_run',20,254,126,30,'Study',{variant:'filled',bg:'#7C4DFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','tome_bar',154,258,126,20,'3 tomes - 1 unread',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-grimoires':function(y){
    y.pages=[createPage('grim','Grimoire Binder')];
    y.startPage='grim';
    y.background={effect:'fireworks',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','grim_title',110,22,180,24,'Grimoire Binder',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','grim_left',20,54,126,220,'',{rounding:8},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','grim_right',154,54,126,220,'',{rounding:8},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('list','grim_src',28,62,110,150,'Fire Bolt|Ice Lance|Storm Call',{itemHeight:22},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('list','grim_dst',162,62,110,150,'Bound: Fire Bolt|Empty slot|Empty slot',{itemHeight:22},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','grim_scale',28,224,110,26,'Bind power',{min:0,max:100,value:65},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','grim_swap',162,224,110,22,'Swap: Q',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','grim_go',20,286,126,26,'Bind Spell',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','grim_no',154,286,126,26,'Unbind',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-spellbook':function(y){
    y.pages=[createPage('spbk','Spellbook Reader')];
    y.startPage='spbk';
    y.background={effect:'rings',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','spbk_title',110,22,180,24,'Spellbook Reader',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','spbk_find',20,54,260,26,'',{placeholder:'Filter...'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','spbk_lines',20,90,260,110,'Page 1: Ignite|Page 2: Frost Nova|Page 3: Blink|Page 4: Mirror',{itemHeight:20},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','spbk_events',20,208,180,70,'Opened book|Learned Ignite|Mana low',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','spbk_lvl',210,208,70,20,'4 pages',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','spbk_src',210,234,70,20,'Arcane',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','spbk_export',210,262,70,24,'Learn',{variant:'outline',bg:'#8BC34A'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','spbk_bar',20,288,260,16,'book lvl 3 - arcane',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','spbk_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-magic':function(y){
    y.pages=[createPage('magc','Magic Mastery')];
    y.startPage='magc';
    y.background={effect:'meteors',count:47,opacity:0.30};
    y.pages[0].widgets.push(W('text','magc_title',110,22,180,24,'Magic Mastery',{fontSize:18,bold:true,color:'#00BCD4',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','magc_s1',20,58,260,30,'Mana regen',{min:0,max:100,value:70},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','magc_s2',20,98,260,30,'Spell power',{min:0,max:100,value:55},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','magc_s3',20,138,260,30,'Cast speed',{min:1,max:50,value:40},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','magc_col1',20,180,126,30,{"value":"#00BCD4"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','magc_col2',154,180,126,30,{"value":"#00FFFF"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','magc_chk',20,222,240,18,'Arcane echo',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','magc_apply',20,250,190,30,'Channel',{variant:'gradient',bg:'#00BCD4',bg2:'#00FFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','magc_ring',222,244,44,44,'Mana 70%',{value:70,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','magc_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','magc_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-alchemy':function(y){
    y.pages=[createPage('alch','Alchemy Workbench')];
    y.startPage='alch';
    y.background={effect:'hearts',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','alch_title',110,22,180,24,'Alchemy Workbench',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','alch_step',20,56,260,16,'Step 1 of 3 — Recipe select',{fontSize:11,color:'#8B93A7',align:'center'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('input','alch_f1',20,84,260,28,'',{placeholder:'Ingredient A'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','alch_f2',20,120,260,28,'',{placeholder:'Ingredient B'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','alch_pick',20,156,260,28,'Base|Water|Oil|Mercury',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','alch_sw',20,196,200,20,'Double batch',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','alch_chk',20,224,200,20,'Use catalyst',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','alch_back',20,256,80,30,'Back',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','alch_next',104,256,176,30,'Brew Batch',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','alch_xtra',20,292,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','alch_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-enchanting':function(y){
    y.pages=[createPage('ench','Enchanting Table')];
    y.startPage='ench';
    y.background={effect:'scanlines',count:40,opacity:0.27};
    y.pages[0].widgets.push(W('text','ench_title',110,22,180,24,'Enchanting Table',{fontSize:18,bold:true,color:'#FF6B35',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','ench_tabs',20,56,260,28,'Weapon|Armor|Tools|Info',{variant:'pill'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','ench_opt1',20,96,126,20,'Use lapis',{value:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','ench_opt2',158,96,122,20,'Preserve item',{value:false},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','ench_amount',20,128,260,30,'Enchant level',{min:0,max:100,value:30},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','ench_col1',20,170,126,30,{"value":"#FF6B35"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','ench_col2',154,170,126,30,{"value":"#CDDC39"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','ench_apply',20,214,126,32,'Enchant',{variant:'gradient',bg:'#FF6B35',bg2:'#CDDC39'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','ench_reset',154,214,126,32,'Close Book',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','ench_bar',20,260,260,20,'bookshelves 15 - lvl 30 max',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','ench_xtra',120,292,140,18,'Quick Toggle: G',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
      'loader:game-smithing':function(y){
    y.pages=[createPage('gamesmithi','Smithing Forge')];
    y.startPage='gamesmithi';
    y.background={effect:'fireflies',count:30,speed:0.5,opacity:0.2,size:1.2,color:'#FF9800',color2:'#FFD700'};
    y.pages[0].widgets.push(W('panel','gamesmithi_hdr',16,14,728,42,'',{rounding:10,bg:'#140E06'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamesmithi_title',30,24,220,22,'SMITHING FORGE',{fontSize:15,bold:true,color:'#FFD700'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gamesmithi_heat',620,24,116,20,'forge hot: 1200C',{dot:true,color:'#FF9800'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamesmithi_mats',16,66,230,300,'',{rounding:12,bg:'#120B04'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamesmithi_mt',28,76,200,14,'MATERIALS',{fontSize:9,bold:true,color:'#FFD700'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','gamesmithi_ore',28,96,204,26,'Ore|Iron|Steel|Star metal|Moon silver',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('list','gamesmithi_stock',28,132,204,130,'Iron ingot x24|Coal x18|Leather x6|Gem x2',{itemHeight:28},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gamesmithi_batch',28,274,204,28,'Batch size',{min:1,max:10,value:3},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamesmithi_mnote',28,312,204,40,'Star metal needs 1400C. Moon silver never quenches in water.',{fontSize:9,color:'#8B93A7'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamesmithi_forgepnl',252,66,240,300,'',{rounding:12,bg:'#120B04'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','gamesmithi_forge',322,84,100,100,'62%',{value:62,max:100,thickness:7},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','gamesmithi_heatbar',266,196,204,8,'',{value:0.75,fill:'#FF9800'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','gamesmithi_temp',266,214,204,28,'Furnace heat',{min:400,max:1600,value:1200},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','gamesmithi_tint',266,252,204,26,'[object Object]',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','gamesmithi_hammer',266,288,204,32,'HAMMER TIME',{variant:'gradient',bg:'#FF9800',bg2:'#FFD700',bold:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','gamesmithi_queue',498,66,246,300,'',{rounding:12,bg:'#120B04'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('text','gamesmithi_qt',512,76,200,14,'QUEUE',{fontSize:9,bold:true,color:'#FFD700'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','gamesmithi_jobs',512,94,218,130,'Longsword 50%|Axe queued|Dagger queued|Guard x2 queued',{itemHeight:28},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','gamesmithi_qty',512,234,218,26,'',{value:2,min:1,max:9},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','gamesmithi_quench',512,270,218,18,'Auto-quench',{checked:true,on:'On',off:'Off'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','gamesmithi_xp',512,298,100,20,'XP 35%',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','gamesmithi_bar',16,444,728,20,'smithing forge - 6 ingots ready - 1200C',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
  },
    'loader:game-crafting':function(y){
    y.pages=[createPage('crft','Crafting Station')];
    y.startPage='crft';
    y.background={effect:'confetti',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','crft_title',110,22,180,24,'Crafting Station',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','crft_filter',20,56,260,28,'Station|Workbench|Anvil|Altar',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','crft_jobs',20,94,260,120,'Rope x2 - ready|Torch x5 - ready|Bandage - missing cloth',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','crft_add',20,222,200,26,'',{placeholder:'Search recipes...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crft_c1',228,224,52,20,'4 ready',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crft_c2',228,250,52,20,'1 missing',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','crft_spin',20,256,28,28,'',{variant:'dots',color:'#8BC34A',color2:'#8BC34A'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','crft_go',56,256,160,28,'Craft All',{variant:'outline',bg:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','crft_clear',222,276,58,20,'Stop',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','crft_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-blacksmith':function(y){
    y.pages=[createPage('blks','Blacksmith Forge')];
    y.startPage='blks';
    y.background={effect:'hearts',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','blks_title',110,22,180,24,'Blacksmith Forge',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','blks_tabs',20,56,260,28,'Forge|Anvil|Quench|Info',{variant:'pill'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','blks_opt1',20,96,126,20,'Auto-quench',{value:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','blks_opt2',158,96,122,20,'Keep furnace lit',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','blks_amount',20,128,260,30,'Furnace heat',{min:0,max:100,value:85},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','blks_col1',20,170,126,30,{"value":"#8BC34A"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','blks_col2',154,170,126,30,{"value":"#8BC34A"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','blks_apply',20,214,126,32,'Hammer Time',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','blks_reset',154,214,126,32,'Douse',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','blks_bar',20,260,260,20,'anvil ready',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-jeweler':function(y){
    y.pages=[createPage('jewl','Jeweler Atelier')];
    y.startPage='jewl';
    y.background={effect:'sakura',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','jewl_title',110,22,180,24,'Jeweler Atelier',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','jewl_left',20,54,126,220,'',{rounding:8},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','jewl_right',154,54,126,220,'',{rounding:8},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('list','jewl_src',28,62,110,150,'Ruby - flawless|Sapphire - fine|Emerald - chipped',{itemHeight:22},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('list','jewl_dst',162,62,110,150,'Socket 1: Ruby|Socket 2: empty|Socket 3: empty',{itemHeight:22},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','jewl_scale',28,224,110,26,'Cut precision',{min:0,max:100,value:55},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','jewl_swap',162,224,110,22,'Socket: S',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','jewl_go',20,286,126,26,'Set Gem',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','jewl_no',154,286,126,26,'Polish',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','jewl_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-engineer':function(y){
    y.pages=[createPage('engi','Engineering Bay')];
    y.startPage='engi';
    y.background={effect:'confetti',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','engi_title',110,22,180,24,'Engineering Bay',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','engi_s1',20,58,260,30,'Turret damage',{min:0,max:250,value:120},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','engi_s2',20,98,260,30,'Deploy range',{min:0,max:100,value:45},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','engi_s3',20,138,260,30,'Cooldown',{min:1,max:50,value:8},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','engi_col1',20,180,126,30,{"value":"#8BC34A"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','engi_col2',154,180,126,30,{"value":"#8BC34A"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','engi_chk',20,222,240,18,'Auto-repair turrets',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','engi_apply',20,250,190,30,'Deploy',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','engi_ring',222,244,44,44,'Turrets 3/5',{value:60,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','engi_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-artificer':function(y){
    y.pages=[createPage('arti','Artificer Lab')];
    y.startPage='arti';
    y.background={effect:'grid',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','arti_title',110,22,180,24,'Artificer Lab',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','arti_side',20,56,130,234,'',{rounding:8,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','arti_items',28,64,114,200,'Runed Gauntlet|Clockwork Bow|Arcane Lens',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','arti_find',160,56,120,26,'',{placeholder:'Search...'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','arti_c1',160,92,58,22,'Epic',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','arti_c2',224,92,56,22,'Beta',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','arti_detail',160,124,120,60,'Infusion stability at 78%. Do not overcharge.',{fontSize:10,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','arti_hk',160,192,120,22,'Infuse: F',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','arti_use',160,224,120,28,'Infuse',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','arti_back',160,258,120,24,'Salvage',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','arti_xtra',20,292,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','arti_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:game-runecrafter':function(y){
    y.pages=[createPage('rune','Runecrafter Desk')];
    y.startPage='rune';
    y.background={effect:'confetti',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','rune_title',110,22,180,24,'Runecrafter Desk',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','rune_bal',286,24,60,20,'120 gold',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','rune_items',20,54,180,160,'Rune of Power - 2|Rune of Ward - 5|Rune of Speed - 1|Blank Rune - 20',{itemHeight:26},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','rune_sort',210,54,70,26,'Sort|A|B|C',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','rune_qty',210,94,70,26,'Batch size',{min:1,max:10,value:3},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','rune_c2',210,132,70,20,'',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','rune_desc',210,160,70,80,'Chalk and essence stocked. Bind runes into gear here.',{fontSize:9,color:'#8B93A7'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','rune_buy',20,226,126,30,'Craft Runes',{variant:'filled',bg:'#7C4DFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','rune_cart',154,226,126,30,'Sell',{variant:'outline',bg:'#FFD700'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','rune_bar',20,266,260,20,'ready - offline',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-alchemist':function(y){
    y.pages=[createPage('alch2','Master Alchemist')];
    y.startPage='alch2';
    y.background={effect:'rings',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','alch2_title',110,22,180,24,'Master Alchemist',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','alch2_tabs',20,56,260,26,'Cauldron|Recipes|Effects|Info',{variant:'segment'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','alch2_tools',20,92,150,150,'Transmute lead|Elixir queue|Distill moonwater',{itemHeight:24},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','alch2_mode',180,92,100,26,'Cauldron|Small|Large|Arcane',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','alch2_level',180,128,100,26,'Heat',{min:0,max:100,value:60},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','alch2_auto',180,162,100,20,'Stir automatically',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','alch2_col',180,192,100,28,{"value":"#8BC34A"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','alch2_run',20,254,126,30,'Brew',{variant:'filled',bg:'#8BC34A'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','alch2_bar',154,258,126,20,'cauldron 60% - no explosions',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','alch2_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-miner':function(y){
    y.pages=[createPage('mine','Mining Rig')];
    y.startPage='mine';
    y.background={effect:'confetti',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','mine_title',110,22,180,24,'Mining Rig',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','mine_events',20,56,260,110,'Shaft A - iron found|Shaft B - coal found|Shaft C - collapsed',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','mine_p1',20,178,126,8,'',{value:0.5},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','mine_p2',154,178,126,8,'',{value:0.2},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mine_b1',20,196,80,20,'3 claims',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mine_b2',106,196,80,20,'Depth 40m',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','mine_spin',226,214,34,34,'',{variant:'ring',color:'#F44336',color2:'#FF7F50'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','mine_act',20,232,190,30,'Dig Deeper',{variant:'outline',bg:'#F44336'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','mine_bar',20,272,260,20,'pickaxe 92% - ore 14',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mine_xtra',20,292,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mine_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-smelter':function(y){
    y.pages=[createPage('smel','Smelter Control')];
    y.startPage='smel';
    y.background={effect:'hearts',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','smel_title',110,22,180,24,'Smelter Control',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','smel_tabs',20,56,260,28,'Furnace|Output|Fuel|Info',{variant:'pill'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','smel_opt1',20,96,126,20,'Continuous pour',{value:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','smel_opt2',158,96,122,20,'Auto fuel feed',{value:false},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','smel_amount',20,128,260,30,'Temperature',{min:0,max:100,value:90},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','smel_col1',20,170,126,30,{"value":"#F44336"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','smel_col2',154,170,126,30,{"value":"#FF7F50"},{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','smel_apply',20,214,126,32,'Smelt',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','smel_reset',154,214,126,32,'Cool Down',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','smel_bar',20,260,260,20,'ingots ready: 6',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','smel_xtra',20,292,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-forger':function(y){
    y.pages=[createPage('forg','Weapon Forge')];
    y.startPage='forg';
    y.background={effect:'fireworks',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','forg_title',110,22,180,24,'Weapon Forge',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','forg_step',20,56,260,16,'Step 1 of 3 — Blueprint select',{fontSize:11,color:'#8B93A7',align:'center'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('input','forg_f1',20,84,260,28,'',{placeholder:'Weapon name'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','forg_f2',20,120,260,28,'',{placeholder:'Enchant rune'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','forg_pick',20,156,260,28,'Blueprint|Longsword|Warhammer|Dagger',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','forg_sw',20,196,200,20,'Masterwork attempt',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','forg_chk',20,224,200,20,'Use coal x2',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','forg_back',20,256,80,30,'Back',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','forg_next',104,256,176,30,'Begin Forging',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','forg_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-sharpener':function(y){
    y.pages=[createPage('shrp','Sharpening Wheel')];
    y.startPage='shrp';
    y.background={effect:'fireworks',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','shrp_title',110,22,180,24,'Sharpening Wheel',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('list','shrp_playlist',20,54,150,170,'Blade slots|Sword 92%|Axe 61%|Knife 40%',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','shrp_ring',190,60,54,54,'Whet 61%',{value:61,max:100,thickness:5},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','shrp_loop',182,126,110,20,'Auto-oil',{checked:true,on:'On',off:'Off'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','shrp_vol',182,154,110,26,'Wheel speed',{min:0,max:100,value:70},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','shrp_pos',20,234,260,8,'',{value:0.61},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','shrp_play',20,252,126,28,'Sharpen',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','shrp_stop',154,252,126,28,'Halt',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','shrp_bar',20,286,260,16,'grinding - sparks 40%',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-blade-master':function(y){
    y.pages=[createPage('bldm','Blade Mastery Dojo')];
    y.startPage='bldm';
    y.background={effect:'waves',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','bldm_title',110,22,180,24,'Blade Mastery Dojo',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','bldm_s1',20,58,260,30,'Blade reach',{min:0,max:30,value:18},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','bldm_s2',20,98,260,30,'Swing speed',{min:0,max:100,value:65},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','bldm_s3',20,138,260,30,'Crit chance',{min:1,max:50,value:22},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','bldm_col1',20,180,126,30,{"value":"#F44336"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','bldm_col2',154,180,126,30,{"value":"#FF7F50"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','bldm_chk',20,222,240,18,'Parry assist',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bldm_apply',20,250,190,30,'Enter Dojo',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','bldm_ring',222,244,44,44,'Mastery 72%',{value:72,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','bldm_xtra',20,292,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','bldm_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
    'loader:game-sword-master':function(y){
    y.pages=[createPage('swdm','Swordmaster Arena')];
    y.startPage='swdm';
    y.background={effect:'plasma',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','swdm_title',110,22,180,24,'Swordmaster Arena',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','swdm_k1',20,60,80,34,'DMG',{fontSize:22,bold:true,color:'#00FFFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','swdm_k2',110,60,80,34,'SPD',{fontSize:22,bold:true,color:'#39FF88'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','swdm_k3',200,60,80,34,'COMBO',{fontSize:22,bold:true,color:'#00FFFF'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','swdm_p1',20,100,80,8,'',{value:0.85},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','swdm_p2',110,100,80,8,'',{value:0.7},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','swdm_p3',200,100,80,8,'',{value:0.5},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','swdm_ring',170,130,60,60,'Rank A',{value:80,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','swdm_log',20,132,140,120,'Riposte ready|Feint unlocked|Guard broken',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','swdm_go',20,266,126,30,'Duel',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','swdm_bar',154,272,126,18,'streak x7 - rank A',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','swdm_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','swdm_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
  },
    'loader:game-axe-master':function(y){
    y.pages=[createPage('axem','Axe Master Camp')];
    y.startPage='axem';
    y.background={effect:'hexagons',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','axem_title',110,22,180,24,'Axe Master Camp',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('tabs','axem_tabs',20,56,260,28,'Chops|Trees|Auras|Info',{variant:'pill'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','axem_opt1',20,96,126,20,'Auto-chop',{value:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','axem_opt2',158,96,122,20,'Wood magnet',{value:false},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','axem_amount',20,128,260,30,'Chop power',{min:0,max:100,value:90},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','axem_col1',20,170,126,30,{"value":"#00FFFF"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','axem_col2',154,170,126,30,'Auto tint',{on:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','axem_apply',20,214,126,32,'Chop',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','axem_reset',154,214,126,32,'Rest',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','axem_bar',20,260,260,20,'oak x12 - maple x4',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-spear-master':function(y){
    y.pages=[createPage('sprm','Spear Master Range')];
    y.startPage='sprm';
    y.background={effect:'plasma',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','sprm_title',110,22,180,24,'Spear Master Range',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','sprm_s1',20,58,260,30,'Throw range',{min:0,max:60,value:45},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','sprm_s2',20,98,260,30,'Pierce',{min:0,max:100,value:30},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','sprm_s3',20,138,260,30,'Recall speed',{min:1,max:50,value:20},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','sprm_col1',20,180,126,30,{"value":"#00FFFF"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','sprm_col2',154,180,126,30,'Auto tint',{on:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','sprm_chk',20,222,240,18,'Auto-recall spear',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','sprm_apply',20,250,190,30,'Train Throws',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','sprm_ring',222,244,44,44,'Accuracy 88%',{value:88,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
  },
    'loader:game-bow-master':function(y){
    y.pages=[createPage('bowm','Bow Master Field')];
    y.startPage='bowm';
    y.background={effect:'hearts',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','bowm_title',110,22,180,24,'Bow Master Field',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('list','bowm_playlist',20,54,150,170,'Quiver: 24 arrows|Broadhead x12|Swift x8|Poison x4',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','bowm_ring',190,60,54,54,'Draw 75%',{value:75,max:100,thickness:5},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','bowm_loop',182,126,110,20,'Steady aim',{checked:true,on:'On',off:'Off'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','bowm_vol',182,154,110,26,'Draw strength',{min:0,max:100,value:75},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','bowm_pos',20,234,260,8,'',{value:0.4},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bowm_play',20,252,126,28,'Nock Arrow',{variant:'gradient',bg:'#8BC34A',bg2:'#8BC34A'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','bowm_stop',154,252,126,28,'Hold',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','bowm_bar',20,286,260,16,'wind 3mph - range 80m',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','bowm_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
    'loader:game-crossbow-master':function(y){
    y.pages=[createPage('crsm','Crossbow Bastion')];
    y.startPage='crsm';
    y.background={effect:'grid',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','crsm_title',110,22,180,24,'Crossbow Bastion',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','crsm_board',20,56,260,150,'',{rounding:10,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','crsm_k1',32,68,110,22,'Reload: R',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','crsm_k2',160,68,110,22,'Bolt: LMB',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','crsm_k3',32,100,110,22,'Scope: RMB',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','crsm_k4',160,100,110,22,'Swap: V',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','crsm_c1',32,134,110,18,'Bolt reserve',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','crsm_c2',160,134,110,18,'Auto-crank',{value:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','crsm_sw',32,164,200,20,'Scope sway help',{on:false},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','crsm_sens',20,218,260,28,'Crank speed',{min:1,max:20,value:12},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','crsm_save',20,258,126,28,'Man the Wall',{variant:'filled',bg:'#7C4DFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','crsm_bar',154,262,126,20,'bolts x18 - wall held',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
    'loader:sign-in':function(y){
    y.pages=[createPage('signin','Sign In Loader')];
    y.startPage='signin';
    y.background={effect:'aurora',count:10,speed:0.5,opacity:0.3,size:1.5,color:'#00E0B8',color2:'#8B5CF6'};
    y.pages[0].widgets.push(W('panel','signin_brand',16,64,300,352,'',{rounding:16,shadow:true,bg:'#0B1220'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','signin_logo',40,92,252,34,'WICKED',{fontSize:26,bold:true,gradient:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','signin_tag',40,132,252,14,'build menus. ship fast. stay offline.',{fontSize:10,color:'#8B93A7'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('list','signin_features',40,160,252,150,'Offline by default|Pro pre-unlocked|118 unique templates|One-click C++ / C# / Rust|Import HTML menus',{itemHeight:26},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','signin_ver',40,326,80,20,'v2.11',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','signin_status',128,326,150,20,'No account needed',{color:'#35D07F'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','signin_card',356,64,388,352,'',{rounding:16,shadow:true,bg:'#0D1320'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','signin_cardbar',356,64,388,3,'',{rounding:2,bg:'#00E0B8'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('text','signin_welcome',376,88,348,24,'Welcome back',{fontSize:18,bold:true,color:'#FFFFFF'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('input','signin_user',376,124,348,32,'',{placeholder:'Username',icon:'user'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('password','signin_pass',376,166,348,32,'',{placeholder:'Password'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','signin_remember',376,210,220,18,'Keep me signed in',{checked:true,on:'On',off:'Off'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','signin_quick',610,208,114,22,'Enter to sign in',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('button','signin_signin',376,240,348,38,'SIGN IN',{variant:'gradient',bg:'#00E0B8',bg2:'#8B5CF6',bold:true,fontSize:13},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','signin_register',376,288,348,28,'Create an account',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','signin_hint',376,328,348,14,'Trouble signing in? Recovery works fully offline.',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','signin_forgot',376,346,348,22,'Forgot password?',{variant:'link',bg:'#00E0B8'},{anim:{type:'fade',delay:0.34,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','signin_bar',16,444,728,20,'sign in - offline auth - no license server',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
  },
  'loader:license-key-redeem':function(y){
    y.pages=[createPage('redeem','Redeem Key')];
    y.startPage='redeem';
    y.background={effect:'particles',count:30,opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_redeem',120,80,160,240,'',{rounding:14,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_redeem_title',140,90,120,24,'Redeem Key',{fontSize:20,bold:true,color:'#FF00FF',align:'center'}));
    y.pages[0].widgets.push(W('input','inp_license',140,125,120,28,'',{placeholder:'WICKED-XXXX-XXXX',icon:'lock'}));
    y.pages[0].widgets.push(W('checkbox','chk_agree',140,160,120,20,'I agree to terms',{checked:true}));
    y.pages[0].widgets.push(W('button','btn_redeem',140,190,120,32,'Redeem',{variant:'gradient',bg:'#FF00FF',bg2:'#00FFFF'}));
    y.pages[0].widgets.push(W('button','btn_buy',140,230,120,28,'Buy Key',{variant:'outline',bg:'#FFFFFF'}));
    y.pages[0].widgets.push(W('text','lbl_redeem_hint',140,270,120,14,'Get your key at wicked.local',{fontSize:10,color:'#6B7280',align:'center'}));
  },
  'loader:create-account':function(y){
    y.pages=[createPage('register','Create Account')];
    y.startPage='register';
    y.background={effect:'stars',count:80,opacity:0.4};
    y.pages[0].widgets.push(W('panel','pnl_register',100,60,200,300,'',{rounding:14,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_reg_title',140,75,160,24,'Create Account',{fontSize:20,bold:true,color:'#00E0B8',align:'center'}));
    y.pages[0].widgets.push(W('input','reg_email',140,110,160,28,'',{placeholder:'Email',icon:'mail'}));
    y.pages[0].widgets.push(W('input','reg_user',140,145,160,28,'',{placeholder:'Username',icon:'user'}));
    y.pages[0].widgets.push(W('password','reg_pass',140,180,160,28,'',{placeholder:'Password',icon:'lock'}));
    y.pages[0].widgets.push(W('password','reg_confirm',140,215,160,28,'',{placeholder:'Confirm Password',icon:'lock'}));
    y.pages[0].widgets.push(W('checkbox','reg_terms',140,250,160,20,'I agree to Terms of Service',{value:true}));
    y.pages[0].widgets.push(W('button','reg_create',140,280,160,32,'Create Account',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('button','reg_login',140,320,160,28,'Already have account? Sign In',{variant:'link',bg:'#FFFFFF'}));
  },
  'loader:auth-dashboard':function(y){
    y.pages=[createPage('auth','Auth Dashboard')];
    y.startPage='auth';
    y.background={effect:'grid',opacity:0.2};
    y.pages[0].widgets.push(W('tabs','tab_auth',20,20,260,30,'Dashboard|Keys|Devices|Billing',{variant:'pill'}));
    y.pages[0].widgets.push(W('panel','pnl_auth_stats',20,60,260,120,'',{rounding:8,bg:'#1C2230',bg2:'#151A25',shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_auth_user',30,75,100,14,'User: wicked_user',{color:'#6B7280'}));
    y.pages[0].widgets.push(W('text','lbl_auth_plan',30,90,100,14,'Plan: Pro Lifetime',{fontSize:14,bold:true,color:'#00E0B8'}));
    y.pages[0].widgets.push(W('text','lbl_auth_expires',30,105,100,14,'Expires: Never',{color:'#6B7280'}));
    y.pages[0].widgets.push(W('panel','pnl_auth_keys',20,140,260,120,'',{rounding:8}));
    y.pages[0].widgets.push(W('text','lbl_keys_title',30,155,100,14,'Active Keys',{fontSize:14,bold:true}));
    y.pages[0].widgets.push(W('list','lst_keys',30,170,240,60,'WICKED-ABCD-1234|WICKED-EFGH-5678|WICKED-IJKL-9012',{itemHeight:20}));
    y.pages[0].widgets.push(W('button','btn_add_key',30,240,100,28,'Add Key',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('button','btn_revoke_key',140,240,100,28,'Revoke Key',{variant:'outline',bg:'#FFFFFF'}));
  },
  'loader:license-verify':function(y){
    y.pages=[createPage('verify','License Verify')];
    y.startPage='verify';
    y.background={effect:'zap',count:40,opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_verify',120,80,160,200,'',{rounding:14,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_verify_title',140,90,120,24,'Verify License',{fontSize:18,bold:true,color:'#00E0B8',align:'center'}));
    y.pages[0].widgets.push(W('input','inp_verify_key',140,120,120,28,'',{placeholder:'Enter license key',icon:'lock'}));
    y.pages[0].widgets.push(W('button','btn_verify',140,160,120,32,'Verify',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('text','lbl_verify_status',140,200,120,14,'Status: Unknown',{fontSize:12,color:'#6B7280',align:'center'}));
    y.pages[0].widgets.push(W('progress','prg_verify',140,220,120,8,'',{value:0}));
    y.pages[0].widgets.push(W('button','btn_verify_again',140,240,120,28,'Verify Again',{variant:'outline',bg:'#FFFFFF'}));
  },
  'loader:account-management':function(y){
    y.pages=[createPage('acct','Account Management')];
    y.startPage='acct';
    y.background={effect:'matrix',count:30,opacity:0.2};
    y.pages[0].widgets.push(W('tabs','tab_acct',20,20,260,30,'Profile|Keys|Billing|Devices',{variant:'pill'}));
    y.pages[0].widgets.push(W('panel','pnl_acct_profile',20,60,260,140,'',{rounding:8}));
    y.pages[0].widgets.push(W('avatar','ava_acct',140,70,40,40,'WK',{shape:'circle',accent:'#00E0B8'}));
    y.pages[0].widgets.push(W('text','lbl_acct_name',190,75,100,18,'wicked_user',{fontSize:16,bold:true}));
    y.pages[0].widgets.push(W('text','lbl_acct_email',190,95,100,14,'user@wicked.local',{color:'#6B7280'}));
    y.pages[0].widgets.push(W('panel','pnl_acct_devices',20,220,260,120,'',{rounding:8}));
    y.pages[0].widgets.push(W('text','lbl_devices_title',30,235,100,14,'Registered Devices',{fontSize:14,bold:true}));
    y.pages[0].widgets.push(W('list','lst_devices',30,250,240,60,'DESKTOP-ABC123|LAPTOP-XYZ789|SERVER-DEF456',{itemHeight:20}));
    y.pages[0].widgets.push(W('button','btn_remove_device',30,320,100,28,'Remove Device',{variant:'outline',bg:'#FFFFFF'}));
    y.pages[0].widgets.push(W('button','btn_acct_logout',140,240,120,32,'Logout',{variant:'outline',bg:'#FFFFFF'}));
  },
  'loader:login-pro':function(y){
    y.pages=[createPage('loginpro','Pro Login')];
    y.startPage='loginpro';
    y.background={effect:'glow',count:50,opacity:0.4};
    y.pages[0].widgets.push(W('panel','pnl_prologin',120,80,160,240,'',{rounding:16,shadow:true,shadowSize:24}));
    y.pages[0].widgets.push(W('text','lbl_pro_title',140,90,120,24,'Pro Login',{fontSize:20,bold:true,color:'#FFD700',align:'center',gradient:true}));
    y.pages[0].widgets.push(W('input','pro_user',140,125,120,28,'',{placeholder:'Pro Username',icon:'user'}));
    y.pages[0].widgets.push(W('password','pro_pass',140,160,120,28,'',{placeholder:'Pro Password',icon:'lock'}));
    y.pages[0].widgets.push(W('checkbox','pro_remember',140,195,120,20,'Remember me',{checked:true}));
    y.pages[0].widgets.push(W('button','pro_login',140,220,120,32,'Pro Sign In',{variant:'gradient',bg:'#FFD700',bg2:'#FFA500'}));
    y.pages[0].widgets.push(W('button','pro_redeem',140,260,120,28,'Redeem Pro Key',{variant:'outline',bg:'#FFFFFF'}));
    y.pages[0].widgets.push(W('text','lbl_pro_hint',140,290,120,14,'Pro features unlocked.',{fontSize:10,color:'#FFD700',align:'center',bold:true}));
  },
  'loader:redeem-key':function(y){
    y.pages=[createPage('redeemkey','Redeem Key')];
    y.startPage='redeemkey';
    y.background={effect:'sparkles',count:50,opacity:0.4};
    y.pages[0].widgets.push(W('panel','pnl_redeemkey',100,60,200,240,'',{rounding:16,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_redeemkey_title',140,80,120,24,'Redeem Key',{fontSize:18,bold:true,color:'#FFD700',align:'center'}));
    y.pages[0].widgets.push(W('input','inp_redeemkey',140,110,120,28,'',{placeholder:'WICKED-XXXX-XXXX',icon:'lock'}));
    y.pages[0].widgets.push(W('button','btn_redeemkey',140,145,120,32,'Redeem',{variant:'gradient',bg:'#FFD700',bg2:'#FFA500'}));
    y.pages[0].widgets.push(W('text','lbl_redeemkey_status',140,185,120,14,'Status: Pending',{fontSize:10,color:'#6B7280',align:'center'}));
    y.pages[0].widgets.push(W('button','btn_redeemkey_buy',140,210,120,28,'Buy Key',{variant:'outline',bg:'#FFFFFF'}));
    y.pages[0].widgets.push(W('button','btn_redeemkey_support',140,245,120,28,'Support',{variant:'ghost',bg:'#FFFFFF'}));
  },
  'loader:register-account':function(y){
    y.pages=[createPage('registeracct','Register Account')];
    y.startPage='registeracct';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('panel','pnl_registeracct',120,80,160,280,'',{rounding:16,shadow:true}));
    y.pages[0].widgets.push(W('text','lbl_regacct_title',140,90,120,24,'Register',{fontSize:20,bold:true,color:'#00E0B8',align:'center'}));
    y.pages[0].widgets.push(W('input','regacct_email',140,120,120,28,'',{placeholder:'Email',icon:'mail'}));
    y.pages[0].widgets.push(W('input','regacct_user',140,155,120,28,'',{placeholder:'Username',icon:'user'}));
    y.pages[0].widgets.push(W('password','regacct_pass',140,190,120,28,'',{placeholder:'Password',icon:'lock'}));
    y.pages[0].widgets.push(W('password','regacct_confirm',140,225,120,28,'',{placeholder:'Confirm Password',icon:'lock'}));
    y.pages[0].widgets.push(W('checkbox','regacct_terms',140,260,120,20,'I agree to terms',{value:true}));
    y.pages[0].widgets.push(W('button','btn_regacct_create',140,290,120,32,'Create Account',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('button','btn_regacct_login',140,330,120,28,'Already have account?',{variant:'link',bg:'#FFFFFF'}));
  },
  'loader:minimal':function(y){
    y.pages=[createPage('mini','Minimal Loader')];
    y.startPage='mini';
    y.background={effect:'glitch',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','mini_title',110,70,180,28,'Minimal Loader',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','mini_spin',180,110,40,40,'',{variant:'ring',color:'#7C4DFF',color2:'#FFD700'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','mini_load',110,164,180,8,'',{value:0.42},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mini_ver',160,182,80,18,'v2.11',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','mini_foot',110,210,180,14,'loading assets - 42%',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','mini_retry',130,234,140,26,'Retry',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
  },
  'loader:update':function(y){
    y.pages=[createPage('updt','Updater')];
    y.startPage='updt';
    y.background={effect:'sparks',count:12,opacity:0.15};
    y.pages[0].widgets.push(W('text','updt_title',110,22,180,24,'Updater',{fontSize:18,bold:true,color:'#7C4DFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','updt_plan',150,52,100,20,'v2.11.1 available',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('input','updt_key',20,84,260,26,'',{placeholder:'Paste mirror URL'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','updt_agree',20,118,260,18,'Auto-install after download',{value:false},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','updt_check',20,144,260,8,'',{value:0.15},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('list','updt_features',20,162,260,80,'- repack core (12 MB)|+ new templates (4 MB)|+ bugfixes',{itemHeight:20},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','updt_redeem',20,252,126,30,'Download',{variant:'gradient',bg:'#7C4DFF',bg2:'#FFD700'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','updt_buy',154,252,126,30,'Skip',{variant:'outline',bg:'#FFD700'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','updt_state',120,290,60,16,'idle',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','updt_bar',190,290,90,16,'0.6 MB/s - paused',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
  'loader:maintenance':function(y){
    y.pages=[createPage('mnt','Maintenance Mode')];
    y.startPage='mnt';
    y.background={effect:'grid',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','mnt_title',110,22,180,24,'Maintenance Mode',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','mnt_events',20,56,260,110,'01:00 backup started|01:20 files verified|01:45 cleanup next',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','mnt_p1',20,178,126,8,'',{value:0.65},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','mnt_p2',154,178,126,8,'',{value:0.3},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mnt_b1',20,196,80,20,'SCHEDULED',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mnt_b2',106,196,80,20,'Read only',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','mnt_spin',226,214,34,34,'',{variant:'ring',color:'#00FFFF',color2:'#39FF88'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','mnt_act',20,232,190,30,'Notify Me',{variant:'outline',bg:'#00FFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','mnt_bar',20,272,260,20,'back online 03:00 UTC',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mnt_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','mnt_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:glow':function(y){
    y.pages=[createPage('glow','Glow Loader')];
    y.startPage='glow';
    y.background={effect:'glitch',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','glow_title',110,70,180,28,'Glow Loader',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','glow_spin',180,110,40,40,'',{variant:'ring',color:'#8BC34A',color2:'#8BC34A'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','glow_load',110,164,180,8,'',{value:0.78},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','glow_ver',160,182,80,18,'shimmer',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','glow_foot',110,210,180,14,'polishing pixels - 78%',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','glow_retry',130,234,140,26,'Cancel',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','glow_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
  },
  'loader:circular':function(y){
    y.pages=[createPage('circ','Circular Loader')];
    y.startPage='circ';
    y.background={effect:'fireworks',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','circ_title',110,70,180,28,'Circular Loader',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','circ_spin',180,110,40,40,'',{variant:'ring',color:'#F44336',color2:'#FF7F50'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','circ_load',110,164,180,8,'',{value:0.55},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','circ_ver',160,182,80,18,'ring mode',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','circ_foot',110,210,180,14,'spinning up - 55%',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','circ_retry',130,234,140,26,'Hide',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','circ_xtra',20,292,90,18,'Slot B',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','circ_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
  },
  'loader:matrix':function(y){
    y.pages=[createPage('mtx','Matrix Loader')];
    y.startPage='mtx';
    y.background={effect:'lightning',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','mtx_title',110,22,180,24,'Matrix Loader',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','mtx_find',20,54,260,26,'',{placeholder:'Filter...'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('list','mtx_lines',20,90,260,110,'wake up neo|follow the white rabbit|knock knock neo|the lobby - 0 results',{itemHeight:20},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','mtx_events',20,208,180,70,'trace started|trace blocked|jackpot',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mtx_lvl',210,208,70,20,'RED PILL',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','mtx_src',210,234,70,20,'ZION',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','mtx_export',210,262,70,24,'Jack In',{variant:'outline',bg:'#F44336'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','mtx_bar',20,288,260,16,'signal 100% - 01001100',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mtx_xtra',20,292,90,18,'Slot B',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','mtx_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
  'loader:retro':function(y){
    y.pages=[createPage('retro','Retro Loader')];
    y.startPage='retro';
    y.background={effect:'shapes',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','retro_title',110,22,180,24,'Retro Loader',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('list','retro_playlist',20,54,150,170,'TRACK 01 - chiptune|TRACK 02 - 8bit groove|TRACK 03 - coin op',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','retro_ring',190,60,54,54,'ROM 88%',{value:88,max:100,thickness:5},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','retro_loop',182,126,110,20,'CRT scanlines',{checked:true,on:'On',off:'Off'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','retro_vol',182,154,110,26,'Volume',{min:0,max:100,value:65},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','retro_pos',20,234,260,8,'',{value:0.33},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','retro_play',20,252,126,28,'INSERT COIN',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','retro_stop',154,252,126,28,'GAME OVER',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','retro_bar',20,286,260,16,'high score 204800',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','retro_xtra',20,292,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','retro_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:synth':function(y){
    y.pages=[createPage('synth','Synthwave Loader')];
    y.startPage='synth';
    y.background={effect:'fireworks',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','synth_title',110,22,180,24,'Synthwave Loader',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('list','synth_playlist',20,54,150,170,'Nightcall - 320kbps|Sunset Drive|Neon Boulevard',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','synth_ring',190,60,54,54,'Mix 52%',{value:52,max:100,thickness:5},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','synth_loop',182,126,110,20,'VHS filter',{checked:true,on:'On',off:'Off'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','synth_vol',182,154,110,26,'Retro gain',{min:0,max:100,value:52},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','synth_pos',20,234,260,8,'',{value:0.52},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('button','synth_play',20,252,126,28,'Press Play',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','synth_stop',154,252,126,28,'Eject',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','synth_bar',20,286,260,16,'outrun mode engaged',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','synth_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','synth_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'loader:neon':function(y){
    y.pages=[createPage('neon','Neon Loader')];
    y.startPage='neon';
    y.background={effect:'comet',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','neon_title',110,70,180,28,'Neon Loader',{fontSize:22,bold:true,gradient:true,align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('spinner','neon_spin',180,110,40,40,'',{variant:'ring',color:'#00FFFF',color2:'#39FF88'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','neon_load',110,164,180,8,'',{value:0.9},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','neon_ver',160,182,80,18,'NEON',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','neon_foot',110,210,180,14,'lights almost on - 90%',{fontSize:10,color:'#8B93A7',align:'center'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','neon_retry',130,234,140,26,'Skip Intro',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','neon_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','neon_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
  },
  'loader:game-fly':function(y){
    y.pages=[createPage('fly','Flight Controls')];
    y.startPage='fly';
    y.background={effect:'shapes',count:19,opacity:0.18};
    y.pages[0].widgets.push(W('text','fly_title',110,22,180,24,'Flight Controls',{fontSize:18,bold:true,color:'#8BC34A',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','fly_board',20,56,260,150,'',{rounding:10,shadow:true},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fly_k1',32,68,110,22,'Up: Space',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fly_k2',160,68,110,22,'Down: Ctrl',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fly_k3',32,100,110,22,'Boost: Shift',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','fly_k4',160,100,110,22,'Land: F',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','fly_c1',32,134,110,18,'Ghost through walls',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','fly_c2',160,134,110,18,'No fall damage',{value:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','fly_sw',32,164,200,20,'Auto-hover',{on:false},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','fly_sens',20,218,260,28,'Fly speed',{min:1,max:20,value:14},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','fly_save',20,258,126,28,'Take Off',{variant:'filled',bg:'#8BC34A'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','fly_bar',154,262,126,20,'altitude 120m - speed 32',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','fly_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
  },
  'loader:game-esp-box':function(y){
    y.pages=[createPage('espb','Box ESP Studio')];
    y.startPage='espb';
    y.background={effect:'hexagons',count:40,opacity:0.27};
    y.pages[0].widgets.push(W('text','espb_title',110,22,180,24,'Box ESP Studio',{fontSize:18,bold:true,color:'#FF6B35',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','espb_s1',20,58,260,30,'Box range',{min:0,max:300,value:150},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','espb_s2',20,98,260,30,'Line width',{min:0,max:100,value:2},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','espb_s3',20,138,260,30,'Opacity',{min:1,max:50,value:80},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','espb_col1',20,180,126,30,{"value":"#FF6B35"},{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('colorpicker','espb_col2',154,180,126,30,{"value":"#CDDC39"},{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','espb_chk',20,222,240,18,'Show distance',{value:true},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','espb_apply',20,250,190,30,'Draw Boxes',{variant:'gradient',bg:'#FF6B35',bg2:'#CDDC39'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','espb_ring',222,244,44,44,'Targets 7',{value:70,max:100,thickness:4},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','espb_xtra',120,292,140,18,'Quick Toggle: G',{},{anim:{type:'fade',delay:0,duration:0.45}}));
  },
  'window:wizard':function(y){
    y.pages=[createPage('wiz','Setup Wizard')];
    y.startPage='wiz';
    y.background={effect:'sakura',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','wiz_title',110,22,180,24,'Setup Wizard',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','wiz_step',20,56,260,16,'Step 1 of 3 — Welcome & language',{fontSize:11,color:'#8B93A7',align:'center'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('input','wiz_f1',20,84,260,28,'',{placeholder:'Your name'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('input','wiz_f2',20,120,260,28,'',{placeholder:'Workspace folder'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','wiz_pick',20,156,260,28,'Language|English|Deutsch|Francais|Espanol',{},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','wiz_sw',20,196,200,20,'Launch tutorial',{on:true},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','wiz_chk',20,224,200,20,'Send nothing (offline)',{value:false},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('button','wiz_back',20,256,80,30,'Back',{variant:'ghost',bg:'#FFFFFF'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('button','wiz_next',104,256,176,30,'Continue',{variant:'gradient',bg:'#00FFFF',bg2:'#39FF88'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','wiz_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','wiz_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
  },
  'window:shadow-seer':function(y){
    y.pages=[createPage('sseer','Shadow Seer')];
    y.startPage='sseer';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('panel','ssee_pnl_c',16,16,264,130,'',{rounding:14,shadow:true,bg:'#06080F'}));
    y.pages[0].widgets.push(W('panel','ssee_bar_c',16,16,264,3,'',{rounding:2,bg:'#00D2FF'}));
    y.pages[0].widgets.push(W('text','ssee_badge_c',28,28,180,16,'● BUBBLE SEER',{fontSize:9,bold:true,color:'#00D2FF'}));
    y.pages[0].widgets.push(W('chip','ssee_cnt_c',244,26,28,18,'0',{}));
    y.pages[0].widgets.push(W('panel','ssee_div_c',28,50,240,1,'',{rounding:1,bg:'#1B2333'}));
    y.pages[0].widgets.push(W('list','ssee_rows_c',28,58,240,72,'Player_01 [ID 341]|Player_02 [ID 87]|Player_03 [ID 902]',{itemHeight:22}));
    y.pages[0].widgets.push(W('panel','ssee_pnl_r',16,154,264,116,'',{rounding:14,shadow:true,bg:'#06080F'}));
    y.pages[0].widgets.push(W('panel','ssee_bar_r',16,154,264,3,'',{rounding:2,bg:'#FF374B'}));
    y.pages[0].widgets.push(W('text','ssee_badge_r',28,166,180,16,'● GODMODE SEER',{fontSize:9,bold:true,color:'#FF374B'}));
    y.pages[0].widgets.push(W('chip','ssee_cnt_r',244,164,28,18,'0',{}));
    y.pages[0].widgets.push(W('panel','ssee_div_r',28,188,240,1,'',{rounding:1,bg:'#1B2333'}));
    y.pages[0].widgets.push(W('list','ssee_rows_r',28,196,240,58,'GodUser_01 [ID 12]|GodUser_02 [ID 553]',{itemHeight:22}));
    y.pages[0].widgets.push(W('toggle','ssee_scan',16,278,160,18,'Auto-scan every 0.5s',{checked:true,on:'On',off:'Off'}));
    y.pages[0].widgets.push(W('statusbar','ssee_status',16,300,264,18,'shadow seer overlay - passive scan',{}));
  },
    'window:omen':function(y){
    y.pages=[createPage('omen1','Omen — Home')];
    y.startPage='omen1';
    y.background={effect:'grid',count:0,speed:0.5,opacity:0.08,size:1,color:'#7C5CFF',color2:'#A78BFF'};
    y.pages[0].widgets.push(W('panel','omen_hdr',16,14,728,46,'',{rounding:10,bg:'#0C0C0C'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_brand',30,24,90,26,'OMEN',{fontSize:18,bold:true,color:'#FFFFFF'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_ver',126,28,62,18,'v0.4.0',{},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omen_led',200,28,86,18,'Online',{on:true,blink:false,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','omen_find',402,26,168,24,'',{placeholder:'Search features...'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_kbd',578,28,60,18,'CTRL K',{},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','omen_priv',646,26,86,22,'PRIVATE',{},{anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omen_side',16,70,190,356,'',{rounding:10,bg:'#0C0C0C'},{anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('avatar','omen_ava',28,82,40,40,'O',{shape:'circle',accent:'#7C5CFF'},{anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_user',76,84,122,16,'Omen User',{fontSize:12,bold:true,color:'#FFFFFF'},{anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_uid',76,104,122,14,'UID 8842 · EU',{fontSize:9,color:'#7A7A7A'},{anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_tier',28,134,72,18,'OMEN+',{color:'#A78BFF'},{anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_trustlbl',28,160,166,12,'TRUST SCORE',{fontSize:8,bold:true,color:'#7C5CFF'},{anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omen_trust',28,174,166,16,'',{value:82,segments:10,fill:'#7C5CFF',fill2:'#A78BFF',showValue:true},{anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omen_profile',28,198,166,72,'Plan|Lifetime|Key|28d left|Region|EU-West|Ping|18ms',{rowHeight:17},{anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_qlbl',28,278,166,12,'QUICK TOGGLES',{fontSize:8,bold:true,color:'#7C5CFF'},{anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_ss',28,292,166,18,'Stream-proof',{on:true},{anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_wm',28,316,166,18,'Watermark',{on:true},{anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_panic',28,340,166,18,'Panic key',{on:true},{anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_disc',28,364,166,18,'Discord · 12,842',{},{anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_signout',28,390,166,24,'Sign out',{variant:'ghost'},{anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','omen_tv',214,70,530,356,'Home|Self|Players|Logs|Waypoints|Binds|Admins',{selected:0,variant:'pill',itemHeight:34,spacing:6,padding:6,accent:'#7C5CFF',bg:'#0C0C0C',hover:'#7C5CFF22',textColor:'#8B8FA3',activeText:'#FFFFFF',bodyBg:'#08080C',bodyBorder:'#1B1B26',rounding:10,borderSize:1},{anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omen_st1',228,116,158,64,'',{label:'Players',value:'3 / 64',trend:'flat'},{parent:'omen_tv',tab:0,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omen_st2',396,116,158,64,'',{label:'Session',value:'01:24:07',trend:'up'},{parent:'omen_tv',tab:0,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omen_st3',564,116,158,64,'',{label:'Ping',value:'18ms',delta:'-4',trend:'down'},{parent:'omen_tv',tab:0,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omen_sess',228,192,502,96,'',{rounding:8,bg:'#0E0E14'},{parent:'omen_tv',tab:0,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_seslbl',240,202,140,12,'SESSION',{fontSize:8,bold:true,color:'#7C5CFF'},{parent:'omen_tv',tab:0,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omen_kv',240,218,300,64,'Server|7fa2-91c3|Host|omen.gg:27015|Map|downtown|Mode|Freeroam',{rowHeight:15},{parent:'omen_tv',tab:0,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_copy',556,214,160,26,'Copy IP',{variant:'outline',bg:'#7C5CFF'},{parent:'omen_tv',tab:0,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_refresh',556,246,160,26,'Refresh',{variant:'outline',bg:'#A8A8A8'},{parent:'omen_tv',tab:0,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omen_feed',228,300,502,112,'',{rounding:8,bg:'#0E0E14'},{parent:'omen_tv',tab:0,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_feedlbl',240,310,160,12,'LIVE EVENT FEED',{fontSize:8,bold:true,color:'#7C5CFF'},{parent:'omen_tv',tab:0,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_feedcnt',660,310,56,16,'4 new',{},{parent:'omen_tv',tab:0,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','omen_feedlog',240,328,478,70,'INFO|Connected to 7fa2-91c3|OK|Omen 0.4.0 ready|WARN|Freecam enabled|INFO|Server IP copied',{rowHeight:15,padding:6,bg:'#0A0A0F'},{parent:'omen_tv',tab:0,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','omen_self_tv',228,116,502,296,'Movement|Combat|Visuals',{selected:0,variant:'underline',itemHeight:28,spacing:4,padding:6,accent:'#7C5CFF',textColor:'#7E8296',activeText:'#FFFFFF',rounding:8},{parent:'omen_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_mvlbl',242,152,180,12,'MOVEMENT',{fontSize:8,bold:true,color:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_speed',242,168,220,32,'Walk speed',{min:0,max:200,value:62,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_jump',242,208,220,32,'Jump power',{min:0,max:200,value:48,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_grav',242,248,220,32,'Gravity',{min:0,max:200,value:100,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_noclip',242,290,220,18,'Noclip',{},{parent:'omen_self_tv',tab:0,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omen_fly',242,314,220,18,'Fly on double jump',{},{parent:'omen_self_tv',tab:0,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','omen_dash',242,338,220,26,'Dash charges',{value:3,min:0,max:8},{parent:'omen_self_tv',tab:0,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_stam',480,168,220,32,'Stamina drain',{value:20,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_swim',480,208,220,32,'Swim speed',{value:55,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omen_infstam',480,250,220,18,'Infinite stamina',{checked:true},{parent:'omen_self_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','omen_land',480,276,220,72,'Normal|Roll|Hard',{itemHeight:20,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_mvnote',480,354,220,28,'Changes apply on the next respawn.',{fontSize:9,color:'#7A7A7A',wrap:true},{parent:'omen_self_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_dmg',242,168,220,32,'Damage %',{min:0,max:500,value:100,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_rate',242,208,220,32,'Fire rate',{min:0,max:300,value:100,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_spread',242,248,220,32,'Spread',{value:0,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_recoil',242,288,220,32,'Recoil',{value:0,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_aim',480,168,220,18,'Aim assist',{on:true},{parent:'omen_self_tv',tab:1,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_fov',480,192,220,32,'Aim FOV',{value:42,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_smooth',480,232,220,32,'Smoothing',{value:12,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:1,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omen_bone',480,276,220,28,'Head|Neck|Chest|Pelvis',{},{parent:'omen_self_tv',tab:1,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omen_silent',480,312,220,18,'Silent aim',{},{parent:'omen_self_tv',tab:1,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk_aim',480,340,220,22,'Aim key',{key:'Mouse2',mode:'hold'},{parent:'omen_self_tv',tab:1,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_opac',242,168,220,32,'Overlay opacity',{value:92,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:2,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_scale',242,208,220,32,'UI scale',{value:100,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:2,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_bloom',480,168,220,32,'Bloom',{value:30,accent:'#7C5CFF'},{parent:'omen_self_tv',tab:2,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_esp',242,250,220,18,'Player ESP',{on:true},{parent:'omen_self_tv',tab:2,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_box',242,274,220,18,'Box style',{},{parent:'omen_self_tv',tab:2,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_skel',480,214,220,18,'Skeleton',{},{parent:'omen_self_tv',tab:2,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omen_theme',480,240,220,28,'Omen Dark|Carbon|Midnight|Void',{},{parent:'omen_self_tv',tab:2,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omen_rainbow',480,278,220,18,'Rainbow accents',{},{parent:'omen_self_tv',tab:2,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omen_visbar',242,310,458,16,'Visibility',{value:70,segments:10,fill:'#7C5CFF',fill2:'#A78BFF'},{parent:'omen_self_tv',tab:2,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','omen_pl_tv',228,116,502,296,'Roster|Admins|Freecam|Reports',{selected:0,variant:'underline',itemHeight:28,spacing:4,padding:6,accent:'#7C5CFF',textColor:'#7E8296',activeText:'#FFFFFF',rounding:8},{parent:'omen_tv',tab:2,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('table','omen_roster',242,152,320,212,'Name|ID|Dist|HP\nVex|7|18m|100\nNova|12|42m|86\nAtlas|3|7m|64\nEcho|21|120m|100',{rowHeight:24,padding:8,headerRow:true},{parent:'omen_pl_tv',tab:0,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_shoot',576,152,140,26,'Shoot',{variant:'outline',bg:'#FF5C5C'},{parent:'omen_pl_tv',tab:0,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_grab',576,184,140,26,'Grab player',{},{parent:'omen_pl_tv',tab:0,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_tp',576,216,140,26,'Teleport to',{},{parent:'omen_pl_tv',tab:0,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_spectate',576,248,140,26,'Spectate',{},{parent:'omen_pl_tv',tab:0,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_grange',576,284,140,32,'Grab range',{value:8,accent:'#7C5CFF'},{parent:'omen_pl_tv',tab:0,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk_grab',576,322,140,22,'Grab key',{key:'G',mode:'hold'},{parent:'omen_pl_tv',tab:0,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omen_locked',576,352,140,18,'Locked',{on:true,blink:true,dotSize:7},{parent:'omen_pl_tv',tab:0,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_hpscale',576,376,140,32,'HP scale',{value:100,accent:'#7C5CFF'},{parent:'omen_pl_tv',tab:0,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('list','omen_adml',242,152,300,120,'AdminOne [1] · watching|AdminTwo [7] · afk|Mod3 [12] · spectating|Mod4 [19] · hidden',{itemHeight:24},{parent:'omen_pl_tv',tab:1,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omen_admkv',558,152,158,84,'Watching|2|Hidden|1|Reports|4',{rowHeight:18},{parent:'omen_pl_tv',tab:1,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_alerts',242,284,300,18,'Proximity alert',{on:true},{parent:'omen_pl_tv',tab:1,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_adist',242,308,300,32,'Alert distance',{value:60,accent:'#7C5CFF'},{parent:'omen_pl_tv',tab:1,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omen_adminled',558,248,158,18,'Admin nearby',{on:true,blink:true,dotSize:7},{parent:'omen_pl_tv',tab:1,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_admreport',558,272,158,26,'Report admin',{variant:'outline',bg:'#7C5CFF'},{parent:'omen_pl_tv',tab:1,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_admnote',242,350,474,28,'Admins are shown with name, ID and current activity.',{fontSize:9,color:'#7A7A7A',wrap:true},{parent:'omen_pl_tv',tab:1,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omen_fcon',242,168,220,18,'Freecam enabled',{checked:true},{parent:'omen_pl_tv',tab:2,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk_fc',480,166,220,22,'Toggle',{key:'F4',mode:'toggle'},{parent:'omen_pl_tv',tab:2,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_fcspeed',242,198,220,32,'Fly speed',{value:45,accent:'#7C5CFF'},{parent:'omen_pl_tv',tab:2,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_fcsmooth',480,198,220,32,'Smoothing',{value:20,accent:'#7C5CFF'},{parent:'omen_pl_tv',tab:2,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_fccoll',242,240,220,18,'Collision',{},{parent:'omen_pl_tv',tab:2,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_fcgrid',480,240,220,18,'Grid overlay',{on:true},{parent:'omen_pl_tv',tab:2,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_fc1',242,270,96,18,'WASD fly',{},{parent:'omen_pl_tv',tab:2,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_fc2',344,270,96,18,'LClick use',{},{parent:'omen_pl_tv',tab:2,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_fc3',446,270,104,18,'Scroll cycle',{},{parent:'omen_pl_tv',tab:2,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_fc4',556,270,64,18,'Esc exit',{},{parent:'omen_pl_tv',tab:2,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_fcnote',242,300,474,28,'Freecam detaches the camera; the player stays in place.',{fontSize:9,color:'#7A7A7A',wrap:true},{parent:'omen_pl_tv',tab:2,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omen_fcbar',242,340,458,16,'Fly throttle',{value:45,segments:10,fill:'#7C5CFF',fill2:'#A78BFF'},{parent:'omen_pl_tv',tab:2,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','omen_reports',242,152,474,120,'WARN|Vex is watching you|INFO|Nova reported Echo|OK|Report filed|INFO|Mod3 left',{rowHeight:22,padding:8,bg:'#0A0A0F'},{parent:'omen_pl_tv',tab:3,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('textarea','omen_report',242,286,340,76,'Describe the incident...',{},{parent:'omen_pl_tv',tab:3,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_send',596,286,120,26,'Send report',{},{parent:'omen_pl_tv',tab:3,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omen_attach',596,320,120,18,'Attach clip',{},{parent:'omen_pl_tv',tab:3,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omen_priority',596,344,120,28,'Low|Normal|High',{},{parent:'omen_pl_tv',tab:3,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_repnote',242,372,340,26,'Reports are stored for 30 days.',{fontSize:9,color:'#7A7A7A',wrap:true},{parent:'omen_pl_tv',tab:3,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','omen_logs',228,116,502,168,'INFO|Boot sequence started|OK|Injected into process|WARN|Signature scan slow|INFO|Server 7fa2-91c3 joined|OK|Config loaded|ERROR|Waypoint export failed',{rowHeight:22,padding:8,bg:'#0A0A0F'},{parent:'omen_tv',tab:3,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omen_logfilter',228,296,150,28,'All|Info|Warn|Error',{},{parent:'omen_tv',tab:3,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','omen_logfind',390,296,180,28,'',{placeholder:'Find in log...'},{parent:'omen_tv',tab:3,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omen_logtime',582,300,148,18,'Timestamps',{},{parent:'omen_tv',tab:3,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_logclear',228,336,150,26,'Clear log',{variant:'outline'},{parent:'omen_tv',tab:3,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_logexport',390,336,180,26,'Export .log',{},{parent:'omen_tv',tab:3,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omen_logbar',582,341,148,16,'',{value:60,segments:10,fill:'#7C5CFF',fill2:'#A78BFF'},{parent:'omen_tv',tab:3,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','omen_logtl',228,374,502,40,'Boot|Inject|Ready|Session',{progress:0.75},{parent:'omen_tv',tab:3,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('list','omen_wpl',228,116,300,150,'Bank [214, 812]|Casino [45, 900]|Gun stash [812, 214]|Garage [120, 460]|Rooftop [512, 338]',{itemHeight:24},{parent:'omen_tv',tab:4,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('input','omen_wpname',548,116,182,26,'Waypoint name',{},{parent:'omen_tv',tab:4,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_wpsave',548,150,182,26,'Save position',{},{parent:'omen_tv',tab:4,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_wptp',548,182,182,26,'Teleport',{variant:'outline',bg:'#7C5CFF'},{parent:'omen_tv',tab:4,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_wpdel',548,214,182,26,'Delete',{variant:'outline',bg:'#FF5C5C'},{parent:'omen_tv',tab:4,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_wpshare',548,250,182,18,'Share with squad',{},{parent:'omen_tv',tab:4,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','omen_wpmap',228,282,300,130,'Sector 7',{markers:5,grid:true,gridSize:24,showPlayer:true,playerAngle:35,cone:true,coneAngle:60,bg:'#0A0F14',markerColor:'#FB923C',playerColor:'#7C5CFF'},{parent:'omen_tv',tab:4,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omen_wpkv',548,282,182,84,'Selected|Bank|X|214|Y|812',{rowHeight:18},{parent:'omen_tv',tab:4,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_wpzoom',548,374,182,28,'Map zoom',{value:100,accent:'#7C5CFF'},{parent:'omen_tv',tab:4,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_bindlbl',228,116,160,12,'KEYBINDS',{fontSize:8,bold:true,color:'#7C5CFF'},{parent:'omen_tv',tab:5,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk1',228,134,238,24,'Menu',{key:'Insert',mode:'toggle'},{parent:'omen_tv',tab:5,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk2',228,166,238,24,'Freecam',{key:'F4',mode:'toggle'},{parent:'omen_tv',tab:5,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk3',228,198,238,24,'Aim',{key:'Mouse2',mode:'hold'},{parent:'omen_tv',tab:5,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk4',228,230,238,24,'Panic',{key:'Delete',mode:'hold'},{parent:'omen_tv',tab:5,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk5',480,134,238,24,'ESP',{key:'F7',mode:'toggle'},{parent:'omen_tv',tab:5,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omen_hk6',480,166,238,24,'Radar',{key:'F8',mode:'toggle'},{parent:'omen_tv',tab:5,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omen_bindmode',480,198,238,28,'Hold|Toggle|Always',{},{parent:'omen_tv',tab:5,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omen_bindwait',480,234,238,24,'Press any key to rebind…',{},{parent:'omen_tv',tab:5,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omen_bindnote',228,270,490,28,'Right-click a bind to change Hold / Toggle / Always-on. Binds persist with the config.',{fontSize:9,color:'#7A7A7A',wrap:true},{parent:'omen_tv',tab:5,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_bindreset',228,310,150,26,'Reset binds',{variant:'outline'},{parent:'omen_tv',tab:5,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omen_bindexport',390,310,150,26,'Export config',{},{parent:'omen_tv',tab:5,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_bindhold',556,312,162,26,'Hold delay',{value:15,accent:'#7C5CFF'},{parent:'omen_tv',tab:5,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('list','omen_admfull',228,116,300,150,'AdminOne [1] · watching|AdminTwo [7] · afk|Mod3 [12] · spectating|Mod4 [19] · hidden',{itemHeight:24},{parent:'omen_tv',tab:6,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omen_admstat',548,116,182,84,'Admins|2|Mods|3|Hidden|1|Reports|4',{rowHeight:18},{parent:'omen_tv',tab:6,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omen_aalert',228,284,300,18,'Proximity alert',{on:true},{parent:'omen_tv',tab:6,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omen_adist2',228,308,300,32,'Alert radius',{value:60,accent:'#7C5CFF'},{parent:'omen_tv',tab:6,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','omen_safety',548,282,90,90,'Safe',{value:100,max:100,thickness:6,accent:'#35D07F'},{parent:'omen_tv',tab:6,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omen_autoshot',548,382,182,18,'Screenshot on kill',{checked:true},{parent:'omen_tv',tab:6,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omen_threat',228,352,300,16,'Threat',{value:12,segments:12,fill:'#35D07F',fill2:'#FFD700',showValue:false},{parent:'omen_tv',tab:6,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','omen_bar',16,436,728,20,'OMEN v0.4 · session 01:24 · 3/64 players · 2 admins',{},{anim:{type:'pop',delay:0.24,duration:0.45}}));
  },
  'window:nova':function(y){
    y.pages=[createPage('nova1','Nova — Console')];
    y.startPage='nova1';
    y.background={effect:'aurora',count:0,speed:0.6,opacity:0.12,size:1.1,color:'#F59E0B',color2:'#FB923C'};
    y.pages[0].widgets.push(W('panel','nova_hdr',16,14,728,52,'',{rounding:12,bg:'#111110'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_brand',30,24,150,28,'NOVA // OPS',{fontSize:18,bold:true,color:'#F59E0B'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','nova_ver',186,28,52,18,'v1.2',{},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','nova_led',248,28,92,18,'Link stable',{on:true,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','nova_find',416,26,182,26,'',{placeholder:'Find a command...'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','nova_kbd',606,28,58,18,'CTRL K',{},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','nova_pro',670,26,62,22,'PRO',{},{anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','nova_tv',16,78,728,344,'Dashboard|Combat|Visuals|World|Social|Config|Self|Admin',{selected:0,variant:'segment',itemHeight:36,spacing:4,padding:8,accent:'#F59E0B',bg:'#141210',hover:'#F59E0B22',textColor:'#8F8A80',activeText:'#FFFFFF',bodyBg:'#0B0B0D',bodyBorder:'#26201A',rounding:12,borderSize:1},{anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','nova_st1',30,126,162,66,'',{label:'Players',value:'3 / 64',trend:'flat'},{parent:'nova_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','nova_st2',200,126,162,66,'',{label:'Session',value:'00:47',trend:'up'},{parent:'nova_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','nova_st3',370,126,162,66,'',{label:'Ping',value:'18ms',delta:'-4',trend:'down'},{parent:'nova_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','nova_st4',540,126,162,66,'',{label:'Trust',value:'98%',trend:'up'},{parent:'nova_tv',tab:0,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_tele',30,204,330,150,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:0,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_telbl',42,214,160,12,'TELEMETRY',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:0,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('plot','nova_plot',42,234,306,78,'12,18,14,22,19,28,24,31,27,35',{style:'area',grid:'rows',lineColor:'#F59E0B',fillColor:'#F59E0B33',glow:true},{parent:'nova_tv',tab:0,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','nova_kv',42,318,306,28,'Tick|182 ms|Loss|0.0%',{rowHeight:14},{parent:'nova_tv',tab:0,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_feed',374,204,340,150,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:0,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_feedlbl',386,214,160,12,'ACTIVITY',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:0,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','nova_tl',386,232,316,44,'Boot|Inject|Ready',{progress:0.66},{parent:'nova_tv',tab:0,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','nova_log',386,282,316,62,'INFO|Linked to omen.gg|OK|Handshake done|WARN|Clock drift',{rowHeight:18,padding:6,bg:'#0A0908'},{parent:'nova_tv',tab:0,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_strip',30,362,684,48,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:0,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','nova_ss',42,376,160,18,'Stream-proof',{checked:true},{parent:'nova_tv',tab:0,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_wm',214,376,160,18,'Watermark',{on:true},{parent:'nova_tv',tab:0,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk_menu',400,374,150,22,'Menu',{key:'Insert',mode:'toggle'},{parent:'nova_tv',tab:0,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_panic',570,372,132,24,'Panic',{variant:'outline',bg:'#FF5C5C'},{parent:'nova_tv',tab:0,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_combatL',30,126,330,140,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:1,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_clbl',42,136,160,12,'WEAPON',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_dmg',42,152,306,30,'Damage %',{value:100,max:500,accent:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_rate',42,188,306,30,'Fire rate',{value:100,max:300,accent:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','nova_infammo',42,228,306,18,'Infinite ammo',{checked:true},{parent:'nova_tv',tab:1,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_combatR',374,126,340,140,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:1,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_albl',386,136,160,12,'AIM',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_fov',386,152,316,30,'Aim FOV',{value:42,accent:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_smooth',386,188,316,30,'Smoothing',{value:12,accent:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','nova_bone',386,228,316,26,'Head|Neck|Chest|Pelvis',{},{parent:'nova_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_targets',30,278,684,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:1,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_tlbl',42,288,160,12,'TARGETS',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('table','nova_table',42,304,430,96,'Name|ID|Dist|HP\nVex|7|18m|100\nNova|12|42m|86\nAtlas|3|7m|64',{rowHeight:24,padding:8},{parent:'nova_tv',tab:1,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','nova_acc',620,288,90,90,'Acc',{value:84,accent:'#F59E0B'},{parent:'nova_tv',tab:1,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_shoot',510,288,96,26,'Shoot',{variant:'outline',bg:'#FF5C5C'},{parent:'nova_tv',tab:1,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_grab',510,320,96,26,'Grab',{},{parent:'nova_tv',tab:1,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk_aim',510,352,96,22,'Aim',{key:'Mouse2',mode:'hold'},{parent:'nova_tv',tab:1,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_visA',30,126,220,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:2,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_valbl',42,136,160,12,'OVERLAY',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_opac',42,154,196,30,'Opacity',{value:92,accent:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_scale',42,190,196,30,'UI scale',{value:100,accent:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_vsync',42,228,196,18,'VSync',{on:true},{parent:'nova_tv',tab:2,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_visB',264,126,220,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:2,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_vblbl',276,136,160,12,'ELEMENTS',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_esp',276,154,196,18,'Player ESP',{on:true},{parent:'nova_tv',tab:2,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_box',276,178,196,18,'Boxes',{on:true},{parent:'nova_tv',tab:2,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_skel',276,202,196,18,'Skeleton',{},{parent:'nova_tv',tab:2,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_radar',276,226,196,18,'Radar',{on:true},{parent:'nova_tv',tab:2,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_visC',498,126,216,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:2,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_vclbl',510,136,160,12,'THEME',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','nova_theme',510,154,192,26,'Amber|Carbon|Midnight',{},{parent:'nova_tv',tab:2,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','nova_density',510,188,192,60,'Compact|Comfort',{itemHeight:24,accent:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_visD',30,270,684,140,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:2,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_vdlbl',42,280,200,12,'COLOR CALIBRATION',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','nova_gamma',42,300,300,16,'Gamma',{value:55,segments:12,fill:'#F59E0B',fill2:'#FB923C'},{parent:'nova_tv',tab:2,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_bloom',360,292,160,30,'Bloom',{value:30,accent:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_contrast',536,292,160,30,'Contrast',{value:60,accent:'#F59E0B'},{parent:'nova_tv',tab:2,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','nova_rainbow',42,336,300,18,'Rainbow accents',{},{parent:'nova_tv',tab:2,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','nova_motion',42,364,300,18,'Reduce motion',{},{parent:'nova_tv',tab:2,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_resetvis',536,340,160,26,'Reset visuals',{variant:'outline'},{parent:'nova_tv',tab:2,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_mapcard',30,126,330,284,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:3,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','nova_map',42,138,306,220,'Sector 7',{markers:7,grid:true,gridSize:26,showPlayer:true,playerAngle:45,cone:true,bg:'#0A0908',markerColor:'#F59E0B',playerColor:'#FFFFFF'},{parent:'nova_tv',tab:3,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','nova_zone',42,372,306,16,'Zone control',{value:64,segments:10,fill:'#F59E0B',fill2:'#FB923C'},{parent:'nova_tv',tab:3,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_wplist',374,126,340,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:3,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_wplbl',386,136,160,12,'WAYPOINTS',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:3,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('list','nova_wpl',386,152,316,94,'Bank [214, 812]|Casino [45, 900]|Depot [812, 214]',{itemHeight:28},{parent:'nova_tv',tab:3,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_wpops',374,266,340,144,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:3,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('input','nova_wpname',386,278,200,26,'Waypoint name',{},{parent:'nova_tv',tab:3,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_wpsave',598,278,104,26,'Save',{},{parent:'nova_tv',tab:3,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_wptp',386,310,150,26,'Teleport',{variant:'outline',bg:'#F59E0B'},{parent:'nova_tv',tab:3,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_wpdel',548,310,154,26,'Delete',{variant:'outline',bg:'#FF5C5C'},{parent:'nova_tv',tab:3,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_wpshare',386,344,316,18,'Share with squad',{},{parent:'nova_tv',tab:3,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_wpzoom',386,368,316,28,'Map zoom',{value:100,accent:'#F59E0B'},{parent:'nova_tv',tab:3,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_squad',30,126,330,284,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:4,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_sqlbl',42,136,160,12,'SQUAD',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:4,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','nova_u1',42,154,306,52,'Nova|Squad lead|Online',{avatarSize:32,bg:'#141210',statusColor:'#22C55E'},{parent:'nova_tv',tab:4,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','nova_u2',42,214,306,52,'Vex|Breacher|Away',{avatarSize:32,bg:'#141210',statusColor:'#FBBF24'},{parent:'nova_tv',tab:4,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','nova_u3',42,274,306,52,'Atlas|Support|Online',{avatarSize:32,bg:'#141210',statusColor:'#22C55E'},{parent:'nova_tv',tab:4,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_invite',42,338,306,26,'Invite to squad',{},{parent:'nova_tv',tab:4,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_chat',374,126,340,284,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:4,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_chatlbl',386,136,160,12,'COMMS',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:4,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','nova_chatlog',386,154,316,150,'INFO|Nova: pushing B|OK|Vex: covering you|WARN|Atlas: low HP|INFO|Echo joined',{rowHeight:22,padding:8,bg:'#0A0908'},{parent:'nova_tv',tab:4,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('input','nova_msg',386,316,250,28,'Message squad...',{},{parent:'nova_tv',tab:4,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_send',646,316,56,28,'Send',{},{parent:'nova_tv',tab:4,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','nova_mute',386,356,316,18,'Mute notifications',{},{parent:'nova_tv',tab:4,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_binds',30,126,330,140,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:5,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_bindlbl',42,136,160,12,'KEYBINDS',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:5,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk1',42,154,306,22,'Menu',{key:'Insert',mode:'toggle'},{parent:'nova_tv',tab:5,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk2',42,182,306,22,'Freecam',{key:'F4',mode:'toggle'},{parent:'nova_tv',tab:5,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk3',42,210,306,22,'Panic',{key:'Delete',mode:'hold'},{parent:'nova_tv',tab:5,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','nova_hk4',42,238,306,22,'Radar',{key:'F8',mode:'toggle'},{parent:'nova_tv',tab:5,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_prefs',374,126,340,140,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:5,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_preflbl',386,136,160,12,'PREFERENCES',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:5,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','nova_lang',386,154,316,26,'English|Deutsch|Français|Español',{},{parent:'nova_tv',tab:5,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','nova_maxfps',386,188,316,26,'Max FPS',{value:144,min:30,max:360,step:6},{parent:'nova_tv',tab:5,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','nova_autostart',386,226,316,18,'Launch with game',{on:true},{parent:'nova_tv',tab:5,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','nova_misc',30,278,684,132,'',{rounding:10,bg:'#0F0E0C'},{parent:'nova_tv',tab:5,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','nova_misclbl',42,288,160,12,'MAINTENANCE',{fontSize:8,bold:true,color:'#F59E0B'},{parent:'nova_tv',tab:5,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_export',42,308,200,26,'Export config',{},{parent:'nova_tv',tab:5,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_import',258,308,200,26,'Import config',{variant:'outline'},{parent:'nova_tv',tab:5,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','nova_reset',474,308,200,26,'Reset all',{variant:'outline',bg:'#FF5C5C'},{parent:'nova_tv',tab:5,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','nova_hold',42,348,300,28,'Hold delay',{value:15,accent:'#F59E0B'},{parent:'nova_tv',tab:5,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','nova_logs',384,354,300,18,'Write debug log',{checked:true},{parent:'nova_tv',tab:5,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','nova_bar',16,436,728,20,'NOVA v1.2 · amber channel · 3/64 online',{},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","nova_selfA",30,126,330,284,"",{"rounding":10,"bg":"#0F0E0C"},{parent:"nova_tv",tab:6,anim:{type:"fade",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","nova_selfAl",42,138,240,12,"SELF / MOVEMENT",{"fontSize":8,"bold":true,"color":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"slideUp",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","nova_self_spd",42,160,306,30,"Walk speed",{"value":62,"accent":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"slideDown",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","nova_self_jmp",42,196,306,30,"Jump height",{"value":48,"accent":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"slideLeft",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","nova_self_grav",42,232,306,30,"Gravity scale",{"value":55,"accent":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"slideRight",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_self_noclip",42,272,150,18,"No-clip",{"checked":true},{parent:"nova_tv",tab:6,anim:{type:"pop",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_self_fly",200,272,148,18,"Fly mode",{},{parent:"nova_tv",tab:6,anim:{type:"zoom",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_self_infjmp",42,298,150,18,"Infinite jump",{},{parent:"nova_tv",tab:6,anim:{type:"pulse",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_self_sprint",200,298,148,18,"Always sprint",{"checked":true},{parent:"nova_tv",tab:6,anim:{type:"fade",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","nova_self_key",42,326,306,22,"Sprint key",{"key":"Shift","mode":"hold"},{parent:"nova_tv",tab:6,anim:{type:"slideUp",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("button","nova_self_apply",42,360,148,26,"Apply",{"variant":"solid","bg":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"slideDown",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("button","nova_self_reset",200,360,148,26,"Reset",{"variant":"outline"},{parent:"nova_tv",tab:6,anim:{type:"slideLeft",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","nova_selfB",374,126,180,284,"",{"rounding":10,"bg":"#0F0E0C"},{parent:"nova_tv",tab:6,anim:{type:"slideRight",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("gauge","nova_self_stam",396,150,136,136,"Stamina",{"value":74,"fill":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"pop",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("keyvalue","nova_self_kv",386,300,156,90,"Health|124|Armour|80|Stamina|74|Hunger|36",{},{parent:"nova_tv",tab:6,anim:{type:"zoom",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","nova_selfC",568,126,162,284,"",{"rounding":10,"bg":"#0F0E0C"},{parent:"nova_tv",tab:6,anim:{type:"pulse",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("text","nova_selfCl",580,138,140,12,"QUICK TOGGLES",{"fontSize":8,"bold":true,"color":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"fade",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("toggle","nova_self_tg1",580,160,138,18,"God mode",{},{parent:"nova_tv",tab:6,anim:{type:"slideUp",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("toggle","nova_self_tg2",580,184,138,18,"Infinite ammo",{"checked":true},{parent:"nova_tv",tab:6,anim:{type:"slideDown",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("toggle","nova_self_tg3",580,208,138,18,"No fall damage",{},{parent:"nova_tv",tab:6,anim:{type:"slideLeft",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("toggle","nova_self_tg4",580,232,138,18,"Freeze stats",{},{parent:"nova_tv",tab:6,anim:{type:"slideRight",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("segmentbar","nova_self_seg",580,262,138,16,"Stamina",{"value":74,"segments":10,"fill":"#F59E0B"},{parent:"nova_tv",tab:6,anim:{type:"pop",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("led","nova_self_led",580,292,138,18,"Self online",{"on":true},{parent:"nova_tv",tab:6,anim:{type:"zoom",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("chip","nova_self_chip",580,318,138,18,"SYNCED",{},{parent:"nova_tv",tab:6,anim:{type:"pulse",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("text","nova_self_note",580,346,138,48,"Tune once, reuse across every session.",{"fontSize":9,"color":"#8F8A80"},{parent:"nova_tv",tab:6,anim:{type:"fade",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","nova_admA",30,126,440,284,"",{"rounding":10,"bg":"#0F0E0C"},{parent:"nova_tv",tab:7,anim:{type:"slideUp",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("text","nova_admAl",42,138,240,12,"ADMINISTRATION",{"fontSize":8,"bold":true,"color":"#F59E0B"},{parent:"nova_tv",tab:7,anim:{type:"slideDown",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","nova_adm1",42,160,416,48,"Nova|Owner|Online",{},{parent:"nova_tv",tab:7,anim:{type:"slideLeft",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","nova_adm2",42,214,416,48,"Kite|Moderator|Online",{},{parent:"nova_tv",tab:7,anim:{type:"slideRight",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","nova_adm3",42,268,416,48,"Rune|Trial|Away",{},{parent:"nova_tv",tab:7,anim:{type:"pop",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_adm_silent",42,326,200,18,"Silent moderation",{},{parent:"nova_tv",tab:7,anim:{type:"zoom",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","nova_adm_audit",260,326,170,18,"Audit actions",{"checked":true},{parent:"nova_tv",tab:7,anim:{type:"pulse",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","nova_adm_key",42,356,416,22,"Admin panel key",{"key":"F8","mode":"toggle"},{parent:"nova_tv",tab:7,anim:{type:"fade",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","nova_repA",486,126,244,284,"",{"rounding":10,"bg":"#0F0E0C"},{parent:"nova_tv",tab:7,anim:{type:"slideUp",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("text","nova_repAl",498,138,220,12,"REPORTS",{"fontSize":8,"bold":true,"color":"#F59E0B"},{parent:"nova_tv",tab:7,anim:{type:"slideDown",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("list","nova_rep_list",498,162,220,110,"Spam|Aim assist|Toxicity|Bug abuse",{"itemHeight":26,"selected":0},{parent:"nova_tv",tab:7,anim:{type:"slideLeft",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("textarea","nova_rep_note",498,282,220,58,"Describe the issue...",{},{parent:"nova_tv",tab:7,anim:{type:"slideRight",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("button","nova_rep_send",498,350,104,26,"Submit",{"variant":"solid","bg":"#F59E0B"},{parent:"nova_tv",tab:7,anim:{type:"pop",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("button","nova_rep_skip",614,350,104,26,"Dismiss",{"variant":"outline"},{parent:"nova_tv",tab:7,anim:{type:"zoom",delay:0.36,duration:0.45}}));
  },
  'window:vex':function(y){
    y.pages=[createPage('vex1','Vex — Deck')];
    y.startPage='vex1';
    y.background={effect:'scanlines',count:0,speed:0.5,opacity:0.14,size:1,color:'#EF4444',color2:'#7A1F1F'};
    y.pages[0].widgets.push(W('panel','vex_hdr',16,14,728,44,'',{rounding:10,bg:'#0E0808'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_brand',30,22,120,26,'VEX',{fontSize:18,bold:true,color:'#EF4444'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_ver',132,26,46,18,'v2.0',{},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','vex_led',190,26,96,18,'ARMED',{on:true,blink:true,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_clock',560,26,172,18,'SESSION 00:47:12',{fontSize:9,color:'#8A7A7A',align:'right'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','vex_tv',16,64,728,352,'Deck|Modules|Targets|Intel|Uplink|Binds|System|Motion',{selected:0,variant:'pill',vertical:true,itemHeight:46,spacing:2,padding:10,accent:'#EF4444',bg:'#0E0808',hover:'#EF444422',textColor:'#8A7A7A',activeText:'#FFFFFF',bodyBg:'#070505',bodyBorder:'#241414',rounding:10,borderSize:1},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','vex_st1',74,78,156,60,'',{label:'Players',value:'3 / 64',trend:'flat'},{parent:'vex_tv',tab:0,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','vex_st2',236,78,156,60,'',{label:'Session',value:'00:47',trend:'up'},{parent:'vex_tv',tab:0,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','vex_st3',398,78,156,60,'',{label:'Ping',value:'18ms',delta:'-4',trend:'down'},{parent:'vex_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','vex_st4',560,78,172,60,'',{label:'Threat',value:'LOW',trend:'down'},{parent:'vex_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_consolecard',74,150,660,150,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_conslbl',86,160,200,12,'CONSOLE',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:0,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','vex_console',86,178,636,112,'INFO|Vex core attached|OK|Signature table loaded|WARN|Target 7 is spectating|INFO|Freecam armed|OK|Config synced',{rowHeight:18,padding:8,bg:'#0A0606'},{parent:'vex_tv',tab:0,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_strip',74,312,660,92,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:0,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_seg1',86,326,300,16,'Integrity',{value:72,segments:12,fill:'#EF4444',fill2:'#F59E0B'},{parent:'vex_tv',tab:0,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_seg2',86,352,300,16,'Ammo',{value:45,segments:12,fill:'#22C55E',fill2:'#EF4444'},{parent:'vex_tv',tab:0,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','vex_prog',86,378,300,8,'',{value:0.72,stripes:true,fill:'#EF4444'},{parent:'vex_tv',tab:0,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('gauge','vex_gauge',420,318,84,84,'CPU',{value:48,thickness:7,fill:'#EF4444',arc:'#241414'},{parent:'vex_tv',tab:0,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','vex_ring',516,318,84,84,'Safe',{value:100,thickness:6,accent:'#22C55E'},{parent:'vex_tv',tab:0,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_armed',618,326,104,18,'ARMED',{color:'#EF4444'},{parent:'vex_tv',tab:0,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','vex_autoshot',618,354,104,18,'Clips',{checked:true},{parent:'vex_tv',tab:0,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_treecard',74,78,300,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:1,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_treelbl',86,88,200,12,'MODULE TREE',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('treeview','vex_tree',86,108,276,282,'Combat > Aimbot > FOV;Combat > Triggerbot;Visuals > ESP > Boxes;Visuals > Radar;World > Waypoints;System > Config',{rowHeight:20,indent:14,guides:true,markerColor:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_modcard',386,78,348,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:1,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_modlbl',398,88,200,12,'MODULE OPTIONS',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_esp',398,110,324,18,'ESP master',{on:true},{parent:'vex_tv',tab:1,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_aim',398,134,324,18,'Aim assist',{on:true},{parent:'vex_tv',tab:1,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_loot',398,158,324,18,'Loot filter',{},{parent:'vex_tv',tab:1,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_radar',398,182,324,18,'Radar sweep',{on:true},{parent:'vex_tv',tab:1,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_range',398,214,324,30,'Visual range',{value:55,accent:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_fov',398,250,324,30,'Aim FOV',{value:42,accent:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_smooth',398,286,324,30,'Smoothing',{value:12,accent:'#EF4444'},{parent:'vex_tv',tab:1,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','vex_maxt',398,326,324,26,'Max targets',{value:8,min:1,max:32},{parent:'vex_tv',tab:1,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','vex_silent',398,362,324,18,'Silent aim',{},{parent:'vex_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_targetcard',74,78,440,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:2,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_targetlbl',86,88,200,12,'TARGETS',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('table','vex_table',86,110,416,282,'Name|ID|Dist|HP|Threat\nVex|7|18m|100|HIGH\nNova|12|42m|86|LOW\nAtlas|3|7m|64|MED\nEcho|21|120m|100|LOW\nMod3|12|9m|42|HIGH',{rowHeight:30,padding:8,headerRow:true},{parent:'vex_tv',tab:2,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_actcard',526,78,208,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:2,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_actlbl',538,88,200,12,'ACTIONS',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_grange',538,106,184,30,'Grab range',{value:8,accent:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_shoot',538,146,184,26,'Shoot',{variant:'outline',bg:'#FF5C5C'},{parent:'vex_tv',tab:2,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_grab',538,178,184,26,'Grab player',{},{parent:'vex_tv',tab:2,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_tp',538,210,184,26,'Teleport',{variant:'outline',bg:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_spec',538,242,184,26,'Spectate',{},{parent:'vex_tv',tab:2,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk_grab',538,276,184,22,'Grab key',{key:'G',mode:'hold'},{parent:'vex_tv',tab:2,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('led','vex_lock',538,306,184,18,'Target locked',{on:true,blink:true,dotSize:7},{parent:'vex_tv',tab:2,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_targetseg',538,332,184,16,'Aim',{value:60,segments:10,fill:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_danger',538,358,184,18,'2 HIGH THREAT',{color:'#EF4444'},{parent:'vex_tv',tab:2,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_mapcard',74,78,300,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:3,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','vex_map',86,100,276,246,'Sector 7',{markers:7,grid:true,gridSize:24,showPlayer:true,playerAngle:40,cone:true,bg:'#0A0606',markerColor:'#EF4444',playerColor:'#FFFFFF'},{parent:'vex_tv',tab:3,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_zones',86,358,276,16,'Zone control',{value:55,segments:10,fill:'#EF4444',fill2:'#F59E0B'},{parent:'vex_tv',tab:3,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_intelkv',386,78,348,132,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:3,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_intellbl',398,88,200,12,'INTEL',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:3,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','vex_kv',398,108,324,88,'Admins|2|Mods|3|Hidden|1|Reports|4|Ping|18ms',{rowHeight:16},{parent:'vex_tv',tab:3,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_intellog',386,222,348,182,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:3,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_intelloglbl',398,232,200,12,'EVENT LOG',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:3,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','vex_log',398,250,324,138,'WARN|AdminOne is watching|INFO|Nova moved to Sector 4|OK|Waypoint saved|ERROR|Clip export failed',{rowHeight:20,padding:8,bg:'#0A0606'},{parent:'vex_tv',tab:3,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_linkcard',74,78,330,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:4,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_linklbl',86,88,200,12,'UPLINK',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:4,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','vex_linkkv',86,108,306,86,'Server|vex-7fa2|Host|vex.gg:27015|Region|EU-West|lost|0.0%',{rowHeight:16},{parent:'vex_tv',tab:4,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('plot','vex_ping',86,204,306,72,'18,21,19,24,22,18,20,17,19,18',{style:'line',lineColor:'#EF4444',grid:'rows'},{parent:'vex_tv',tab:4,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','vex_sync',86,290,306,10,'',{value:0.82,stripes:true,fill:'#EF4444'},{parent:'vex_tv',tab:4,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_synclbl',86,308,306,12,'CONFIG SYNC 82%',{fontSize:8,color:'#8B8FA3'},{parent:'vex_tv',tab:4,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_quality',86,332,306,16,'Link quality',{value:88,segments:12,fill:'#22C55E'},{parent:'vex_tv',tab:4,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_online',86,360,140,18,'ONLINE',{color:'#22C55E'},{parent:'vex_tv',tab:4,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_actions',416,78,318,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:4,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_act2lbl',428,88,200,12,'SESSION TOOLS',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:4,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('input','vex_key',428,110,294,28,'Paste license key...',{icon:'lock',password:true},{parent:'vex_tv',tab:4,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_apply',428,150,294,26,'Apply key',{},{parent:'vex_tv',tab:4,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_timeout',428,190,294,30,'Timeout',{value:30,accent:'#EF4444'},{parent:'vex_tv',tab:4,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_auto',428,232,294,18,'Auto-reconnect',{on:true},{parent:'vex_tv',tab:4,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','vex_tele',428,258,294,18,'Send telemetry',{checked:true},{parent:'vex_tv',tab:4,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_copy',428,292,294,26,'Copy server IP',{variant:'outline',bg:'#EF4444'},{parent:'vex_tv',tab:4,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_disc',428,324,294,26,'Disconnect',{variant:'outline',bg:'#FF5C5C'},{parent:'vex_tv',tab:4,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_linknote',428,360,294,28,'Uplink data is signed before it leaves the client.',{fontSize:9,color:'#7A6A6A',wrap:true},{parent:'vex_tv',tab:4,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_bindcard',74,78,660,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:5,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_bindlbl',86,88,200,12,'KEYBINDS',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:5,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk1',86,108,300,24,'Menu',{key:'Insert',mode:'toggle'},{parent:'vex_tv',tab:5,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk2',86,140,300,24,'Freecam',{key:'F4',mode:'toggle'},{parent:'vex_tv',tab:5,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk3',86,172,300,24,'Aim',{key:'Mouse2',mode:'hold'},{parent:'vex_tv',tab:5,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk4',86,204,300,24,'Panic',{key:'Delete',mode:'hold'},{parent:'vex_tv',tab:5,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk5',402,108,306,24,'ESP',{key:'F7',mode:'toggle'},{parent:'vex_tv',tab:5,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk6',402,140,306,24,'Radar',{key:'F8',mode:'toggle'},{parent:'vex_tv',tab:5,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk7',402,172,306,24,'Grab',{key:'G',mode:'hold'},{parent:'vex_tv',tab:5,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','vex_hk8',402,204,306,24,'Screenshot',{key:'F9',mode:'hold'},{parent:'vex_tv',tab:5,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','vex_mode',86,244,300,28,'Hold|Toggle|Always',{},{parent:'vex_tv',tab:5,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_wait',86,280,300,24,'Press any key to rebind…',{},{parent:'vex_tv',tab:5,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_bindnote',86,316,636,28,'Right-click a bind to switch Hold / Toggle / Always-on. Binds persist with the config.',{fontSize:9,color:'#7A6A6A',wrap:true},{parent:'vex_tv',tab:5,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_hold',402,244,306,28,'Hold delay',{value:15,accent:'#EF4444'},{parent:'vex_tv',tab:5,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_bindreset',402,280,306,24,'Reset all binds',{variant:'outline'},{parent:'vex_tv',tab:5,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_sysA',74,78,210,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:6,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_sysAlbl',86,88,180,12,'RENDER',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','vex_api',86,108,186,28,'DirectX 11|DirectX 12|Vulkan|OpenGL',{},{parent:'vex_tv',tab:6,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_opac',86,146,186,30,'Overlay opacity',{value:92,accent:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','vex_scale',86,182,186,30,'UI scale',{value:100,accent:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_vsync',86,222,186,18,'VSync',{on:true},{parent:'vex_tv',tab:6,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','vex_hw',86,246,186,18,'Hardware cursor',{on:true},{parent:'vex_tv',tab:6,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','vex_rgb',86,270,186,18,'RGB accent',{},{parent:'vex_tv',tab:6,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','vex_fps',86,298,84,84,'FPS',{value:144,max:240,thickness:6,accent:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_sysB',296,78,210,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:6,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_sysBlbl',308,88,180,12,'BEHAVIOUR',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','vex_prio',308,108,186,78,'Low|Normal|High',{itemHeight:24,accent:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','vex_threads',308,196,186,26,'Threads',{value:4,min:1,max:16},{parent:'vex_tv',tab:6,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','vex_fpscap',308,232,186,26,'FPS cap',{value:144,min:30,max:360,step:6},{parent:'vex_tv',tab:6,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','vex_minimal',308,268,186,18,'Minimal mode',{},{parent:'vex_tv',tab:6,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','vex_dbg',308,292,186,18,'Debug overlay',{},{parent:'vex_tv',tab:6,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','vex_health',308,322,186,16,'Health',{value:78,segments:10,fill:'#22C55E'},{parent:'vex_tv',tab:6,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','vex_sysC',518,78,216,326,'',{rounding:10,bg:'#100A0A'},{parent:'vex_tv',tab:6,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','vex_sysClbl',530,88,180,12,'MAINTENANCE',{fontSize:8,bold:true,color:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','vex_syskv',530,108,192,84,'Build|2.0.14|Branch|stable|Uptime|01:24',{rowHeight:18},{parent:'vex_tv',tab:6,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_export',530,202,192,26,'Export config',{},{parent:'vex_tv',tab:6,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_import',530,234,192,26,'Import config',{variant:'outline'},{parent:'vex_tv',tab:6,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_update',530,266,192,26,'Check updates',{variant:'outline',bg:'#EF4444'},{parent:'vex_tv',tab:6,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','vex_wipe',530,298,192,26,'Wipe settings',{variant:'outline',bg:'#FF5C5C'},{parent:'vex_tv',tab:6,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('led','vex_build',530,336,192,18,'Stable build',{on:true,dotSize:7},{parent:'vex_tv',tab:6,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','vex_cheat',530,362,192,18,'ANTI-CHEAT: CLEAN',{color:'#22C55E'},{parent:'vex_tv',tab:6,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','vex_bar',16,424,728,18,'VEX v2.0 · session 00:47:12 · 3/64 players',{},{anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","vex_motA",74,78,330,326,"",{"rounding":10,"bg":"#140C0C"},{parent:"vex_tv",tab:7,anim:{type:"fade",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","vex_motAl",86,90,240,12,"MOTION",{"fontSize":8,"bold":true,"color":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideUp",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","vex_mot_spd",86,112,306,30,"Move speed",{"value":62,"accent":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideDown",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","vex_mot_jmp",86,148,306,30,"Jump height",{"value":48,"accent":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideLeft",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","vex_mot_grav",86,184,306,30,"Gravity",{"value":55,"accent":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideRight",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","vex_mot_dash",86,220,306,30,"Dash distance",{"value":40,"accent":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"pop",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","vex_mot_noclip",86,260,150,18,"No-clip",{"checked":true},{parent:"vex_tv",tab:7,anim:{type:"zoom",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","vex_mot_fly",244,260,148,18,"Fly",{},{parent:"vex_tv",tab:7,anim:{type:"pulse",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","vex_mot_infjmp",86,286,150,18,"Infinite jump",{},{parent:"vex_tv",tab:7,anim:{type:"fade",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","vex_mot_bhop",244,286,148,18,"Auto bhop",{"checked":true},{parent:"vex_tv",tab:7,anim:{type:"slideUp",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","vex_mot_key",86,318,306,22,"Dash key",{"key":"Shift","mode":"hold"},{parent:"vex_tv",tab:7,anim:{type:"slideDown",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("segmentbar","vex_mot_seg",86,350,306,16,"Stamina",{"value":74,"fill":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideLeft",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("button","vex_mot_apply",86,376,148,26,"Apply",{"variant":"solid","bg":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"slideRight",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("button","vex_mot_reset",244,376,148,26,"Reset",{"variant":"outline"},{parent:"vex_tv",tab:7,anim:{type:"pop",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","vex_motB",416,78,318,326,"",{"rounding":10,"bg":"#140C0C"},{parent:"vex_tv",tab:7,anim:{type:"zoom",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("text","vex_motBl",428,90,220,12,"SELF DIAGNOSTICS",{"fontSize":8,"bold":true,"color":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"pulse",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("gauge","vex_mot_stam",440,116,120,120,"Stamina",{"value":74,"fill":"#EF4444"},{parent:"vex_tv",tab:7,anim:{type:"fade",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("gauge","vex_mot_arm",576,116,120,120,"Armour",{"value":80,"fill":"#F59E0B"},{parent:"vex_tv",tab:7,anim:{type:"slideUp",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("keyvalue","vex_mot_kv",428,252,294,80,"Health|124|Speed|7.4|State|Grounded|Buffs|3",{},{parent:"vex_tv",tab:7,anim:{type:"slideDown",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("led","vex_mot_led",428,344,294,18,"Movement hooked",{"on":true},{parent:"vex_tv",tab:7,anim:{type:"slideLeft",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("text","vex_mot_note",428,370,294,24,"Changes apply on the next frame.",{"fontSize":9,"color":"#8A7A7A"},{parent:"vex_tv",tab:7,anim:{type:"slideRight",delay:0.04,duration:0.45}}));
    fitVerticalRail(y,'vex_tv',116);
  },
  'window:atlas':function(y){
    y.pages=[createPage('atlas1','Atlas — Overview')];
    y.startPage='atlas1';
    y.background={effect:'hexagons',count:0,speed:0.5,opacity:0.12,size:1.2,color:'#34D399',color2:'#81C784'};
    y.pages[0].widgets.push(W('panel','atlas_hdr',16,14,728,48,'',{rounding:10,bg:'#0B120D'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_brand',30,22,110,26,'ATLAS',{fontSize:18,bold:true,color:'#34D399'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('breadcrumb','atlas_crumb',142,26,190,18,'Atlas|Session',{items:'Atlas|Session',separator:'/',activeColor:'#FFFFFF'},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','atlas_led',350,26,92,18,'Synced',{on:true,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','atlas_find',456,24,172,24,'',{placeholder:'Search atlas...'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','atlas_ver',640,26,48,18,'v3',{},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','atlas_badge',694,24,38,20,'EU',{},{anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','atlas_tv',16,74,728,348,'Overview|Sessions|Map|Roster|Config|Ops|Admin',{selected:0,variant:'underline',itemHeight:34,spacing:8,padding:8,accent:'#34D399',bg:'#0B120D',hover:'#34D39922',textColor:'#7E8F84',activeText:'#FFFFFF',bodyBg:'#070C09',bodyBorder:'#152019',rounding:10,borderSize:1},{anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_treecard',30,120,240,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_treelbl',42,130,180,12,'ATLAS INDEX',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('treeview','atlas_tree',42,150,216,246,'World > Zones > Sector 7;World > Zones > Sector 4;Sessions > Live > EU-West;Sessions > History;Roster > Squad;Config > Sync',{rowHeight:20,indent:14,guides:true,markerColor:'#34D399'},{parent:'atlas_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_healthcard',282,120,220,150,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:0,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_healthlbl',294,130,180,12,'NODE HEALTH',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:0,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('gauge','atlas_g1',294,150,90,90,'CPU',{value:68,thickness:7,fill:'#34D399',arc:'#152019'},{parent:'atlas_tv',tab:0,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('gauge','atlas_g2',398,150,90,90,'MEM',{value:42,thickness:7,fill:'#A3E635',arc:'#152019'},{parent:'atlas_tv',tab:0,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_plotcard',282,282,220,128,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:0,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('plot','atlas_plot',294,300,196,98,'12,18,14,22,19,28,24,31,27,35',{style:'area',lineColor:'#34D399',fillColor:'#34D39933',grid:'rows'},{parent:'atlas_tv',tab:0,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_people',514,120,218,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:0,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_peoplelbl',526,130,180,12,'ONLINE',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:0,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_u1',526,150,194,48,'Nova|Squad lead|Online',{avatarSize:28,bg:'#0F1712',statusColor:'#22C55E'},{parent:'atlas_tv',tab:0,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_u2',526,202,194,48,'Vex|Breacher|Away',{avatarSize:28,bg:'#0F1712',statusColor:'#FBBF24'},{parent:'atlas_tv',tab:0,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_u3',526,254,194,48,'Atlas|Support|Online',{avatarSize:28,bg:'#0F1712',statusColor:'#22C55E'},{parent:'atlas_tv',tab:0,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_u4',526,306,194,48,'Echo|Scout|Busy',{avatarSize:28,bg:'#0F1712',statusColor:'#F87171'},{parent:'atlas_tv',tab:0,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_invite',526,366,194,26,'Invite player',{},{parent:'atlas_tv',tab:0,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_tablecard',30,120,440,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:1,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_tablelbl',42,130,200,12,'SESSIONS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:1,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('table','atlas_table',42,150,416,246,'Host|Region|Ping|Players|Trust\nEU-01|Frankfurt|18ms|3/64|98\nEU-02|London|24ms|12/64|94\nNA-04|Dallas|112ms|54/64|88',{rowHeight:30,padding:8},{parent:'atlas_tv',tab:1,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_sessionops',482,120,250,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:1,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_soplbl',494,130,200,12,'SESSION OPS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:1,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','atlas_skv',494,150,226,86,'Server|EU-01|Session|01:24|Tick|182 ms|Loss|0.0%',{rowHeight:16},{parent:'atlas_tv',tab:1,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('input','atlas_join',494,246,226,28,'Server address...',{},{parent:'atlas_tv',tab:1,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_connect',494,282,226,26,'Connect',{},{parent:'atlas_tv',tab:1,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_leave',494,314,226,26,'Leave session',{variant:'outline',bg:'#FF5C5C'},{parent:'atlas_tv',tab:1,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','atlas_autojoin',494,352,226,18,'Auto-join on launch',{on:true},{parent:'atlas_tv',tab:1,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','atlas_private',494,376,226,18,'Private session',{},{parent:'atlas_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_mapcard',30,120,330,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:2,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','atlas_map',42,140,306,230,'Sector 7',{markers:6,grid:true,gridSize:24,showPlayer:true,playerAngle:45,cone:true,bg:'#070C09',markerColor:'#34D399',playerColor:'#FFFFFF'},{parent:'atlas_tv',tab:2,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','atlas_zones',42,378,306,16,'Zone control',{value:64,segments:10,fill:'#34D399',fill2:'#A3E635'},{parent:'atlas_tv',tab:2,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_wpcard',372,120,360,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:2,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_wplbl',384,130,200,12,'WAYPOINTS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:2,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('list','atlas_wpl',384,150,336,120,'Bank [214, 812]|Casino [45, 900]|Gun stash [812, 214]|Garage [120, 460]',{itemHeight:28},{parent:'atlas_tv',tab:2,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','atlas_zoom',384,282,336,30,'Map zoom',{value:100,accent:'#34D399'},{parent:'atlas_tv',tab:2,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_savewp',384,320,160,26,'Save position',{},{parent:'atlas_tv',tab:2,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_delwp',560,320,160,26,'Delete',{variant:'outline',bg:'#FF5C5C'},{parent:'atlas_tv',tab:2,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','atlas_sharewp',384,356,336,18,'Share waypoints with squad',{},{parent:'atlas_tv',tab:2,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_rostertable',30,120,350,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:3,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_rostlbl',42,130,200,12,'ROSTER',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:3,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('table','atlas_roster',42,150,326,246,'Name|Role|Dist|HP\nVex|Breacher|18m|100\nNova|Lead|42m|86\nAtlas|Support|7m|64\nEcho|Scout|120m|100',{rowHeight:28,padding:8},{parent:'atlas_tv',tab:3,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_rosterops',392,120,340,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:3,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_ropslbl',404,130,200,12,'MEMBER OPS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:3,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_r1',404,150,316,48,'Vex|Breacher|Online',{avatarSize:28,bg:'#0F1712'},{parent:'atlas_tv',tab:3,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','atlas_r2',404,202,316,48,'Nova|Lead|Online',{avatarSize:28,bg:'#0F1712'},{parent:'atlas_tv',tab:3,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_promote',404,262,150,26,'Promote',{},{parent:'atlas_tv',tab:3,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_kick',570,262,150,26,'Kick',{variant:'outline',bg:'#FF5C5C'},{parent:'atlas_tv',tab:3,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','atlas_voice',404,300,316,30,'Voice volume',{value:70,accent:'#34D399'},{parent:'atlas_tv',tab:3,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','atlas_muteall',404,340,316,18,'Mute all',{},{parent:'atlas_tv',tab:3,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','atlas_follow',404,366,316,18,'Follow squad leader',{},{parent:'atlas_tv',tab:3,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_cfg',30,120,340,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:4,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_cfglbl',42,130,200,12,'SETTINGS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','atlas_opac',42,150,316,30,'Overlay opacity',{value:92,accent:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','atlas_scale',42,186,316,30,'UI scale',{value:100,accent:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','atlas_volume',42,222,316,30,'Master volume',{value:70,accent:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','atlas_esp',42,262,316,18,'Player ESP',{on:true},{parent:'atlas_tv',tab:4,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','atlas_sound',42,286,316,18,'Alert sounds',{on:true},{parent:'atlas_tv',tab:4,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','atlas_stream',42,310,316,18,'Stream-proof mode',{checked:true},{parent:'atlas_tv',tab:4,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','atlas_gamma',42,344,316,16,'Gamma',{value:55,segments:12,fill:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','atlas_keys',382,120,350,290,'',{rounding:10,bg:'#0C130F'},{parent:'atlas_tv',tab:4,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','atlas_keyslbl',394,130,200,12,'KEYBINDS',{fontSize:8,bold:true,color:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','atlas_hk1',394,150,326,24,'Menu',{key:'Insert',mode:'toggle'},{parent:'atlas_tv',tab:4,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','atlas_hk2',394,182,326,24,'Freecam',{key:'F4',mode:'toggle'},{parent:'atlas_tv',tab:4,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','atlas_hk3',394,214,326,24,'Map',{key:'M',mode:'hold'},{parent:'atlas_tv',tab:4,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','atlas_hk4',394,246,326,24,'Panic',{key:'Delete',mode:'hold'},{parent:'atlas_tv',tab:4,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','atlas_lang',394,284,326,26,'English|Deutsch|Français',{},{parent:'atlas_tv',tab:4,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','atlas_density',394,318,326,62,'Compact|Comfort',{itemHeight:24,layout:'horizontal',accent:'#34D399'},{parent:'atlas_tv',tab:4,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','atlas_reset',394,386,326,22,'Reset settings',{variant:'outline',bg:'#FF5C5C'},{parent:'atlas_tv',tab:4,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','atlas_bar',16,428,728,18,'ATLAS v3 · EU-01 · 3/64 · trust 98%',{},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","atlas_opsA",30,120,330,290,"",{"rounding":10,"bg":"#0C1710"},{parent:"atlas_tv",tab:5,anim:{type:"fade",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","atlas_opsAl",42,132,240,12,"MOVEMENT",{"fontSize":8,"bold":true,"color":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideUp",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_spd",42,154,306,30,"Move speed",{"value":60,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideDown",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_jmp",42,190,306,30,"Jump boost",{"value":44,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideLeft",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_grav",42,226,306,30,"Gravity",{"value":52,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideRight",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_ops_noclip",42,266,150,18,"No-clip",{},{parent:"atlas_tv",tab:5,anim:{type:"pop",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_ops_fly",200,266,148,18,"Fly",{},{parent:"atlas_tv",tab:5,anim:{type:"zoom",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","atlas_ops_movekey",42,296,306,22,"Dash key",{"key":"Shift","mode":"hold"},{parent:"atlas_tv",tab:5,anim:{type:"pulse",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("segmentbar","atlas_ops_seg",42,330,306,16,"Stamina",{"value":74,"fill":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"fade",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("text","atlas_ops_note",42,358,306,40,"Movement presets are shared with the roster overlay.",{"fontSize":9,"color":"#7E8F84"},{parent:"atlas_tv",tab:5,anim:{type:"slideUp",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","atlas_opsB",372,120,360,290,"",{"rounding":10,"bg":"#0C1710"},{parent:"atlas_tv",tab:5,anim:{type:"slideDown",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","atlas_opsBl",384,132,240,12,"ENGAGEMENT",{"fontSize":8,"bold":true,"color":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideLeft",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_dmg",384,154,336,30,"Damage x",{"value":60,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideRight",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_rate",384,190,336,30,"Fire rate",{"value":48,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"pop",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("slider","atlas_ops_spread",384,226,336,30,"Spread",{"value":28,"accent":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"zoom",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_ops_rapid",384,266,160,18,"Rapid fire",{},{parent:"atlas_tv",tab:5,anim:{type:"pulse",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_ops_hit",556,266,164,18,"Hit marker",{"checked":true},{parent:"atlas_tv",tab:5,anim:{type:"fade",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","atlas_ops_key",384,296,336,22,"Combat key",{"key":"F","mode":"hold"},{parent:"atlas_tv",tab:5,anim:{type:"slideUp",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("button","atlas_ops_apply",384,330,160,26,"Apply",{"variant":"solid","bg":"#34D399"},{parent:"atlas_tv",tab:5,anim:{type:"slideDown",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("button","atlas_ops_reset",560,330,160,26,"Reset",{"variant":"outline"},{parent:"atlas_tv",tab:5,anim:{type:"slideLeft",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("segmentbar","atlas_ops_acc",384,366,336,16,"Accuracy",{"value":88,"fill":"#A3E635"},{parent:"atlas_tv",tab:5,anim:{type:"slideRight",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","atlas_admA",30,120,330,290,"",{"rounding":10,"bg":"#0C1710"},{parent:"atlas_tv",tab:6,anim:{type:"pop",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("text","atlas_admAl",42,132,240,12,"ADMINISTRATION",{"fontSize":8,"bold":true,"color":"#34D399"},{parent:"atlas_tv",tab:6,anim:{type:"zoom",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","atlas_adm1",42,154,306,48,"Atlas|Owner|Online",{},{parent:"atlas_tv",tab:6,anim:{type:"pulse",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","atlas_adm2",42,206,306,48,"Mira|Moderator|Online",{},{parent:"atlas_tv",tab:6,anim:{type:"fade",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","atlas_adm3",42,258,306,48,"Juno|Trial|Away",{},{parent:"atlas_tv",tab:6,anim:{type:"slideUp",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_adm_silent",42,316,150,18,"Silent actions",{},{parent:"atlas_tv",tab:6,anim:{type:"slideDown",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","atlas_adm_audit",200,316,160,18,"Audit log",{"checked":true},{parent:"atlas_tv",tab:6,anim:{type:"slideLeft",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","atlas_adm_key",42,346,306,22,"Admin key",{"key":"F8","mode":"toggle"},{parent:"atlas_tv",tab:6,anim:{type:"slideRight",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","atlas_logA",372,120,360,290,"",{"rounding":10,"bg":"#0C1710"},{parent:"atlas_tv",tab:6,anim:{type:"pop",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("text","atlas_logAl",384,132,240,12,"REPORTS & EVENTS",{"fontSize":8,"bold":true,"color":"#34D399"},{parent:"atlas_tv",tab:6,anim:{type:"zoom",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("logpanel","atlas_log",384,154,336,92,"INFO|Session started|OK|Join accepted|WARN|Report filed|INFO|Roster synced",{"rowHeight":15,"padding":6,"bg":"#080F0A"},{parent:"atlas_tv",tab:6,anim:{type:"pulse",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("list","atlas_rep_list",384,256,336,64,"Spam|Aim assist|Toxicity",{"itemHeight":20,"selected":0},{parent:"atlas_tv",tab:6,anim:{type:"fade",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("textarea","atlas_rep_note",384,330,336,40,"Evidence...",{},{parent:"atlas_tv",tab:6,anim:{type:"slideUp",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("button","atlas_rep_send",384,378,160,24,"File report",{"variant":"solid","bg":"#34D399"},{parent:"atlas_tv",tab:6,anim:{type:"slideDown",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("button","atlas_rep_skip",560,378,160,24,"Dismiss",{"variant":"outline"},{parent:"atlas_tv",tab:6,anim:{type:"slideLeft",delay:0.24,duration:0.45}}));
  },
  'window:omenrail':function(y){
    y.pages=[createPage('omr1','Omen Rail — Command')];
    y.startPage='omr1';
    y.background={effect:'grid',count:0,speed:0.5,opacity:0.08,size:1,color:'#22D3EE',color2:'#38BDF8'};
    y.pages[0].widgets.push(W('panel','omr_hdr',16,14,728,48,'',{rounding:10,bg:'#07111A'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_brand',30,22,140,26,'OMEN // RAIL',{fontSize:16,bold:true,color:'#22D3EE'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omr_ver',176,26,56,18,'v0.9',{},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omr_led',240,26,96,18,'Rail online',{on:true,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','omr_find',430,24,180,26,'',{placeholder:'Jump to module...'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omr_kbd',618,26,58,18,'CTRL K',{},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','omr_priv',682,24,50,22,'PRO',{},{anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','omr_tv',16,70,728,354,'Command|Player|Weapon|Vision|World|Network|Settings|Logs',{selected:0,variant:'segment',vertical:true,itemHeight:46,spacing:2,padding:10,accent:'#22D3EE',bg:'#07111A',hover:'#22D3EE22',textColor:'#7C93A8',activeText:'#FFFFFF',bodyBg:'#050C14',bodyBorder:'#122430',rounding:10,borderSize:1},{anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omr_st1',68,82,160,62,'',{label:'Players',value:'3 / 64',trend:'flat'},{parent:'omr_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omr_st2',236,82,160,62,'',{label:'Session',value:'01:24',trend:'up'},{parent:'omr_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omr_st3',404,82,160,62,'',{label:'Ping',value:'18ms',delta:'-4',trend:'down'},{parent:'omr_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omr_st4',572,82,160,62,'',{label:'Risk',value:'LOW',trend:'down'},{parent:'omr_tv',tab:0,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_concard',68,154,664,148,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:0,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_conlbl',80,164,200,12,'COMMAND CONSOLE',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:0,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','omr_console',80,182,640,110,'INFO|Rail attached|OK|Modules loaded|WARN|AdminOne watching|INFO|Session 01:24|OK|Config saved',{rowHeight:18,padding:8,bg:'#050C14'},{parent:'omr_tv',tab:0,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_statuscard',68,314,664,90,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:0,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_health',80,328,280,16,'Health',{value:88,segments:12,fill:'#22D3EE',fill2:'#22C55E'},{parent:'omr_tv',tab:0,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_armor',80,354,280,16,'Armor',{value:64,segments:12,fill:'#A78BFA'},{parent:'omr_tv',tab:0,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','omr_sync',374,330,346,8,'',{value:0.82,stripes:true,fill:'#22D3EE'},{parent:'omr_tv',tab:0,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omr_online',374,350,120,18,'ONLINE',{color:'#22C55E'},{parent:'omr_tv',tab:0,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_ss',506,350,214,18,'Stream-proof',{checked:true},{parent:'omr_tv',tab:0,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_playercard',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:1,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_plbl',80,92,200,12,'PLAYER TUNING',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_speed',80,110,306,30,'Walk speed',{value:62,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_jump',80,146,306,30,'Jump power',{value:48,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_grav',80,182,306,30,'Gravity',{value:100,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_stam',80,218,306,30,'Stamina drain',{value:20,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_noclip',80,258,306,18,'Noclip',{},{parent:'omr_tv',tab:1,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omr_fly',80,282,306,18,'Fly on double jump',{},{parent:'omr_tv',tab:1,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','omr_dash',80,306,306,26,'Dash charges',{value:3,min:0,max:8},{parent:'omr_tv',tab:1,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_infstam',80,342,306,18,'Infinite stamina',{checked:true},{parent:'omr_tv',tab:1,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_playervis',410,82,322,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:1,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_pvlbl',422,92,200,12,'VITALS',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('gauge','omr_hp',440,114,120,120,'HP',{value:86,thickness:8,fill:'#22C55E',arc:'#122430'},{parent:'omr_tv',tab:1,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','omr_stamina',574,114,120,120,'Stam',{value:70,thickness:6,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','omr_stance',422,250,298,74,'Stand|Crouch|Prone',{itemHeight:22,layout:'horizontal',accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_armorval',422,334,298,30,'Armor',{value:64,accent:'#22D3EE'},{parent:'omr_tv',tab:1,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_hunger',422,370,298,16,'Hunger',{value:45,segments:10,fill:'#F59E0B'},{parent:'omr_tv',tab:1,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_weaponcard',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:2,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_wlbl',80,92,200,12,'WEAPON',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_dmg',80,110,306,30,'Damage %',{value:100,max:500,accent:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_rate',80,146,306,30,'Fire rate',{value:100,max:300,accent:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_spread',80,182,306,30,'Spread',{value:0,accent:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_recoil',80,218,306,30,'Recoil',{value:0,accent:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omr_ammo',80,256,306,28,'Standard|Piercing|Explosive|Incendiary',{},{parent:'omr_tv',tab:2,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_infammo',80,294,306,18,'Infinite ammo',{checked:true},{parent:'omr_tv',tab:2,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_rapid',80,318,306,18,'Rapid fire',{},{parent:'omr_tv',tab:2,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk_fire',80,344,306,22,'Fire',{key:'Mouse1',mode:'hold'},{parent:'omr_tv',tab:2,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_weapontable',410,82,322,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:2,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_wtlbl',422,92,200,12,'BALLISTICS',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:2,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('table','omr_ballistics',422,112,298,180,'Range|Drop|Speed\n10m|0.0|820\n50m|0.4|790\n100m|1.2|740\n200m|3.8|690',{rowHeight:26,padding:8},{parent:'omr_tv',tab:2,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('plot','omr_dps',422,304,298,76,'120,140,156,148,172,168,190',{style:'line',lineColor:'#22D3EE',grid:'rows'},{parent:'omr_tv',tab:2,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_visioncard',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:3,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_vlbl',80,92,200,12,'VISION',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:3,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_esp',80,112,306,18,'Player ESP',{on:true},{parent:'omr_tv',tab:3,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_box',80,136,306,18,'Boxes',{on:true},{parent:'omr_tv',tab:3,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_skel',80,160,306,18,'Skeleton',{},{parent:'omr_tv',tab:3,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_name',80,184,306,18,'Name tags',{on:true},{parent:'omr_tv',tab:3,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_distance',80,208,306,18,'Distance tags',{on:true},{parent:'omr_tv',tab:3,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_opac',80,242,306,30,'Overlay opacity',{value:92,accent:'#22D3EE'},{parent:'omr_tv',tab:3,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_range',80,278,306,30,'Visual range',{value:55,accent:'#22D3EE'},{parent:'omr_tv',tab:3,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omr_theme',80,316,306,28,'Cyan|Carbon|Midnight',{},{parent:'omr_tv',tab:3,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_visbar',80,356,306,16,'Draw calls',{value:60,segments:10,fill:'#22D3EE'},{parent:'omr_tv',tab:3,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_visionmap',410,82,322,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:3,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','omr_vmap',422,104,298,210,'Sector 7',{markers:8,grid:true,gridSize:26,showPlayer:true,playerAngle:45,cone:true,bg:'#050C14',markerColor:'#22D3EE',playerColor:'#FFFFFF'},{parent:'omr_tv',tab:3,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','omr_fps',422,326,70,70,'FPS',{value:144,max:240,thickness:5,accent:'#22D3EE'},{parent:'omr_tv',tab:3,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omr_track',506,340,214,18,'Tracking 3 targets',{on:true,blink:true,dotSize:7},{parent:'omr_tv',tab:3,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_rainbow',506,364,214,18,'Rainbow accents',{},{parent:'omr_tv',tab:3,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_worldmap',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:4,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','omr_map',80,104,306,230,'Sector 7',{markers:6,grid:true,gridSize:24,showPlayer:true,playerAngle:30,cone:true,bg:'#050C14',markerColor:'#22D3EE'},{parent:'omr_tv',tab:4,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_zone',80,348,306,16,'Zone control',{value:64,segments:10,fill:'#22D3EE'},{parent:'omr_tv',tab:4,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_wpshare',80,372,306,18,'Share waypoints',{},{parent:'omr_tv',tab:4,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_worldlist',410,82,322,150,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:4,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_wllbl',422,92,200,12,'WAYPOINTS',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:4,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('list','omr_wpl',422,112,298,110,'Bank [214, 812]|Casino [45, 900]|Depot [812, 214]',{itemHeight:28},{parent:'omr_tv',tab:4,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_worldops',410,244,322,160,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:4,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('input','omr_wpname',422,256,190,26,'Waypoint name',{},{parent:'omr_tv',tab:4,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_wpsave',620,256,100,26,'Save',{},{parent:'omr_tv',tab:4,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_wptp',422,290,140,26,'Teleport',{variant:'outline',bg:'#22D3EE'},{parent:'omr_tv',tab:4,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_wpdel',580,290,140,26,'Delete',{variant:'outline',bg:'#FF5C5C'},{parent:'omr_tv',tab:4,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_zoom',422,324,298,28,'Map zoom',{value:100,accent:'#22D3EE'},{parent:'omr_tv',tab:4,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omr_grid',422,362,298,18,'Show grid labels',{},{parent:'omr_tv',tab:4,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_netcard',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:5,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_nlbl',80,92,200,12,'NETWORK',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:5,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omr_netkv',80,112,306,88,'Server|7fa2-91c3|Region|EU-West|Loss|0.0%|Tick|182ms',{rowHeight:16},{parent:'omr_tv',tab:5,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('plot','omr_pingplot',80,212,306,90,'18,21,19,24,22,18,20,17,19,18',{style:'line',lineColor:'#22D3EE',grid:'rows'},{parent:'omr_tv',tab:5,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','omr_sync2',80,316,306,10,'',{value:0.82,stripes:true,fill:'#22D3EE'},{parent:'omr_tv',tab:5,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omr_quality',80,342,306,16,'Link quality',{value:88,segments:12,fill:'#22C55E'},{parent:'omr_tv',tab:5,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_netops',410,82,322,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:5,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_nolbl',422,92,200,12,'CONNECTION',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:5,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('input','omr_addr',422,112,298,28,'Server address...',{},{parent:'omr_tv',tab:5,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_join',422,150,298,26,'Connect',{},{parent:'omr_tv',tab:5,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_leave',422,182,298,26,'Disconnect',{variant:'outline',bg:'#FF5C5C'},{parent:'omr_tv',tab:5,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_timeout',422,220,298,30,'Timeout',{value:30,accent:'#22D3EE'},{parent:'omr_tv',tab:5,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_reconnect',422,262,298,18,'Auto-reconnect',{on:true},{parent:'omr_tv',tab:5,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_telemetry',422,286,298,18,'Send telemetry',{checked:true},{parent:'omr_tv',tab:5,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_copy',422,318,298,26,'Copy server IP',{variant:'outline',bg:'#22D3EE'},{parent:'omr_tv',tab:5,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omr_netled',422,354,298,18,'Link stable',{on:true,dotSize:7},{parent:'omr_tv',tab:5,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_keycard',68,82,330,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:6,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_klbl',80,92,200,12,'KEYBINDS',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:6,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk1',80,110,306,24,'Menu',{key:'Insert',mode:'toggle'},{parent:'omr_tv',tab:6,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk2',80,142,306,24,'Freecam',{key:'F4',mode:'toggle'},{parent:'omr_tv',tab:6,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk3',80,174,306,24,'Aim',{key:'Mouse2',mode:'hold'},{parent:'omr_tv',tab:6,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk4',80,206,306,24,'Panic',{key:'Delete',mode:'hold'},{parent:'omr_tv',tab:6,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omr_hk5',80,238,306,24,'Radar',{key:'F8',mode:'toggle'},{parent:'omr_tv',tab:6,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omr_bindmode',80,274,306,28,'Hold|Toggle|Always',{},{parent:'omr_tv',tab:6,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omr_bindwait',80,310,306,24,'Press any key to rebind…',{},{parent:'omr_tv',tab:6,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omr_hold',80,344,306,28,'Hold delay',{value:15,accent:'#22D3EE'},{parent:'omr_tv',tab:6,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omr_syscard',410,82,322,322,'',{rounding:10,bg:'#081722'},{parent:'omr_tv',tab:6,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omr_syslbl',422,92,200,12,'SYSTEM',{fontSize:8,bold:true,color:'#22D3EE'},{parent:'omr_tv',tab:6,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','omr_priority',422,112,298,72,'Low|Normal|High',{itemHeight:22,accent:'#22D3EE'},{parent:'omr_tv',tab:6,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','omr_fpscap',422,194,298,26,'FPS cap',{value:144,min:30,max:360,step:6},{parent:'omr_tv',tab:6,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','omr_threads',422,228,298,26,'Threads',{value:4,min:1,max:16},{parent:'omr_tv',tab:6,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omr_vsync',422,268,298,18,'VSync',{on:true},{parent:'omr_tv',tab:6,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omr_debug',422,292,298,18,'Debug overlay',{},{parent:'omr_tv',tab:6,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omr_startup',422,316,298,18,'Launch with game',{},{parent:'omr_tv',tab:6,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_export',422,344,298,26,'Export config',{},{parent:'omr_tv',tab:6,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omr_reset',422,376,298,22,'Reset all',{variant:'outline',bg:'#FF5C5C'},{parent:'omr_tv',tab:6,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','omr_bar',16,432,728,20,'OMEN RAIL v0.9 · 01:24 · 3/64 · EU-West',{},{anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","omr_logA",68,82,420,322,"",{"rounding":10,"bg":"#0A1620"},{parent:"omr_tv",tab:7,anim:{type:"fade",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","omr_logAl",80,94,240,12,"EVENT LOG",{"fontSize":8,"bold":true,"color":"#22D3EE"},{parent:"omr_tv",tab:7,anim:{type:"slideUp",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("logpanel","omr_log",80,116,396,200,"INFO|Loader ready|OK|Handshake accepted|WARN|Clock drift|INFO|Session resumed|OK|Profile synced",{"rowHeight":16,"padding":8,"bg":"#060E14"},{parent:"omr_tv",tab:7,anim:{type:"slideDown",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("searchbox","omr_log_find",80,328,280,26,"",{"placeholder":"Filter events..."},{parent:"omr_tv",tab:7,anim:{type:"slideLeft",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("button","omr_log_clear",370,328,106,26,"Clear",{"variant":"outline"},{parent:"omr_tv",tab:7,anim:{type:"slideRight",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","omr_log_scroll",80,364,200,18,"Auto-scroll",{"checked":true},{parent:"omr_tv",tab:7,anim:{type:"pop",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","omr_log_time",290,364,186,18,"Timestamps",{"checked":true},{parent:"omr_tv",tab:7,anim:{type:"zoom",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","omr_repA",500,82,234,322,"",{"rounding":10,"bg":"#0A1620"},{parent:"omr_tv",tab:7,anim:{type:"pulse",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("text","omr_repAl",512,94,220,12,"REPORTS",{"fontSize":8,"bold":true,"color":"#22D3EE"},{parent:"omr_tv",tab:7,anim:{type:"fade",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("list","omr_rep_list",512,116,210,128,"Spam|Aim|Toxicity|Exploit",{"itemHeight":26,"selected":0},{parent:"omr_tv",tab:7,anim:{type:"slideUp",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("textarea","omr_rep_note",512,256,210,56,"Evidence...",{},{parent:"omr_tv",tab:7,anim:{type:"slideDown",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("button","omr_rep_send",512,322,210,24,"Submit",{"variant":"solid","bg":"#22D3EE"},{parent:"omr_tv",tab:7,anim:{type:"slideLeft",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("button","omr_rep_skip",512,352,210,24,"Dismiss",{"variant":"outline"},{parent:"omr_tv",tab:7,anim:{type:"slideRight",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("led","omr_rep_led",512,384,210,18,"Report queue",{"on":true},{parent:"omr_tv",tab:7,anim:{type:"pop",delay:0.16,duration:0.45}}));
    fitVerticalRail(y,'omr_tv',116);
  },
  'window:omenflow':function(y){
    y.pages=[createPage('omf1','OmenFlow — Home')];
    y.startPage='omf1';
    y.background={effect:'aurora',count:0,speed:0.6,opacity:0.14,size:1.1,color:'#A78BFA',color2:'#F472B6'};
    y.pages[0].widgets.push(W('panel','omf_hdr',16,14,728,50,'',{rounding:12,bg:'#0B0A14'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_brand',30,24,150,26,'OMENFLOW',{fontSize:17,bold:true,color:'#A78BFA'},{anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omf_ver',186,28,56,18,'v1.0',{},{anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('led','omf_led',250,28,92,18,'Flow ready',{on:true,dotSize:7},{anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','omf_find',430,26,190,26,'',{placeholder:'Search the flow...'},{anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omf_kbd',630,28,56,18,'CTRL K',{},{anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','omf_badge',692,26,40,22,'PRO',{},{anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('tabview','omf_tv',16,74,728,348,'Flow|Loadout|Aim|ESP|Loot|Keys|About|Admin',{selected:0,variant:'pill',itemHeight:34,spacing:6,padding:8,accent:'#A78BFA',bg:'#0B0A14',hover:'#A78BFA22',textColor:'#8B88A8',activeText:'#FFFFFF',bodyBg:'#07060D',bodyBorder:'#1B1830',rounding:12,borderSize:1},{anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omf_st1',30,118,162,64,'',{label:'Players',value:'3 / 64',trend:'flat'},{parent:'omf_tv',tab:0,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omf_st2',200,118,162,64,'',{label:'Session',value:'01:24',trend:'up'},{parent:'omf_tv',tab:0,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omf_st3',370,118,162,64,'',{label:'Ping',value:'18ms',delta:'-4',trend:'down'},{parent:'omf_tv',tab:0,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('statcard','omf_st4',540,118,162,64,'',{label:'Modules',value:'14 on',trend:'up'},{parent:'omf_tv',tab:0,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_flowcard',30,194,330,158,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:0,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_flbl',42,204,180,12,'FLOW STEPS',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:0,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','omf_tl',42,224,306,44,'Boot|Inject|Ready|Flow',{progress:0.75},{parent:'omf_tv',tab:0,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('logpanel','omf_log',42,278,306,64,'INFO|Flow armed|OK|Modules ready|WARN|Target near',{rowHeight:18,padding:6,bg:'#08060F'},{parent:'omf_tv',tab:0,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_runcard',374,194,340,158,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:0,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_rlbl',386,204,180,12,'RUN STATE',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:0,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','omf_runring',386,224,90,90,'Flow',{value:84,thickness:6,accent:'#A78BFA'},{parent:'omf_tv',tab:0,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omf_runkv',492,228,210,66,'Stage|Ready|Queue|2|Flags|0',{rowHeight:18},{parent:'omf_tv',tab:0,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_run',492,304,210,18,'Run on inject',{checked:true},{parent:'omf_tv',tab:0,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_safe',492,328,210,18,'Safe mode',{on:true},{parent:'omf_tv',tab:0,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_strip',30,364,684,46,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:0,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_ss',42,376,150,18,'Stream-proof',{checked:true},{parent:'omf_tv',tab:0,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_wm',202,376,150,18,'Watermark',{on:true},{parent:'omf_tv',tab:0,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk_menu',372,374,150,22,'Menu',{key:'Insert',mode:'toggle'},{parent:'omf_tv',tab:0,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_panic',540,374,162,22,'Panic',{variant:'outline',bg:'#FF5C5C'},{parent:'omf_tv',tab:0,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_ldA',30,118,220,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:1,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_ldAlbl',42,128,180,12,'PRIMARY',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_ldweapon',42,146,196,26,'Rifle|SMG|Shotgun|Sniper',{},{parent:'omf_tv',tab:1,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_lddmg',42,184,196,30,'Damage',{value:100,max:500,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_ldrate',42,220,196,30,'Fire rate',{value:100,max:300,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_ldspread',42,256,196,30,'Spread',{value:0,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_ldinf',42,298,196,18,'Infinite ammo',{checked:true},{parent:'omf_tv',tab:1,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('stepper','omf_ldmag',42,324,196,26,'Magazine',{value:30,min:1,max:200},{parent:'omf_tv',tab:1,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_ldfire',42,360,196,22,'Fire',{key:'Mouse1',mode:'hold'},{parent:'omf_tv',tab:1,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_ldB',264,118,220,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:1,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_ldBlbl',276,128,180,12,'SIDEARM',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_ldside',276,146,196,26,'Pistol|Revolver|Knife',{},{parent:'omf_tv',tab:1,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_ldsdmg',276,184,196,30,'Damage',{value:100,max:500,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_ldsrate',276,220,196,30,'Fire rate',{value:100,max:300,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_ldswap',276,262,196,18,'Fast swap',{on:true},{parent:'omf_tv',tab:1,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_ldsilent',276,286,196,18,'Silenced',{},{parent:'omf_tv',tab:1,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omf_ldtracer',276,310,196,18,'Tracer rounds',{},{parent:'omf_tv',tab:1,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omf_ldseg',276,342,196,16,'Ammo',{value:80,segments:10,fill:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_ldC',498,118,216,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:1,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_ldClbl',510,128,180,12,'UTILITY',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','omf_ldnade',510,146,192,74,'Frag|Flash|Smoke',{itemHeight:22,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_ldthrow',510,228,192,30,'Throw power',{value:60,accent:'#A78BFA'},{parent:'omf_tv',tab:1,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_ldinfnade',510,270,192,18,'Infinite grenades',{},{parent:'omf_tv',tab:1,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_ldreset',510,300,192,26,'Reset loadout',{variant:'outline'},{parent:'omf_tv',tab:1,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_ldnote',510,338,192,40,'Loadout changes apply on respawn.',{fontSize:9,color:'#7A7796',wrap:true},{parent:'omf_tv',tab:1,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_aimA',30,118,330,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:2,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_aimAlbl',42,128,180,12,'AIM ASSIST',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_aimon',42,148,306,18,'Aim assist',{on:true},{parent:'omf_tv',tab:2,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_aimfov',42,172,306,30,'Aim FOV',{value:42,accent:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_aimsmooth',42,208,306,30,'Smoothing',{value:12,accent:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_aimspeed',42,244,306,30,'Speed',{value:60,accent:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_aimbone',42,282,306,28,'Head|Neck|Chest|Pelvis',{},{parent:'omf_tv',tab:2,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_aimsilent',42,320,306,18,'Silent aim',{},{parent:'omf_tv',tab:2,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_aimkey',42,346,306,22,'Aim key',{key:'Mouse2',mode:'hold'},{parent:'omf_tv',tab:2,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_aimB',374,118,340,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:2,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_aimBlbl',386,128,180,12,'PRECISION',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('gauge','omf_accuracy',400,150,120,120,'Acc',{value:84,thickness:8,fill:'#A78BFA',arc:'#1B1830'},{parent:'omf_tv',tab:2,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','omf_headshot',540,150,120,120,'HS',{value:62,thickness:6,accent:'#F472B6'},{parent:'omf_tv',tab:2,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('radio','omf_aimmode',386,286,316,62,'Assist|Silent|Manual',{itemHeight:22,layout:'horizontal',accent:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omf_aimbar',386,358,316,16,'Confidence',{value:74,segments:10,fill:'#A78BFA'},{parent:'omf_tv',tab:2,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_espA',30,118,220,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:3,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_espAlbl',42,128,180,12,'PLAYERS',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_esp',42,148,196,18,'Player ESP',{on:true},{parent:'omf_tv',tab:3,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_box',42,172,196,18,'Boxes',{on:true},{parent:'omf_tv',tab:3,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_skel',42,196,196,18,'Skeleton',{},{parent:'omf_tv',tab:3,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_name',42,220,196,18,'Name tags',{on:true},{parent:'omf_tv',tab:3,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_hp',42,244,196,18,'Health bars',{on:true},{parent:'omf_tv',tab:3,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_esprange',42,276,196,30,'Range',{value:55,accent:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_espstyle',42,314,196,28,'Box|Corner|Glow',{},{parent:'omf_tv',tab:3,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_streamesp',42,352,196,18,'Stream-safe ESP',{checked:true},{parent:'omf_tv',tab:3,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_espB',264,118,220,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:3,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_espBlbl',276,128,180,12,'WORLD',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_lootesp',276,148,196,18,'Loot ESP',{on:true},{parent:'omf_tv',tab:3,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_vehicle',276,172,196,18,'Vehicle ESP',{},{parent:'omf_tv',tab:3,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_items',276,196,196,18,'Item labels',{on:true},{parent:'omf_tv',tab:3,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_chest',276,220,196,18,'Chest markers',{},{parent:'omf_tv',tab:3,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_lootrange',276,252,196,30,'Loot range',{value:40,accent:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omf_lootbar',276,294,196,16,'Density',{value:50,segments:10,fill:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_filter',276,320,196,26,'Edit loot filter',{variant:'outline'},{parent:'omf_tv',tab:3,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_espC',498,118,216,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:3,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_espClbl',510,128,180,12,'PREVIEW',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('minimap','omf_map',510,148,192,170,'Sector 7',{markers:7,grid:true,gridSize:24,showPlayer:true,playerAngle:45,cone:true,bg:'#08060F',markerColor:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_rainbow',510,328,192,18,'Rainbow accents',{},{parent:'omf_tv',tab:3,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_opac',510,352,192,28,'Overlay opacity',{value:92,accent:'#A78BFA'},{parent:'omf_tv',tab:3,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_loottable',30,118,430,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:4,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_lootlbl',42,128,200,12,'LOOT TABLE',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:4,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('table','omf_loot',42,148,406,190,'Item|Rarity|Value|Qty\nGolden key|Epic|8,400|1\nMedkit|Common|120|4\nAmmo box|Common|60|12\nArtifact|Legendary|21,000|1',{rowHeight:34,padding:8},{parent:'omf_tv',tab:4,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_rarity',42,350,190,28,'All|Common|Rare|Epic|Legendary',{},{parent:'omf_tv',tab:4,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','omf_lootfind',244,350,204,28,'',{placeholder:'Filter loot...'},{parent:'omf_tv',tab:4,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_lootops',472,118,242,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:4,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_lootopslbl',484,128,180,12,'PICKUP RULES',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:4,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_autopick',484,148,218,18,'Auto-pickup',{on:true},{parent:'omf_tv',tab:4,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_onlyrare',484,172,218,18,'Rare and above',{},{parent:'omf_tv',tab:4,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_ignorejunk',484,196,218,18,'Ignore junk',{on:true},{parent:'omf_tv',tab:4,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_pickdist',484,228,218,30,'Pickup radius',{value:12,accent:'#A78BFA'},{parent:'omf_tv',tab:4,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_notify',484,270,218,18,'Rare drop alert',{checked:true},{parent:'omf_tv',tab:4,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_lootclear',484,300,218,26,'Clear list',{variant:'outline'},{parent:'omf_tv',tab:4,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','omf_bag',484,338,218,16,'Bag space',{value:68,segments:10,fill:'#A78BFA'},{parent:'omf_tv',tab:4,anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_keycard',30,118,330,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:5,anim:{type:'pulse',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_keylbl',42,128,180,12,'KEYBINDS',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:5,anim:{type:'slideDown',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk1',42,146,306,24,'Menu',{key:'Insert',mode:'toggle'},{parent:'omf_tv',tab:5,anim:{type:'slideRight',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk2',42,178,306,24,'Freecam',{key:'F4',mode:'toggle'},{parent:'omf_tv',tab:5,anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk3',42,210,306,24,'Aim',{key:'Mouse2',mode:'hold'},{parent:'omf_tv',tab:5,anim:{type:'slideUp',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk4',42,242,306,24,'Panic',{key:'Delete',mode:'hold'},{parent:'omf_tv',tab:5,anim:{type:'slideLeft',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk5',42,274,306,24,'Radar',{key:'F8',mode:'toggle'},{parent:'omf_tv',tab:5,anim:{type:'pop',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('hotkey','omf_hk6',42,306,306,24,'Loot',{key:'F9',mode:'toggle'},{parent:'omf_tv',tab:5,anim:{type:'zoom',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('combo','omf_keymode',42,342,306,28,'Hold|Toggle|Always',{},{parent:'omf_tv',tab:5,anim:{type:'bounce',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_keyprefs',374,118,340,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:5,anim:{type:'pulse',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_keypreflbl',386,128,180,12,'INPUT',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:5,anim:{type:'slideDown',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_hold',386,146,316,30,'Hold delay',{value:15,accent:'#A78BFA'},{parent:'omf_tv',tab:5,anim:{type:'slideRight',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('slider','omf_mouse',386,182,316,30,'Mouse sensitivity',{value:50,accent:'#A78BFA'},{parent:'omf_tv',tab:5,anim:{type:'fade',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_raw',386,224,316,18,'Raw input',{on:true},{parent:'omf_tv',tab:5,anim:{type:'slideUp',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','omf_accel',386,248,316,18,'Mouse acceleration',{},{parent:'omf_tv',tab:5,anim:{type:'slideLeft',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('toggle','omf_bindhint',386,272,316,18,'Show bind hints',{checked:true},{parent:'omf_tv',tab:5,anim:{type:'pop',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','omf_conflict',386,296,316,18,'Highlight conflicts',{},{parent:'omf_tv',tab:5,anim:{type:'zoom',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_keyreset',386,326,150,26,'Reset binds',{variant:'outline'},{parent:'omf_tv',tab:5,anim:{type:'bounce',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_keyexport',552,326,150,26,'Export config',{},{parent:'omf_tv',tab:5,anim:{type:'pulse',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_keynote',386,362,316,28,'Right-click a bind to change Hold / Toggle / Always-on.',{fontSize:9,color:'#7A7796',wrap:true},{parent:'omf_tv',tab:5,anim:{type:'slideDown',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_aboutA',30,118,330,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:6,anim:{type:'slideRight',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_aboutAlbl',42,128,180,12,'BUILD',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:6,anim:{type:'fade',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','omf_aboutkv',42,148,306,100,'Product|OmenFlow|Version|1.0.0|Channel|stable|Build|2026.12|Key|28d left',{rowHeight:16},{parent:'omf_tv',tab:6,anim:{type:'slideUp',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('timeline','omf_abouttl',42,262,306,44,'Design|Build|Ship',{progress:0.66},{parent:'omf_tv',tab:6,anim:{type:'slideLeft',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','omf_aboutprog',42,318,306,8,'',{value:0.66,fill:'#A78BFA'},{parent:'omf_tv',tab:6,anim:{type:'pop',delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omf_mit',42,340,100,18,'MIT',{},{parent:'omf_tv',tab:6,anim:{type:'zoom',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','omf_offline',150,340,120,18,'Offline build',{},{parent:'omf_tv',tab:6,anim:{type:'bounce',delay:0.44,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','omf_verified',42,366,120,22,'VERIFIED',{color:'#22C55E'},{parent:'omf_tv',tab:6,anim:{type:'pulse',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','omf_aboutB',374,118,340,290,'',{rounding:10,bg:'#0D0B1A'},{parent:'omf_tv',tab:6,anim:{type:'slideDown',delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_aboutBlbl',386,128,180,12,'CREDITS',{fontSize:8,bold:true,color:'#A78BFA'},{parent:'omf_tv',tab:6,anim:{type:'slideRight',delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','omf_c1',386,148,316,48,'Wicked|Builder|Online',{avatarSize:28,bg:'#121028'},{parent:'omf_tv',tab:6,anim:{type:'fade',delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W('userrow','omf_c2',386,200,316,48,'Omen|Design system|Online',{avatarSize:28,bg:'#121028'},{parent:'omf_tv',tab:6,anim:{type:'slideUp',delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W('text','omf_aboutnote',386,260,316,60,'OmenFlow is a Wicked-Builder template. Everything here is editable: widgets, styles, pages and actions.',{fontSize:10,color:'#8B88A8',wrap:true},{parent:'omf_tv',tab:6,anim:{type:'slideLeft',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_docs',386,330,150,26,'Open docs',{variant:'outline'},{parent:'omf_tv',tab:6,anim:{type:'pop',delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W('button','omf_close',552,330,150,26,'Close',{},{parent:'omf_tv',tab:6,anim:{type:'zoom',delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','omf_bar',16,432,728,20,'OMENFLOW v1.0 · 01:24 · 3/64 · 14 modules',{},{anim:{type:'bounce',delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","omf_admA",30,118,330,290,"",{"rounding":10,"bg":"#0F0C1A"},{parent:"omf_tv",tab:7,anim:{type:"fade",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("text","omf_admAl",42,130,240,12,"ADMINISTRATION",{"fontSize":8,"bold":true,"color":"#A78BFA"},{parent:"omf_tv",tab:7,anim:{type:"slideUp",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","omf_adm1",42,152,306,48,"Flow|Owner|Online",{},{parent:"omf_tv",tab:7,anim:{type:"slideDown",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","omf_adm2",42,204,306,48,"Echo|Moderator|Online",{},{parent:"omf_tv",tab:7,anim:{type:"slideLeft",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("userrow","omf_adm3",42,256,306,48,"Iris|Trial|Away",{},{parent:"omf_tv",tab:7,anim:{type:"slideRight",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","omf_adm_silent",42,314,150,18,"Silent actions",{},{parent:"omf_tv",tab:7,anim:{type:"pop",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","omf_adm_audit",200,314,160,18,"Audit log",{"checked":true},{parent:"omf_tv",tab:7,anim:{type:"zoom",delay:0.28,duration:0.45}}));
    y.pages[0].widgets.push(W("hotkey","omf_adm_key",42,344,306,22,"Admin key",{"key":"F8","mode":"toggle"},{parent:"omf_tv",tab:7,anim:{type:"pulse",delay:0.32,duration:0.45}}));
    y.pages[0].widgets.push(W("panel","omf_repB",374,118,340,290,"",{"rounding":10,"bg":"#0F0C1A"},{parent:"omf_tv",tab:7,anim:{type:"fade",delay:0.36,duration:0.45}}));
    y.pages[0].widgets.push(W("text","omf_repBl",386,130,240,12,"REPORTS",{"fontSize":8,"bold":true,"color":"#A78BFA"},{parent:"omf_tv",tab:7,anim:{type:"slideUp",delay:0.00,duration:0.45}}));
    y.pages[0].widgets.push(W("list","omf_rep_list",386,152,316,100,"Spam|Aim assist|Toxicity|Exploit",{"itemHeight":24,"selected":0},{parent:"omf_tv",tab:7,anim:{type:"slideDown",delay:0.04,duration:0.45}}));
    y.pages[0].widgets.push(W("textarea","omf_rep_note",386,264,316,48,"Evidence...",{},{parent:"omf_tv",tab:7,anim:{type:"slideLeft",delay:0.08,duration:0.45}}));
    y.pages[0].widgets.push(W("button","omf_rep_send",386,320,148,26,"Submit",{"variant":"solid","bg":"#A78BFA"},{parent:"omf_tv",tab:7,anim:{type:"slideRight",delay:0.12,duration:0.45}}));
    y.pages[0].widgets.push(W("button","omf_rep_skip",544,320,158,26,"Dismiss",{"variant":"outline"},{parent:"omf_tv",tab:7,anim:{type:"pop",delay:0.16,duration:0.45}}));
    y.pages[0].widgets.push(W("switch","omf_rep_logs",386,356,316,18,"Attach recent logs",{"checked":true},{parent:"omf_tv",tab:7,anim:{type:"zoom",delay:0.20,duration:0.45}}));
    y.pages[0].widgets.push(W("chip","omf_rep_chip",386,382,130,18,"PRIORITY",{},{parent:"omf_tv",tab:7,anim:{type:"pulse",delay:0.24,duration:0.45}}));
    y.pages[0].widgets.push(W("badge","omf_rep_badge",530,382,172,18,"REVIEW QUEUE",{"color":"#A78BFA"},{parent:"omf_tv",tab:7,anim:{type:"fade",delay:0.28,duration:0.45}}));
  },
  'window:hex':function(y){
    y.pages=[createPage('hex1','Hex — Menu')];
    y.startPage='hex1';
    y.style.accent='#E51D1D';y.style.accent2='#FF7A45';
    y.window.bg='#0A0A0A';y.window.bg2='#161010';
    y.background={effect:'aurora',count:0,speed:0.5,opacity:0.12,size:1.1,color:'#E51D1D',color2:'#7F1D1D'};
    const RED='#E51D1D',DIM='#8A8282',CARD='#100C0C';
    const A=(w)=>y.pages[0].widgets.push(w);
    const T=(type,id,x,yy,w,h,text,props,tab,extra)=>A(W(type,id,x,yy,w,h,text,props,{parent:'hex_tv',tab,...extra}));
    const card=(id,x,tab)=>T('panel',id,x,156,256,254,'',{rounding:10,bg:CARD,border:'#241414',borderSize:1},tab);
    const lab=(id,x,text,tab)=>T('text',id,x,166,200,12,text,{fontSize:8,bold:true,color:RED},tab);
    // Banner with a user-replaceable logo and live session metadata.
    A(W('panel','hex_banner',16,14,728,86,'',{rounding:10,bg:'#0A0A0A',border:'#241414',borderSize:1},{anim:{type:'fade',delay:0,duration:0.4}}));
    A(W('image','hex_logo',28,24,62,66,'Logo',{rounding:8},{anim:{type:'zoom',delay:0.04,duration:0.4}}));
    A(W('text','hex_brand',104,26,60,26,'HEX',{fontSize:22,bold:true,color:RED},{anim:fadeUp(0.06)}));
    A(W('text','hex_brand2',164,30,70,22,'.LUA',{fontSize:18,bold:true,color:'#FFFFFF'},{anim:fadeUp(0.08)}));
    A(W('chip','hex_ver',232,32,40,18,'V2',{},{anim:fadeUp(0.1)}));
    A(W('text','hex_sub',104,60,220,14,'Private build · EU-West',{fontSize:9,color:DIM},{anim:fadeUp(0.12)}));
    A(W('led','hex_online',330,32,130,18,'Status online',{on:true,dotSize:7,onColor:'#22C55E'},{anim:fadeUp(0.14)}));
    A(W('hotkey','hex_hk',330,58,130,22,'Menu',{key:'Insert',mode:'toggle'},{anim:fadeUp(0.16)}));
    A(W('keyvalue','hex_meta',486,26,240,60,'Build|2.0.4|User|lewis|Expiry|Lifetime',{rowHeight:18},{anim:fadeUp(0.18)}));
    A(W('chip','hex_cat1',16,110,70,22,'RAGE',{color:RED},{anim:fadeUp(0.2)}));
    A(W('chip','hex_cat2',94,110,70,22,'LEGIT',{},{anim:fadeUp(0.22)}));
    A(W('chip','hex_cat3',172,110,80,22,'VISUALS',{},{anim:fadeUp(0.24)}));
    A(W('chip','hex_cat4',260,110,70,22,'MISC',{},{anim:fadeUp(0.26)}));
    A(W('searchbox','hex_find',470,108,258,26,'',{placeholder:'Search options...'},{anim:fadeUp(0.28)}));
    A(W('tabview','hex_tv',16,144,728,278,'Combat|Visuals|Players|Movement|World|Reports|System|Admins',{selected:0,variant:'pill',vertical:true,itemHeight:176,spacing:6,padding:10,accent:RED,bg:'#0A0A0A',hover:'#E51D1D22',textColor:DIM,activeText:'#FFFFFF',bodyBg:'#070505',bodyBorder:'#241414',rounding:10,borderSize:1},{anim:fadeUp(0.3)}));
    // 0 — Combat
    card('hex_c0a',204,0);lab('hex_c0al',216,'AIMBOT',0);
    T('switch','hex_aim',216,188,232,18,'Aimbot',{on:true},0);
    T('switch','hex_trig',216,212,232,18,'Triggerbot',{},0);
    T('slider','hex_fov',216,242,232,30,'Aim FOV',{value:42,accent:RED},0);
    T('slider','hex_smooth',216,280,232,30,'Smoothing',{value:12,accent:RED},0);
    T('combo','hex_hitbox',216,320,232,26,'Head|Neck|Chest|Pelvis',{},0);
    T('hotkey','hex_aimkey',216,356,232,22,'Aim key',{key:'Mouse2',mode:'hold'},0);
    T('toggle','hex_silent',216,386,232,18,'Silent aim',{},0);
    card('hex_c0b',476,0);lab('hex_c0bl',488,'WEAPON',0);
    T('combo','hex_weapon',488,188,232,26,'Rifle|SMG|Shotgun|Sniper',{},0);
    T('slider','hex_dmg',488,226,232,30,'Damage',{value:100,max:500,accent:RED},0);
    T('slider','hex_rate',488,264,232,30,'Fire rate',{value:100,max:300,accent:RED},0);
    T('checkbox','hex_infammo',488,306,232,18,'Infinite ammo',{},0);
    T('checkbox','hex_nospread',488,330,232,18,'No spread',{},0);
    T('segmentbar','hex_acc',488,360,232,16,'Accuracy',{value:82,segments:12,fill:RED},0);
    T('button','hex_wreset',488,386,232,22,'Reset weapon',{variant:'outline'},0);
    // 1 — Visuals
    card('hex_c1a',204,1);lab('hex_c1al',216,'ESP',1);
    T('switch','hex_box',216,188,232,18,'Boxes',{on:true},1);
    T('switch','hex_skel',216,212,232,18,'Skeletons',{on:true},1);
    T('switch','hex_name',216,236,232,18,'Names',{on:true},1);
    T('switch','hex_hp',216,260,232,18,'Health bars',{on:true},1);
    T('switch','hex_loot',216,284,232,18,'Loot ESP',{},1);
    T('slider','hex_esprange',216,316,232,30,'Render distance',{value:55,accent:RED},1);
    T('slider','hex_espopac',216,354,232,30,'ESP opacity',{value:92,accent:RED},1);
    T('chip','hex_stream',216,388,232,18,'STREAM-PROOF',{color:'#22C55E'},1);
    card('hex_c1b',476,1);lab('hex_c1bl',488,'RADAR',1);
    T('minimap','hex_radar',488,186,232,150,'Sector 7',{markers:6,grid:true,bg:'#0A0606',markerColor:RED,playerColor:'#FFFFFF'},1);
    T('slider','hex_radarsize',488,346,232,30,'Radar zoom',{value:60,accent:RED},1);
    T('switch','hex_rainbow',488,386,232,18,'Rainbow accent',{},1);
    // 2 — Players
    card('hex_c2a',204,2);lab('hex_c2al',216,'SESSION',2);
    T('table','hex_ptable',216,186,232,150,'Name|ID|HP\nVex|7|100\nNova|12|86\nAtlas|3|64\nEcho|21|100',{rowHeight:26,headerRow:true},2);
    T('userrow','hex_puser',216,346,232,34,'Nova|Squad lead|Online',{bg:'#160F0F'},2);
    T('button','hex_pspec',216,388,232,22,'Spectate player',{},2);
    card('hex_c2b',476,2);lab('hex_c2bl',488,'ACTIONS',2);
    T('slider','hex_grab',488,188,232,30,'Grab range',{value:8,accent:RED},2);
    T('button','hex_tp',488,228,232,24,'Teleport',{},2);
    T('button','hex_bring',488,260,232,24,'Bring player',{},2);
    T('button','hex_copyid',488,292,232,24,'Copy player ID',{variant:'outline'},2);
    T('keyvalue','hex_srv',488,326,232,54,'Server|hex-7fa2|Ping|18ms',{rowHeight:18},2);
    T('led','hex_adm',488,388,232,18,'2 admins online',{on:true,dotSize:7},2);
    // 3 — Movement (+ freecam)
    card('hex_c3a',204,3);lab('hex_c3al',216,'MOVEMENT',3);
    T('slider','hex_walk',216,188,232,30,'Walk speed',{value:62,max:200,accent:RED},3);
    T('slider','hex_jump',216,226,232,30,'Jump power',{value:48,max:200,accent:RED},3);
    T('switch','hex_fly',216,268,232,18,'Fly',{},3);
    T('toggle','hex_stam',216,294,232,18,'Infinite stamina',{checked:true},3);
    T('stepper','hex_dash',216,324,232,26,'Dash charges',{value:3,min:0,max:8},3);
    T('hotkey','hex_flykey',216,360,232,22,'Fly key',{key:'F',mode:'toggle'},3);
    T('checkbox','hex_djump',216,390,232,18,'Fly on double jump',{},3);
    card('hex_c3b',476,3);lab('hex_c3bl',488,'FREECAM',3);
    T('switch','hex_freecam',488,188,232,18,'Freecam',{},3);
    T('slider','hex_camfov',488,218,232,30,'Camera FOV',{value:75,max:120,accent:RED},3);
    T('slider','hex_camspeed',488,256,232,30,'Camera speed',{value:40,accent:RED},3);
    T('hotkey','hex_camkey',488,296,232,22,'Freecam key',{key:'F4',mode:'toggle'},3);
    T('toggle','hex_clip',488,328,232,18,'No-clip',{checked:true},3);
    T('text','hex_camnote',488,356,232,34,'Freecam detaches from the player and streams your position.',{fontSize:9,color:DIM,wrap:true},3);
    // 4 — World (waypoints)
    card('hex_c4a',204,4);lab('hex_c4al',216,'WAYPOINTS',4);
    T('input','hex_wpname',216,186,232,26,'Waypoint name',{},4);
    T('combo','hex_wptype',216,222,232,26,'Loot|Enemy|Vehicle|Custom',{},4);
    T('button','hex_wpadd',216,258,232,24,'Add waypoint',{},4);
    T('list','hex_wplist',216,292,232,86,'Base|Stash|Rooftop|Exfil',{selected:0},4);
    T('button','hex_wpdel',216,384,232,22,'Remove selected',{variant:'outline'},4);
    card('hex_c4b',476,4);lab('hex_c4bl',488,'WORLD',4);
    T('switch','hex_wloot',488,188,232,18,'Loot markers',{on:true},4);
    T('switch','hex_wveh',488,214,232,18,'Vehicle markers',{},4);
    T('slider','hex_wdist',488,246,232,30,'Marker distance',{value:65,accent:RED},4);
    T('slider','hex_wtime',488,284,232,30,'Time scale',{value:100,max:400,accent:RED},4);
    T('segmentbar','hex_wqual',488,326,232,16,'Loot quality',{value:70,segments:10,fill:RED},4);
    T('button','hex_wtp',488,352,232,24,'Teleport to waypoint',{},4);
    T('chip','hex_wcount',488,386,232,18,'4 WAYPOINTS',{},4);
    // 5 — Reports + logs
    card('hex_c5a',204,5);lab('hex_c5al',216,'REPORT PLAYER',5);
    T('combo','hex_rplayer',216,186,232,26,'Nova|Vex|Atlas|Echo',{},5);
    T('combo','hex_rreason',216,222,232,26,'Aimbot|ESP|Exploit|Abuse',{},5);
    T('textarea','hex_rtext',216,258,232,80,'Describe the incident...',{},5);
    T('button','hex_rsend',216,348,232,24,'Submit report',{variant:'solid',bg:RED},5);
    T('button','hex_rskip',216,380,232,22,'Dismiss',{variant:'outline'},5);
    card('hex_c5b',476,5);lab('hex_c5bl',488,'LOGS',5);
    T('logpanel','hex_log',488,186,232,160,'INFO|Hex attached|OK|Config loaded|WARN|AdminOne watching|INFO|Report sent|OK|Waypoint saved',{rowHeight:18,padding:8,bg:'#0A0606'},5);
    T('button','hex_lexport',488,356,232,24,'Export log',{},5);
    T('button','hex_lclear',488,386,232,22,'Clear log',{variant:'outline'},5);
    // 6 — System (config + binds)
    card('hex_c6a',204,6);lab('hex_c6al',216,'CONFIG',6);
    T('combo','hex_cfg',216,186,232,26,'Default|Legit|Rage|Stream',{},6);
    T('button','hex_cload',216,222,232,24,'Load config',{},6);
    T('button','hex_csave',216,254,232,24,'Save config',{variant:'outline'},6);
    T('slider','hex_uiscale',216,290,232,30,'UI scale',{value:100,max:200,accent:RED},6);
    T('slider','hex_uiopac',216,328,232,30,'Menu opacity',{value:96,accent:RED},6);
    T('switch','hex_sproof',216,370,232,18,'Stream-proof',{on:true},6);
    T('toggle','hex_wmark',216,394,232,18,'Watermark',{checked:true},6);
    card('hex_c6b',476,6);lab('hex_c6bl',488,'KEYBINDS',6);
    T('hotkey','hex_b1',488,186,232,22,'Menu',{key:'Insert',mode:'toggle'},6);
    T('hotkey','hex_b2',488,216,232,22,'Freecam',{key:'F4',mode:'toggle'},6);
    T('hotkey','hex_b3',488,246,232,22,'Aim',{key:'Mouse2',mode:'hold'},6);
    T('hotkey','hex_b4',488,276,232,22,'Panic',{key:'Delete',mode:'hold'},6);
    T('combo','hex_bmode',488,308,232,26,'Hold|Toggle|Always',{},6);
    T('button','hex_breset',488,344,232,24,'Reset all binds',{variant:'outline'},6);
    T('text','hex_bnote',488,376,232,28,'Right-click a bind to switch Hold / Toggle / Always-on.',{fontSize:9,color:DIM,wrap:true},6);
    // 7 — Admins
    card('hex_c7a',204,7);lab('hex_c7al',216,'ADMIN WATCH',7);
    T('list','hex_alist',216,186,232,96,'AdminOne [1] · watching|Mod3 [12] · spectating|Mod4 [19] · hidden',{selected:0},7);
    T('keyvalue','hex_akv',216,292,232,64,'Admins|2|Reports|4|Hidden|1',{rowHeight:18},7);
    T('button','hex_acopy',216,366,232,24,'Copy server IP',{},7);
    T('led','hex_aled',216,396,232,14,'Spectate detected',{on:true,blink:true,dotSize:6,onColor:'#F59E0B'},7);
    card('hex_c7b',476,7);lab('hex_c7bl',488,'ACCESS',7);
    T('userrow','hex_auser',488,186,232,34,'Lewis|Owner|Online',{bg:'#160F0F'},7);
    T('keyvalue','hex_aplan',488,230,232,60,'Plan|Lifetime|Role|Owner|Region|EU-West',{rowHeight:18},7);
    T('button','hex_asign',488,300,232,24,'Sign out',{variant:'ghost'},7);
    T('button','hex_apanic',488,332,232,24,'Panic',{variant:'outline',bg:'#FF5C5C'},7);
    T('text','hex_anote',488,366,232,30,'Admin actions are logged locally.',{fontSize:9,color:DIM,wrap:true},7);
    // Footer
    A(W('statusbar','hex_footer',16,430,728,36,'HEX.LUA v2 · session 00:47 · 3/64 players',{left:'Ready',right:'Online',rounding:8,padding:12},{anim:fadeUp(0.34)}));
  },
  'window:hexmark':function(y){
    y.pages=[createPage('hexm1','Hex — Watermark')];
    y.startPage='hexm1';
    y.style.accent='#E51D1D';y.style.accent2='#FF7A45';
    y.window.bg='#0A0A0A';y.window.bg2='#161010';
    y.background={effect:'aurora',count:0,speed:0.5,opacity:0.1,size:1.1,color:'#E51D1D',color2:'#7F1D1D'};
    const A=(w)=>y.pages[0].widgets.push(w);
    A(W('panel','hexm_pill',180,26,400,38,'',{rounding:19,bg:'#0E0E10',border:'#1F1F23',borderSize:1},{anim:fadeUp(0)}));
    A(W('panel','hexm_badge',180,26,128,38,'',{rounding:19,bg:'#08080A',border:'#1F1F23',borderSize:1},{anim:fadeUp(0.04)}));
    A(W('image','hexm_logo',194,36,18,18,'Logo',{rounding:9},{anim:fadeUp(0.08)}));
    A(W('text','hexm_hex',220,35,34,20,'Hex',{fontSize:13,bold:true,color:'#E51D1D'},{anim:fadeUp(0.1)}));
    A(W('text','hexm_lua',250,35,48,20,'.LUA',{fontSize:13,bold:true,color:'#FFFFFF'},{anim:fadeUp(0.12)}));
    A(W('text','hexm_ver',322,38,24,14,'V2',{fontSize:11,color:'#FFFFFFD9'},{anim:fadeUp(0.14)}));
    A(W('text','hexm_key',352,38,100,14,'KEY-7FA2-91C3',{fontSize:10,color:'#FFFFFFD9'},{anim:fadeUp(0.16)}));
    A(W('separator','hexm_sep',458,37,1,16,'',{},{anim:fadeUp(0.18)}));
    A(W('text','hexm_time',470,38,104,14,'12/15/2026 09:41',{fontSize:10,color:'#FFFFFFD9'},{anim:fadeUp(0.2)}));
    A(W('text','hexm_hint',180,80,400,14,'Watermark overlay — set your own logo on the Image widget.',{fontSize:9,color:'#8A8282',align:'center'},{anim:fadeUp(0.22)}));
    A(W('panel','hexm_desc',250,416,260,26,'',{rounding:6,bg:'#000000CC'},{anim:fadeUp(0.24)}));
    A(W('text','hexm_desct',250,422,260,14,'INSERT — toggle menu · F4 — freecam',{fontSize:10,color:'#FFFFFFCC',align:'center'},{anim:fadeUp(0.26)}));
  },
  'window:hexcore':function(y){buildHexFamily(y,{prefix:'hxc',page:'hxc1',pageName:'Hex Core — Menu',suffix:'.CORE',version:'V3',accent:'#E51D1D',accent2:'#FF7A45',layout:'horizontal',statStrip:false});},
  'window:hexpulse':function(y){buildHexFamily(y,{prefix:'hxp',page:'hxp1',pageName:'Hex Pulse — Menu',suffix:'.PULSE',version:'V3',accent:'#FF2D55',accent2:'#FF8FA3',layout:'vertical',statStrip:true});},
  'window:telemetry':function(y){
    y.pages=[createPage('telemetry','Telemetry Deck')];
    y.startPage='telemetry';
    y.background={effect:'grid',count:0,speed:0.5,opacity:0.09,size:1.0,color:'#00E0B8',color2:'#8B5CF6'};
    y.pages[0].widgets.push(W('panel','telemetry_hdr',16,14,728,44,'',{rounding:10,bg:'#0B0F14'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_brand',30,24,190,24,'TELEMETRY DECK',{fontSize:17,bold:true,color:'#FFFFFF'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('led','telemetry_live',230,28,96,18,'Sensors live',{on:true,blink:true,dotSize:7},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','telemetry_ver',334,28,60,18,'v1.0',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('searchbox','telemetry_find',470,26,160,24,'',{placeholder:'Search metrics...'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','telemetry_kbd',638,28,94,18,'CTRL K',{},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','telemetry_left',16,68,252,352,'',{rounding:12,bg:'#0B0F14'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_lt',30,78,200,14,'RADAR ARRAY',{fontSize:9,bold:true,color:'#00E0B8'},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('radar','telemetry_radar',30,98,224,168,'',{blips:7,rings:3,sweep:true,color:'#00E0B8',blipColor:'#FF3B5C',bg:'#0A0F14',rounding:12},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_ct',30,274,200,12,'CONTACTS',{fontSize:9,bold:true,color:'#8B93A7'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','telemetry_kv1',30,290,224,76,'Contacts|7|Last ping|18ms|Sweep rate|1.2 Hz',{rowHeight:18,padding:4,bg:'#0A0F14'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','telemetry_seg1',30,376,224,16,'',{value:74,segments:14,fill:'#00E0B8',fill2:'#FFD700',showValue:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','telemetry_mid',276,68,250,352,'',{rounding:12,bg:'#0B0F14'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_mt',290,78,200,14,'SIGNAL CHAIN',{fontSize:9,bold:true,color:'#8B5CF6'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('waveform','telemetry_wave',290,98,222,54,'',{bars:28,gap:2,color:'#8B5CF6',color2:'#00E0B8',bg:'#0A0F14',rounding:10},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','telemetry_kv2',290,162,222,95,'Sample rate|8 kHz|Noise floor|-42 dB|Clip count|3',{rowHeight:22,padding:6,bg:'#0A0F14'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','telemetry_seg2',290,266,222,16,'',{value:88,segments:20,fill:'#8B5CF6',fill2:'#00E0B8',showValue:true},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_thr',290,290,222,12,'THROUGHPUT',{fontSize:9,bold:true,color:'#8B93A7'},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('led','telemetry_link',290,306,222,18,'Link stable',{on:true,blink:false,dotSize:7},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('led','telemetry_backup',290,330,222,18,'Backup relay',{on:false,blink:false,dotSize:7},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('button','telemetry_ack',290,354,108,28,'ACK ALERT',{variant:'gradient',bg:'#00E0B8',bg2:'#8B5CF6',bold:true},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('button','telemetry_export',404,354,108,28,'EXPORT CSV',{variant:'outline',bg:'#8B5CF6'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_keys',290,390,222,14,'Keys: F1 mute - F2 panic',{fontSize:9,color:'#8B93A7'},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('panel','telemetry_right',534,68,210,352,'',{rounding:12,bg:'#0B0F14'},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('text','telemetry_rt',548,78,182,14,'TELEMETRY',{fontSize:9,bold:true,color:'#35D07F'},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('radar','telemetry_radar2',548,98,182,120,'',{blips:4,rings:2,sweep:false,color:'#35D07F',blipColor:'#FFD700',bg:'#0A0F14',rounding:10},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('waveform','telemetry_wave2',548,228,182,40,'',{bars:16,gap:2,color:'#35D07F',color2:'#FFD700',bg:'#0A0F14',rounding:8},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('keyvalue','telemetry_kv3',548,278,182,76,'Uptime|06:42|Frames|28410|Latency|4.1 ms',{rowHeight:18,padding:4,bg:'#0A0F14'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('segmentbar','telemetry_seg3',548,364,182,14,'',{value:42,segments:10,fill:'#35D07F',fill2:'#FFD700',showValue:false},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','telemetry_bar',16,444,728,20,'telemetry deck - 7 contacts - link stable',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
  },
};const USER_TEMPLATES_KEY='wicked_user_templates';
const MAX_PACK_SIZE_BYTES=0xa00000;
const REQUIRED_TOP=['templates','exported','version'];
const TEMPLATE_REQUIRED=['id','type','size'];
const TYPE_WINDOW='window';
const TYPE_LOADER='loader';

function isPlainObj(y){
  return y!==null&&typeof y==='object'&&!Array.isArray(y);
}

function validatePack(pack){
  const errors=[];
  if(!isPlainObj(pack))return{ok:false,errors:['Pack must be a JSON object']};
  for(const K of REQUIRED_TOP)if(!(K in pack))errors.push('Missing top-level field: '+K);
  if(errors.length)return{ok:false,errors};
  if(!isPlainObj(pack.templates))errors.push('templates must be an object');
  const sizeBytes=Buffer.byteLength(JSON.stringify(pack),'utf8');
  if(sizeBytes>MAX_PACK_SIZE_BYTES)errors.push('Pack too large: '+sizeBytes+' bytes (max '+MAX_PACK_SIZE_BYTES+')');
  if(pack.templates&&isPlainObj(pack.templates)){
    for(const [id,tpl]of Object.entries(pack.templates)){
      if(!isPlainObj(tpl)){errors.push('Template '+id+' is not an object');continue;}
      for(const R of TEMPLATE_REQUIRED)if(!(R in tpl))errors.push('Template '+id+' missing field: '+R);
      if(tpl.type&&tpl.type!==TYPE_WINDOW&&tpl.type!==TYPE_LOADER)errors.push('Template '+id+' invalid type: '+tpl.type);
      if(tpl.id&&tpl.id!==id)errors.push('Template id mismatch: '+id+' vs '+tpl.id);
      if(tpl.size&&(!Array.isArray(tpl.size)||tpl.size.length!==2))errors.push('Template '+id+' size must be [w,h]');
    }
  }
  return{ok:errors.length===0,errors};
}

export function getUserTemplates(){
  try{return JSON.parse(localStorage.getItem(USER_TEMPLATES_KEY)||'{}');}catch(e){return{};}
}

export function saveUserTemplate(t){
  const tpl=getUserTemplates();
  tpl[t.id]=t;
  localStorage.setItem(USER_TEMPLATES_KEY,JSON.stringify(tpl));
  return t;
}

export function deleteUserTemplate(id){
  const tpl=getUserTemplates();
  delete tpl[id];
  localStorage.setItem(USER_TEMPLATES_KEY,JSON.stringify(tpl));
}

export function importPack(jsonText,signature,publicKey){
  try{
    const pack=JSON.parse(jsonText);
    const validation=validatePack(pack);
    if(!validation.ok)return{ok:false,error:'Schema validation failed',details:validation.errors};
    if(signature&&publicKey){
      const valid=verifyPackSignature(pack,signature,publicKey);
      if(!valid)return{ok:false,error:'Signature verification failed'};
    }
    const imported=[];
    for(const [id,tpl]of Object.entries(pack.templates)){
      saveUserTemplate({id:id,type:tpl.type,size:tpl.size,widgets:tpl.widgets||[],pages:tpl.pages||[],source:'pack',imported:Date.now()});
      imported.push(id);
    }
    return{ok:true,count:imported.length,imported};
  }catch(e){return{ok:false,error:String(e)};}
}

export function exportPack(templates,privateKey){
  const pack={templates:templates,exported:new Date().toISOString(),version:'2.12.0'};
  let signature='';
  if(privateKey){
    try{signature=signPack(pack,privateKey);}catch(e){signature='';}
  }
  pack.signature=signature;
  return JSON.stringify(pack,null,2);
}

function signPack(pack,privateKey){
  return '';
}

function verifyPackSignature(pack,signature,publicKey){
  return false;
}

export function importTemplates(jsonText){
  try{
    const data=JSON.parse(jsonText);
    if(data.templates){const result=importPack(jsonText);return result;}
    if(data.id){saveUserTemplate(data);return{ok:true,count:1};}
    return{ok:false,error:'Invalid template format'};
  }catch(e){return{ok:false,error:String(e)};}
}

export function exportTemplates(){
  return JSON.stringify({templates:getUserTemplates(),exported:new Date().toISOString(),version:'2.12.0'},null,2);
}
