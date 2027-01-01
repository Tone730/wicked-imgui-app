// capabilities.js — what Wicked-Builder can do, in one honest report.
// Ideas inspired by other ImGui makers (Kavro-style feature lists); no code,
// assets or branding copied. Everything here is UI building only: export
// produces interface code, never game/cheat functionality.
import { WIDGET_TYPES, EFFECTS, LANGUAGES, CPP_BACKENDS, createProject, createWidget } from './model.js';
import { LOADER_STYLES } from './loaderStyles.js';
import { LOGIN_STYLES, FLOW_KINDS, auditRedirects } from './loginFlows.js';
import { TRAINER_PRESETS } from './trainerPresets.js';
import { LICENSING_PAGES } from './licensing.js';
import { KEYLESS_APIS, PLUGIN_PERMISSIONS } from './plugins.js';

export const SHORTCUTS = [
  { keys: 'F6', action: 'Test the window inside Wicked-Builder' },
  { keys: 'F5', action: 'Build & run the exported app' },
  { keys: 'Ctrl+B', action: 'Build only' },
  { keys: 'Ctrl+S', action: 'Save project' },
];

// Actions that reach outside the UI. Export still works, but the readiness
// check names them so "UI only" exports are a deliberate choice.
export const NON_UI_ACTIONS = ['run', 'webhook', 'discord', 'custom', 'login', 'keyLogin', 'open_url'];

export function capabilityReport() {
  return {
    languages: Object.entries(LANGUAGES).map(([id, v]) => ({ id, label: v.label || id })),
    backends: Object.entries(CPP_BACKENDS).map(([id, v]) => ({ id, label: v.label || id, short: v.short || id })),
    widgets: [...WIDGET_TYPES],
    widgetCount: WIDGET_TYPES.length,
    backgrounds: EFFECTS.filter((e) => e !== 'none'),
    backgroundCount: EFFECTS.filter((e) => e !== 'none').length,
    loaderStyles: LOADER_STYLES.map((s) => s.id),
    loaderStyleCount: LOADER_STYLES.length,
    loginStyles: LOGIN_STYLES.map((s) => s.id),
    loginStyleCount: LOGIN_STYLES.length,
    loginFlows: [...FLOW_KINDS],
    trainerPresets: TRAINER_PRESETS.map((t) => t.id),
    trainerPresetCount: TRAINER_PRESETS.length,
    trainerSinglePlayerOnly: true,
    licensingPages: LICENSING_PAGES.map((entry) => entry.id),
    plugins: { declarativeOnly: true, installDisabledByDefault: true, permissions: [...PLUGIN_PERMISSIONS] },
    keylessApis: KEYLESS_APIS.map((a) => a.id),
    customWidgets: true,
    aiFromDrawing: true,
    communityBundles: true,
    shortcuts: SHORTCUTS,
    exportUiOnly: true,
  };
}

export function capabilitySummary() {
  const r = capabilityReport();
  return [
    'Languages: ' + r.languages.map((l) => l.label).join(', ') + '.',
    'C++ backends: ' + r.backends.map((b) => b.label).join(', ') + '.',
    r.widgetCount + ' widgets (incl. custom code widgets), ' + r.backgroundCount + ' animated backgrounds, ' + r.loaderStyleCount + ' loader styles, ' + r.loginStyleCount + ' login styles + multi-page flows, ' + r.trainerPresetCount + ' single-player trainer presets, redeem/HWID licensing pages, declarative plugins and keyless APIs.',
    'AI from a drawing/sketch description, community project bundles (share/import), F6 test, F5 build & run.',
    'Export is UI code only.',
  ].join(' ');
}

/** Pre-export readiness: known language/backend/widgets, UI-only action audit. */
export function exportReadiness(project) {
  const errors = [];
  const warnings = [];
  const language = String(project?.language || 'cpp');
  if (!LANGUAGES[language]) errors.push('Unknown export language "' + language + '". Use cpp, csharp or rust.');
  const backend = project?.cppBackend || project?.backend || 'dx11';
  if (language === 'cpp' && !CPP_BACKENDS[backend]) {
    errors.push('Unknown C++ backend "' + backend + '". Use dx9, dx11, dx12, opengl3 or vulkan.');
  }
  let widgets = 0;
  const nonUi = new Set();
  for (const page of project?.pages || []) {
    for (const w of page.widgets || []) {
      widgets++;
      if (!WIDGET_TYPES.includes(w.type)) errors.push('Unknown widget type "' + w.type + '" (' + (w.id || '?') + ').');
      for (const a of w.actions || []) {
        if (NON_UI_ACTIONS.includes(a?.type)) nonUi.add(a.type);
      }
    }
  }
  if (!widgets) warnings.push('Project has no widgets yet.');
  const redirects = auditRedirects(project);
  for (const problem of redirects.problems) {
    if (problem.kind === 'unsafe_url') errors.push(problem.message);
    else warnings.push(problem.message);
  }
  if (nonUi.size) {
    warnings.push('Not UI-only: actions reach outside the interface (' + [...nonUi].join(', ') + '). Remove them for a pure UI export.');
  }
  return {
    ok: errors.length === 0,
    uiOnly: nonUi.size === 0,
    language, backend: language === 'cpp' ? backend : null,
    widgets, errors, warnings,
  };
}

const DRAWING_TYPES = {
  button: 'button', checkbox: 'checkbox', check: 'checkbox', switch: 'switch', toggle: 'switch',
  slider: 'slider', input: 'input', text: 'text', label: 'text', heading: 'header', header: 'header',
  combo: 'combo', dropdown: 'combo', progress: 'progress', bar: 'progress', image: 'image',
  panel: 'panel', separator: 'separator', divider: 'separator', list: 'list', tabs: 'tabs',
  color: 'colorpicker', colour: 'colorpicker', hotkey: 'hotkey', keybind: 'hotkey',
  radio: 'radio', spinner: 'spinner', badge: 'badge', rating: 'rating', stepper: 'stepper',
};

/**
 * AI-from-drawing, offline: turn a sketch description into a project.
 * One control per line, e.g. "heading: Settings", "slider: Volume",
 * "checkbox: Enabled", "button: Start". Unknown lines become text labels.
 */
export function drawingProject(description, options = {}) {
  const lines = String(description || '').split(/\r?\n|;/).map((l) => l.trim()).filter(Boolean).slice(0, 40);
  const project = createProject({ name: String(options.name || 'From drawing').slice(0, 60), type: 'window' });
  project.window.width = 640;
  project.window.height = Math.max(360, 120 + lines.length * 52);
  const page = project.pages[0];
  page.widgets = lines.map((line, i) => {
    const m = line.match(/^([a-zA-Z ]+?)\s*[:\-]\s*(.+)$/);
    const kind = m ? DRAWING_TYPES[m[1].trim().toLowerCase()] : null;
    const type = kind || 'text';
    const text = (m && kind ? m[2] : line).slice(0, 80);
    const w = createWidget(type, 'draw_' + (i + 1));
    w.text = text;
    w.x = 40; w.y = 84 + i * 52;
    w.w = type === 'separator' ? 560 : 320;
    w.h = type === 'header' ? 34 : 38;
    return w;
  });
  return { project, controls: page.widgets.length };
}
