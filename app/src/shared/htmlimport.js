// htmlimport.js — HTML menu → Wicked project converter (pure core).
//
// Security model: HTML files are DATA, never code. The renderer strips every
// executable or remote-loading construct with sanitizeHtml() and additionally
// renders the sanitized snapshot in an iframe with sandbox="allow-same-origin"
// (no allow-scripts) plus a default-src 'none' CSP — so nothing can execute or
// phone home even if a strip rule were ever missed.
//
// Everything in this module is pure and unit-testable from Node (no DOM).
// The DOM extraction (measuring the sanitized snapshot) lives in
// app/src/renderer/js/editor/htmlimport.js.

import { createProject, createPage, createWidget, applyPreset, BG_TYPES } from './model.js';

// ---------------------------------------------------------------- sanitize

const CSP_META = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\' data:; img-src data:; font-src data:; form-action \'none\'; frame-src \'none\';">';

export function sanitizeHtml(html) {
  const warnings = [];
  let out = String(html || '');
  if (!out.trim()) return { html: '', warnings: ['File is empty.'] };

  // 1. strip scripts (inline + src)
  const scripts = out.match(/<script\b[\s\S]*?<\/script>/gi) || [];
  const scriptOpen = out.match(/<script\b[^>]*>/gi) || [];
  if (scripts.length || scriptOpen.length > scripts.length) warnings.push(scripts.length + ' script block(s) removed.');
  out = out.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<script\b[^>]*>[\s\S]*$/gi, '');

  // 2. strip <link> declarations (stylesheets/fonts can not be loaded offline)
  const links = out.match(/<link\b[^>]*>/gi) || [];
  if (links.length) warnings.push(links.length + ' <link> resource(s) removed (offline).');
  out = out.replace(/<link\b[^>]*>/gi, '');

  // 3. strip nested browsing contexts and plugins
  out = out.replace(/<iframe\b[\s\S]*?<\/iframe>/gi, () => (warnings.push('Nested <iframe> removed.'), ''));
  out = out.replace(/<(object|embed|applet)\b[\s\S]*?<\/\1>/gi, '');
  out = out.replace(/<(object|embed|applet)\b[^>]*>/gi, '');

  // 4. strip inline event handlers (onclick=, onerror=, ...)
  let handlers = 0;
  out = out.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, (m) => { handlers++; return ''; });
  if (handlers) warnings.push(handlers + ' inline event handler(s) removed.');

  // 5. neutralize javascript: URLs
  let jsUrls = 0;
  out = out.replace(/javascript\s*:/gi, () => { jsUrls++; return 'void:'; });
  if (jsUrls) warnings.push(jsUrls + ' javascript: URL(s) neutralized.');

  // 6. strip remote images (no network in the sandbox; assets need manual upload)
  let remoteImgCount = 0;
  out = out.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/(src|srcset)\s*=\s*("|')?\s*(https?:)?\/\//i.test(tag)) { remoteImgCount++; return ''; }
    return tag; // data:/relative images are harmless — the CSP blocks nothing they need
  });
  if (remoteImgCount) warnings.push(remoteImgCount + ' remote image(s) removed.');

  // 7. neutralize remote CSS url(...) references
  let remoteUrls = 0;
  out = out.replace(/url\(\s*(['"])?\s*(https?:)?\/\/[^)]*\)/gi, () => { remoteUrls++; return 'url()'; });
  if (remoteUrls) warnings.push(remoteUrls + ' remote CSS url(s) removed.');

  // 8. meta refresh / base href
  out = out.replace(/<meta[^>]+http-equiv\s*=\s*("|')?refresh\1[^>]*>/gi, '');
  out = out.replace(/<base\b[^>]*>/gi, '');

  // 9. inject strict CSP as first child of <head> (or at the very top)
  if (/<head[^>]*>/i.test(out)) out = out.replace(/<head[^>]*>/i, (m) => m + CSP_META);
  else out = CSP_META + out;

  return { html: out, warnings };
}

// ---------------------------------------------------------------- colors

export function rgbaToHex(cs) {
  if (!cs) return null;
  const s = String(cs).trim().toLowerCase();
  if (!s || s === 'transparent' || s === 'none' || s === 'rgba(0, 0, 0, 0)') return null;
  let m = s.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\s*\)/);
  if (m) {
    const a = m[4] === undefined ? 1 : parseFloat(m[4]);
    const hex = '#' + [m[1], m[2], m[3]].map((x) => ('0' + Math.max(0, Math.min(255, parseInt(x, 10))).toString(16)).slice(-2)).join('');
    return { hex, alpha: a };
  }
  m = s.match(/^#([0-9a-f]{6})$/);
  if (m) return { hex: '#' + m[1], alpha: 1 };
  m = s.match(/^#([0-9a-f]{3})$/);
  if (m) return { hex: '#' + m[1].split('').map((c) => c + c).join(''), alpha: 1 };
  return null;
}

export function darken(hex, f = 0.6) {
  if (!hex || hex[0] !== '#') return hex;
  const n = hex.slice(1);
  const r = Math.round(parseInt(n.slice(0, 2), 16) * f);
  const g = Math.round(parseInt(n.slice(2, 4), 16) * f);
  const b = Math.round(parseInt(n.slice(4, 6), 16) * f);
  return '#' + [r, g, b].map((x) => ('0' + Math.max(0, Math.min(255, x)).toString(16)).slice(-2)).join('');
}

// ---------------------------------------------------------------- classify

// node model (plain JSON, produced by the renderer DOM walk):
//   tag, classes[], attrs{}, rect{x,y,w,h}, style{color,bg,bgImage,fontSize,
//   fontWeight,radius,borderWidth,borderColor,opacity,textAlign,gradient},
//   ownText, items[], childCount, percent
const SKIP_TAGS = new Set(['script', 'style', 'head', 'meta', 'link', 'title', 'noscript', 'template', 'br', 'wbr', 'source', 'track', 'param', 'svg', 'path', 'circle', 'rect', 'line', 'polygon', 'polyline', 'defs', 'g', 'use', 'symbol', 'ellipse', 'iframe', 'object', 'embed']);
export function classifyNode(n) {
  const tag = (n.tag || '').toLowerCase();
  if (SKIP_TAGS.has(tag)) return 'skip';
  const cls = ' ' + (n.classes || []).join(' ').toLowerCase() + ' ';
  const attrs = n.attrs || {};
  const st = n.style || {};
  if (st.opacity !== undefined && st.opacity < 0.05) return 'skip';
  if (tag === 'img' || tag === 'canvas' || tag === 'video' || tag === 'picture') return 'graphic';
  if (tag === 'select') return 'combo';
  if (tag === 'input') {
    const t = String(attrs.type || 'text').toLowerCase();
    if (t === 'password') return 'password';
    if (t === 'checkbox' || t === 'radio') return 'checkbox';
    if (t === 'button' || t === 'submit' || t === 'reset') return 'button';
    if (t === 'range') return 'slider';
    if (t === 'hidden' || t === 'file' || t === 'color') return 'skip';
    return 'input';
  }
  if (tag === 'textarea') return 'input';
  if (tag === 'progress' || attrs.role === 'progressbar' || cls.includes(' progress ')) return 'progress';
  const interactive = tag === 'button' || attrs.role === 'button' || cls.includes(' btn ') || cls.includes(' button ') || (tag === 'a' && (st.cursor === 'pointer' || cls.includes(' btn ') || cls.includes(' button ')));
  if (interactive) return 'button';
  if (attrs.role === 'switch' || cls.includes(' switch ') || cls.includes(' toggle ')) return 'switch';
  if (attrs.type === 'checkbox') return 'checkbox';
  if ((tag === 'ul' || tag === 'ol') && (n.items || []).length >= 1) return 'list';
  if (attrs.role === 'tablist' || (tag === 'nav' && (n.items || []).length >= 2)) return 'tabs';
  const hasBg = (st.bgAlpha !== undefined && st.bgAlpha >= 0.04) || (st.borderWidth !== undefined && st.borderWidth > 0);
  const area = (n.rect ? n.rect.w : 0) * (n.rect ? n.rect.h : 0);
  const own = (n.ownText || '').trim();
  // small rounded label with background → chip (badges, counters, key hints)
  if (hasBg && own && area > 0 && n.rect.w <= 240 && n.rect.h <= 34 && st.radius >= 6) return 'chip';
  if (hasBg && area >= 40 * 24 && (n.childCount > 0 || (st.bgAlpha !== undefined && st.bgAlpha >= 0.15))) return 'panel';
  if (own) return 'text';
  if (hasBg && area >= 24 * 12) return 'panel';
  return 'skip';
}

// ---------------------------------------------------------------- planning

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function cleanText(s) {
  return String(s || '').replace(/\s+/g, ' ').trim();
}

function widgetTextFor(kind, n) {
  const own = cleanText(n.ownText);
  if (kind === 'list' || kind === 'tabs' || kind === 'combo' || kind === 'breadcrumb' || kind === 'timeline') {
    const items = (n.items && n.items.length ? n.items : (own ? [own] : [])).map(cleanText).filter(Boolean).slice(0, 24);
    return items.join('|');
  }
  if (kind === 'button' || kind === 'chip' || kind === 'badge' || kind === 'hotkey' || kind === 'statusbar' || kind === 'checkbox' || kind === 'switch' || kind === 'toggle' || kind === 'slider' || kind === 'searchbox' || kind === 'password' || kind === 'stat') return own;
  if (kind === 'input') return '';
  return own;
}

function makeId(used, n, idx) {
  const cls = (n.classes || [])[0] || '';
  const hint = cleanText(n.ownText).slice(0, 12).replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();
  let base = 'imp_' + ((n.tag || 'el') + (cls ? '_' + cls : '')).replace(/[^a-zA-Z0-9_]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '').toLowerCase().slice(0, 20);
  if (hint && base.length < 14) base += '_' + hint;
  let id = base + '_' + idx;
  let k = idx;
  while (used.has(id)) { k++; id = base + '_' + k; }
  used.add(id);
  return id;
}

// planFromLayout({name, type, viewport:{width,height}, pageBackground, nodes, maxWidth, preset})
// → full Wicked project (same shape the template builders produce).
export function planFromLayout(opt) {
  const o = opt || {};
  const name = o.name || 'Imported menu';
  const vp = o.viewport || { width: 1280, height: 800 };
  const maxWidth = o.maxWidth || 820;
  const scale = Math.min(1, maxWidth / Math.max(1, vp.width));
  const nodes = Array.isArray(o.nodes) ? o.nodes : [];

  const p = createProject({ name, type: o.type || 'window', language: 'cpp', backend: 'dx11' });
  applyPreset(p, o.preset || 'wicked');
  p.window.width = Math.max(200, Math.round(vp.width * scale));
  p.window.height = Math.max(160, Math.round(vp.height * scale));
  p.window.title = name;
  p.titlebar.title = name;
  const pb = rgbaToHex(o.pageBackground);
  if (pb && pb.alpha >= 0.2 && BG_TYPES && BG_TYPES.includes('solid')) {
    p.window.bgType = 'solid';
    p.window.bg = pb.hex;
  } else if (pb && pb.alpha >= 0.2) {
    p.window.bg = pb.hex;
    p.window.bg2 = darken(pb.hex, 0.7);
  }

  const page = createPage('main', 'Main');
  p.pages = [page];
  p.startPage = 'main';

  const used = new Set();
  const skipped = { graphic: 0, other: 0 };
  const warnings = Array.isArray(o.warnings) ? o.warnings.slice() : [];
  let idx = 0;

  for (const n of nodes) {
    const kind = classifyNode(n);
    if (kind === 'skip') { skipped.other++; continue; }
    if (kind === 'graphic') { skipped.graphic++; continue; }
    if (page.widgets.length >= 380) { warnings.push('Layout truncated at 380 widgets (source was too dense).'); break; }

    const r = n.rect || { x: 0, y: 0, w: 40, h: 20 };
    const st = n.style || {};
    const x = Math.round(r.x * scale);
    const y = Math.round(r.y * scale);
    const w = Math.max(10, Math.round(r.w * scale));
    const h = Math.max(8, Math.round(r.h * scale));
    const id = makeId(used, n, idx++);
    const text = widgetTextFor(kind, n);
    const fontSize = clamp(Math.round((st.fontSize || 14) * scale), 7, 64);
    const bold = (st.fontWeight || 400) >= 600;
    const col = rgbaToHex(st.color);
    const bg = rgbaToHex(st.bg);
    const props = {};

    let wt = kind;
    switch (kind) {
      case 'text':
        props.fontSize = fontSize;
        if (bold) props.bold = true;
        if (col) props.color = col.hex;
        if (st.textAlign === 'center') props.align = 'center';
        if (st.textAlign === 'right') props.align = 'right';
        break;
      case 'button': {
        props.fontSize = clamp(fontSize, 9, 22);
        if (bold) props.bold = true;
        props.rounding = clamp(Math.round(st.radius || 8), 0, 24);
        if (st.gradient && bg) { props.variant = 'gradient'; props.bg = bg.hex; props.bg2 = darken(bg.hex, 0.7); }
        else if (bg && bg.alpha >= 0.3) { props.variant = 'filled'; props.bg = bg.hex; }
        else if (st.borderWidth > 0) { props.variant = 'outline'; props.bg = col ? col.hex : '#FFFFFF'; }
        else { props.variant = 'ghost'; props.bg = col ? col.hex : '#FFFFFF'; }
        if (col && (props.variant === 'filled' || props.variant === 'gradient')) props.textColor = col.hex;
        break;
      }
      case 'input':
        wt = 'input';
        props.fontSize = clamp(fontSize, 9, 20);
        if (n.attrs && n.attrs.placeholder) props.placeholder = cleanText(n.attrs.placeholder);
        if (n.attrs && /password/i.test(String(n.attrs.type || ''))) wt = 'password';
        break;
      case 'password':
        props.placeholder = cleanText((n.attrs && n.attrs.placeholder) || 'Password');
        break;
      case 'checkbox':
        props.checked = n.checked === true || !!(n.attrs && n.attrs.checked !== undefined);
        if (col) props.accent = col.hex;
        break;
      case 'switch':
        props.on = n.checked === true || n.attrs.checked !== undefined;
        break;
      case 'combo': {
        const items = (n.items || []).map(cleanText).filter(Boolean);
        props.selected = 0;
        props.itemHeight = clamp(Math.round(h * scale), 18, 40);
        break;
      }
      case 'list': {
        const items = (n.items || []).map(cleanText).filter(Boolean);
        props.itemHeight = clamp(Math.round(h * scale / Math.max(1, items.length || 1)), 14, 40);
        break;
      }
      case 'tabs':
        props.selected = 0;
        props.variant = 'pill';
        props.itemHeight = clamp(Math.round(h * scale), 20, 44);
        break;
      case 'progress':
        props.value = typeof n.percent === 'number' ? clamp(n.percent, 0, 1) : 0.5;
        props.showText = false;
        if (bg) props.fill = bg.hex;
        break;
      case 'panel':
        props.rounding = clamp(Math.round(st.radius || 8), 0, 24);
        if (bg && bg.alpha >= 0.05) props.bg = bg.hex;
        if (st.borderWidth > 0) { props.border = true; props.borderColor = (rgbaToHex(st.borderColor) || {}).hex || props.bg || '#FFFFFF'; }
        if (st.shadow) props.shadow = true;
        break;
      case 'chip':
        props.fontSize = clamp(fontSize, 7, 14);
        if (bold) props.bold = true;
        if (col) props.color = col.hex;
        if (bg && bg.alpha >= 0.06) props.bg = bg.hex;
        break;
      case 'badge':
        props.fontSize = clamp(fontSize, 7, 16);
        if (bold) props.bold = true;
        if (col) props.color = col.hex;
        if (bg && bg.alpha >= 0.06) props.bg = bg.hex;
        break;
      case 'hotkey':
        props.fontSize = clamp(fontSize, 8, 16);
        break;
      case 'searchbox':
        props.placeholder = cleanText((n.attrs && n.attrs.placeholder) || ownText(n) || 'Search...');
        break;
      case 'slider':
        props.min = 0; props.max = 100; props.value = typeof n.percent === 'number' ? clamp(Math.round(n.percent * 100), 0, 100) : 50;
        if (col) props.accent = col.hex;
        break;
      default:
        skipped.other++;
        continue;
    }

    const wd = createWidget(wt, id, x, y, { w, h, ...(text ? { text } : {}), props });
    if (kind === 'button' && n.attrs && n.attrs.href && /^https?:\/\//i.test(n.attrs.href)) {
      wd.actions = [{ type: 'open_url', url: n.attrs.href }];
    }
    page.widgets.push(wd);
  }

  if (skipped.graphic) warnings.push(skipped.graphic + ' image/icon element(s) skipped (upload them as assets after import).');
  if (!page.widgets.length) warnings.push('No convertible widgets found — the layout may be fully image- or script-based.');
  return p;
}

function ownText(n) { return cleanText(n.ownText); }
