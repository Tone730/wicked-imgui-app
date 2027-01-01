// buttonLab.js — button styles, button packs, audit and fix for Wicked-Builder.
//
// Every style uses only existing button/iconbutton props, so exported
// C++/C#/Rust projects stay on the buildable path. Packs drop ready-made
// button rows (primary/secondary, danger confirm, social, nav, toolbar,
// pagination, stepper, icon row) with goto/toast actions wired where safe.
// Audit is read-only; fix only grows tiny targets, adds tooltips and the
// hand cursor — it never invents actions or deletes buttons.

import { createWidget } from './model.js';

const S = (id, name, group, props) => ({ id, name, group, props });

export const BUTTON_STYLES = [
  S('btn-aurora', 'Aurora Gradient', 'gradient', { variant: 'gradient', bg: '#00E0B8', bg2: '#8B5CF6', gradDir: 'horizontal', textColor: '#06231D', rounding: 12, hoverEffect: 'glow', glowColor: '#00E0B8', glowSize: 22, handCursor: true }),
  S('btn-sunset', 'Sunset Gradient', 'gradient', { variant: 'gradient', bg: '#FB923C', bg2: '#EC4899', gradDir: 'horizontal', textColor: '#2B0E06', rounding: 14, hoverEffect: 'lift', hoverScale: 1.03, handCursor: true }),
  S('btn-ocean', 'Ocean Gradient', 'gradient', { variant: 'gradient', bg: '#0EA5E9', bg2: '#6366F1', gradDir: 'vertical', textColor: '#FFFFFF', rounding: 10, hoverEffect: 'glow', glowColor: '#38BDF8', glowSize: 18, handCursor: true }),
  S('btn-royal', 'Royal Gold', 'gradient', { variant: 'gradient', bg: '#FACC15', bg2: '#B45309', gradDir: 'horizontal', textColor: '#261A08', rounding: 8, border: '#FDE68A', borderSize: 1, hoverEffect: 'lift', handCursor: true }),
  S('btn-neon', 'Neon Outline', 'outline', { variant: 'outline', bg: '#0B0014', border: '#FF00FF', borderSize: 2, textColor: '#FFD6FF', rounding: 8, hoverEffect: 'glow', glowColor: '#FF00FF', glowSize: 26, handCursor: true }),
  S('btn-cyber', 'Cyber Outline', 'outline', { variant: 'outline', bg: '#04121F', border: '#22D3EE', borderSize: 1.5, textColor: '#A5F3FC', rounding: 4, hoverEffect: 'glow', glowColor: '#22D3EE', glowSize: 16, handCursor: true }),
  S('btn-mono', 'Mono Outline', 'outline', { variant: 'outline', bg: '#0A0A0A', border: '#E5E7EB', borderSize: 1.5, textColor: '#FAFAFA', rounding: 6, hoverEffect: 'none', handCursor: true }),
  S('btn-danger', 'Danger', 'semantic', { variant: 'filled', bg: '#DC2626', bgHover: '#EF4444', bgActive: '#991B1B', textColor: '#FFFFFF', rounding: 10, hoverEffect: 'lift', handCursor: true }),
  S('btn-danger-outline', 'Danger Outline', 'semantic', { variant: 'outline', bg: '#2A0E12', border: '#EF4444', borderSize: 1.5, textColor: '#FCA5A5', rounding: 10, hoverEffect: 'glow', glowColor: '#EF4444', glowSize: 14, handCursor: true }),
  S('btn-success', 'Success', 'semantic', { variant: 'filled', bg: '#16A34A', bgHover: '#22C55E', bgActive: '#14532D', textColor: '#FFFFFF', rounding: 10, hoverEffect: 'lift', handCursor: true }),
  S('btn-warning', 'Warning', 'semantic', { variant: 'filled', bg: '#F59E0B', bgHover: '#FBBF24', bgActive: '#92400E', textColor: '#2B2006', rounding: 10, hoverEffect: 'lift', handCursor: true }),
  S('btn-info', 'Info', 'semantic', { variant: 'filled', bg: '#2563EB', bgHover: '#3B82F6', bgActive: '#1E3A8A', textColor: '#FFFFFF', rounding: 10, hoverEffect: 'glow', glowColor: '#3B82F6', glowSize: 14, handCursor: true }),
  S('btn-glass', 'Glass', 'glass', { variant: 'ghost', bg: '#FFFFFF14', bgHover: '#FFFFFF24', border: '#FFFFFF38', borderSize: 1, textColor: '#FFFFFF', rounding: 12, hoverEffect: 'glow', glowColor: '#FFFFFF', glowSize: 12, handCursor: true }),
  S('btn-frost', 'Frost Pill', 'glass', { variant: 'ghost', bg: '#E0F2FE33', border: '#BAE6FD66', borderSize: 1, textColor: '#E0F2FE', rounding: 40, padding: 18, hoverEffect: 'lift', handCursor: true }),
  S('btn-pill-pop', 'Pill Pop', 'shape', { variant: 'filled', bg: '#8B5CF6', bgHover: '#A78BFA', textColor: '#FFFFFF', rounding: 40, padding: 20, hoverEffect: 'lift', hoverScale: 1.05, pressScale: 0.97, handCursor: true }),
  S('btn-squircle-pro', 'Squircle Pro', 'shape', { variant: 'gradient', bg: '#334155', bg2: '#0F172A', textColor: '#F1F5F9', rounding: 18, border: '#475569', borderSize: 1, dropShadow: true, dropSize: 10, dropY: 3, hoverEffect: 'lift', handCursor: true }),
  S('btn-sharp', 'Sharp Corner', 'shape', { variant: 'filled', bg: '#111827', bgHover: '#1F2937', textColor: '#F9FAFB', rounding: 2, border: '#374151', borderSize: 1, hoverEffect: 'none', handCursor: true }),
  S('btn-soft-shadow', 'Soft Shadow', 'shape', { variant: 'filled', bg: '#FFFFFF', bgHover: '#F3F4F6', textColor: '#111827', rounding: 12, dropShadow: true, dropColor: '#00000040', dropSize: 16, dropY: 5, hoverEffect: 'lift', handCursor: true }),
  S('btn-ghost-nav', 'Ghost Nav', 'nav', { variant: 'ghost', bg: '#00000000', bgHover: '#FFFFFF14', textColor: '#E6E9F0', align: 'left', padding: 14, rounding: 8, hoverEffect: 'none', handCursor: true }),
  S('btn-nav-active', 'Nav Active', 'nav', { variant: 'filled', bg: '#8B5CF633', bgHover: '#8B5CF64D', border: '#8B5CF6', borderSize: 1, textColor: '#FFFFFF', align: 'left', padding: 14, rounding: 8, hoverEffect: 'none', handCursor: true }),
  S('btn-tab', 'Tab Button', 'nav', { variant: 'ghost', bg: '#00000000', bgHover: '#FFFFFF10', textColor: '#CBD5E1', rounding: 8, padding: 10, hoverEffect: 'none', handCursor: true }),
  S('btn-tab-active', 'Tab Active', 'nav', { variant: 'filled', bg: '#22D3EE', bgHover: '#67E8F9', textColor: '#082F3A', rounding: 8, padding: 10, hoverEffect: 'glow', glowColor: '#22D3EE', glowSize: 10, handCursor: true }),
  S('btn-link-accent', 'Accent Link', 'link', { variant: 'link', textColor: '#38BDF8', textHover: '#7DD3FC', padding: 2, hoverEffect: 'none', handCursor: true }),
  S('btn-link-dim', 'Dim Link', 'link', { variant: 'link', textColor: '#94A3B8', textHover: '#E2E8F0', padding: 2, hoverEffect: 'none', handCursor: true }),
];
export const BUTTON_STYLE_IDS = BUTTON_STYLES.map((s) => s.id);

export function buttonStyleInfo() {
  return BUTTON_STYLES.map(({ id, name, group }) => ({ id, name, group }));
}
export function findButtonStyle(ref) {
  const key = String(ref || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (!key) return null;
  const bare = key.replace(/^btn-/, '');
  return BUTTON_STYLES.find((s) => s.id === key || s.id === 'btn-' + bare || s.name.toLowerCase().replace(/\s+/g, '-') === key)
    || BUTTON_STYLES.find((s) => s.id.includes(bare)) || null;
}

const isButton = (w) => w && (w.type === 'button' || w.type === 'iconbutton');

/** Apply a button style to matching buttons (all, one page, or one widget). */
export function applyButtonStyle(project, ref, options = {}) {
  const style = typeof ref === 'object' && ref ? ref : findButtonStyle(ref);
  if (!project || !style) return null;
  let changed = 0;
  for (const page of project.pages || []) {
    if (options.page && page.id !== options.page && page.name !== options.page) continue;
    for (const w of page.widgets || []) {
      if (!isButton(w)) continue;
      if (options.widget && w.id !== options.widget && w.text !== options.widget) continue;
      w.props = { ...(w.props || {}), ...style.props };
      if (w.type === 'iconbutton') { delete w.props.bg2; delete w.props.gradDir; delete w.props.align; delete w.props.padding; delete w.props.textHover; delete w.props.glowColor; delete w.props.glowSize; }
      changed++;
    }
  }
  return { style: style.id, changed };
}

const toast = (msg) => [{ type: 'toast', message: msg }];
const goto = (page) => [{ type: 'goto', page }];

export const BUTTON_PACKS = [
  { id: 'pack-primary', name: 'Primary + Secondary', buttons: [
    ['Save changes', 'btn-aurora', toast('Saved')], ['Cancel', 'btn-mono', toast('Cancelled')] ] },
  { id: 'pack-confirm', name: 'Confirm / Delete', buttons: [
    ['Delete', 'btn-danger', toast('Deleted (demo)')], ['Keep it', 'btn-glass', toast('Kept')] ] },
  { id: 'pack-social', name: 'Social Links', buttons: [
    ['Discord', 'btn-ocean', toast('Open your Discord link')], ['YouTube', 'btn-danger', toast('Open your YouTube link')],
    ['Website', 'btn-glass', toast('Open your website')], ['Support', 'btn-link-accent', toast('Open support')] ] },
  { id: 'pack-nav', name: 'Nav Row', buttons: [
    ['Home', 'btn-nav-active', null], ['Settings', 'btn-ghost-nav', null], ['Profile', 'btn-ghost-nav', null], ['Help', 'btn-ghost-nav', null] ] },
  { id: 'pack-tabs', name: 'Tab Row', buttons: [
    ['General', 'btn-tab-active', null], ['Display', 'btn-tab', null], ['Audio', 'btn-tab', null], ['About', 'btn-tab', null] ] },
  { id: 'pack-toolbar', name: 'Toolbar', buttons: [
    ['New', 'btn-info', toast('New')], ['Open', 'btn-glass', toast('Open')], ['Save', 'btn-success', toast('Saved')],
    ['Export', 'btn-royal', toast('Exported')], ['Delete', 'btn-danger-outline', toast('Delete (demo)')] ] },
  { id: 'pack-pagination', name: 'Pagination', buttons: [
    ['< Prev', 'btn-glass', toast('Previous page')], ['1', 'btn-tab-active', null], ['2', 'btn-tab', null],
    ['3', 'btn-tab', null], ['Next >', 'btn-glass', toast('Next page')] ] },
  { id: 'pack-stepper', name: 'Wizard Stepper', buttons: [
    ['< Back', 'btn-mono', toast('Back')], ['Skip', 'btn-link-dim', toast('Skipped')], ['Continue >', 'btn-aurora', toast('Next step')] ] },
  { id: 'pack-status', name: 'Status Actions', buttons: [
    ['Approve', 'btn-success', toast('Approved')], ['Review', 'btn-warning', toast('In review')], ['Reject', 'btn-danger', toast('Rejected')] ] },
  { id: 'pack-icon-row', name: 'Icon Row', icon: true, buttons: [
    ['+', 'btn-aurora', toast('Add')], ['-', 'btn-mono', toast('Remove')], ['?', 'btn-glass', toast('Help')], ['x', 'btn-danger-outline', toast('Close (demo)')] ] },
];
export const BUTTON_PACK_IDS = BUTTON_PACKS.map((p) => p.id);
export function buttonPackInfo() {
  return BUTTON_PACKS.map(({ id, name, buttons }) => ({ id, name, count: buttons.length }));
}
export function findButtonPack(ref) {
  const key = String(ref || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (!key) return null;
  const bare = key.replace(/^pack-/, '');
  return BUTTON_PACKS.find((p) => p.id === key || p.id === 'pack-' + bare || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === key)
    || BUTTON_PACKS.find((p) => p.id.includes(bare)) || null;
}

/** Drop a ready-made button pack onto a page, below existing content. */
export function addButtonPack(project, ref, options = {}) {
  const pack = typeof ref === 'object' && ref ? ref : findButtonPack(ref);
  if (!project || !pack) return null;
  const page = (project.pages || []).find((p) => p.id === options.page || p.name === options.page) || project.pages?.[0];
  if (!page) return null;
  const taken = new Set(project.pages.flatMap((p) => (p.widgets || []).map((w) => w.id)));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20) || 'btn';
  const startY = Math.min(420, Math.max(24, ...(page.widgets || []).map((w) => (w.y || 0) + (w.h || 0) + 12), 24));
  const bw = pack.icon ? 44 : Math.min(180, Math.floor((712 - (pack.buttons.length - 1) * 10) / pack.buttons.length));
  const ids = [];
  pack.buttons.forEach(([label, styleId, actions], i) => {
    let id = 'btn_' + slug(label); let n = 2; const base = id;
    while (taken.has(id)) id = base + '_' + (n++);
    taken.add(id); ids.push(id);
    const style = findButtonStyle(styleId);
    const w = createWidget(pack.icon ? 'iconbutton' : 'button', id, 24 + i * (bw + 10), startY,
      { w: bw, h: 38, text: label, props: { ...(style ? style.props : {}) } });
    if (pack.icon) { w.props.glyph = label; delete w.props.bg2; delete w.props.gradDir; delete w.props.align; delete w.props.padding; delete w.props.textHover; delete w.props.glowColor; delete w.props.glowSize; }
    w.actions = actions ? JSON.parse(JSON.stringify(actions)) : [];
    w.tooltip = label;
    w.anim = { type: 'slideUp', delay: 0.05 * i, duration: 0.4 };
    page.widgets.push(w);
  });
  return { pack: pack.id, page: page.id, added: ids };
}

function luminance(hex) {
  const m = /^#([0-9a-f]{6})/i.exec(String(hex || ''));
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
}

/** Read-only button audit: dead buttons, tiny targets, dup labels, contrast. */
export function auditButtons(project) {
  const findings = [];
  let total = 0;
  for (const page of project?.pages || []) {
    const labels = new Map();
    for (const w of page.widgets || []) {
      if (!isButton(w)) continue;
      total++;
      const label = String(w.text || '').trim();
      if (!label) findings.push({ page: page.id, widget: w.id, kind: 'empty-label', message: 'Button has no label.' });
      if (label) {
        if (labels.has(label)) findings.push({ page: page.id, widget: w.id, kind: 'duplicate-label', message: 'Duplicate button label "' + label + '" on this page.' });
        labels.set(label, w.id);
      }
      if (!(w.actions || []).length && !w.disabled) findings.push({ page: page.id, widget: w.id, kind: 'no-action', message: '"' + (label || w.id) + '" does nothing when clicked (no action).' });
      if ((w.h || 0) < 28 || (w.type === 'button' && (w.w || 0) < 64)) findings.push({ page: page.id, widget: w.id, kind: 'tiny-target', message: '"' + (label || w.id) + '" is a tiny click target (' + w.w + 'x' + w.h + ').' });
      const bg = luminance(w.props?.bg); const fg = luminance(w.props?.textColor);
      if (bg != null && fg != null) {
        const ratio = (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
        if (ratio < 3) findings.push({ page: page.id, widget: w.id, kind: 'low-contrast', message: '"' + (label || w.id) + '" text contrast is low (' + ratio.toFixed(1) + ':1).' });
      }
    }
  }
  return { total, findings };
}

/** Safe fixes only: grow tiny targets, tooltip from label, hand cursor. */
export function fixButtons(project) {
  let fixed = 0;
  for (const page of project?.pages || []) {
    for (const w of page.widgets || []) {
      if (!isButton(w)) continue;
      let touched = false;
      if ((w.h || 0) < 32) { w.h = 32; touched = true; }
      if (w.type === 'button' && (w.w || 0) < 80) { w.w = 80; touched = true; }
      if (!w.tooltip && String(w.text || '').trim()) { w.tooltip = String(w.text).trim(); touched = true; }
      if (w.props && w.props.handCursor !== true) { w.props.handCursor = true; touched = true; }
      if (touched) fixed++;
    }
  }
  return { fixed };
}

export function serializeButtonStyle(ref) {
  const style = typeof ref === 'object' && ref ? ref : findButtonStyle(ref);
  return style ? JSON.stringify({ wickedButtonStyle: 1, id: style.id, name: style.name, group: style.group, props: style.props }, null, 2) : null;
}
export function parseButtonStyle(json) {
  try {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!data || data.wickedButtonStyle !== 1 || !data.props || typeof data.props !== 'object') return null;
    const allowed = new Set(['variant','bg','bgHover','bgActive','bg2','gradDir','textColor','textHover','border','rounding','borderSize','padding','fontSize','bold','align','hoverEffect','glowColor','glowSize','dropShadow','dropColor','dropSize','dropY','hoverScale','pressScale','handCursor','disabledOpacity']);
    const props = {};
    for (const [k, v] of Object.entries(data.props)) if (allowed.has(k)) props[k] = v;
    return { id: String(data.id || 'btn-custom'), name: String(data.name || 'Custom Button'), group: 'custom', props };
  } catch { return null; }
}
