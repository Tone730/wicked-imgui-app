// loaderStyles.js — visual loading-screen styles for Wicked-Builder.
//
// These are UI templates only: splash / loading / update screens built from
// ordinary editable widgets. They contain no injection, process-attachment,
// anti-cheat, or other cheat functionality. Every style is a normal project
// page the user can restyle, rename, and export like any other template.

import { createPage, createProject, createWidget } from './model.js';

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
  { id: 'neon-tunnel', name: 'Neon Tunnel', icon: 'zap', layout: 'orbit', effect: 'tunnel',
    accent: '#FF00FF', accent2: '#00FFFF', bg: '#0B0014', card: '#17002B', text: '#FFF0FF', dim: '#C4A6D9',
    tagline: 'Entering the tunnel', status: 'Charging neon' },
  { id: 'forest-mist', name: 'Forest Mist', icon: 'sparkles', layout: 'steps', effect: 'fireflies',
    accent: '#4ADE80', accent2: '#A7F3D0', bg: '#06130C', card: '#0C2116', text: '#ECFDF5', dim: '#9DBFA9',
    tagline: 'Growing your workspace', status: 'Watering modules' },
  { id: 'candy-pop', name: 'Candy Pop', icon: 'palette', layout: 'pixel', effect: 'confetti',
    accent: '#EC4899', accent2: '#FACC15', bg: '#1F0A1A', card: '#30102A', text: '#FFF1F7', dim: '#D8A7C3',
    tagline: 'Sweetening the interface', status: 'Sprinkling widgets' },
  { id: 'carbon-steel', name: 'Carbon Steel', icon: 'grid', layout: 'blueprint', effect: 'hexagons',
    accent: '#CBD5E1', accent2: '#64748B', bg: '#0B0E13', card: '#161C26', text: '#F8FAFC', dim: '#94A3B8',
    tagline: 'Forging the layout', status: 'Checking tolerances' },
  { id: 'hologram-deck', name: 'Hologram Deck', icon: 'layers', layout: 'wave', effect: 'plasma',
    accent: '#22D3EE', accent2: '#A78BFA', bg: '#04121F', card: '#082238', text: '#ECFEFF', dim: '#8FB8CC',
    tagline: 'Projecting your interface', status: 'Aligning hologram' },
  { id: 'royal-gold', name: 'Royal Gold', icon: 'star', layout: 'ring', effect: 'sparks',
    accent: '#FACC15', accent2: '#B45309', bg: '#171006', card: '#261A08', text: '#FFFBEB', dim: '#C9B083',
    tagline: 'Preparing the crown', status: 'Polishing gold' },
  { id: 'ice-crystal', name: 'Ice Crystal', icon: 'sparkles', layout: 'skeleton', effect: 'snow',
    accent: '#BAE6FD', accent2: '#E0F2FE', bg: '#071826', card: '#0E2A3F', text: '#F0F9FF', dim: '#A8C6D8',
    tagline: 'Freezing the layout in place', status: 'Growing crystals' },
  { id: 'lava-flow', name: 'Lava Flow', icon: 'zap', layout: 'liquid', effect: 'meteors',
    accent: '#F97316', accent2: '#DC2626', bg: '#1A0703', card: '#2B0E06', text: '#FFF7ED', dim: '#D8A88F',
    tagline: 'Heating up', status: 'Melting assets' },
  { id: 'violet-split', name: 'Violet Split', icon: 'layout', layout: 'split', effect: 'aurora',
    accent: '#A78BFA', accent2: '#F472B6', bg: '#120A24', card: '#1D1238', text: '#F5F0FF', dim: '#B8A6D9',
    tagline: 'Two halves, one launch', status: 'Loading panels' },
  { id: 'emerald-sidebar', name: 'Emerald Sidebar', icon: 'layout-sidebar', layout: 'sidebar', effect: 'fireflies',
    accent: '#34D399', accent2: '#2DD4BF', bg: '#04150F', card: '#0A241B', text: '#ECFDF5', dim: '#8FB8A6',
    tagline: 'Navigation first', status: 'Loading sections' },
  { id: 'solar-hero', name: 'Solar Hero', icon: 'star', layout: 'hero', effect: 'sparks',
    accent: '#FBBF24', accent2: '#F97316', bg: '#1C1002', card: '#2B1A06', text: '#FFFBEB', dim: '#D8B88F',
    tagline: 'Big title energy', status: 'Raising the sun' },
  { id: 'compact-pill', name: 'Compact Pill', icon: 'loader-bar', layout: 'compact', effect: 'none',
    accent: '#38BDF8', accent2: '#818CF8', bg: '#0B1220', card: '#141E33', text: '#E0F2FE', dim: '#93A8C4',
    tagline: 'Small footprint', status: 'Loading' },
  { id: 'crimson-split', name: 'Crimson Split', icon: 'zap', layout: 'split', effect: 'glitch',
    accent: '#F43F5E', accent2: '#FB923C', bg: '#1A050B', card: '#2B0A14', text: '#FFF1F2', dim: '#D8A7B3',
    tagline: 'Bold on both sides', status: 'Loading modules' },
  { id: 'ocean-sidebar', name: 'Ocean Sidebar', icon: 'layout-sidebar', layout: 'sidebar', effect: 'waves',
    accent: '#22D3EE', accent2: '#38BDF8', bg: '#04141F', card: '#082238', text: '#ECFEFF', dim: '#8FB8CC',
    tagline: 'Deep and organised', status: 'Loading sections' },
  { id: 'magenta-hero', name: 'Magenta Hero', icon: 'sparkles', layout: 'hero', effect: 'plasma',
    accent: '#E879F9', accent2: '#818CF8', bg: '#1A0624', card: '#2B0E3D', text: '#FDF4FF', dim: '#C9A6D9',
    tagline: 'Centre stage', status: 'Loading the show' },
  { id: 'mint-compact', name: 'Mint Compact', icon: 'loader-bar', layout: 'compact', effect: 'bubbles',
    accent: '#6EE7B7', accent2: '#2DD4BF', bg: '#05201A', card: '#0A332A', text: '#ECFDF5', dim: '#8FC7B4',
    tagline: 'Fresh and tiny', status: 'Loading' },
  { id: 'graphite-orbit', name: 'Graphite Orbit', icon: 'layers', layout: 'orbit', effect: 'rings',
    accent: '#E2E8F0', accent2: '#94A3B8', bg: '#0C0F14', card: '#171D28', text: '#F8FAFC', dim: '#94A3B8',
    tagline: 'Quietly precise', status: 'Loading modules' },
  { id: 'amber-terminal', name: 'Amber Terminal', icon: 'terminal', layout: 'terminal', effect: 'matrix',
    accent: '#F59E0B', accent2: '#FACC15', bg: '#140D02', card: '#241A06', text: '#FFFBEB', dim: '#C4A97A',
    tagline: 'Retro console boot', status: 'Running checks' },
  { id: 'rose-steps', name: 'Rose Steps', icon: 'check-square', layout: 'steps', effect: 'hearts',
    accent: '#FB7185', accent2: '#F472B6', bg: '#1F0A12', card: '#33111E', text: '#FFF1F2', dim: '#D8A7B8',
    tagline: 'Step by gentle step', status: 'Checking setup' },
  { id: 'arctic-wave', name: 'Arctic Wave', icon: 'radio', layout: 'wave', effect: 'snow',
    accent: '#7DD3FC', accent2: '#E0F2FE', bg: '#071826', card: '#0E2A3F', text: '#F0F9FF', dim: '#A8C6D8',
    tagline: 'Cold signal, clear sound', status: 'Buffering interface' },
  { id: 'violet-orbit-pro', name: 'Violet Orbit Pro', icon: 'sparkles', layout: 'orbit', effect: 'aurora',
    accent: '#A78BFA', accent2: '#F472B6', bg: '#120A24', card: '#1D1238', text: '#F5F0FF', dim: '#B8A6D9',
    tagline: 'Orbiting into place', status: 'Loading modules' },
  { id: 'emerald-terminal', name: 'Emerald Terminal', icon: 'terminal', layout: 'terminal', effect: 'matrix',
    accent: '#34D399', accent2: '#A3E635', bg: '#04150F', card: '#0A241B', text: '#ECFDF5', dim: '#8FB8A6',
    tagline: 'Console ready', status: 'Running checks' },
  { id: 'crimson-hero', name: 'Crimson Hero', icon: 'zap', layout: 'hero', effect: 'sparks',
    accent: '#F43F5E', accent2: '#FB923C', bg: '#1A050B', card: '#2B0A14', text: '#FFF1F2', dim: '#D8A7B3',
    tagline: 'Bold launch', status: 'Loading the show' },
  { id: 'ocean-split', name: 'Ocean Split', icon: 'layout', layout: 'split', effect: 'waves',
    accent: '#22D3EE', accent2: '#38BDF8', bg: '#04141F', card: '#082238', text: '#ECFEFF', dim: '#8FB8CC',
    tagline: 'Two currents, one launch', status: 'Loading panels' },
  { id: 'gold-sidebar', name: 'Gold Sidebar', icon: 'layout-sidebar', layout: 'sidebar', effect: 'sparks',
    accent: '#FACC15', accent2: '#B45309', bg: '#171006', card: '#261A08', text: '#FFFBEB', dim: '#C9B083',
    tagline: 'Navigation in gold', status: 'Loading sections' },
  { id: 'rose-compact', name: 'Rose Compact', icon: 'loader-bar', layout: 'compact', effect: 'hearts',
    accent: '#FB7185', accent2: '#F472B6', bg: '#1F0A12', card: '#33111E', text: '#FFF1F2', dim: '#D8A7B8',
    tagline: 'Small and sweet', status: 'Loading' },
  { id: 'arctic-steps', name: 'Arctic Steps', icon: 'check-square', layout: 'steps', effect: 'snow',
    accent: '#7DD3FC', accent2: '#E0F2FE', bg: '#071826', card: '#0E2A3F', text: '#F0F9FF', dim: '#A8C6D8',
    tagline: 'Step by cold step', status: 'Checking setup' },
  { id: 'magenta-wave', name: 'Magenta Wave', icon: 'radio', layout: 'wave', effect: 'plasma',
    accent: '#E879F9', accent2: '#818CF8', bg: '#1A0624', card: '#2B0E3D', text: '#FDF4FF', dim: '#C9A6D9',
    tagline: 'Riding the wave', status: 'Buffering interface' },
  { id: 'graphite-hero', name: 'Graphite Hero', icon: 'layers', layout: 'hero', effect: 'rings',
    accent: '#E2E8F0', accent2: '#94A3B8', bg: '#0C0F14', card: '#171D28', text: '#F8FAFC', dim: '#94A3B8',
    tagline: 'Quietly bold', status: 'Loading modules' },
  { id: 'mint-sidebar', name: 'Mint Sidebar', icon: 'layout-sidebar', layout: 'sidebar', effect: 'bubbles',
    accent: '#6EE7B7', accent2: '#2DD4BF', bg: '#05201A', card: '#0A332A', text: '#ECFDF5', dim: '#8FC7B4',
    tagline: 'Fresh navigation', status: 'Loading sections' },
  { id: 'amber-split', name: 'Amber Split', icon: 'layout', layout: 'split', effect: 'grid',
    accent: '#F59E0B', accent2: '#FACC15', bg: '#140D02', card: '#241A06', text: '#FFFBEB', dim: '#C4A97A',
    tagline: 'Warm on both sides', status: 'Loading panels' },
  { id: 'ice-orbit', name: 'Ice Orbit', icon: 'sparkles', layout: 'orbit', effect: 'snow',
    accent: '#BAE6FD', accent2: '#E0F2FE', bg: '#071826', card: '#0E2A3F', text: '#F0F9FF', dim: '#A8C6D8',
    tagline: 'Frozen in orbit', status: 'Loading modules' },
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
  const found = typeof ref === 'object' && ref ? ref : findLoaderStyle(ref);
  if (!project || !found) return null;
  const hex = (value, fallback) => (/^#[0-9a-f]{6}$/i.test(String(value || '')) ? String(value) : fallback);
  const style = {
    ...found,
    accent: hex(options.accent, found.accent),
    accent2: hex(options.accent2, found.accent2),
    bg: hex(options.bg, found.bg),
    card: hex(options.card, found.card),
    tagline: String(options.tagline || found.tagline),
    status: String(options.status || found.status),
  };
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
  const footer = () => {
    const bits = [];
    if (options.showVersion !== false && (options.versionText || options.version)) {
      bits.push(widget('text', `${prefix}_version`, 24, 448, 220, 16,
        String(options.versionText || options.version), { fontSize: 11, color: style.dim, align: 'left' }, 0.4));
    }
    if (options.footerText) {
      bits.push(widget('text', `${prefix}_footer`, 516, 448, 220, 16,
        String(options.footerText), { fontSize: 11, color: style.dim, align: 'right' }, 0.4));
    }
    return bits;
  };
  const actions = (y = 392) => (options.showActions === false ? [] : [
    widget('button', `${prefix}_cancel`, 250, y, 120, 32, String(options.cancelText || 'Cancel'),
      { variant: 'ghost', bg: style.card, textColor: style.text }, 0.3),
    widget('button', `${prefix}_retry`, 390, y, 120, 32, String(options.retryText || 'Retry'),
      { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, 0.35),
  ]);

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
  } else if (style.layout === 'split') {
    add(widget('panel', `${prefix}_side`, 0, 0, 300, 480, '', { rounding: 0, bg: style.card, border: style.accent, borderSize: 1 }),
      widget('spinner', `${prefix}_spinner`, 118, 110, 64, 64, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.05),
      widget('chip', `${prefix}_chip`, 100, 206, 100, 22, style.name, { bg: style.bg, color: style.accent }, 0.12),
      ...header(340, 110, 380, 'left'),
      ...progress(340, 230, 360),
      widget('button', `${prefix}_cancel`, 340, 300, 120, 32, String(options.cancelText || 'Cancel'),
        { variant: 'ghost', bg: style.card, textColor: style.text }, 0.3),
      widget('button', `${prefix}_retry`, 476, 300, 120, 32, String(options.retryText || 'Retry'),
        { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, 0.35));
    if (options.showActions === false) widgets.splice(widgets.length - 2, 2);
  } else if (style.layout === 'sidebar') {
    add(widget('panel', `${prefix}_rail`, 0, 0, 190, 480, '', { rounding: 0, bg: style.card, border: style.accent, borderSize: 1 }),
      widget('text', `${prefix}_rail_title`, 24, 36, 142, 26, title.toUpperCase(),
        { fontSize: 16, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'left' }, 0.05),
      widget('badge', `${prefix}_rail_badge`, 24, 76, 110, 22, 'LOADING', { bg: style.bg, color: style.accent }, 0.1),
      widget('timeline', `${prefix}_steps`, 24, 130, 142, 160,
        'Start|Load|Prepare|Ready', { orientation: 'vertical', progress: pct / 100, lineActive: style.accent, nodeActive: style.accent, colorActive: style.text }, 0.15),
      ...header(240, 90, 440, 'left'),
      ...progress(240, 220, 440),
      widget('button', `${prefix}_cancel`, 240, 300, 120, 32, String(options.cancelText || 'Cancel'),
        { variant: 'ghost', bg: style.card, textColor: style.text }, 0.3),
      widget('button', `${prefix}_retry`, 376, 300, 120, 32, String(options.retryText || 'Retry'),
        { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, 0.35));
    if (options.showActions === false) widgets.splice(widgets.length - 2, 2);
  } else if (style.layout === 'hero') {
    add(widget('badge', `${prefix}_kicker`, 330, 64, 100, 22, 'LOADING', { bg: style.card, color: style.accent }, 0.05),
      widget('text', `${prefix}_title`, 80, 104, 600, 52, title.toUpperCase(),
        { fontSize: 40, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'center' }, 0.08),
      widget('text', `${prefix}_tagline`, 180, 166, 400, 20, style.tagline,
        { fontSize: 14, color: style.dim, align: 'center' }, 0.12),
      widget('spinner', `${prefix}_spinner`, 356, 210, 48, 48, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.15),
      ...progress(180, 292, 400), ...actions(362));
  } else if (style.layout === 'compact') {
    add(widget('panel', `${prefix}_card`, 180, 150, 400, 180, '', { rounding: 24, bg: style.card, border: style.accent, borderSize: 1 }),
      widget('spinner', `${prefix}_spinner`, 216, 186, 40, 40, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.05),
      widget('text', `${prefix}_title`, 272, 186, 280, 26, title.toUpperCase(),
        { fontSize: 18, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'left' }, 0.08),
      widget('text', `${prefix}_tagline`, 272, 214, 280, 16, style.tagline,
        { fontSize: 11, color: style.dim, align: 'left' }, 0.1),
      ...progress(216, 262, 328));
  } else { // orbit (aurora / starfield)
    add(widget('panel', `${prefix}_card`, 190, 48, 380, 384, '', { rounding: 20, bg: style.card, border: style.accent, borderSize: 1 }),
      widget('spinner', `${prefix}_spinner`, 348, 82, 64, 64, '',
        { variant: 'ring', color: style.accent, color2: style.accent2 }, 0.05),
      ...header(230, 162, 300),
      ...progress(250, 252, 260),
      widget('chip', `${prefix}_chip`, 330, 316, 100, 22, style.name, { bg: style.bg, color: style.accent }, 0.28),
      ...actions(364));
  }

  add(...footer());
  const page = createPage(prefix, style.name);
  page.widgets = widgets;
  project.pages = [page];
  project.startPage = page.id;
  project.modified = Date.now();
  return project;
}

const HEX_RE = /^#[0-9a-f]{6}$/i;
const LAYOUTS = new Set(['orbit', 'terminal', 'wave', 'skeleton', 'steps', 'cinematic', 'pixel', 'liquid', 'blueprint', 'ring', 'split', 'sidebar', 'hero', 'compact']);

/** Validate a custom/imported loader style. Returns {ok, errors, style}. */
export function validateLoaderStyle(input) {
  const errors = [];
  const raw = input && typeof input === 'object' ? input : {};
  const id = String(raw.id || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  if (!id) errors.push('id is required');
  if (!LAYOUTS.has(raw.layout)) errors.push('layout must be one of: ' + [...LAYOUTS].join(', '));
  for (const key of ['accent', 'accent2', 'bg', 'card', 'text', 'dim']) {
    if (!HEX_RE.test(String(raw[key] || ''))) errors.push(key + ' must be a #RRGGBB colour');
  }
  if (errors.length) return { ok: false, errors, style: null };
  return {
    ok: true, errors,
    style: {
      id, name: String(raw.name || id), icon: String(raw.icon || 'sparkles'),
      layout: raw.layout, effect: String(raw.effect || 'none'),
      accent: raw.accent, accent2: raw.accent2, bg: raw.bg, card: raw.card,
      text: raw.text, dim: raw.dim,
      tagline: String(raw.tagline || 'Please wait'), status: String(raw.status || 'Loading'),
    },
  };
}

/** Export a style (with optional colour/text overrides) as shareable JSON. */
export function serializeLoaderStyle(ref, options = {}) {
  const found = typeof ref === 'object' && ref ? ref : findLoaderStyle(ref);
  if (!found) return null;
  const style = { ...found, ...options };
  const check = validateLoaderStyle(style);
  if (!check.ok) return null;
  return JSON.stringify({ kind: 'wicked-loader-style', version: 1, style: check.style }, null, 2);
}

/** Parse exported loader-style JSON. Returns a validated style or null. */
export function parseLoaderStyle(json) {
  try {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    const check = validateLoaderStyle(data?.style || data);
    return check.ok ? check.style : null;
  } catch { return null; }
}

/** Apply only a style's palette/effect to the current project (pages untouched). */
export function applyLoaderPalette(project, ref, options = {}) {
  const found = typeof ref === 'object' && ref ? ref : findLoaderStyle(ref);
  if (!project || !found) return null;
  const hex = (value, fallback) => (HEX_RE.test(String(value || '')) ? String(value) : fallback);
  const accent = hex(options.accent, found.accent);
  const accent2 = hex(options.accent2, found.accent2);
  project.style = { ...project.style, accent, accent2, text: found.text, textDim: found.dim, frame: found.card, border: accent };
  project.window = { ...project.window, bg: hex(options.bg, found.bg), bg2: found.card };
  project.background = { ...(project.background || {}), effect: found.effect, color: accent, color2: accent2 };
  project.modified = Date.now();
  return project;
}

/** Add a loader style as a new page, preserving the rest of the project. */
export function addLoaderStylePage(project, ref, options = {}) {
  const found = typeof ref === 'object' && ref ? ref : findLoaderStyle(ref);
  if (!project || !found) return null;
  const temp = createProject({ name: options.title || project.name || found.name, type: 'loader', language: project.language || 'cpp', backend: project.backend || 'dx11' });
  applyLoaderStyle(temp, found, options);
  const page = temp.pages[0];
  const ids = new Set((project.pages || []).map((p) => p.id));
  let pageId = page.id;
  let n = 2;
  while (ids.has(pageId)) pageId = page.id + '_' + (n++);
  page.id = pageId;
  project.pages = [...(project.pages || []), page];
  if (options.makeStart) project.startPage = pageId;
  project.modified = Date.now();
  return project;
}
