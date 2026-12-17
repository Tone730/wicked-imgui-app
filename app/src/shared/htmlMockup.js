const ESC={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
export function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,(c)=>ESC[c]);}

const num=(v,d)=>{const n=Number(v);return Number.isFinite(n)?n:d;};
const parts=(w)=>String(w.text??'').split('|');
const color=(v)=>escapeHtml(v||'');

function fillPct(w){
  const p=w.props||{},v=num(p.value,0);
  if(p.max==null&&v>=0&&v<=1)return v*100;
  const min=num(p.min,0),max=num(p.max,100);
  return Math.max(0,Math.min(100,((v-min)/((max-min)||100))*100));
}
function track(w){
  const p=w.props||{};
  return `<div class="mock-track"><i style="width:${fillPct(w)}%;${p.fill||p.accent?`background:${color(p.fill||p.accent)};`:''}"></i></div>`;
}
function ring(w){
  const p=w.props||{},v=fillPct(w),r=44,c=2*Math.PI*r;
  return `<div class="mock-ring"><svg viewBox="0 0 100 100"><circle class="ring-bg" cx="50" cy="50" r="${r}" style="stroke-width:${num(p.thickness,6)}"/><circle class="ring-fg" cx="50" cy="50" r="${r}" style="stroke:${color(p.accent)||'var(--accent)'};stroke-width:${num(p.thickness,6)};stroke-dasharray:${(c*v/100).toFixed(1)} ${c.toFixed(1)}"/></svg><div class="ring-txt"><b>${Math.round(num(p.value,0))}%</b><span>${escapeHtml(w.text??'')}</span></div></div>`;
}
function gauge(w){
  const p=w.props||{},v=fillPct(w),len=Math.PI*40;
  return `<div class="mock-ring"><svg viewBox="0 0 100 62"><path class="ring-bg" d="M10 56 A40 40 0 0 1 90 56" style="stroke-width:${num(p.thickness,8)}"/><path class="ring-fg" d="M10 56 A40 40 0 0 1 90 56" style="stroke:${color(p.fill)||'var(--accent)'};stroke-width:${num(p.thickness,8)};stroke-dasharray:${(len*v/100).toFixed(1)} ${len.toFixed(1)}"/>${p.needle===false?'':`<line x1="50" y1="56" x2="${(50+32*Math.cos(Math.PI*(1-v/100))).toFixed(1)}" y2="${(56-32*Math.sin(Math.PI*(1-v/100))).toFixed(1)}" stroke="var(--text)" stroke-width="2"/>`}</svg><div class="ring-txt gauge"><b>${Math.round(num(p.value,0))}${p.showValue===false?'':'%'}</b><span>${escapeHtml(w.text??'')}</span></div></div>`;
}
function plot(w){
  const p=w.props||{},vals=String(w.text||'').split(',').map((s)=>Number(s.trim())).filter((n)=>Number.isFinite(n));
  const data=vals.length>1?vals:[8,16,12,22,18,28,24];
  const max=Math.max(...data,1),step=100/(data.length-1);
  const pts=data.map((v,i)=>`${(i*step).toFixed(1)},${(40-(v/max)*36).toFixed(1)}`).join(' ');
  const area=p.style==='area'||p.style==='filled';
  return `<svg class="mock-plot" viewBox="0 0 100 40" preserveAspectRatio="none">${area?`<polygon points="0,40 ${pts} 100,40" fill="${color(p.fillColor)||'var(--accent)'}"/>`:''}<polyline points="${pts}" fill="none" stroke="${color(p.lineColor)||'var(--accent)'}" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`;
}
function assetUrl(assets,ref){
  if(ref==null||ref==='')return '';
  return assets?.get(String(ref))||'';
}
function content(w,assets){
  const p=w.props||{},text=escapeHtml(w.text??''),id=escapeHtml(w.id||'');
  switch(w.type){
    case 'button':case 'iconbutton':
      return `<button class="mock-control v-${escapeHtml(p.variant||'solid')}" type="button" data-widget="${id}"${p.bg?` style="background:${color(p.bg)}"`:''}>${text||'Button'}</button>`;
    case 'stepper':
      return `<div class="mock-stepper"><span>${text}</span><div class="mock-step-ctl"><button type="button" data-widget="${id}">−</button><b>${num(p.value,0)}</b><button type="button" data-widget="${id}">+</button></div></div>`;
    case 'input':case 'password':case 'searchbox':case 'taginput':
      return `<input class="mock-control" data-widget="${id}" type="${w.type==='password'?'password':'text'}" placeholder="${escapeHtml(p.placeholder||w.text||'Input')}" />`;
    case 'textarea':
      return `<textarea class="mock-control" data-widget="${id}" placeholder="${text||'Notes'}">${escapeHtml(p.value||'')}</textarea>`;
    case 'combo':
      return `<div class="mock-control mock-combo" data-widget="${id}"><span>${escapeHtml(parts(w)[num(p.selected,0)]||'')}</span><i>▾</i></div>`;
    case 'hotkey':
      return `<div class="mock-hotkey" data-widget="${id}"><span>${text}</span><kbd>${escapeHtml(p.key||p.noneText||'None')}</kbd>${p.showMode===false?'':`<em>${escapeHtml(p.mode||'')}</em>`}</div>`;
    case 'checkbox':case 'switch':case 'toggle':{
      const on=w.type==='checkbox'?!!p.checked:!!(p.on??p.checked);
      const box=w.type==='checkbox'
        ?`<i class="mock-box${on?' on':''}"${p.accent?` style="background:${on?color(p.accent):''}"`:''}>${on?'✓':''}</i>`
        :`<i class="mock-sw${on?' on':''}"${p.onColor||p.accent?` style="background:${on?color(p.onColor||p.accent):''}"`:''}><u></u></i>`;
      const label=w.type==='toggle'?`${text}${p.on||p.off?` <em>${on?escapeHtml(p.on||'On'):escapeHtml(p.off||'Off')}</em>`:''}`:text;
      return `<label class="mock-check" data-widget="${id}">${box}<span>${label}</span></label>`;
    }
    case 'radio':
      return `<div class="mock-radio" data-widget="${id}">${parts(w).map((o,i)=>`<label class="mock-check"><i class="mock-dot${i===num(p.selected,0)?' on':''}"></i><span>${escapeHtml(o)}</span></label>`).join('')}</div>`;
    case 'slider':
      return `<div class="mock-slider" data-widget="${id}"><div class="mock-slider-top"><span>${text}</span>${p.showValue===false?'':`<b>${num(p.value,0)}${escapeHtml(p.suffix||'')}</b>`}</div>${track(w)}</div>`;
    case 'progress':
      return `<div class="mock-slider" data-widget="${id}">${track(w)}${p.showText?`<b class="mock-pct">${Math.round(fillPct(w))}%</b>`:''}</div>`;
    case 'progressring':return ring(w);
    case 'gauge':return gauge(w);
    case 'sparkline':case 'plot':return plot(w);
    case 'segmentbar':{
      const n=Math.max(1,num(p.segments,10)),filled=Math.round(fillPct(w)/100*n);
      return `<div class="mock-segbar" data-widget="${id}"><div class="mock-segs">${Array.from({length:n},(_,i)=>`<i class="${i<filled?'on':''}"${i<filled&&(p.fill)?` style="background:${color(p.fill)}"`:''}></i>`).join('')}</div>${p.showValue===false?'':`<b>${Math.round(num(p.value,0))}%</b>`}${text?`<span>${text}</span>`:''}</div>`;
    }
    case 'chip':case 'badge':
      return `<span class="mock-chip v-${escapeHtml(p.variant||'soft')}" data-widget="${id}"${p.bg?` style="background:${color(p.bg)}"`:''}>${p.dot?'<i></i>':''}${text}</span>`;
    case 'led':
      return `<div class="mock-led" data-widget="${id}"><i style="width:${num(p.dotSize,7)}px;height:${num(p.dotSize,7)}px;background:${color(p.on?p.onColor:p.offColor)||(p.on?'#22C55E':'#6B7280')}"></i><span>${text}</span></div>`;
    case 'statcard':{
      const trend=p.trend==='up'?'▲':p.trend==='down'?'▼':'';
      return `<div class="mock-stat" data-widget="${id}"><span>${escapeHtml(p.label||text)}</span><div><b>${escapeHtml(p.value??'')}</b>${p.delta?`<em class="${p.trend==='down'?'down':'up'}">${trend}${escapeHtml(p.delta)}</em>`:''}</div></div>`;
    }
    case 'keyvalue':{
      const it=parts(w),rows=[];
      for(let i=0;i<it.length;i+=2)rows.push(`<div><span>${escapeHtml(it[i])}</span><b>${escapeHtml(it[i+1]??'')}</b></div>`);
      return `<div class="mock-kv" data-widget="${id}" style="row-gap:2px">${rows.join('')}</div>`;
    }
    case 'logpanel':{
      const it=parts(w),rows=[];
      for(let i=0;i<it.length;i+=2){
        const lv=String(it[i]||'INFO').trim();
        rows.push(`<div>${p.showTime===false?'':`<time>00:0${rows.length}</time>`}<b class="lv-${escapeHtml(lv.toLowerCase())}">${escapeHtml(lv)}</b><span>${escapeHtml(it[i+1]??'')}</span></div>`);
      }
      return `<div class="mock-log" data-widget="${id}"${p.bg?` style="background:${color(p.bg)}"`:''}>${rows.join('')}</div>`;
    }
    case 'list':
      return `<div class="mock-list" data-widget="${id}">${parts(w).map((o,i)=>`<div class="${i===num(p.selected,-1)?'on':''}">${escapeHtml(o)}</div>`).join('')}</div>`;
    case 'table':
      return `<table class="mock-table" data-widget="${id}">${String(w.text||'').split('\n').map((row,r)=>`<tr class="${r===0&&p.headerRow?'head':''}">${row.split('|').map((c)=>`<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</table>`;
    case 'treeview':
      return `<div class="mock-tree" data-widget="${id}">${String(w.text||'').split(';').map((branch)=>{
        const path=branch.split('>').map((s)=>s.trim());
        return `<div style="padding-left:${(path.length-1)*num(p.indent,14)}px">${path.length>1?'▸ ':''}${escapeHtml(path[path.length-1]||'')}</div>`;
      }).join('')}</div>`;
    case 'timeline':{
      const it=parts(w),done=Math.round(num(p.progress,0)*Math.max(0,it.length-1));
      return `<div class="mock-timeline" data-widget="${id}">${it.map((s,i)=>`<div class="${i<=done?'on':''}"><i></i><span>${escapeHtml(s)}</span></div>`).join('')}</div>`;
    }
    case 'minimap':
      return `<div class="mock-map" data-widget="${id}"${p.bg?` style="background:${color(p.bg)}"`:''}>${[[28,32],[62,24],[48,58],[74,66],[30,70]].slice(0,num(p.markers,5)).map(([x,y])=>`<i class="blip" style="left:${x}%;top:${y}%;background:${color(p.markerColor)||'#FB923C'}"></i>`).join('')}${p.showPlayer===false?'':'<i class="player"></i>'}${text?`<span>${text}</span>`:''}</div>`;
    case 'crosshair':
      return `<div class="mock-xhair" data-widget="${id}" style="--xh:${color(p.crossColor)||'var(--accent)'}"><i class="xh-v"></i><i class="xh-h"></i>${p.showDot===false?'':'<u></u>'}</div>`;
    case 'avatar':
      return `<div class="mock-avatar" data-widget="${id}"${p.accent?` style="background:${color(p.accent)}"`:''}>${text}</div>`;
    case 'userrow':{
      const it=parts(w);
      return `<div class="mock-userrow" data-widget="${id}"${p.bg?` style="background:${color(p.bg)}"`:''}><i class="mock-avatar">${escapeHtml(String(it[0]||'?').trim().slice(0,1))}</i><div><b>${escapeHtml(it[0]||'')}</b><span>${escapeHtml(it[1]||'')}</span></div>${p.statusDot===false?'':`<i class="status" style="background:${color(p.statusColor)||'#22C55E'}"></i>`}${p.showChevron===false?'':'<em>›</em>'}</div>`;
    }
    case 'statusbar':
      return `<div class="mock-statusbar" data-widget="${id}"><span>${escapeHtml(p.left||'')}</span><span>${text}</span><span>${escapeHtml(p.right||'')}</span></div>`;
    case 'breadcrumb':
      return `<div class="mock-crumb" data-widget="${id}">${String(p.items||w.text||'').split('|').map((s)=>escapeHtml(s.trim())).join(` <i>${escapeHtml(p.separator||'/')}</i> `)}</div>`;
    case 'tabs':
      return `<div class="mock-tabrow" data-widget="${id}">${parts(w).map((s,i)=>`<span class="${i===num(p.selected,0)?'on':''}">${escapeHtml(s)}</span>`).join('')}</div>`;
    case 'text':
      return `<div class="mock-label" data-widget="${id}" style="font-size:${num(p.fontSize,13)}px;font-weight:${p.bold?700:400};color:${color(p.color)||'inherit'};text-align:${escapeHtml(p.align||'left')};${p.wrap?'':'white-space:nowrap'};${p.underline?'text-decoration:underline;':''}">${text}</div>`;
    case 'image':{
      const src=assetUrl(assets,p.asset);
      if(src)return `<img class="mock-img" data-widget="${id}" src="${src}" alt="${text||'Image'}" style="border-radius:${num(p.rounding,8)}px"/>`;
      const tiny=num(w.w,0)<48||num(w.h,0)<28;
      return `<div class="mock-image" data-widget="${id}"><span>${tiny?'':(text||'Image')}</span></div>`;
    }
    case 'panel':case 'header':
      return `<div class="mock-panel" data-widget="${id}" style="border-radius:${num(p.rounding,10)}px;${p.bg?`background:${color(p.bg)};`:''}${p.border?`border-color:${color(p.border)};`:''}">${text?`<b>${text}</b>`:''}</div>`;
    case 'separator':case 'divider':
      return `<div class="${num(w.h,0)>num(w.w,0)?'mock-vline':'mock-line'}" data-widget="${id}"></div>`;
    case 'shape':
      return `<div class="mock-shape" data-widget="${id}"></div>`;
    default:
      return `<div class="mock-text" data-widget="${id}">${text||escapeHtml(w.type||'Widget')}</div>`;
  }
}

function styleAt(w,ox,oy,extra){
  return ['position:absolute',`left:${(Number(w.x)||0)-ox}px`,`top:${(Number(w.y)||0)-oy}px`,
    `width:${Math.max(1,Number(w.w)||80)}px`,`height:${Math.max(1,Number(w.h)||28)}px`,
    `opacity:${w.opacity??1}`,`z-index:${w.locked?1:2}`,extra||''].filter(Boolean).join(';');
}

function tabGeometry(tv){
  const props=tv.props||{},vertical=!!props.vertical;
  const width=Math.max(1,Number(tv.w)||80),height=Math.max(1,Number(tv.h)||28);
  const itemHeight=Number(props.itemHeight)||34;
  const bar=Math.max(1,Math.min(vertical?width:height,itemHeight));
  return {vertical,bar,width,height,body:vertical?{x:bar,y:0,w:width-bar,h:height}:{x:0,y:bar,w:width,h:height-bar}};
}

function tabSelected(tv){
  const n=Number(tv.props?.selected);
  return Number.isFinite(n)?Math.max(0,Math.round(n)):0;
}

function renderWidget(w,childrenOf,ox,oy,parentId,tab,parentSel,assets){
  if(!w||w.type==='raw')return '';
  const hidden=!!parentId&&tab!==parentSel;
  const attrs=parentId?` data-tv-parent="${escapeHtml(parentId)}" data-tab="${tab}"`:'';
  const vis=hidden?';display:none':'';
  if(w.type!=='tabview'){
    return `<div class="mock-widget" data-widget="${escapeHtml(w.id||'')}"${attrs} style="${styleAt(w,ox,oy,vis)}">${content(w,assets)}</div>`;
  }
  const g=tabGeometry(w),sel=tabSelected(w),labels=String(w.text||'Tab').split('|');
  const barStyle=g.vertical
    ?`left:0;top:0;width:${g.bar}px;height:${g.height}px`
    :`left:0;top:0;width:${g.width}px;height:${g.bar}px`;
  const bodyStyle=`left:${g.body.x}px;top:${g.body.y}px;width:${Math.max(1,g.body.w)}px;height:${Math.max(1,g.body.h)}px`;
  const buttons=labels.map((label,i)=>`<button type="button" data-tvtab="${escapeHtml(w.id||'')}" data-index="${i}" class="${i===sel?'on':''}">${escapeHtml(String(label).trim()||('Tab '+(i+1)))}</button>`).join('');
  const bodyX=ox+(Number(w.x)||0)+g.body.x,bodyY=oy+(Number(w.y)||0)+g.body.y;
  const kids=(childrenOf.get(w.id)||[]).map((kid)=>renderWidget(kid,childrenOf,bodyX,bodyY,w.id,Number(kid.tab)||0,sel,assets)).join('\n');
  return `<div class="mock-tv" data-tv="${escapeHtml(w.id||'')}"${attrs} style="${styleAt(w,ox,oy,vis)}">
      <div class="mock-tv-bar${g.vertical?' vert':''}" style="${barStyle}">${buttons}</div>
      <div class="mock-tv-body" style="${bodyStyle}">${kids}</div>
    </div>`;
}

function pageHtml(page,index,assets){
  const widgets=page.widgets||[],byId=new Map(widgets.map((w)=>[w.id,w]));
  const childrenOf=new Map();
  for(const w of widgets){
    if(!w.parent)continue;
    if(!childrenOf.has(w.parent))childrenOf.set(w.parent,[]);
    childrenOf.get(w.parent).push(w);
  }
  const flat=widgets.filter((w)=>!w.parent||byId.get(w.parent)?.type!=='tabview');
  const body=flat.map((w)=>renderWidget(w,childrenOf,0,0,'',0,0,assets)).join('\n');
  return `<section class="mock-page${index===0?' active':''}" data-page="${escapeHtml(page.id)}">
    <div class="mock-stage">${body}</div>
  </section>`;
}

/** Build a completely offline, single-file HTML representation of a project. */
export function generateHtmlMockup(project){
  const p=project||{},style=p.style||{},windowCfg=p.window||{},title=p.titlebar||{},bg=p.background||{};
  const pages=Array.isArray(p.pages)&&p.pages.length?p.pages:[{id:'main',name:'Main',widgets:[]}];
  const accent=style.accent||'#00E0B8',accent2=style.accent2||'#8B5CF6';
  const titleText=escapeHtml(windowCfg.title||p.name||'Wicked UI');
  const assets=new Map();
  (p.assets||[]).forEach((a,i)=>{
    const u=String(a?.url||a?.file||'');
    if(/^data:image\//i.test(u)){assets.set(String(a.id),u);assets.set(String(i),u);}
  });
  const titleIcon=assetUrl(assets,title.icon);
  const bgImg=windowCfg.bgType==='image'?assetUrl(assets,windowCfg.bgImage):'';
  const aurora=`radial-gradient(65% 55% at 12% 0%, ${escapeHtml(bg.color||accent)}26, transparent 70%),radial-gradient(55% 65% at 95% 100%, ${escapeHtml(bg.color2||accent2)}22, transparent 70%)`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titleText} — Wicked mockup</title>
<style>
:root{--accent:${escapeHtml(accent)};--accent2:${escapeHtml(accent2)};--text:${escapeHtml(style.text||'#E6E9F0')};--dim:${escapeHtml(style.textDim||'#8B93A7')};--frame:${escapeHtml(style.frame||'#1C2230')};--bg:${escapeHtml(windowCfg.bg||bg.color||'#11151E')};--title:${escapeHtml(title.bg||'#141924')};}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#0B0E14;color:var(--text);font:14px/1.4 "Segoe UI",system-ui,sans-serif;display:grid;place-items:center;padding:24px}
.mock-app{width:min(100%,${Math.max(320,Number(windowCfg.width)||960)}px);border:1px solid rgba(255,255,255,.1);border-radius:12px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55);background:var(--bg)}
.mock-titlebar{height:${Math.max(24,Number(title.height)||36)}px;background:var(--title);display:flex;align-items:center;gap:8px;padding:0 14px;border-bottom:1px solid rgba(255,255,255,.07)}
.mock-titlebar b{font-size:13px;font-weight:600}.mock-dots{display:flex;gap:6px;margin-left:auto}.mock-dots i{width:9px;height:9px;border-radius:50%;background:#3d4558}.mock-dots i:first-child{background:#ff6b6b}.mock-dots i:nth-child(2){background:#ffd166}.mock-dots i:last-child{background:#51cf66}
.mock-nav{display:flex;gap:6px;padding:10px 14px;background:rgba(0,0,0,.18);overflow:auto}.mock-nav button{border:1px solid transparent;background:transparent;color:var(--dim);padding:6px 11px;border-radius:7px;cursor:pointer;font:inherit}.mock-nav button.on{color:var(--text);background:var(--frame);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.mock-wrap{position:relative;height:${Math.max(240,Number(windowCfg.height)||600)}px;overflow:auto;background:${aurora},linear-gradient(135deg,color-mix(in srgb,var(--accent) 8%,var(--bg)),var(--bg) 60%)}
.mock-bgimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.mock-img{width:100%;height:100%;object-fit:cover;display:block}.mock-titleicon{width:16px;height:16px;border-radius:4px;object-fit:cover}
.mock-page{display:none;height:100%;position:relative}.mock-page.active{display:block}.mock-stage{position:relative;width:${Math.max(320,Number(windowCfg.width)||960)}px;min-height:100%;margin:0 auto}
.mock-widget{color:var(--text);font-size:12px}.mock-text,.mock-check,.mock-panel b{font-size:13px}.mock-control{width:100%;height:100%;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:var(--frame);color:var(--text);padding:0 10px;font:inherit;font-size:12px;display:flex;align-items:center;justify-content:center;cursor:pointer}.mock-control.v-outline{background:transparent;border-color:color-mix(in srgb,var(--accent) 55%,transparent)}.mock-control.v-ghost{background:transparent;border-color:transparent}.mock-control:hover{border-color:var(--accent)}input.mock-control,textarea.mock-control{justify-content:flex-start;background:rgba(0,0,0,.2);resize:none}.mock-combo{justify-content:space-between;cursor:default}.mock-combo i{color:var(--dim);font-style:normal}.mock-image{height:100%;border:1px dashed rgba(255,255,255,.18);border-radius:8px;display:grid;place-items:center;color:var(--dim);background:rgba(255,255,255,.03)}.mock-panel{height:100%;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:rgba(255,255,255,.03);padding:10px}.mock-line{height:1px;background:rgba(255,255,255,.15)}.mock-vline{width:1px;height:100%;background:rgba(255,255,255,.12)}.mock-shape{height:100%;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--accent2));opacity:.75}
.mock-label{line-height:1.25}.mock-check{display:flex;align-items:center;gap:7px;min-height:14px;font-size:12px}.mock-check em{color:var(--dim);font-style:normal;font-size:10px}.mock-box{width:14px;height:14px;flex:none;border:1px solid rgba(255,255,255,.25);border-radius:4px;display:grid;place-items:center;font-size:10px;font-style:normal}.mock-box.on{background:var(--accent);border-color:transparent}.mock-sw{width:30px;height:16px;flex:none;border-radius:99px;background:#39404F;display:flex;align-items:center;padding:2px;font-style:normal}.mock-sw u{width:12px;height:12px;border-radius:50%;background:#C6CCDA}.mock-sw.on{background:var(--accent)}.mock-sw.on u{margin-left:auto;background:#fff}.mock-dot{width:12px;height:12px;flex:none;border:1px solid rgba(255,255,255,.3);border-radius:50%}.mock-dot.on{border:4px solid var(--accent)}.mock-radio{display:flex;flex-direction:column;justify-content:center;gap:4px;height:100%}
.mock-slider{height:100%;display:flex;flex-direction:column;justify-content:center;gap:5px;position:relative}.mock-slider-top{display:flex;justify-content:space-between;font-size:11px}.mock-slider-top b{font-weight:600}.mock-track{height:5px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.mock-track i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:99px}.mock-pct{position:absolute;right:0;top:0;font-size:11px}
.mock-ring{position:relative;width:100%;height:100%;display:grid;place-items:center}.mock-ring svg{width:100%;height:100%}.ring-bg,.ring-fg{fill:none;stroke:rgba(255,255,255,.1)}.ring-fg{stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%}.ring-txt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}.ring-txt b{font-size:14px}.ring-txt span{font-size:9px;color:var(--dim)}.ring-txt.gauge{justify-content:flex-end;padding-bottom:2px}.ring-txt.gauge b{font-size:12px}.mock-plot{width:100%;height:100%}
.mock-segbar{height:100%;display:flex;align-items:center;gap:6px}.mock-segs{display:flex;gap:2px;flex:1;height:60%}.mock-segs i{flex:1;border-radius:2px;background:rgba(255,255,255,.1)}.mock-segs i.on{background:var(--accent)}.mock-segbar b{font-size:10px}.mock-segbar span{font-size:10px;color:var(--dim)}
.mock-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.08);font-size:10px;line-height:1.5;white-space:nowrap}.mock-chip.v-solid{background:var(--accent);color:#0B0E14;font-weight:700}.mock-chip.v-outline{background:transparent;border:1px solid rgba(255,255,255,.2)}.mock-chip i{width:5px;height:5px;border-radius:50%;background:var(--accent)}.mock-chip.v-solid i{background:#0B0E14}.mock-led{display:flex;align-items:center;gap:6px;height:100%;font-size:11px}.mock-led i{border-radius:50%;flex:none}
.mock-stat{height:100%;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:8px 10px;border:1px solid rgba(255,255,255,.09);border-radius:9px;background:rgba(255,255,255,.03)}.mock-stat>span{font-size:10px;color:var(--dim)}.mock-stat b{font-size:16px}.mock-stat em{font-style:normal;font-size:10px;margin-left:6px}.mock-stat em.up{color:#34D399}.mock-stat em.down{color:#F87171}
.mock-kv{display:flex;flex-direction:column;justify-content:center;height:100%;font-size:11px}.mock-kv>div{display:flex;justify-content:space-between;gap:8px}.mock-kv span{color:var(--dim)}.mock-kv b{font-weight:600}.mock-log{height:100%;overflow:hidden;padding:5px 7px;border-radius:6px;font-size:10px;display:flex;flex-direction:column;gap:3px}.mock-log time{color:var(--dim);margin-right:5px}.mock-log b{margin-right:5px;font-size:9px;color:#93A4BC}.mock-log b.lv-ok{color:#34D399}.mock-log b.lv-warn{color:#FBBF24}.mock-log b.lv-err,.mock-log b.lv-error{color:#F87171}
.mock-list{height:100%;overflow:hidden;display:flex;flex-direction:column;gap:2px;font-size:11px}.mock-list>div{padding:3px 7px;border-radius:5px;white-space:nowrap}.mock-list>div.on{background:color-mix(in srgb,var(--accent) 22%,transparent)}.mock-table{width:100%;border-collapse:collapse;font-size:10px}.mock-table td{padding:3px 6px;border-bottom:1px solid rgba(255,255,255,.07);text-align:left}.mock-table tr.head td{color:var(--dim);font-weight:600}.mock-tree{height:100%;overflow:hidden;font-size:11px;display:flex;flex-direction:column;gap:3px}
.mock-timeline{display:flex;height:100%;align-items:flex-start;padding-top:12px}.mock-timeline>div{flex:1;position:relative;text-align:center;font-size:9px;color:var(--dim)}.mock-timeline>div:before{content:'';position:absolute;top:4px;left:-50%;width:100%;height:2px;background:rgba(255,255,255,.12)}.mock-timeline>div:first-child:before{display:none}.mock-timeline>div.on:before{background:var(--accent)}.mock-timeline i{position:relative;display:block;width:9px;height:9px;margin:0 auto 5px;border-radius:50%;background:#39404F;z-index:1}.mock-timeline>div.on i{background:var(--accent)}.mock-timeline>div.on{color:var(--text)}
.mock-map{position:relative;width:100%;height:100%;border-radius:8px;overflow:hidden;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:22px 22px}.mock-map .blip{position:absolute;width:5px;height:5px;border-radius:50%}.mock-map .player{position:absolute;left:50%;top:50%;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:11px solid var(--accent);transform:translate(-50%,-50%) rotate(35deg)}.mock-map span{position:absolute;left:6px;bottom:4px;font-size:9px;color:var(--dim)}
.mock-avatar{width:100%;height:100%;max-width:44px;max-height:44px;margin:auto;border-radius:50%;background:var(--accent);display:grid;place-items:center;font-weight:700;font-style:normal}.mock-userrow{display:flex;align-items:center;gap:8px;height:100%;padding:4px 8px;border-radius:8px}.mock-userrow .mock-avatar{width:26px;height:26px;flex:none;font-size:11px}.mock-userrow b{display:block;font-size:11px}.mock-userrow span{display:block;font-size:9px;color:var(--dim)}.mock-userrow .status{width:7px;height:7px;border-radius:50%;margin-left:auto;flex:none}.mock-userrow em{margin-left:auto;color:var(--dim);font-style:normal}.mock-userrow .status+em{margin-left:0}
.mock-statusbar{display:flex;justify-content:space-between;gap:10px;align-items:center;height:100%;font-size:10px;color:var(--dim)}.mock-crumb{font-size:11px}.mock-crumb i{color:var(--dim);font-style:normal}.mock-tabrow{display:flex;gap:6px;height:100%;align-items:center}.mock-tabrow span{padding:3px 9px;border-radius:6px;font-size:11px;color:var(--dim)}.mock-tabrow span.on{background:var(--frame);color:var(--text)}
.mock-xhair{position:relative;width:100%;height:100%}.mock-xhair i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}.mock-xhair .xh-v{width:2px;height:100%;background:linear-gradient(to bottom,var(--xh) 0 35%,transparent 35% 65%,var(--xh) 65% 100%)}.mock-xhair .xh-h{height:2px;width:100%;background:linear-gradient(to right,var(--xh) 0 35%,transparent 35% 65%,var(--xh) 65% 100%)}.mock-xhair u{position:absolute;left:50%;top:50%;width:4px;height:4px;border-radius:50%;background:var(--xh);transform:translate(-50%,-50%)}
.mock-stepper{display:flex;align-items:center;justify-content:space-between;gap:8px;height:100%;font-size:11px}.mock-step-ctl{display:flex;align-items:center;gap:4px}.mock-step-ctl button{width:20px;height:20px;border:1px solid rgba(255,255,255,.14);border-radius:5px;background:var(--frame);color:var(--text);cursor:pointer;line-height:1}.mock-step-ctl b{min-width:20px;text-align:center}.mock-hotkey{display:flex;align-items:center;gap:6px;height:100%;font-size:11px}.mock-hotkey kbd{margin-left:auto;padding:2px 7px;border:1px solid rgba(255,255,255,.18);border-bottom-width:2px;border-radius:5px;background:rgba(0,0,0,.25);font:10px/1.4 inherit}.mock-hotkey em{font-style:normal;font-size:9px;color:var(--dim)}
.mock-tv{position:absolute;border-radius:9px}.mock-tv-bar{position:absolute;display:flex;gap:4px;padding:4px;overflow:hidden;z-index:3}.mock-tv-bar.vert{flex-direction:column}.mock-tv-bar button{flex:1;min-width:0;min-height:0;border:1px solid transparent;background:transparent;color:var(--dim);border-radius:6px;cursor:pointer;font:inherit;font-size:11px;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mock-tv-bar button:hover{color:var(--text)}.mock-tv-bar button.on{color:var(--text);background:var(--frame);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}.mock-tv-body{position:absolute;overflow:hidden;border:1px solid rgba(255,255,255,.08);border-radius:8px;background:rgba(0,0,0,.14)}
.mock-toast{position:fixed;right:24px;bottom:24px;padding:12px 16px;border-radius:10px;background:var(--frame);border:1px solid var(--accent);box-shadow:var(--shadow);opacity:0;transform:translateY(10px);transition:.2s;pointer-events:none}.mock-toast.show{opacity:1;transform:none}
@media(max-width:640px){body{padding:0}.mock-app{border-radius:0}.mock-stage{transform-origin:0 0}}
</style></head><body>
<div class="mock-app">
  <div class="mock-titlebar">${titleIcon?`<img class="mock-titleicon" src="${titleIcon}" alt="">`:''}<b>${titleText}</b><span class="mock-dots"><i></i><i></i><i></i></span></div>
  <nav class="mock-nav">${pages.map((pg,i)=>`<button type="button" class="${i===0?'on':''}" data-goto="${escapeHtml(pg.id)}">${escapeHtml(pg.name||pg.id)}</button>`).join('')}</nav>
  <div class="mock-wrap">${bgImg?`<img class="mock-bgimg" src="${bgImg}" style="opacity:${num(windowCfg.bgImageOpacity,1)}" alt="">`:''}${pages.map((pg,i)=>pageHtml(pg,i,assets)).join('\n')}</div>
</div>
<div class="mock-toast">Interactive mockup — buttons and navigation are simulated.</div>
<script>
(()=>{const nav=[...document.querySelectorAll('[data-goto]')],pages=[...document.querySelectorAll('.mock-page')],toast=document.querySelector('.mock-toast');let timer;
function show(id){pages.forEach(p=>p.classList.toggle('active',p.dataset.page===id));nav.forEach(b=>b.classList.toggle('on',b.dataset.goto===id));}
function ping(el){toast.textContent=(el.textContent||el.getAttribute('placeholder')||'Action')+' — simulated in this offline mockup.';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),1800);}
nav.forEach(b=>b.addEventListener('click',()=>show(b.dataset.goto)));
document.querySelectorAll('.mock-tv').forEach(tv=>{
  const id=tv.dataset.tv;
  const bar=[...tv.children].find(el=>el.classList.contains('mock-tv-bar'));
  const body=[...tv.children].find(el=>el.classList.contains('mock-tv-body'));
  if(!bar||!body)return;
  const buttons=[...bar.querySelectorAll('button[data-tvtab]')];
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    const index=Number(btn.dataset.index)||0;
    [...body.children].forEach(el=>{if(el.dataset.tvParent===id)el.style.display=(Number(el.dataset.tab)||0)===index?'':'none';});
    buttons.forEach(b=>b.classList.toggle('on',b===btn));
  }));
});
document.querySelectorAll('button[data-widget]').forEach(b=>b.addEventListener('click',()=>ping(b)));
})();
</script>
</body></html>`;
}
