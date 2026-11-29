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
  {'id':'search','icon':'search','size':[0x334,0x22c]}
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
    y.pages=[createPage('filebrowser','File Browser')];
    y.startPage='filebrowser';
    y.pages[0].widgets.push(W('text','lbl_fb_title',30,40,200,24,'File Browser',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('list','lst_files',30,75,240,150,'Documents|Downloads|Projects|Desktop',{itemHeight:26}));
    y.pages[0].widgets.push(W('button','btn_fb_refresh',30,235,60,28,'Refresh',{variant:'ghost'}));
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
    y.pages=[createPage('task','Task Manager')];
    y.startPage='task';
    y.pages[0].widgets.push(W('text','lbl_task_title',30,40,200,24,'Task Manager',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('list','lst_tasks',30,75,240,150,'explorer.exe|chrome.exe|taskmgr.exe|Wicked-Builder.exe',{itemHeight:26}));
    y.pages[0].widgets.push(W('button','btn_task_kill',30,235,60,28,'Kill',{variant:'outline',bg:'#FFFFFF'}));
  },
  'window:notifications':function(y){
    y.pages=[createPage('notif','Notifications')];
    y.startPage='notif';
    y.pages[0].widgets.push(W('text','lbl_notif_title',30,40,200,24,'Notifications',{fontSize:18,bold:true}));
    y.pages[0].widgets.push(W('list','lst_notifs',30,75,240,150,'Build finished|Update available|New login|Settings changed',{itemHeight:26}));
    y.pages[0].widgets.push(W('button','btn_notif_clear',30,235,60,28,'Clear All',{variant:'ghost'}));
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
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('panel','pnl_card',120,80,160,180,'',{rounding:12,shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',140,100,120,24,'Dark Mode',{fontSize:18,bold:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('switch','tgl_dark',140,140,120,20,'Dark Mode',{on:true},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply',140,180,120,32,'Apply',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:lightmode':function(y){
    y.pages=[createPage('main','Main')];
    y.startPage='main';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('panel','pnl_card',120,80,160,180,'',{rounding:12,bg:'#FFFFFF',bg2:'#F0F0F0',shadow:true},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('text','lbl_title',140,100,120,24,'Light Mode',{fontSize:18,bold:true,color:'#181A1D'},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('switch','tgl_light',140,140,120,20,'Light Mode',{on:true},{anim:{type:'fade',delay:0.1,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply',140,180,120,32,'Apply',{variant:'gradient',bg:'#00E0B8',color:'#181A1D'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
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
    y.pages=[createPage('health','Health')];
    y.startPage='health';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Health',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_health_en',100,100,120,20,'Infinite Health',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','health_value',100,130,280,32,'Health Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_health',100,180,280,34,'Apply Health',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-armor':function(y){
    y.pages=[createPage('armor','Armor')];
    y.startPage='armor';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Armor',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_armor_en',100,100,120,20,'Infinite Armor',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','armor_value',100,130,280,32,'Armor Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_armor',100,180,280,34,'Apply Armor',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-stamina':function(y){
    y.pages=[createPage('stamina','Stamina')];
    y.startPage='stamina';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Stamina',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_stamina_en',100,100,120,20,'Infinite Stamina',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','stamina_value',100,130,280,32,'Stamina Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_stamina',100,180,280,34,'Apply Stamina',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-oxygen':function(y){
    y.pages=[createPage('oxygen','Oxygen')];
    y.startPage='oxygen';
    y.background={effect:'droplet',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Oxygen',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_oxygen_en',100,100,120,20,'Infinite Oxygen',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','oxygen_value',100,130,280,32,'Oxygen Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_oxygen',100,180,280,34,'Apply Oxygen',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-hunger':function(y){
    y.pages=[createPage('hunger','Hunger')];
    y.startPage='hunger';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Hunger',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_hunger_en',100,100,120,20,'Infinite Hunger',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','hunger_value',100,130,280,32,'Hunger Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_hunger',100,180,280,34,'Apply Hunger',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-thirst':function(y){
    y.pages=[createPage('thirst','Thirst')];
    y.startPage='thirst';
    y.background={effect:'droplet',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Thirst',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_thirst_en',100,100,120,20,'Infinite Thirst',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','thirst_value',100,130,280,32,'Thirst Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_thirst',100,180,280,34,'Apply Thirst',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-sanity':function(y){
    y.pages=[createPage('sanity','Sanity')];
    y.startPage='sanity';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Sanity',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_sanity_en',100,100,120,20,'Infinite Sanity',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sanity_value',100,130,280,32,'Sanity Value',{min:1,max:999,value:100},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_sanity',100,180,280,34,'Apply Sanity',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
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
    y.pages=[createPage('toxicity','Toxicity')];
    y.startPage='toxicity';
    y.background={effect:'droplet',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Toxicity',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_toxicity_en',100,100,120,20,'Toxicity ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','toxicity_range',100,130,280,32,'Toxicity Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_toxicity',100,180,280,34,'Apply Toxicity',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-bleeding':function(y){
    y.pages=[createPage('bleeding','Bleeding')];
    y.startPage='bleeding';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Bleeding',{fontSize:18,bold:true,color:'#FF0000',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_bleeding_en',100,100,120,20,'Bleeding ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','bleeding_range',100,130,280,32,'Bleeding Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_bleeding',100,180,280,34,'Apply Bleeding',{variant:'gradient',bg:'#FF0000'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-broken-bone':function(y){
    y.pages=[createPage('bone','Broken Bone')];
    y.startPage='bone';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Broken Bone',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_bone_en',100,100,120,20,'Broken Bone ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','bone_range',100,130,280,32,'Bone Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_bone',100,180,280,34,'Apply Bone ESP',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-concussion':function(y){
    y.pages=[createPage('concussion','Concussion')];
    y.startPage='concussion';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Concussion',{fontSize:18,bold:true,color:'#FFFF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_concussion_en',100,100,120,20,'Concussion ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','concussion_range',100,130,280,32,'Concussion Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_concussion',100,180,280,34,'Apply Concussion',{variant:'gradient',bg:'#FFFF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-poison':function(y){
    y.pages=[createPage('poison','Poison')];
    y.startPage='poison';
    y.background={effect:'droplet',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Poison',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_poison_en',100,100,120,20,'Poison ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','poison_range',100,130,280,32,'Poison Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_poison',100,180,280,34,'Apply Poison',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-disease':function(y){
    y.pages=[createPage('disease','Disease')];
    y.startPage='disease';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Disease',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_disease_en',100,100,120,20,'Disease ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','disease_range',100,130,280,32,'Disease Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_disease',100,180,280,34,'Apply Disease',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-curse':function(y){
    y.pages=[createPage('curse','Curse')];
    y.startPage='curse';
    y.background={effect:'zap',opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Curse',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_curse_en',100,100,120,20,'Curse ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','curse_range',100,130,280,32,'Curse Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_curse',100,180,280,34,'Apply Curse',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-buff':function(y){
    y.pages=[createPage('buff','Buff')];
    y.startPage='buff';
    y.background={effect:'sparkles',count:50,opacity:0.4};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Buff',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_buff_en',100,100,120,20,'Buff ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','buff_range',100,130,280,32,'Buff Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_buff',100,180,280,34,'Apply Buff',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-debuff':function(y){
    y.pages=[createPage('debuff','Debuff')];
    y.startPage='debuff';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Debuff',{fontSize:18,bold:true,color:'#FF0000',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_debuff_en',100,100,120,20,'Debuff ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','debuff_range',100,130,280,32,'Debuff Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_debuff',100,180,280,34,'Apply Debuff',{variant:'gradient',bg:'#FF0000'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-status':function(y){
    y.pages=[createPage('status','Status')];
    y.startPage='status';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Status',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_status_en',100,100,120,20,'Status ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','status_range',100,130,280,32,'Status Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_status',100,180,280,34,'Apply Status',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-potions':function(y){
    y.pages=[createPage('potions','Potions')];
    y.startPage='potions';
    y.background={effect:'droplet',count:40,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Potions',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_potions_en',100,100,120,20,'Potion ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','potions_range',100,130,280,32,'Potion Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_potions',100,180,280,34,'Apply Potions',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-elixirs':function(y){
    y.pages=[createPage('elixirs','Elixirs')];
    y.startPage='elixirs';
    y.background={effect:'droplet',count:40,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Elixirs',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_elixirs_en',100,100,120,20,'Elixir ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','elixirs_range',100,130,280,32,'Elixir Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_elixirs',100,180,280,34,'Apply Elixirs',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-scrolls':function(y){
    y.pages=[createPage('scrolls','Scrolls')];
    y.startPage='scrolls';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Scrolls',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_scrolls_en',100,100,120,20,'Scroll ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','scrolls_range',100,130,280,32,'Scroll Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_scrolls',100,180,280,34,'Apply Scrolls',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-tomes':function(y){
    y.pages=[createPage('tomes','Tomes')];
    y.startPage='tomes';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Tomes',{fontSize:18,bold:true,color:'#8B5CF6',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_tomes_en',100,100,120,20,'Tome ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','tomes_range',100,130,280,32,'Tome Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_tomes',100,180,280,34,'Apply Tomes',{variant:'gradient',bg:'#8B5CF6'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-grimoires':function(y){
    y.pages=[createPage('grimoires','Grimoires')];
    y.startPage='grimoires';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Grimoires',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_grimoires_en',100,100,120,20,'Grimoire ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','grimoires_range',100,130,280,32,'Grimoire Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_grimoires',100,180,280,34,'Apply Grimoires',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-spellbook':function(y){
    y.pages=[createPage('spellbook','Spellbook')];
    y.startPage='spellbook';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Spellbook',{fontSize:18,bold:true,color:'#8B5CF6',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_spellbook_en',100,100,120,20,'Spellbook ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','spellbook_range',100,130,280,32,'Spellbook Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_spellbook',100,180,280,34,'Apply Spellbook',{variant:'gradient',bg:'#8B5CF6'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-magic':function(y){
    y.pages=[createPage('magic','Magic')];
    y.startPage='magic';
    y.background={effect:'zap',count:30,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Magic',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_magic_en',100,100,120,20,'Magic ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','magic_range',100,130,280,32,'Magic Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_magic',100,180,280,34,'Apply Magic',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-alchemy':function(y){
    y.pages=[createPage('alchemy','Alchemy')];
    y.startPage='alchemy';
    y.background={effect:'droplet',count:30,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Alchemy',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_alchemy_en',100,100,120,20,'Alchemy ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','alchemy_range',100,130,280,32,'Alchemy Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_alchemy',100,180,280,34,'Apply Alchemy',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-enchanting':function(y){
    y.pages=[createPage('enchanting','Enchanting')];
    y.startPage='enchanting';
    y.background={effect:'sparkles',count:40,opacity:0.4};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Enchanting',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_enchanting_en',100,100,120,20,'Enchanting ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','enchanting_range',100,130,280,32,'Enchanting Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_enchanting',100,180,280,34,'Apply Enchanting',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-smithing':function(y){
    y.pages=[createPage('smithing','Smithing')];
    y.startPage='smithing';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Smithing',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_smithing_en',100,100,120,20,'Smithing ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','smithing_range',100,130,280,32,'Smithing Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_smithing',100,180,280,34,'Apply Smithing',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-crafting':function(y){
    y.pages=[createPage('crafting','Crafting')];
    y.startPage='crafting';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Crafting',{fontSize:18,bold:true,color:'#FFFF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_crafting_en',100,100,120,20,'Crafting ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','crafting_range',100,130,280,32,'Crafting Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_crafting',100,180,280,34,'Apply Crafting',{variant:'gradient',bg:'#FFFF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-blacksmith':function(y){
    y.pages=[createPage('blacksmith','Blacksmith')];
    y.startPage='blacksmith';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Blacksmith',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_blacksmith_en',100,100,120,20,'Blacksmith ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','blacksmith_range',100,130,280,32,'Blacksmith Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_blacksmith',100,180,280,34,'Apply Blacksmith',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-jeweler':function(y){
    y.pages=[createPage('jeweler','Jeweler')];
    y.startPage='jeweler';
    y.background={effect:'sparkles',count:40,opacity:0.4};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Jeweler',{fontSize:18,bold:true,color:'#FFD700',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_jeweler_en',100,100,120,20,'Jeweler ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','jeweler_range',100,130,280,32,'Jeweler Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_jeweler',100,180,280,34,'Apply Jeweler',{variant:'gradient',bg:'#FFD700'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-engineer':function(y){
    y.pages=[createPage('engineer','Engineer')];
    y.startPage='engineer';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Engineer',{fontSize:18,bold:true,color:'#00E0B8',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_engineer_en',100,100,120,20,'Engineer ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','engineer_range',100,130,280,32,'Engineer Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_engineer',100,180,280,34,'Apply Engineer',{variant:'gradient',bg:'#00E0B8'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-artificer':function(y){
    y.pages=[createPage('artificer','Artificer')];
    y.startPage='artificer';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Artificer',{fontSize:18,bold:true,color:'#8B5CF6',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_artificer_en',100,100,120,20,'Artificer ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','artificer_range',100,130,280,32,'Artificer Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_artificer',100,180,280,34,'Apply Artificer',{variant:'gradient',bg:'#8B5CF6'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-runecrafter':function(y){
    y.pages=[createPage('runecrafter','Runecrafter')];
    y.startPage='runecrafter';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Runecrafter',{fontSize:18,bold:true,color:'#FF00FF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_runecrafter_en',100,100,120,20,'Runecrafter ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','runecrafter_range',100,130,280,32,'Runecrafter Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_runecrafter',100,180,280,34,'Apply Runecrafter',{variant:'gradient',bg:'#FF00FF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-alchemist':function(y){
    y.pages=[createPage('alchemist','Alchemist')];
    y.startPage='alchemist';
    y.background={effect:'droplet',count:40,opacity:0.3};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Alchemist',{fontSize:18,bold:true,color:'#00FF00',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_alchemist_en',100,100,120,20,'Alchemist ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','alchemist_range',100,130,280,32,'Alchemist Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_alchemist',100,180,280,34,'Apply Alchemist',{variant:'gradient',bg:'#00FF00'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-miner':function(y){
    y.pages=[createPage('miner','Miner')];
    y.startPage='miner';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Miner',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_miner_en',100,100,120,20,'Miner ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','miner_range',100,130,280,32,'Miner Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_miner',100,180,280,34,'Apply Miner',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-smelter':function(y){
    y.pages=[createPage('smelter','Smelter')];
    y.startPage='smelter';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Smelter',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_smelter_en',100,100,120,20,'Smelter ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','smelter_range',100,130,280,32,'Smelter Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_smelter',100,180,280,34,'Apply Smelter',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-forger':function(y){
    y.pages=[createPage('forger','Forger')];
    y.startPage='forger';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Forger',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_forger_en',100,100,120,20,'Forger ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','forger_range',100,130,280,32,'Forger Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_forger',100,180,280,34,'Apply Forger',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-sharpener':function(y){
    y.pages=[createPage('sharpener','Sharpener')];
    y.startPage='sharpener';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Sharpener',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_sharpener_en',100,100,120,20,'Sharpener ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','sharpener_range',100,130,280,32,'Sharpener Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_sharpener',100,180,280,34,'Apply Sharpener',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-blade-master':function(y){
    y.pages=[createPage('blademaster','Blade Master')];
    y.startPage='blademaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Blade Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_blademaster_en',100,100,120,20,'Blade Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','blademaster_range',100,130,280,32,'Blade Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_blademaster',100,180,280,34,'Apply Blade Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-sword-master':function(y){
    y.pages=[createPage('swordmaster','Sword Master')];
    y.startPage='swordmaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Sword Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_swordmaster_en',100,100,120,20,'Sword Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','swordmaster_range',100,130,280,32,'Sword Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_swordmaster',100,180,280,34,'Apply Sword Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-axe-master':function(y){
    y.pages=[createPage('axemaster','Axe Master')];
    y.startPage='axemaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Axe Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_axemaster_en',100,100,120,20,'Axe Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','axemaster_range',100,130,280,32,'Axe Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_axemaster',100,180,280,34,'Apply Axe Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-spear-master':function(y){
    y.pages=[createPage('spearmaster','Spear Master')];
    y.startPage='spearmaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Spear Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_spearmaster_en',100,100,120,20,'Spear Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','spearmaster_range',100,130,280,32,'Spear Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_spearmaster',100,180,280,34,'Apply Spear Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-bow-master':function(y){
    y.pages=[createPage('bowmaster','Bow Master')];
    y.startPage='bowmaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Bow Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_bowmaster_en',100,100,120,20,'Bow Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','bowmaster_range',100,130,280,32,'Bow Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_bowmaster',100,180,280,34,'Apply Bow Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
  },
  'loader:game-crossbow-master':function(y){
    y.pages=[createPage('crossbowmaster','Crossbow Master')];
    y.startPage='crossbowmaster';
    y.background={effect:'none',opacity:0};
    y.pages[0].widgets.push(W('text','lbl_title',110,60,180,24,'Crossbow Master',{fontSize:18,bold:true,color:'#FFFFFF',align:'center'},{anim:{type:'fade',delay:0,duration:0.4}}));
    y.pages[0].widgets.push(W('checkbox','chk_crossbowmaster_en',100,100,120,20,'Crossbow Master ESP',{value:true},{anim:{type:'fade',delay:0.05,duration:0.4}}));
    y.pages[0].widgets.push(W('slider','crossbowmaster_range',100,130,280,32,'Crossbow Master Range',{min:10,max:500,value:200},{anim:{type:'fade',delay:0.08,duration:0.4}}));
    y.pages[0].widgets.push(W('button','btn_apply_crossbowmaster',100,180,280,34,'Apply Crossbow Master',{variant:'gradient',bg:'#FFFFFF'},{anim:{type:'fade',delay:0.15,duration:0.4}}));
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
  }
};

const USER_TEMPLATES_KEY='wicked_user_templates';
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
  const pack={templates:templates,exported:new Date().toISOString(),version:'2.11.1'};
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
  return JSON.stringify({templates:getUserTemplates(),exported:new Date().toISOString(),version:'2.11.1'},null,2);
}
