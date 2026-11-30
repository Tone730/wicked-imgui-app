// htmlimport.js — Import HTML menu layouts as editable Wicked projects.
//
// Renderer half of the HTML importer (the pure conversion core lives in
// shared/htmlimport.js). The uploaded file is treated strictly as DATA:
//   1. the raw text is sanitized (scripts, event handlers, remote resources)
//   2. the sanitized snapshot is measured inside an iframe with
//      sandbox="allow-same-origin" (NO allow-scripts) and an injected CSP
//      of default-src 'none' — nothing can execute or load remotely
//   3. element rects + computed styles are mapped to native widgets
//   4. the result is a normal editable project saved like any other
import{h,clear}from'../dom.js';
import{icon}from'../icons.js';
import{modal,toast}from'../ui.js';
import{t}from'../i18n.js';
import{api}from'../api.js';
import{store,touchRecent}from'../store.js';
import{sanitizeHtml,planFromLayout}from'../../../shared/htmlimport.js';
import{folderNameFor}from'../projects.js';
import{go}from'../main.js';
import{Preview}from'../preview/runtime.js';

const CLEANUP=[];
const destroyables=X=>{CLEANUP.push(X);};
function runCleanup(){while(CLEANUP.length){try{const X=CLEANUP.pop();X&&X.destroy&&X.destroy();}catch{}}}

export function openHtmlImport(){
  const state={name:'',html:'',warnings:[],project:null,viewport:null};
  const body=h('div.imp');
  const footer=h('div.row',{'style':{'width':'100%'}});
  const M=modal({'title':t('imp.title','Import HTML menu'),'subtitle':t('imp.sub','Turn a saved HTML menu layout into a fully editable project. Files are parsed as data — scripts never run.'),'body':body,'footer':[footer],'width':0x35c,'className':'imp-modal','onClose':()=>runCleanup()});
  const previews=[];

  function renderPick(){
    runCleanup();previews.length=0;clear(body);clear(footer);
    body.appendChild(h('div.imp-pick',
      h('p.muted',t('imp.pickHelp','Pick an .html file you made (menu mockups, overlay panels, loader UIs). Everything is converted to native widgets you can edit, restyle and export.')),
      h('div.imp-warn.hidden'),
      h('div.row',{'style':{'marginTop':'14px','gap':'8px'}},
        h('button.btn.primary',{'onclick':pickFile},icon('upload',0xe),t('imp.pick','Choose HTML file…')),
        h('span.muted.small',t('imp.fitLabel','Fit width:')),
        fitSelect())));
    footer.append(h('span.spacer'),h('button.btn.ghost',{'onclick':()=>M.close()},t('common.cancel','Cancel')));
  }

  function fitSelect(){
    const s=h('select.select',[
      h('option',{'value':'820','selected':true},'820 px (recommended)'),
      h('option',{'value':'1280'},'1280 px'),
      h('option',{'value':'0'},'Original size')]);
    s.id='imp-fit';
    return s;
  }

  async function pickFile(){
    const input=document['createElement']('input');
    input['type']='file';
    input['accept']='.html,.htm,text/html';
    input['onchange']=async()=>{
      const f=input['files']&&input['files'][0x0];
      if(!f)return;
      try{
        const raw=await f['text']();
        state.name=(f['name']||'Imported menu')['replace'](/\.[^.]+$/,'')['replace'](/[_-]+/g,' ')['trim']()||'Imported menu';
        await convert(raw);
      }catch(err){toast(String(err&&err['message']||err),'error');}
    };
    input['click']();
  }

  function measureViewportWidth(html){
    const m=html.match(/<meta[^>]+name\s*=\s*("|')viewport\1[^>]*>/i);
    if(m){
      const w=(m[0].match(/width\s*=\s*("|')?(\d+)/i)||[])[0x2];
      if(w)return Math.max(320,Math.min(2400,parseInt(w,10)));
    }
    return 1280;
  }

  async function convert(rawHtml){
    const fit=parseInt((body['querySelector']('#imp-fit')||{}).value||'820',10)||0;
    const{html:safe,warnings}=sanitizeHtml(rawHtml);
    state.warnings=warnings;

    const ifr=document['createElement']('iframe');
    ifr.setAttribute('sandbox','allow-same-origin');
    ifr.setAttribute('aria-hidden','true');
    ifr['style']['cssText']='position:fixed;left:-10000px;top:0;border:0;visibility:hidden;';
    let vw=measureViewportWidth(rawHtml),vh=800;
    ifr['style']['width']=vw+'px';ifr['style']['height']=vh+'px';
    document['body'].appendChild(ifr);

    const loaded=new Promise((res,rej)=>{ifr['onload']=res;ifr['onerror']=rej;setTimeout(res,4000);});
    ifr['srcdoc']=safe;
    await loaded;
    await new Promise(r=>setTimeout(r,150));

    const doc=ifr['contentDocument'];
    if(!doc||!doc['body']){ifr.remove();throw new Error(t('imp.parseFail','Could not read the HTML layout.'));}

    // grow the iframe to the real layout size, then let styles settle
    const de=doc['documentElement'];
    vw=Math.max(320,Math.min(2400,de['scrollWidth']||vw));
    vh=Math.max(240,Math.min(1800,Math.max(de['scrollHeight'],doc['body']['scrollHeight'])||vh));
    ifr['style']['width']=vw+'px';ifr['style']['height']=vh+'px';
    await new Promise(r=>setTimeout(r,150));

    const nodes=walkDom(doc);
    const pageBg=getComputedStyle(doc['body'])['backgroundColor']||getComputedStyle(de)['backgroundColor'];
    ifr.remove();

    state.viewport={'width':vw,'height':vh};
    state.project=planFromLayout({
      'name':state.name,'type':'window','viewport':{'width':vw,'height':vh},
      'pageBackground':pageBg,'nodes':nodes,
      'maxWidth':fit>0?fit:vw,'warnings':state.warnings});
    renderReview();
  }

  function ownTextOf(el){
    let out='';
    for(const n of el['childNodes']){if(n['nodeType']===3)out+=n['textContent'];}
    return out['replace'](/\s+/g,' ')['trim']();
  }

  function itemsOf(el,doc){
    const tag=el['tagName']?el['tagName']['toLowerCase']():'';
    const pick=(list)=>[...list]['map'](x=>(x['textContent']||'')['replace'](/\s+/g,' ')['trim']())['filter'](Boolean)['slice'](0,24);
    if(tag==='ul'||tag==='ol')return pick(el['children']&&[...el['children']]['filter'](c=>c['tagName']&&c['tagName']['toLowerCase']()==='li'));
    if(tag==='select')return pick([...el.querySelectorAll('option')]);
    if(tag==='nav'||(el.getAttribute&&(el.getAttribute('role')==='tablist'))){
      const kids=[...el.children]['filter'](c=>ownTextOf(c));
      if(kids['length']>=2)return pick(kids);
    }
    return null;
  }

  function walkDom(doc){
    const body=doc['body'];
    const bodyRect=body.getBoundingClientRect();
    const out=[];
    const els=[...body.querySelectorAll('*')]['filter'](el=>!(el.closest&&el.closest('svg')));
    for(const el of els){
      const cs=doc['defaultView'].getComputedStyle(el);
      if(cs['display']==='none'||cs['visibility']==='hidden'||parseFloat(cs['opacity']||'1')<0.05)continue;
      const r=el.getBoundingClientRect();
      const x=r['left']-bodyRect['left'],y=r['top']-bodyRect['top'],w=r['width'],ht=r['height'];
      if(w<6||ht<4)continue;
      const tag=el['tagName']?el['tagName']['toLowerCase']():'div';
      const items=itemsOf(el,doc);
      const bgCs=cs['backgroundColor'];
      const bgAlpha=bgCs&&bgCs['startsWith']('rgba')?parseFloat((bgCs.match(/,\s*([\d.]+)\s*\)$/)||[])[1]||'1'):1;
      const borderW=parseFloat(cs['borderTopWidth']||'0')||0;
      const st={'color':cs['color'],'bg':bgCs,'bgAlpha':bgAlpha,'bgImage':cs['backgroundImage'],'fontSize':parseFloat(cs['fontSize']||'14'),'fontWeight':parseInt(cs['fontWeight']||'400',10)||400,'radius':parseFloat(cs['borderTopLeftRadius']||'0')||0,'borderWidth':borderW,'borderColor':cs['borderTopColor'],'opacity':parseFloat(cs['opacity']||'1'),'textAlign':cs['textAlign'],'gradient':/gradient/i.test(cs['backgroundImage']||''),'shadow':cs['boxShadow']&&cs['boxShadow']!=='none','cursor':cs['cursor']};
      const attrs={};
      for(const a of ['type','placeholder','href','role','value','checked','aria-valuenow','aria-valuemax']){const v=el.getAttribute&&el.getAttribute(a);if(v!==null)attrs[a]=v;}
      let percent=null;
      if(tag==='progress'){const mx=parseFloat(el.max||'100')||100;percent=clamp01(parseFloat(el.value||'0')/mx);}
      else if(attrs['aria-valuenow']!==undefined){const mx=parseFloat(attrs['aria-valuemax']||'100')||100;percent=clamp01(parseFloat(attrs['aria-valuenow'])/mx);}
      else if(st.bgAlpha<0.04&&st.borderWidth===0&&el.children['length']===1){const c=el.children[0];const cr=c.getBoundingClientRect();if(cr['width']>2&&w>2)percent=clamp01(cr['width']/w);}
      out.push({'tag':tag,'classes':String(el.className&&el.className['baseVal']!==undefined?el.className['baseVal']:(el.className||''))['split'](/\s+/)['filter'](Boolean)['slice'](0,3),'attrs':attrs,'rect':{'x':x,'y':y,'w':w,'h':ht},'style':st,'ownText':ownTextOf(el),'items':items,'childCount':el['children']?el['children']['length']:0,'percent':percent,'checked':attrs['checked']!==undefined||el.checked===true});
    }
    return out;
  }

  function clamp01(v){return Math.max(0,Math.min(1,isFinite(v)?v:0));}

  function renderReview(){
    runCleanup();previews.length=0;clear(body);clear(footer);
    const p=state.project;
    const counts={};
    for(const pg of p.pages)for(const wd of pg['widgets'])counts[wd['type']]=(counts[wd['type']]||0)+1;
    const total=Object['values'](counts)['reduce']((a,b)=>a+b,0);
    const cv=h('canvas',{'width':0x1c2,'height':0x150});
    const nameIn=h('input.input',{'value':state.name,'placeholder':'Project name'});
    nameIn['addEventListener']('input',()=>{state.name=nameIn['value'];});
    const warnBox=h('div.imp-warn',state.warnings['length']?h('p.muted.small',state.warnings['slice'](0,6)['map'](w=>'• '+w)['join']('  ')):null);
    body.appendChild(h('div.imp-review',
      h('div.row',{'style':{'alignItems':'flex-start','gap':'14px'}},
        h('div.imp-canvas',cv),
        h('div.imp-side',
          h('div.field',h('label',t('imp.name','Project name')),nameIn),
          h('p.muted.small',t('imp.size','Layout: {w} × {h} → {pw} × {ph}',{'w':state.viewport['width'],'h':state.viewport['height'],'pw':p.window['width'],'ph':p.window['height']})),
          h('p.muted.small',t('imp.count','{n} widgets: {types}',{'n':total,'types':Object['entries'](counts)['sort']((a,b)=>b[1]-a[1])['slice'](0,8)['map'](([k,v])=>k+' ×'+v)['join'](', ')})),
          warnBox))));
    const k=new Preview(cv,{'mode':'design','interactive':false});
    k['setProject'](p,{'reset':true});
    k['setPage'](p['startPage']);
    k['setZoom'](Math['min'](0x1a0/p.window['width'],0x120/p.window['height']));
    k['start']();
    previews['push'](k);destroyables(k);

    const create=h('button.btn.primary',{},icon('check',0xe),t('imp.create','Create project'));
    create['addEventListener']('click',async()=>{
      const nm=(state.name||nameIn['placeholder']||'Imported menu')['trim']();
      if(!nm){toast(t('imp.needName','Give the project a name first.'),'warning');return;}
      p['name']=nm;p['window']['title']=nm;p['titlebar']['title']=nm;
      create['disabled']=true;
      try{
        const res=await api['project']['create']({'parentDir':store['settings']['projectsDir'],'folderName':folderNameFor(nm),'data':JSON['stringify'](p)});
        if(!res||!res['ok'])throw new Error((res&&res['error'])||'Could not create project');
        touchRecent({'file':res['file'],'dir':res['dir'],'name':p['name'],'type':p['type'],'language':p['language'],'modified':p['modified']});
        M['close']();
        toast(t('imp.done','Imported "{name}" — everything is editable.',{'name':nm}),'success');
        go('editor',{'file':res['file']});
      }catch(err){create['disabled']=false;toast(String(err&&err['message']||err),'error');}
    });
    footer.append(h('button.btn.ghost',{'onclick':renderPick},icon('arrow-left',0xf),t('common.back','Back')),h('span.spacer'),h('button.btn.ghost',{'onclick':()=>M.close()},t('common.cancel','Cancel')),create);
  }

  renderPick();
  return M;
}
