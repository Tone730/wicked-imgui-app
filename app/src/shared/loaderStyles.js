// loaderStyles.js — visual loading-screen styles for Wicked-Builder.
//
// These are UI templates only: splash / loading / update screens built from
// ordinary editable widgets. They contain no injection, process-attachment,
// anti-cheat, or other cheat functionality. Every style is a normal project
// page the user can restyle, rename, and export like any other template.

import { createPage, createWidget } from './model.js';

export const LOADER_STYLES = [
  { id: 'aurora-orbit', name: 'Aurora Orbit', icon: 'sparkles', layout: 'orbit', effect: 'aurora',
    accent: '#00E0B8', accent2: '#8B5CF6', bg: '#07141C', card: '#0D1B26', text: '#E6FFFA', dim: '#8FB8AD',
    tagline: 'Preparing your workspace', status: 'Loading modules' },
  { id: 'terminal-boot', name: 'Terminal Boot', icon: 'terminal', layout: 'terminal', effect: 'scanlines',
    accent: '#22C55E', accent2: '#A3E635', bg: '#050807', card: '#0A120C', text: '#DCFCE7', dim: '#86A98F',
    tagline: 'System check in progress', status: 'Verifying files' },
  { id: 'waveform-pulse', name: 'Waveform Pulse', icon: 'radio', layout: 'wave', effect: 'waves',
    accent: '#38BDF8', accent2: '#818CF8', bg: '#07101F', card: '#0C1830', text: '#E0F2FE', dim: '#93A8C4',
    tagline: 'Tuning the signal', status: 'Buffering interface' },
  { id: 'skeleton-pulse', name: 'Skeleton Pulse', icon: 'layout', layout: 'skeleton', effect: 'none',
    accent: '#94A3B8', accent2: '#CBD5E1', bg: '#0B0F14', card: '#151C26', text: '#F1F5F9', dim: '#94A3B8',
    tagline: 'Almost there', status: 'Loading content' },
  { id: 'checklist-steps', name: 'Checklist Steps', icon: 'check-square', layout: 'steps', effect: 'grid',
    accent: '#F59E0B', accent2: '#F97316', bg: '#171006', card: '#241708', text: '#FFF7E6', dim: '#C4A97A',
    tagline: 'One step at a time', status: 'Checking setup' },
  { id: 'cinematic-bars', name: 'Cinematic Bars', icon: 'play', layout: 'cinematic', effect: 'stars',
    accent: '#F8FAFC', accent2: '#94A3B8', bg: '#030405', card: '#101318', text: '#FFFFFF', dim: '#A8B0BC',
    tagline: 'The show is about to start', status: 'Loading scenes' },
  { id: 'pixel-quest', name: 'Pixel Quest', icon: 'game', layout: 'pixel', effect: 'shapes',
    accent: '#FACC15', accent2: '#EF4444', bg: '#120A24', card: '#1E1238', text: '#FFF7CC', dim: '#B8A6D9',
    tagline: 'Loading your adventure', status: 'Building the world' },
  { id: 'liquid-fill', name: 'Liquid Fill', icon: 'loader-bar', layout: 'liquid', effect: 'bubbles',
    accent: '#2DD4BF', accent2: '#0EA5E9', bg: '#04202B', card: '#073044', text: '#ECFEFF', dim: '#8FC7D4',
    tagline: 'Filling the tank', status: 'Loading assets' },
  { id: 'starfield-drift', name: 'Starfield Drift', icon: 'star', layout: 'orbit', effect: 'stars',
    accent: '#C084FC', accent2: '#60A5FA', bg: '#070714', card: '#101024', text: '#F3E8FF', dim: '#A5A3C7',
    tagline: 'Drifting into place', status: 'Charting course' },
  { id: 'blueprint-grid', name: 'Blueprint Grid', icon: 'grid', layout: 'blueprint', effect: 'grid',
    accent: '#7DD3FC', accent2: '#E0F2FE', bg: '#0A2540', card: '#0E3358', text: '#EFF8FF', dim: '#9CC4E4',
    tagline: 'Drafting your interface', status: 'Measuring layout' },
  { id: 'sunset-wave', name: 'Sunset Wave', icon: 'palette', layout: 'wave', effect: 'aurora',
    accent: '#FB923C', accent2: '#EC4899', bg: '#1D0B18', card: '#2B1224', text: '#FFF1F2', dim: '#D8A7B8',
    tagline: 'Warming up', status: 'Loading colours' },
  { id: 'mono-ring', name: 'Mono Ring', icon: 'loader-bar', layout: 'ring', effect: 'none',
    accent: '#E5E7EB', accent2: '#9CA3AF', bg: '#0A0A0A', card: '#171717', text: '#FAFAFA', dim: '#A3A3A3',
    tagline: 'Please wait', status: 'Loading' },
];

export const LOADER_STYLE_IDS = LOADER_STYLES.map((s) => s.id);

export function loaderStyleInfo() {
  return LOADER_STYLES.map(({ id, name, icon, layout, tagline }) => ({ id, name, icon, layout, tagline }));
}

export function findLoaderStyle(ref) {
  const key = String(ref || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (!key) return null;
  return LOADER_STYLES.find((s) => s.id === key || s.name.toLowerCase().replace(/\s+/g, '-') === key)
    || LOADER_STYLES.find((s) => s.id.includes(key) || s.name.toLowerCase().includes(key.replace(/-/g, ' ')))
    || null;
}

/** Deterministic "surprise me" pick so tests and undo stay reproducible. */
export function pickLoaderStyle(seed = '') {
  const text = String(seed || 'wicked');
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = ((hash * 31) + text.charCodeAt(i)) >>> 0;
  return LOADER_STYLES[hash % LOADER_STYLES.length];
}

function widget(type, id, x, y, w, h, text, props = {}, delay = 0) {
  const item = createWidget(type, id, x, y, { w, h, text, props });
  item.anim = { type: 'fade', delay, duration: 0.45 };
  return item;
}

/**
 * Paint one visual loader style onto a project (mutates and returns it).
 * The window is normalised to the standard 760x480 template size so every
 * widget stays in bounds in the editor, preview, and exporters.
 */
export function applyLoaderStyle(project, ref, options = {}) {
  const style = typeof ref === 'object' && ref ? ref : findLoaderStyle(ref);
  if (!project || !style) return null;
  const title = String(options.title || options.name || project.name || style.name);
  const pct = Math.max(0, Math.min(100, Number(options.percent ?? 68) || 0));
  const prefix = style.id.replace(/-/g, '_');
  const widgets = [];
  const add = (...items) => widgets.push(...items);

  project.type = 'loader';
  project.window = { ...project.window, width: 760, height: 480, title, bg: style.bg, bg2: style.card };
  project.titlebar = { ...project.titlebar, title };
  project.background = {
    ...(project.background || {}), effect: style.effect, count: 42, speed: 0.7,
    opacity: style.effect === 'none' ? 0 : 0.32, size: 1.4, color: style.accent, color2: style.accent2,
  };
  project.style = {
    ...project.style, accent: style.accent, accent2: style.accent2, text: style.text,
    textDim: style.dim, frame: style.card, border: style.accent,
  };

  const header = (x = 180, y = 64, w = 400, align = 'center') => [
    widget('text', `${prefix}_title`, x, y, w, 34, title.toUpperCase(),
      { fontSize: 26, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align }, 0.05),
    widget('text', `${prefix}_tagline`, x, y + 40, w, 18, style.tagline,
      { fontSize: 12, color: style.dim, align }, 0.1),
  ];
  const progress = (x, y, w) => [
    widget('progress', `${prefix}_progress`, x, y, w, 10, '',
      { value: pct / 100, gradient: true, fill: style.accent, fill2: style.accent2, showText: true }, 0.2),
    widget('text', `${prefix}_status`, x, y + 18, w, 16, `${style.status} — ${pct}%`,
      { fontSize: 11, color: style.dim, align: 'center' }, 0.25),
  ];
  const actions = (y = 392) => [
    widget('button', `${prefix}_cancel`, 250, y, 120, 32, 'Cancel',
      { variant: 'ghost', bg: style.card, textColor: style.text }, 0.3),
    widget('button', `${prefix}_retry`, 390, y, 120, 32, 'Retry',
      { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, 0.35),
  ];

  if (style.layout === 'terminal') {
    add(widget('panel', `${prefix}_card`, 130, 52, 500, 360, '', { rounding: 10, bg: style.card, border: style.accent, borderSize: 1 }),
      ...header(170, 72, 420),
      widget('logpanel', `${prefix}_log`, 170, 150, 420, 132,
        `INFO|${style.status}|OK|Interface ready|INFO|Loading assets|OK|Almost done`,
        { rowHeight: 20, padding: 8, bg: style.bg }, 0.15),
      ...progress(170, 306, 420), ...actions(360));
  } else if (style.layout === 'steps') {
    add(widget('panel', `${prefix}_card`, 170, 44, 420, 392, '', { rounding: 16, bg: style.card, border: style.accent, borderSize: 1 }),
      ...header(210, 64, 340),
      widget('timeline', `${prefix}_steps`, 230, 150, 300, 132,
        'Check files|Load interface|Prepare workspace|Ready', { orientation: 'vertical', progress: pct / 100, lineActive: style.accent, nodeActive: style.accent, colorActive: style.text }, 0.15),
      ...progress(230, 306, 300), ...actions(366));
  } else if (style.layout === 'skeleton') {
    add(...header(180, 52, 400),
      widget('panel', `${prefix}_skel_a`, 180, 150, 400, 34, '', { rounding: 8, bg: style.card }, 0.12),
      widget('panel', `${prefix}_skel_b`, 180, 198, 280, 34, '', { rounding: 8, bg: style.card }, 0.16),
      widget('panel', `${prefix}_skel_c`, 180, 246, 340, 34, '', { rounding: 8, bg: style.card }, 0.2),
      ...progress(180, 316, 400), ...actions(378));
  } else if (style.layout === 'cinematic') {
    add(widget('panel', `${prefix}_bar_top`, 0, 0, 760, 64, '', { rounding: 0, bg: '#000000' }),
      widget('panel', `${prefix}_bar_bottom`, 0, 416, 760, 64, '', { rounding: 0, bg: '#000000' }),
      ...header(130, 150, 500),
      widget('spinner', `${prefix}_spinner`, 356, 232, 48, 48, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.15),
      ...progress(230, 316, 300));
  } else if (style.layout === 'blueprint') {
    add(widget('panel', `${prefix}_card`, 110, 52, 540, 360, '', { rounding: 4, bg: style.card, border: style.accent, borderSize: 1 }),
      ...header(150, 72, 460),
      widget('keyvalue', `${prefix}_spec`, 170, 156, 420, 88,
        `Style|${style.name}|Layout|${style.layout}|Progress|${pct}%`, { rowHeight: 22, padding: 6, bg: style.bg }, 0.15),
      ...progress(170, 282, 420), ...actions(352));
  } else if (style.layout === 'wave') {
    add(...header(180, 58, 400),
      widget('waveform', `${prefix}_wave`, 180, 156, 400, 92, '',
        { bars: 36, color: style.accent, color2: style.accent2, bg: style.card }, 0.15),
      ...progress(180, 282, 400), ...actions(366));
  } else if (style.layout === 'pixel') {
    add(...header(150, 62, 460),
      widget('segmentbar', `${prefix}_segments`, 210, 170, 340, 34, '',
        { value: pct, segments: 10, fill: style.accent, fill2: style.accent2, back: style.card }, 0.15),
      widget('badge', `${prefix}_level`, 330, 226, 100, 22, 'PLEASE WAIT', { bg: style.card, color: style.accent }, 0.2),
      ...progress(210, 282, 340), ...actions(366));
  } else if (style.layout === 'liquid') {
    add(...header(180, 52, 400),
      widget('gauge', `${prefix}_gauge`, 310, 142, 140, 140, `${pct}%`,
        { value: pct, showValue: true, needle: false, thickness: 12, fill: style.accent, arc: style.card }, 0.15),
      ...progress(210, 316, 340), ...actions(378));
  } else if (style.layout === 'ring') {
    add(...header(180, 58, 400),
      widget('progressring', `${prefix}_ring`, 320, 150, 120, 120, `${pct}%`,
        { value: pct, max: 100, thickness: 9, accent: style.accent }, 0.15),
      widget('text', `${prefix}_status`, 230, 292, 300, 16, `${style.status} — ${pct}%`,
        { fontSize: 11, color: style.dim, align: 'center' }, 0.25),
      ...actions(356));
  } else { // orbit (aurora / starfield)
    add(widget('panel', `${prefix}_card`, 190, 48, 380, 384, '', { rounding: 20, bg: style.card, border: style.accent, borderSize: 1 }),
      widget('spinner', `${prefix}_spinner`, 348, 82, 64, 64, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.05),
      ...header(230, 162, 300),
      ...progress(250, 252, 260),
      widget('chip', `${prefix}_chip`, 330, 316, 100, 22, style.name, { bg: style.bg, color: style.accent }, 0.28),
      ...actions(364));
  }

  const page = createPage(prefix, style.name);
  page.widgets = widgets;
  project.pages = [page];
  project.startPage = page.id;
  project.modified = Date.now();
  return project;
}
