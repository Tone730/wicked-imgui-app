// trainerPresets.js — single-player trainer UI presets.
//
// SINGLE-PLAYER / OWN-GAME UI ONLY. These presets generate interface and
// config state (toggles, sliders, hotkey rows, profiles) for a trainer menu
// you wire to your own single-player game or mod. They contain no memory
// editing, injection, anti-cheat bypass or online-cheat functionality, and
// every preset page says so on screen.

import { createPage, createWidget } from './model.js';

export const TRAINER_DISCLAIMER = 'Single-player UI only — wire your own game logic. No online use.';

export const TRAINER_PRESETS = [
  { id: 'trainer-story', name: 'Story Mode Trainer', effect: 'aurora', accent: '#00E0B8', accent2: '#8B5CF6', bg: '#07141C', card: '#0D1B26', text: '#E6FFFA', dim: '#8FB8AD',
    toggles: ['God mode (story)', 'Infinite stamina', 'No fall damage', 'One-hit finishers'], sliders: [['Game speed', 100, '%'], ['Jump height', 100, '%'], ['XP multiplier', 1, 'x']] },
  { id: 'trainer-sandbox', name: 'Sandbox Trainer', effect: 'grid', accent: '#F59E0B', accent2: '#F97316', bg: '#171006', card: '#241708', text: '#FFF7E6', dim: '#C4A97A',
    toggles: ['Free camera', 'Freeze time of day', 'Unlimited building', 'Spawn menu'], sliders: [['Gravity', 100, '%'], ['Time scale', 100, '%'], ['Build radius', 10, 'm']] },
  { id: 'trainer-photo', name: 'Photo Mode Trainer', effect: 'waves', accent: '#38BDF8', accent2: '#818CF8', bg: '#07101F', card: '#0C1830', text: '#E0F2FE', dim: '#93A8C4',
    toggles: ['Hide HUD', 'Freeze world', 'Free camera', 'Depth of field'], sliders: [['Field of view', 70, '°'], ['Exposure', 100, '%'], ['Camera speed', 50, '%']] },
  { id: 'trainer-accessibility', name: 'Accessibility Trainer', effect: 'none', accent: '#E5E7EB', accent2: '#9CA3AF', bg: '#0A0A0A', card: '#171717', text: '#FAFAFA', dim: '#A3A3A3',
    toggles: ['Large subtitles', 'High contrast', 'Auto-aim assist (story)', 'Hold instead of mash'], sliders: [['Subtitle size', 100, '%'], ['Camera shake', 50, '%'], ['Difficulty', 50, '%']] },
  { id: 'trainer-practice', name: 'Practice Trainer', effect: 'sparks', accent: '#FACC15', accent2: '#B45309', bg: '#171006', card: '#261A08', text: '#FFFBEB', dim: '#C9B083',
    toggles: ['Save-state slots', 'Slow motion', 'Show hitboxes (own game)', 'Reset on fail'], sliders: [['Slow-mo speed', 50, '%'], ['Practice timer', 0, 's'], ['Retry delay', 1, 's']] },
  { id: 'trainer-retro', name: 'Retro Trainer', effect: 'scanlines', accent: '#22C55E', accent2: '#A3E635', bg: '#050807', card: '#0A120C', text: '#DCFCE7', dim: '#86A98F',
    toggles: ['Infinite lives', 'Level select', 'CRT filter', 'Rewind'], sliders: [['Emulation speed', 100, '%'], ['Scanline strength', 50, '%'], ['Volume', 80, '%']] },
  { id: 'trainer-cozy', name: 'Cozy Trainer', effect: 'fireflies', accent: '#4ADE80', accent2: '#A7F3D0', bg: '#06130C', card: '#0C2116', text: '#ECFDF5', dim: '#9DBFA9',
    toggles: ['Unlimited energy', 'Freeze season', 'Instant growth', 'Friendly critters'], sliders: [['Day length', 100, '%'], ['Rain chance', 30, '%'], ['Walk speed', 100, '%']] },
  { id: 'trainer-modmenu', name: 'Own-Game Mod Menu', effect: 'plasma', accent: '#E879F9', accent2: '#818CF8', bg: '#1A0624', card: '#2B0E3D', text: '#FDF4FF', dim: '#C9A6D9',
    toggles: ['Debug overlay', 'Spawn props', 'Teleport markers', 'Weather control'], sliders: [['Fly speed', 100, '%'], ['Spawn count', 5, ''], ['World time', 12, ':00']] },
  { id: 'trainer-racing', name: 'Racing Trainer', effect: 'sparks', accent: '#F43F5E', accent2: '#FB923C', bg: '#1A050B', card: '#2B0A14', text: '#FFF1F2', dim: '#D8A7B3',
    toggles: ['No damage (story)', 'Infinite nitro', 'Ghost mode', 'Free roam camera'], sliders: [['Top speed', 100, '%'], ['Grip', 100, '%'], ['Traffic density', 50, '%']] },
  { id: 'trainer-survival', name: 'Survival Trainer', effect: 'fireflies', accent: '#4ADE80', accent2: '#A7F3D0', bg: '#06130C', card: '#0C2116', text: '#ECFDF5', dim: '#9DBFA9',
    toggles: ['No hunger', 'No thirst', 'Instant craft', 'Friendly wildlife'], sliders: [['Day length', 100, '%'], ['Loot multiplier', 1, 'x'], ['Temperature', 50, '%']] },
  { id: 'trainer-platformer', name: 'Platformer Trainer', effect: 'confetti', accent: '#EC4899', accent2: '#FACC15', bg: '#1F0A1A', card: '#30102A', text: '#FFF1F7', dim: '#D8A7C3',
    toggles: ['Double jump', 'Infinite lives', 'Slow fall', 'Level select'], sliders: [['Jump height', 100, '%'], ['Move speed', 100, '%'], ['Coyote time', 50, '%']] },
  { id: 'trainer-city', name: 'City Builder Trainer', effect: 'grid', accent: '#38BDF8', accent2: '#818CF8', bg: '#07101F', card: '#0C1830', text: '#E0F2FE', dim: '#93A8C4',
    toggles: ['Unlimited money (sandbox)', 'Instant build', 'No disasters', 'Free camera'], sliders: [['Game speed', 100, '%'], ['Population cap', 100, '%'], ['Tax rate', 10, '%']] },
];
export const TRAINER_PRESET_IDS = TRAINER_PRESETS.map((t) => t.id);

export function trainerPresetInfo() {
  return TRAINER_PRESETS.map(({ id, name, toggles, sliders }) => ({ id, name, toggles: toggles.length, sliders: sliders.length, singlePlayerOnly: true }));
}
export function findTrainerPreset(ref) {
  const key = String(ref || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (!key) return null;
  return TRAINER_PRESETS.find((t) => t.id === key || t.name.toLowerCase().replace(/\s+/g, '-') === key)
    || TRAINER_PRESETS.find((t) => t.id.includes(key)) || null;
}

function W(type, id, x, y, w, h, text, props = {}, actions = []) {
  const item = createWidget(type, id, x, y, { w, h, text, props });
  item.actions = actions;
  item.anim = { type: 'fade', delay: 0.05, duration: 0.4 };
  return item;
}
const goto = (page) => [{ type: 'goto', page }];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 28);

/**
 * Apply a single-player trainer preset: Trainer / Hotkeys / Profiles pages
 * with goto nav. Widgets hold UI/config state only.
 */
export function applyTrainerPreset(project, ref, options = {}) {
  const preset = typeof ref === 'object' && ref ? ref : findTrainerPreset(ref);
  if (!project || !preset) return null;
  const title = String(options.title || project.name || preset.name);
  const p = preset.id.replace(/-/g, '_');
  project.type = 'loader';
  project.window = { ...project.window, width: 760, height: 480, title, bg: preset.bg, bg2: preset.card };
  project.titlebar = { ...project.titlebar, title };
  project.background = { ...(project.background || {}), effect: preset.effect, count: 36, speed: 0.6, opacity: preset.effect === 'none' ? 0 : 0.28, size: 1.4, color: preset.accent, color2: preset.accent2 };
  project.style = { ...project.style, accent: preset.accent, accent2: preset.accent2, text: preset.text, textDim: preset.dim, frame: preset.card, border: preset.accent };

  const nav = (pageId) => ['trainer', 'hotkeys', 'profiles'].map((dest, i) =>
    W('button', 'nav_' + pageId + '_' + dest, 24 + i * 158, 436, 150, 30,
      dest[0].toUpperCase() + dest.slice(1),
      { variant: dest === pageId ? 'gradient' : 'ghost', bg: preset.card, textColor: preset.text }, goto(dest)));
  const head = (pageId) => [
    W('text', p + '_' + pageId + '_title', 40, 28, 500, 32, title.toUpperCase(),
      { fontSize: 24, bold: true, gradient: true, gradientFrom: preset.accent, gradientTo: preset.accent2, align: 'left' }),
    W('badge', p + '_' + pageId + '_badge', 560, 32, 160, 22, 'SINGLE-PLAYER', { bg: preset.card, color: preset.accent }),
    W('text', p + '_' + pageId + '_note', 40, 66, 680, 16, TRAINER_DISCLAIMER,
      { fontSize: 11, color: preset.dim, align: 'left' }),
  ];

  const trainer = createPage('trainer', 'Trainer');
  trainer.widgets = [...head('trainer'),
    W('panel', p + '_panel_toggles', 40, 96, 330, 320, '', { rounding: 14, bg: preset.card, border: preset.accent, borderSize: 1 }),
    W('text', p + '_lbl_toggles', 64, 112, 280, 20, 'Options', { fontSize: 14, bold: true, color: preset.text, align: 'left' }),
    ...preset.toggles.map((label, i) =>
      W('toggle', p + '_tgl_' + slug(label), 64, 148 + i * 52, 282, 34, label, { checked: false, accent: preset.accent })),
    W('panel', p + '_panel_sliders', 390, 96, 330, 320, '', { rounding: 14, bg: preset.card, border: preset.accent, borderSize: 1 }),
    W('text', p + '_lbl_sliders', 414, 112, 280, 20, 'Values', { fontSize: 14, bold: true, color: preset.text, align: 'left' }),
    ...preset.sliders.map(([label, value, suffix], i) =>
      W('slider', p + '_sld_' + slug(label), 414, 148 + i * 72, 282, 44, label,
        { min: 0, max: Math.max(100, value * 2), value, suffix, accent: preset.accent })),
    ...nav('trainer')];

  const hotkeys = createPage('hotkeys', 'Hotkeys');
  const rows = [...preset.toggles.slice(0, 3), 'Open / close menu', 'Save profile'];
  hotkeys.widgets = [...head('hotkeys'),
    ...rows.map((label, i) =>
      W('hotkey', p + '_key_' + slug(label), 120, 110 + i * 58, 520, 40, label,
        { key: ['F1', 'F2', 'F3', 'Insert', 'F5'][i] || 'None', accent: preset.accent })),
    ...nav('hotkeys')];

  const profiles = createPage('profiles', 'Profiles');
  const names = (Array.isArray(options.profiles) && options.profiles.length
    ? options.profiles : ['Default', 'Relaxed', 'Challenge']).slice(0, 3);
  profiles.widgets = [...head('profiles'),
    ...names.map((name, i) => {
      const x = 60 + i * 226;
      return [
        W('panel', p + '_profile_' + slug(name), x, 120, 206, 190, '', { rounding: 14, bg: preset.card, border: preset.accent, borderSize: 1 }),
        W('text', p + '_profile_name_' + slug(name), x + 16, 140, 174, 26, String(name),
          { fontSize: 17, bold: true, color: preset.text, align: 'center' }),
        W('button', p + '_profile_load_' + slug(name), x + 16, 220, 174, 36, 'Load profile',
          { variant: 'gradient', bg: preset.accent, bg2: preset.accent2, bold: true },
          [{ type: 'toast', text: 'Profile "' + name + '" selected (UI state only)', kind: 'success' }, { type: 'goto', page: 'trainer' }]),
        W('button', p + '_profile_save_' + slug(name), x + 16, 262, 174, 32, 'Save current',
          { variant: 'ghost', bg: preset.bg, textColor: preset.text },
          [{ type: 'toast', text: 'Profile "' + name + '" saved (UI state only)', kind: 'info' }]),
      ];
    }).flat(),
    ...nav('profiles')];

  project.pages = [trainer, hotkeys, profiles];
  project.startPage = 'trainer';
  project.modified = Date.now();
  return project;
}
