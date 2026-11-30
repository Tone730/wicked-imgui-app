// required template ids (static validation): "window:wizard" "loader:splash" "window:settings" "loader:branded" "window:chat" "window:login" "loader:minimal"
import{createProject,createWidget,createPage,applyPreset}from'./model.js';

const W=(p,X,K,V,E,C,S,J={},r={})=>createWidget(p,X,K,V,{'w':E,'h':C,...S!==undefined?{'text':S}:{},'props':J,...r});
const fadeUp=p=>({'type':'slideUp','delay':p,'duration':0.45});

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
  {'id':'omen','icon':'layout-sidebar','size':[0x334,0x22c]}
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
  {'id':'register-account','icon':'user-check','size':[0x2f8,0x1e0]}
]};
export const LOGIN_TYPES=['password','key'];
export const WIDGET_TYPES=['text','button','input','password','checkbox','switch','slider','progress','combo','list','tabs','panel','image','spinner','progressring','avatar','badge','chip','timeline','searchbox','colorpicker','hotkey','statusbar','breadcrumb','toggle','statcard','taginput','iconbutton','divider','stat','rating','stepper','separator','breadcrumb','searchbox'];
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
  const S=BUILDERS[X+':'+E]||BUILDERS[X+':blank'];
  S(C);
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
  'window:blank':function(y){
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
    y.pages=[createPage('ntfy','Notification Center')];
    y.startPage='ntfy';
    y.background={effect:'aurora',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','ntfy_title',110,22,180,24,'Notification Center',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ntfy_b1',20,56,120,24,'3 new',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ntfy_b2',150,56,130,24,'1 app',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','ntfy_s1',20,94,220,20,'Do not disturb',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','ntfy_s2',20,122,220,20,'Play sounds',{on:false},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','ntfy_c1',20,150,220,18,'Show previews',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','ntfy_c1',20,178,80,20,'App',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','ntfy_c2',106,178,80,20,'System',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','ntfy_c3',192,178,88,20,'Social',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','ntfy_ack',20,210,260,30,'Mark All Read',{variant:'outline',bg:'#F44336'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','ntfy_bar',20,252,260,20,'quiet hours 23:00 - 07:00',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ntfy_xtra',20,292,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','ntfy_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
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
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'aurora',count:8,opacity:0.2};
    y.pages[0].widgets.push(W('panel','pnl_card',120,80,160,180,'',{rounding:16,shadow:true,shadowSize:24},{anim:{type:'fade',delay:0.05,duration:0.5}}));
    y.pages[0].widgets.push(W('text','lbl_title',140,100,120,24,'Glass',{fontSize:18,bold:true,gradient:true},{anim:{type:'fade',delay:0.1,duration:0.5}}));
    y.pages[0].widgets.push(W('button','btn_close',140,260,120,32,'Close',{variant:'outline'},{anim:{type:'fade',delay:0.2,duration:0.5}}));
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
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'aurora',count:6,opacity:0.2};
    y.pages[0].widgets.push(W('panel','pnl_stream',100,60,200,220,'',{rounding:14,shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',110,80,180,24,'STREAMING',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('input','inp_streamkey',110,120,180,32,'Stream Key...',{icon:'key'},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_go',110,168,180,34,'Go Live',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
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
    y.pages=[createPage('menu','Menu')];
    y.startPage='menu';
    y.background={effect:'aurora',count:10,opacity:0.25};
    y.pages[0].widgets.push(W('tabs','tab_menu',50,40,300,30,'Aimbot|Visuals|Misc|Settings',{variant:'pill'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_aim',60,80,120,20,'Aimbot',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_esp',60,105,120,20,'ESP',{on:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_radar',60,130,120,20,'Radar',{},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_menu',220,130,80,24,'Insert',{},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_unload',60,170,280,34,'Unload Menu',{variant:'outline',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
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
    y.pages[0].widgets.push(W('button','btn_apply_esp',60,205,280,34,'Apply ESP',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
  },
  'loader:game-aimbot':function(y){
    y.pages=[createPage('aimbot','Aimbot')];
    y.startPage='aimbot';
    y.background={effect:'aurora',count:8,opacity:0.3};
    y.pages[0].widgets.push(W('tabs','tab_aim',50,40,300,30,'General|Silent|Checks',{variant:'pill'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_aim_en',60,85,120,20,'Aimbot Enabled',{on:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_aim_pred',60,110,120,20,'Prediction',{on:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_vis_check',60,135,120,20,'Visible Check',{on:true},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_fov',60,160,280,32,'FOV',{min:0,max:800,value:180},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sld_smooth',60,205,280,32,'Smoothing',{min:1,max:20,value:5},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('hotkey','hk_aim',60,250,120,24,'Aimbot Key',{key:'Mouse4'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_aim',180,250,160,24,'Apply',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.2,duration:0.4}}));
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
    y.pages=[createPage('espname','ESP Name')];
    y.startPage='espname';
    y.background={effect:'aurora',count:6,opacity:0.2};
    y.pages[0].widgets.push(W('text','lbl_title',100,60,200,24,'ESP Name',{fontSize:18,bold:true,color:'#8B5CF6',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_name_en',100,100,120,20,'Name ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_name_dist',100,130,120,20,'Show Distance',{value:true},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('colorpicker','name_col',190,100,120,32,{value:'#FFFFFF'},{anim:{type:'fade',delay:0.12,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','name_size',100,200,280,32,'Text Size',{min:8,max:32,value:14},{anim:{type:'fade',delay:0.15,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_name',100,250,280,34,'Apply Name ESP',{variant:'gradient',bg:'#8B5CF6'},{anim:{type:'fade',delay:0.18,duration:0.4}}));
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
    y.pages[0].widgets.push(W('checkbox','bled_c1',20,150,220,18,'Alert on heavy bleed',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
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
    y.pages[0].widgets.push(W('checkbox','poin_c1',20,150,220,18,'Vomit (gross but works)',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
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
    y.pages=[createPage('crse','Curse Breaker')];
    y.startPage='crse';
    y.background={effect:'aurora',count:33,opacity:0.24};
    y.pages[0].widgets.push(W('text','crse_title',110,22,180,24,'Curse Breaker',{fontSize:18,bold:true,color:'#00FFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','crse_b1',20,56,120,24,'CURSED',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','crse_b2',150,56,130,24,'Hex lvl 2',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','crse_s1',20,94,220,20,'Break on death',{on:true},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('switch','crse_s2',20,122,220,20,'Reflect hex',{on:false},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('checkbox','crse_c1',20,150,220,18,'Ward candles',{value:false},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crse_c1',20,178,80,20,'Voodoo',{},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crse_c2',106,178,80,20,'Blood',{},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crse_c3',192,178,88,20,'Moon',{},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','crse_ack',20,210,260,30,'Break Curse',{variant:'outline',bg:'#00FFFF'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','crse_bar',20,252,260,20,'hex 34% - candles lit: 3',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','crse_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('chip','crse_xtra_1',20,316,90,18,'Tag',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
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
    y.pages=[createPage('smit','Smithing Bench')];
    y.startPage='smit';
    y.background={effect:'aurora',count:26,opacity:0.21};
    y.pages[0].widgets.push(W('text','smit_title',110,22,180,24,'Smithing Bench',{fontSize:18,bold:true,color:'#F44336',align:'center'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('text','smit_k1',20,60,80,34,'IRON',{fontSize:22,bold:true,color:'#F44336'},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('text','smit_k2',110,60,80,34,'COAL',{fontSize:22,bold:true,color:'#FF7F50'},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('text','smit_k3',200,60,80,34,'XP',{fontSize:22,bold:true,color:'#F44336'},{anim:{type:'pop',delay:0.15,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','smit_p1',20,100,80,8,'',{value:0.6},{anim:{type:'zoom',delay:0.2,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','smit_p2',110,100,80,8,'',{value:0.8},{anim:{type:'bounce',delay:0.25,duration:0.45}}));
    y.pages[0].widgets.push(W('progress','smit_p3',200,100,80,8,'',{value:0.35},{anim:{type:'pulse',delay:0.3,duration:0.45}}));
    y.pages[0].widgets.push(W('progressring','smit_ring',170,130,60,60,'Forge 35%',{value:35,max:100,thickness:5},{anim:{type:'slideDown',delay:0.35,duration:0.45}}));
    y.pages[0].widgets.push(W('list','smit_log',20,132,140,120,'Sword - ready|Axe - 50%|Dagger - queued',{itemHeight:22},{anim:{type:'slideRight',delay:0.4,duration:0.45}}));
    y.pages[0].widgets.push(W('button','smit_go',20,266,126,30,'Forge Item',{variant:'gradient',bg:'#F44336',bg2:'#FF7F50'},{anim:{type:'fade',delay:0,duration:0.45}}));
    y.pages[0].widgets.push(W('statusbar','smit_bar',154,272,126,18,'forge hot - 1200c',{},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','smit_xtra',20,292,90,18,'Slot B',{},{anim:{type:'slideLeft',delay:0.1,duration:0.45}}));
    y.pages[0].widgets.push(W('badge','smit_xtra_0',20,316,90,18,'Slot B',{},{anim:{type:'pop',delay:0.15,duration:0.45}}));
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
    y.pages[0].widgets.push(W('list','shrp_play',20,54,150,170,'Blade slots|Sword 92%|Axe 61%|Knife 40%',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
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
    y.pages[0].widgets.push(W('list','bowm_play',20,54,150,170,'Quiver: 24 arrows|Broadhead x12|Swift x8|Poison x4',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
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
    y.pages=[createPage('signin','Sign In')];
    y.startPage='signin';
    y.background={effect:'aurora',count:15,opacity:0.3};
    y.pages[0].widgets.push(W('panel','pnl_signin',120,80,160,240,'',{rounding:14,shadow:true,shadowSize:24}));
    y.pages[0].widgets.push(W('text','lbl_si_title',140,90,120,26,'Sign In',{fontSize:20,bold:true,gradient:true}));
    y.pages[0].widgets.push(W('input','si_user',140,125,120,28,'',{placeholder:'Username',icon:'user'}));
    y.pages[0].widgets.push(W('password','si_pass',140,160,120,28,'',{placeholder:'Password',icon:'lock'}));
    y.pages[0].widgets.push(W('checkbox','si_remember',140,195,120,20,'Remember me',{checked:true}));
    y.pages[0].widgets.push(W('button','si_login',140,220,120,32,'Sign In',{variant:'gradient',bg:'#00E0B8'}));
    y.pages[0].widgets.push(W('button','si_register',140,260,120,28,'Create Account',{variant:'outline',bg:'#FFFFFF'}));
    y.pages[0].widgets.push(W('text','si_hint',140,290,120,14,'New here? Create an account.',{fontSize:10,color:'#6B7280',align:'center'}));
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
    y.pages[0].widgets.push(W('list','retro_play',20,54,150,170,'TRACK 01 - chiptune|TRACK 02 - 8bit groove|TRACK 03 - coin op',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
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
    y.pages[0].widgets.push(W('list','synth_play',20,54,150,170,'Nightcall - 320kbps|Sunset Drive|Neon Boulevard',{itemHeight:24},{anim:{type:'slideUp',delay:0.05,duration:0.45}}));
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
    y.pages=[createPage('omen1','Omen — Main'),createPage('omen2','Omen — Players')];
    y.startPage='omen1';
    y.background={effect:'grid',count:10,opacity:0.08};
    y.pages[0].widgets.push(W('panel','omen1_hdr',16,16,308,42,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[0].widgets.push(W('text','omen1_brand',26,24,70,22,'OMEN',{fontSize:17,bold:true,color:'#FFFFFF'}));
    y.pages[0].widgets.push(W('chip','omen1_ver',96,28,50,16,'v0.3.0',{}));
    y.pages[0].widgets.push(W('badge','omen1_priv',244,26,72,20,'PRIVATE',{}));
    y.pages[0].widgets.push(W('searchbox','omen1_find',16,66,196,26,'',{placeholder:'Search features... (Ctrl K)'}));
    y.pages[0].widgets.push(W('chip','omen1_kbd',220,68,60,18,'CTRL K',{}));
    y.pages[0].widgets.push(W('panel','omen1_side',16,100,92,196,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[0].widgets.push(W('tabs','omen1_nav',22,108,80,180,'Navigation|Self|Players|Logs|Waypoints|Keys|Admins',{vertical:true,variant:'pill'}));
    y.pages[0].widgets.push(W('panel','omen1_sess',114,100,210,88,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[0].widgets.push(W('text','omen1_s1',122,108,194,14,'Server ID: 7fa2-91c3',{fontSize:10,color:'#A8A8A8'}));
    y.pages[0].widgets.push(W('text','omen1_s2',122,124,194,14,'Players: 3 / 64',{fontSize:10,color:'#A8A8A8'}));
    y.pages[0].widgets.push(W('text','omen1_s3',122,140,194,14,'Session: 01:24:07',{fontSize:10,color:'#A8A8A8'}));
    y.pages[0].widgets.push(W('text','omen1_s4',122,156,194,14,'Menu: Omen v0.3.0',{fontSize:10,color:'#7C5CFF'}));
    y.pages[0].widgets.push(W('button','omen1_copy',122,176,100,24,'Copy Server IP',{variant:'outline',bg:'#7C5CFF'}));
    y.pages[0].widgets.push(W('button','omen1_refresh',228,176,96,24,'Refresh',{variant:'outline',bg:'#A8A8A8'}));
    y.pages[0].widgets.push(W('button','omen1_go2',114,194,210,26,'Player Actions →',{variant:'gradient',bg:'#7C5CFF',bg2:'#A78BFF'},{actions:[{type:'goto',page:'omen2'}]}));
    y.pages[0].widgets.push(W('text','omen1_loglbl',114,226,120,14,'EVENT LOG',{fontSize:9,bold:true,color:'#7C5CFF'}));
    y.pages[0].widgets.push(W('chip','omen1_logcnt',288,226,36,16,'0',{}));
    y.pages[0].widgets.push(W('list','omen1_log',114,242,210,64,'connected to server|loaded Omen v0.3.0|freecam toggled ON',{itemHeight:20}));
    y.pages[0].widgets.push(W('panel','omen1_prof',16,302,308,40,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[0].widgets.push(W('avatar','omen1_ava',24,308,28,28,'O',{shape:'circle',accent:'#7C5CFF'}));
    y.pages[0].widgets.push(W('text','omen1_user',58,308,90,14,'Omen User',{fontSize:11,bold:true,color:'#FFFFFF'}));
    y.pages[0].widgets.push(W('chip','omen1_tier',58,324,50,14,'OMEN',{}));
    y.pages[0].widgets.push(W('text','omen1_key',196,312,120,14,'key: 28d left',{fontSize:10,color:'#7A7A7A'}));
    y.pages[1].widgets.push(W('text','omen2_title',16,20,200,22,'Player Actions',{fontSize:15,bold:true,color:'#FFFFFF'}));
    y.pages[1].widgets.push(W('button','omen2_back',246,20,78,22,'Main Menu',{variant:'ghost',bg:'#A8A8A8'},{actions:[{type:'goto',page:'omen1'}]}));
    y.pages[1].widgets.push(W('panel','omen2_fc',16,48,308,74,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[1].widgets.push(W('text','omen2_fclbl',24,54,100,14,'FREECAM',{fontSize:9,bold:true,color:'#7C5CFF'}));
    y.pages[1].widgets.push(W('chip','omen2_c1',24,72,64,18,'WASD fly',{}));
    y.pages[1].widgets.push(W('chip','omen2_c2',94,72,66,18,'LClick use',{}));
    y.pages[1].widgets.push(W('chip','omen2_c3',166,72,72,18,'Scroll cycle',{}));
    y.pages[1].widgets.push(W('chip','omen2_c4',244,72,52,18,'Esc exit',{}));
    y.pages[1].widgets.push(W('hotkey','omen2_hk1',24,94,140,20,'Freecam: F4',{}));
    y.pages[1].widgets.push(W('text','omen2_grab',180,96,136,14,'Grab: IDLE',{fontSize:10,color:'#FF5C5C'}));
    y.pages[1].widgets.push(W('button','omen2_shoot',16,130,150,28,'Shoot Weapon',{variant:'outline',bg:'#FF5C5C'}));
    y.pages[1].widgets.push(W('button','omen2_grabbtn',172,130,152,28,'Grab Player',{variant:'gradient',bg:'#7C5CFF',bg2:'#A78BFF'}));
    y.pages[1].widgets.push(W('panel','omen2_adm',16,166,308,70,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[1].widgets.push(W('badge','omen2_admb',24,172,130,18,'ADMINS ONLINE: 2',{}));
    y.pages[1].widgets.push(W('list','omen2_adml',24,194,292,36,'AdminOne [ID 1] - watching|AdminTwo [ID 7] - afk',{itemHeight:16}));
    y.pages[1].widgets.push(W('panel','omen2_wp',16,244,308,64,'',{rounding:10,bg:'#0C0C0C'}));
    y.pages[1].widgets.push(W('text','omen2_wplbl',24,250,140,14,'SAVED WAYPOINTS',{fontSize:9,bold:true,color:'#35D07F'}));
    y.pages[1].widgets.push(W('list','omen2_wpl',24,266,292,36,'Bank [214, 812]|Casino [45, 900]',{itemHeight:16}));
    y.pages[1].widgets.push(W('hotkey','omen2_hk2',16,316,100,18,'Menu: Insert',{}));
    y.pages[1].widgets.push(W('hotkey','omen2_hk3',122,316,100,18,'Freecam: F4',{}));
    y.pages[1].widgets.push(W('chip','omen2_bind',228,316,96,18,'Press any key...',{}));
  }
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
  const pack={templates:templates,exported:new Date().toISOString(),version:'2.11.3'};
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
  return JSON.stringify({templates:getUserTemplates(),exported:new Date().toISOString(),version:'2.11.3'},null,2);
}
