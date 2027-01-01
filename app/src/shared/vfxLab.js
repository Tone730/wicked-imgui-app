// vfxLab.js — animations, VFX, theme packs and widget packs.
//
// Everything here uses only existing project fields (background effect +
// params, window open/page anims, per-widget anim {type,delay,duration},
// theme presets, existing widget types), so exported C++/C#/Rust projects
// stay on the buildable path. Reduced-motion is a first-class preset:
// animations off, effect none. Audit is read-only; fix only caps runaway
// delays/durations and turns heavy effects down — never deletes widgets.

import { createWidget, applyPreset, EFFECTS, ANIMS, OPEN_ANIMS, PAGE_ANIMS, PRESETS } from './model.js';

const V = (id, name, group, background, openAnim, pageAnim, anim) => ({ id, name, group, background, openAnim, pageAnim, anim });

export const VFX_PRESETS = [
  V('vfx-aurora-drift', 'Aurora Drift', 'calm', { effect: 'aurora', count: 40, speed: 0.6, size: 3, opacity: 0.5, color: '#00E0B8', color2: '#8B5CF6', mouse: true }, 'fade', 'fade', 'fade'),
  V('vfx-starfield', 'Starfield', 'calm', { effect: 'stars', count: 90, speed: 0.8, size: 2, opacity: 0.7, color: '#E2E8F0', color2: '#38BDF8', mouse: false }, 'fade', 'fade', 'slideUp'),
  V('vfx-sakura', 'Sakura Fall', 'calm', { effect: 'sakura', count: 36, speed: 0.7, size: 3, opacity: 0.65, color: '#F9A8D4', color2: '#FDF2F8', mouse: false }, 'fade', 'slideUp', 'fade'),
  V('vfx-fireflies', 'Fireflies', 'calm', { effect: 'fireflies', count: 42, speed: 0.5, size: 2.5, opacity: 0.8, color: '#FDE68A', color2: '#84CC16', mouse: true }, 'fade', 'fade', 'pop'),
  V('vfx-snowfall', 'Snowfall', 'calm', { effect: 'snow', count: 80, speed: 0.9, size: 2.5, opacity: 0.75, color: '#FFFFFF', color2: '#BAE6FD', mouse: false }, 'fade', 'fade', 'slideDown'),
  V('vfx-bubbles', 'Bubble Rise', 'playful', { effect: 'bubbles', count: 34, speed: 0.8, size: 4, opacity: 0.45, color: '#7DD3FC', color2: '#C4B5FD', mouse: true }, 'slide', 'slide', 'bounce'),
  V('vfx-confetti', 'Confetti Pop', 'playful', { effect: 'confetti', count: 70, speed: 1.2, size: 3, opacity: 0.85, color: '#F472B6', color2: '#FACC15', mouse: false }, 'slide', 'slideUp', 'pop'),
  V('vfx-hearts', 'Hearts', 'playful', { effect: 'hearts', count: 28, speed: 0.7, size: 3.5, opacity: 0.7, color: '#FB7185', color2: '#F9A8D4', mouse: true }, 'fade', 'fade', 'zoom'),
  V('vfx-matrix', 'Matrix Rain', 'cyber', { effect: 'matrix', count: 64, speed: 1.4, size: 2, opacity: 0.55, color: '#22C55E', color2: '#14532D', mouse: false }, 'slide', 'slide', 'slideLeft'),
  V('vfx-glitch', 'Glitch Scan', 'cyber', { effect: 'glitch', count: 26, speed: 1.6, size: 2, opacity: 0.5, color: '#22D3EE', color2: '#FF00FF', mouse: false }, 'slide', 'slide', 'slideRight'),
  V('vfx-scanlines', 'CRT Scanlines', 'cyber', { effect: 'scanlines', count: 18, speed: 0.6, size: 1.5, opacity: 0.35, color: '#A5F3FC', color2: '#164E63', mouse: false }, 'fade', 'fade', 'fade'),
  V('vfx-lightning', 'Lightning Storm', 'energy', { effect: 'lightning', count: 14, speed: 1.8, size: 2, opacity: 0.7, color: '#FDE047', color2: '#38BDF8', mouse: false }, 'slide', 'slideUp', 'pop'),
  V('vfx-fireworks', 'Fireworks', 'energy', { effect: 'fireworks', count: 46, speed: 1.3, size: 3, opacity: 0.85, color: '#FACC15', color2: '#EC4899', mouse: true }, 'slide', 'slideUp', 'bounce'),
  V('vfx-meteors', 'Meteor Shower', 'energy', { effect: 'meteors', count: 22, speed: 1.5, size: 2.5, opacity: 0.8, color: '#E0F2FE', color2: '#818CF8', mouse: false }, 'fade', 'slide', 'slideDown'),
  V('vfx-vortex', 'Vortex', 'energy', { effect: 'vortex', count: 60, speed: 1.1, size: 2.5, opacity: 0.6, color: '#A78BFA', color2: '#22D3EE', mouse: true }, 'slide', 'slide', 'zoom'),
  V('vfx-plasma', 'Plasma Flow', 'energy', { effect: 'plasma', count: 30, speed: 0.9, size: 5, opacity: 0.45, color: '#EC4899', color2: '#6366F1', mouse: true }, 'fade', 'fade', 'pulse'),
  V('vfx-dna', 'DNA Helix', 'tech', { effect: 'dna', count: 44, speed: 0.8, size: 2.5, opacity: 0.65, color: '#34D399', color2: '#60A5FA', mouse: false }, 'fade', 'slideUp', 'slideUp'),
  V('vfx-hexgrid', 'Hex Grid', 'tech', { effect: 'hexagons', count: 38, speed: 0.5, size: 3, opacity: 0.4, color: '#22D3EE', color2: '#0E7490', mouse: true }, 'slide', 'slide', 'slideLeft'),
  V('vfx-ripples', 'Ripples', 'calm', { effect: 'ripples', count: 16, speed: 0.7, size: 4, opacity: 0.5, color: '#7DD3FC', color2: '#818CF8', mouse: true }, 'fade', 'fade', 'fade'),
  V('vfx-reduced-motion', 'Reduced Motion', 'accessibility', { effect: 'none', count: 0, speed: 0, size: 1, opacity: 0, color: '#94A3B8', color2: '#64748B', mouse: false }, 'none', 'none', 'none'),
];
export const VFX_PRESET_IDS = VFX_PRESETS.map((p) => p.id);
export function vfxPresetInfo() { return VFX_PRESETS.map(({ id, name, group, background }) => ({ id, name, group, effect: background.effect })); }

const norm = (s) => String(s || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
function findIn(list, ref, prefix) {
  const key = norm(ref); if (!key) return null;
  const bare = key.replace(new RegExp('^' + prefix + '-'), '');
  return list.find((x) => x.id === key || x.id === prefix + '-' + bare || norm(x.name) === key)
    || list.find((x) => x.id.includes(bare)) || null;
}
export function findVfxPreset(ref) { return findIn(VFX_PRESETS, ref, 'vfx'); }

/** Choreography: how widgets enter. Sorted top-to-bottom, staggered. */
const A = (id, name, type, stagger, duration, openAnim, pageAnim) => ({ id, name, type, stagger, duration, openAnim, pageAnim });
export const ANIM_PRESETS = [
  A('anim-cascade', 'Cascade Up', 'slideUp', 0.05, 0.4, 'fade', 'slideUp'),
  A('anim-waterfall', 'Waterfall Down', 'slideDown', 0.04, 0.45, 'fade', 'fade'),
  A('anim-sweep-left', 'Sweep From Left', 'slideLeft', 0.04, 0.4, 'slide', 'slide'),
  A('anim-sweep-right', 'Sweep From Right', 'slideRight', 0.04, 0.4, 'slide', 'slide'),
  A('anim-pop-in', 'Pop In', 'pop', 0.06, 0.35, 'fade', 'fade'),
  A('anim-bounce-in', 'Bounce In', 'bounce', 0.07, 0.55, 'slide', 'slideUp'),
  A('anim-zoom-focus', 'Zoom Focus', 'zoom', 0.05, 0.4, 'fade', 'fade'),
  A('anim-gentle-fade', 'Gentle Fade', 'fade', 0.03, 0.5, 'fade', 'fade'),
  A('anim-pulse-alive', 'Pulse Alive', 'pulse', 0.08, 0.6, 'fade', 'fade'),
  A('anim-snappy', 'Snappy', 'slideUp', 0.02, 0.22, 'slide', 'slide'),
  A('anim-cinematic', 'Cinematic Slow', 'fade', 0.09, 0.8, 'fade', 'fade'),
  A('anim-none', 'No Animation', 'none', 0, 0.1, 'none', 'none'),
];
export const ANIM_PRESET_IDS = ANIM_PRESETS.map((p) => p.id);
export function animPresetInfo() { return ANIM_PRESETS.map(({ id, name, type }) => ({ id, name, type })); }
export function findAnimPreset(ref) { return findIn(ANIM_PRESETS, ref, 'anim'); }

function sortedWidgets(page) {
  return [...(page.widgets || [])].sort((a, b) => ((a.y || 0) - (b.y || 0)) || ((a.x || 0) - (b.x || 0)));
}
function applyChoreography(project, preset, options = {}) {
  const intensity = Math.min(2, Math.max(0.25, Number(options.intensity) || 1));
  let changed = 0;
  for (const page of project.pages || []) {
    if (options.page && page.id !== options.page && page.name !== options.page) continue;
    sortedWidgets(page).forEach((w, i) => {
      w.anim = preset.type === 'none'
        ? { type: 'none', delay: 0, duration: 0.1 }
        : { type: preset.type, delay: Math.min(1.2, +(preset.stagger * i * intensity).toFixed(3)), duration: +(preset.duration * intensity).toFixed(3) };
      changed++;
    });
  }
  if (project.window) {
    project.window.openAnim = preset.openAnim; project.window.pageAnim = preset.pageAnim;
    project.window.animations = preset.type !== 'none';
    project.window.openDur = preset.type === 'none' ? 0.1 : +(0.5 * intensity).toFixed(3);
    project.window.pageDur = preset.type === 'none' ? 0.1 : +(0.35 * intensity).toFixed(3);
  }
  return changed;
}

/** Apply a VFX preset: background + window anims + widget choreography. */
export function applyVfxPreset(project, ref, options = {}) {
  const preset = typeof ref === 'object' && ref ? ref : findVfxPreset(ref);
  if (!project || !preset) return null;
  project.background = { ...(project.background || {}), ...preset.background };
  const choreo = { type: preset.anim, stagger: 0.05, duration: 0.4, openAnim: preset.openAnim, pageAnim: preset.pageAnim };
  const changed = applyChoreography(project, choreo, options);
  return { preset: preset.id, effect: preset.background.effect, changed };
}
export function applyAnimPreset(project, ref, options = {}) {
  const preset = typeof ref === 'object' && ref ? ref : findAnimPreset(ref);
  if (!project || !preset) return null;
  return { preset: preset.id, changed: applyChoreography(project, preset, options) };
}

/** Theme packs: existing theme preset + matching VFX + choreography. */
const T = (id, name, preset, vfx, anim) => ({ id, name, preset, vfx, anim });
export const THEME_PACKS = [
  T('theme-wicked-aurora', 'Wicked Aurora', 'wicked', 'vfx-aurora-drift', 'anim-cascade'),
  T('theme-dracula-storm', 'Dracula Storm', 'dracula', 'vfx-lightning', 'anim-pop-in'),
  T('theme-tokyo-rain', 'Tokyo Rain', 'tokyo-night', 'vfx-matrix', 'anim-sweep-left'),
  T('theme-sakura-dream', 'Sakura Dream', 'sakura', 'vfx-sakura', 'anim-gentle-fade'),
  T('theme-ocean-depths', 'Ocean Depths', 'deep-ocean', 'vfx-bubbles', 'anim-waterfall'),
  T('theme-gold-royale', 'Gold Royale', 'midnight-gold', 'vfx-fireflies', 'anim-cinematic'),
  T('theme-cyber-glitch', 'Cyber Glitch', 'neon-noir', 'vfx-glitch', 'anim-snappy'),
  T('theme-arctic-calm', 'Arctic Calm', 'arctic-glass', 'vfx-snowfall', 'anim-gentle-fade'),
  T('theme-ember-sparks', 'Ember Sparks', 'ember', 'vfx-fireworks', 'anim-bounce-in'),
  T('theme-retro-crt', 'Retro CRT', 'retro-terminal', 'vfx-scanlines', 'anim-snappy'),
  T('theme-catppuccin-soft', 'Catppuccin Soft', 'catppuccin', 'vfx-hearts', 'anim-pop-in'),
  T('theme-mono-focus', 'Mono Focus', 'mono', 'vfx-reduced-motion', 'anim-none'),
];
export const THEME_PACK_IDS = THEME_PACKS.map((p) => p.id);
export function themePackInfo() { return THEME_PACKS.map(({ id, name, preset, vfx, anim }) => ({ id, name, preset, vfx, anim })); }
export function findThemePack(ref) { return findIn(THEME_PACKS, ref, 'theme'); }
export function applyThemePack(project, ref, options = {}) {
  const pack = typeof ref === 'object' && ref ? ref : findThemePack(ref);
  if (!project || !pack || !PRESETS[pack.preset]) return null;
  applyPreset(project, pack.preset);
  const vfx = applyVfxPreset(project, pack.vfx, options);
  const anim = applyAnimPreset(project, pack.anim, options);
  return { pack: pack.id, preset: pack.preset, vfx: vfx?.preset, anim: anim?.preset, changed: anim?.changed || 0 };
}

/** Widget packs: ready-made blocks from existing widget types only. */
const W = (type, text, w, h, props = {}) => ({ type, text, w, h, props });
export const WIDGET_PACKS = [
  { id: 'widgets-stats-row', name: 'Stats Row', items: [
    W('statcard', 'Users', 220, 96, { label: 'Users', value: '12,480', delta: '+12.4%' }),
    W('statcard', 'Sales', 220, 96, { label: 'Sales', value: '$8,240', delta: '+4.1%' }),
    W('statcard', 'Uptime', 220, 96, { label: 'Uptime', value: '99.9%', delta: '+0.2%' }) ] },
  { id: 'widgets-settings', name: 'Settings Block', items: [
    W('header', 'Settings', 320, 32), W('switch', 'Animations', 320, 28), W('switch', 'Sound effects', 320, 28),
    W('slider', 'Volume', 320, 36), W('combo', 'Quality', 320, 36) ] },
  { id: 'widgets-profile', name: 'Profile Card', items: [
    W('avatar', 'John', 72, 72), W('text', 'John', 220, 28), W('badge', 'PRO', 90, 26),
    W('progress', 'Level progress', 300, 24), W('button', 'Edit profile', 180, 38) ] },
  { id: 'widgets-media', name: 'Media Controls', items: [
    W('waveform', 'Now playing', 420, 64), W('progress', 'Track', 420, 20),
    W('button', 'Play', 130, 38), W('button', 'Next', 130, 38), W('slider', 'Volume', 200, 32) ] },
  { id: 'widgets-status', name: 'Status Strip', items: [
    W('led', 'Online', 140, 26), W('chip', 'v2.15', 100, 26), W('badge', 'Stable', 110, 26),
    W('sparkline', 'Load', 200, 40), W('gauge', 'CPU', 120, 90) ] },
  { id: 'widgets-form', name: 'Form Block', items: [
    W('header', 'Sign up', 340, 32), W('input', 'Username', 340, 38), W('password', 'Password', 340, 38),
    W('checkbox', 'Remember me', 220, 26), W('button', 'Create account', 200, 40) ] },
  { id: 'widgets-search', name: 'Search + Results', items: [
    W('searchbox', 'Search', 420, 38), W('list', 'Results', 420, 140), W('button', 'Open', 140, 38) ] },
  { id: 'widgets-rating', name: 'Rating Block', items: [
    W('text', 'Rate this build', 260, 28), W('rating', 'Stars', 220, 36),
    W('textarea', 'Feedback', 380, 90), W('button', 'Send feedback', 200, 38) ] },
];
export const WIDGET_PACK_IDS = WIDGET_PACKS.map((p) => p.id);
export function widgetPackInfo() { return WIDGET_PACKS.map(({ id, name, items }) => ({ id, name, count: items.length })); }
export function findWidgetPack(ref) { return findIn(WIDGET_PACKS, ref, 'widgets'); }

export function addWidgetPack(project, ref, options = {}) {
  const pack = typeof ref === 'object' && ref ? ref : findWidgetPack(ref);
  if (!project || !pack) return null;
  const page = (project.pages || []).find((p) => p.id === options.page || p.name === options.page) || project.pages?.[0];
  if (!page) return null;
  const taken = new Set(project.pages.flatMap((p) => (p.widgets || []).map((w) => w.id)));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20) || 'w';
  let y = Math.max(24, ...(page.widgets || []).map((w) => (w.y || 0) + (w.h || 0) + 12));
  const ids = [];
  pack.items.forEach((item, i) => {
    let id = slug(item.type + '_' + item.text); let n = 2; const base = id;
    while (taken.has(id)) id = base + '_' + (n++);
    taken.add(id); ids.push(id);
    const w = createWidget(item.type, id, 24, y, { w: item.w, h: item.h, text: item.text, props: { ...item.props } });
    w.anim = { type: 'slideUp', delay: +(0.05 * i).toFixed(3), duration: 0.4 };
    if (item.type === 'button') w.actions = [{ type: 'toast', message: item.text }];
    page.widgets.push(w);
    y += item.h + 10;
  });
  return { pack: pack.id, page: page.id, added: ids };
}

/** Read-only motion audit: heavy effects, runaway delays, unknown values. */
export function auditMotion(project) {
  const findings = [];
  const bg = project?.background || {};
  if (bg.effect && !EFFECTS.includes(bg.effect)) findings.push({ kind: 'unknown-effect', message: 'Unknown background effect "' + bg.effect + '".' });
  if ((bg.count || 0) > 120) findings.push({ kind: 'heavy-effect', message: 'Background count ' + bg.count + ' is heavy; 120 or less runs smoother.' });
  if ((bg.speed || 0) > 2.5) findings.push({ kind: 'fast-effect', message: 'Background speed ' + bg.speed + ' is very fast.' });
  if ((bg.opacity || 0) > 0.9 && bg.effect !== 'none') findings.push({ kind: 'strong-effect', message: 'Background opacity ' + bg.opacity + ' may fight the text.' });
  const win = project?.window || {};
  if (win.openAnim && !OPEN_ANIMS.includes(win.openAnim)) findings.push({ kind: 'unknown-open-anim', message: 'Unknown open animation "' + win.openAnim + '".' });
  if (win.pageAnim && !PAGE_ANIMS.includes(win.pageAnim)) findings.push({ kind: 'unknown-page-anim', message: 'Unknown page animation "' + win.pageAnim + '".' });
  let animated = 0; let total = 0;
  for (const page of project?.pages || []) {
    for (const w of page.widgets || []) {
      total++;
      const a = w.anim || {};
      if (a.type && a.type !== 'none') animated++;
      if (a.type && !ANIMS.includes(a.type)) findings.push({ page: page.id, widget: w.id, kind: 'unknown-anim', message: '"' + (w.text || w.id) + '" has unknown animation "' + a.type + '".' });
      if ((a.delay || 0) > 1.5) findings.push({ page: page.id, widget: w.id, kind: 'long-delay', message: '"' + (w.text || w.id) + '" waits ' + a.delay + 's before appearing.' });
      if ((a.duration || 0) > 1.5) findings.push({ page: page.id, widget: w.id, kind: 'long-duration', message: '"' + (w.text || w.id) + '" animation runs ' + a.duration + 's.' });
    }
  }
  return { total, animated, effect: bg.effect || 'none', findings };
}

/** Safe fixes: cap delays/durations, calm heavy effects. Never deletes. */
export function fixMotion(project) {
  let fixed = 0;
  const bg = project.background || (project.background = {});
  if ((bg.count || 0) > 120) { bg.count = 120; fixed++; }
  if ((bg.speed || 0) > 2.5) { bg.speed = 2.5; fixed++; }
  if ((bg.opacity || 0) > 0.9 && bg.effect !== 'none') { bg.opacity = 0.85; fixed++; }
  if (bg.effect && !EFFECTS.includes(bg.effect)) { bg.effect = 'particles'; fixed++; }
  for (const page of project.pages || []) {
    for (const w of page.widgets || []) {
      if (!w.anim) continue;
      let touched = false;
      if (!ANIMS.includes(w.anim.type)) { w.anim.type = 'fade'; touched = true; }
      if ((w.anim.delay || 0) > 1.2) { w.anim.delay = 1.2; touched = true; }
      if ((w.anim.duration || 0) > 1.2) { w.anim.duration = 1.2; touched = true; }
      if (touched) fixed++;
    }
  }
  return { fixed };
}

export function serializeVfxPreset(ref) {
  const p = typeof ref === 'object' && ref ? ref : findVfxPreset(ref);
  return p ? JSON.stringify({ wickedVfxPreset: 1, ...p }, null, 2) : null;
}
export function parseVfxPreset(json) {
  try {
    const d = typeof json === 'string' ? JSON.parse(json) : json;
    if (!d || d.wickedVfxPreset !== 1 || !d.background || !EFFECTS.includes(d.background.effect)) return null;
    const num = (v, lo, hi, fb) => Math.min(hi, Math.max(lo, Number.isFinite(+v) ? +v : fb));
    const hex = (v, fb) => (/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(String(v || '')) ? String(v) : fb);
    return {
      id: String(d.id || 'vfx-custom'), name: String(d.name || 'Custom VFX'), group: 'custom',
      background: {
        effect: d.background.effect, count: Math.round(num(d.background.count, 0, 200, 40)),
        speed: num(d.background.speed, 0, 3, 1), size: num(d.background.size, 0.5, 8, 2),
        opacity: num(d.background.opacity, 0, 1, 0.6), color: hex(d.background.color, '#00E0B8'),
        color2: hex(d.background.color2, '#8B5CF6'), mouse: !!d.background.mouse,
      },
      openAnim: OPEN_ANIMS.includes(d.openAnim) ? d.openAnim : 'fade',
      pageAnim: PAGE_ANIMS.includes(d.pageAnim) ? d.pageAnim : 'fade',
      anim: ANIMS.includes(d.anim) ? d.anim : 'fade',
    };
  } catch { return null; }
}
