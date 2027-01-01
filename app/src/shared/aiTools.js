// aiTools.js — local, deterministic tool layer for the in-app AI assistant.
//
// Design rules (see AI_CONTRACT.md):
//   - Tools run on the project object only. No network, no shell, no eval.
//   - Every tool returns a structured result; the renderer decides how to show it.
//   - Tools that change the project return a full `project` for the existing
//     Apply / Discard / Undo review flow in editor/ai.js.
//   - Adapter code lives here, not in the minified ai.cjs provider.

import { checkProject } from './projectDoctor.js';
import { bulkPatch, bulkOffset, groupWidgets, ungroupWidgets, snapWidgets, tidyPage, findOverlaps } from './editorTools.js';
import { LOGIN_STYLES, loginStyleInfo, findLoginStyle, applyLoginStyle, buildLoginFlow, addRedirectButton, auditRedirects, wireNavBar, validateSafeUrl, FLOW_KINDS } from './loginFlows.js';
import { TRAINER_PRESETS, trainerPresetInfo, findTrainerPreset, applyTrainerPreset } from './trainerPresets.js';
import { buildLicensingFlow, validateKeyFormat, maskKey, licensingEnvTemplate, licensingClientScaffold, licensingAuditEntry } from './licensing.js';
import { installPlugin, setPluginEnabled, removePlugin, pluginContributions, parsePlugin, keylessApiInfo, keylessUrl } from './plugins.js';
import { UI_KIT_IDS, listKits, buildKitProject } from './uikit.js';
import { buildPremade, premadeInfo } from './premade.js';
import { buildFromTemplate, TEMPLATES } from './templates.js';
import { capabilityReport, capabilitySummary, exportReadiness, drawingProject } from './capabilities.js';
import { serializeProjectBundle, parseProjectBundle, bundleFileName } from './projectBundle.js';
import { BUTTON_STYLES, BUTTON_PACKS, buttonStyleInfo, buttonPackInfo, findButtonStyle, findButtonPack, applyButtonStyle, addButtonPack, auditButtons, fixButtons, serializeButtonStyle, parseButtonStyle } from './buttonLab.js';
import { VFX_PRESETS, ANIM_PRESETS, THEME_PACKS, WIDGET_PACKS, vfxPresetInfo, animPresetInfo, themePackInfo, widgetPackInfo, findVfxPreset, findAnimPreset, findThemePack, findWidgetPack, applyVfxPreset, applyAnimPreset, applyThemePack, addWidgetPack, auditMotion, fixMotion, serializeVfxPreset, parseVfxPreset } from './vfxLab.js';
import { LOADER_STYLES, loaderStyleInfo, findLoaderStyle, pickLoaderStyle, applyLoaderStyle, applyLoaderPalette, addLoaderStylePage, serializeLoaderStyle, parseLoaderStyle } from './loaderStyles.js';
import {
  ID_RE, LANGUAGES, WIDGETS, ACTIONS, PRESETS, EFFECTS, FONTS, THEME_KEYS,
  createWidget, createRaw, createPage, nextWidgetId, nextPageId, sanitizeId,
  applyPreset, defaultAction, clone,
} from './model.js';
import { STYLE_PRESETS, applyStylePreset } from './stylePresets.js';
import { MENU_TYPES, createMenu, applyMenuToProject } from './menus.js';
import { luminance } from './colors.js';

export const AI_TOOLS_VERSION = 12;

const SEVERITY_RANK = { error: 0, warning: 1, info: 2 };
const SAFE_PATCH_KEYS = new Set(['x', 'y', 'w', 'h', 'opacity', 'locked', 'hidden', 'text']);
const ALIGNMENTS = new Set(['left', 'right', 'center', 'top', 'bottom', 'middle']);

/** The public catalog. Descriptions are injected into Ask-mode prompts. */
export const AI_TOOLS = [
  {
    name: 'doctor',
    description: 'Audit the current menu for duplicate IDs, bad actions, clipped widgets, contrast and theme problems. Read-only.',
    args: [{ name: 'severity', type: 'error|warning|info', required: false, description: 'Only report findings at least this serious.' }],
  },
  {
    name: 'validate',
    description: 'Check the project schema: pages, widget IDs, geometry, start page and language/backend. Read-only.',
    args: [],
  },
  {
    name: 'bulkEdit',
    description: 'Change many widgets at once. Ops: align, distribute, offset, set, lock, hide, rename, group, ungroup, fixGeometry, snap (grid), tidy (snap+clamp+de-overlap), overlaps (read-only report).',
    args: [
      { name: 'op', type: 'string', required: true, description: 'One of align, distribute, offset, set, lock, hide, rename, group, ungroup, fixGeometry, snap, tidy, overlaps.' },
      { name: 'value', type: 'string', required: false, description: 'Alignment side, visibility flag, group label or group id.' },
      { name: 'selector', type: 'object', required: false, description: '{page,type,id,ids,text} — limits which widgets change.' },
      { name: 'dx', type: 'number', required: false, description: 'Horizontal offset.' },
      { name: 'dy', type: 'number', required: false, description: 'Vertical offset.' },
      { name: 'from', type: 'string', required: false, description: 'Text to replace for the rename op.' },
      { name: 'to', type: 'string', required: false, description: 'Replacement text for the rename op.' },
      { name: 'patch', type: 'object', required: false, description: 'Whitelisted keys for the set op: x, y, w, h, opacity, locked, hidden, text.' },
    ],
  },
  {
    name: 'applyKit',
    description: 'Replace the project with a bundled UI kit, premade template or window/loader template. Creates a reviewable project.',
    args: [
      { name: 'kind', type: 'kit|premade|template', required: true, description: 'Which catalog to use.' },
      { name: 'id', type: 'string', required: true, description: 'Kit, premade or template id.' },
      { name: 'name', type: 'string', required: false, description: 'Name for the new project.' },
    ],
  },
  {
    name: 'addWidget',
    description: 'Add one or more widgets with safe generated IDs and collision-free placement. Supports type, text, page, x, y, w, h, props, style preset, count and layout.',
    args: [
      { name: 'type', type: 'string', required: true, description: 'Widget type, e.g. button, slider, toggle, text, panel.' },
      { name: 'text', type: 'string', required: false, description: 'Visible label.' },
      { name: 'page', type: 'string', required: false, description: 'Page id or name; defaults to the first page.' },
      { name: 'x', type: 'number', required: false, description: 'X position; auto-placed when omitted.' },
      { name: 'y', type: 'number', required: false, description: 'Y position; auto-placed when omitted.' },
      { name: 'w', type: 'number', required: false, description: 'Width in pixels.' },
      { name: 'h', type: 'number', required: false, description: 'Height in pixels.' },
      { name: 'props', type: 'object', required: false, description: 'Only keys valid for this widget type are kept.' },
      { name: 'style', type: 'string', required: false, description: 'Style preset id for this widget type.' },
      { name: 'count', type: 'number', required: false, description: 'How many widgets to add (1-20).' },
      { name: 'layout', type: 'grid|row|column', required: false, description: 'Auto-layout for multiple widgets.' },
    ],
  },
  {
    name: 'page',
    description: 'Add, rename, remove, reorder or select pages. A new page can be seeded with widgets in one call.',
    args: [
      { name: 'op', type: 'add|rename|remove|reorder|select', required: true, description: 'Page operation.' },
      { name: 'name', type: 'string', required: false, description: 'Page name for add/rename.' },
      { name: 'page', type: 'string', required: false, description: 'Target page id or name.' },
      { name: 'to', type: 'string', required: false, description: 'New name for rename.' },
      { name: 'index', type: 'number', required: false, description: 'Target position for reorder.' },
      { name: 'widgets', type: 'array', required: false, description: 'Widget specs used to seed a new page.' },
    ],
  },
  {
    name: 'theme',
    description: 'Apply a bundled theme preset, override theme colors, rounding, font, font size or the background effect. Creates a reviewable project.',
    args: [
      { name: 'preset', type: 'string', required: false, description: 'Preset id from the 48 bundled themes.' },
      { name: 'color', type: 'object', required: false, description: 'Theme color keys, e.g. {"accent":"#ff00aa"}.' },
      { name: 'effect', type: 'string', required: false, description: 'Background effect id.' },
      { name: 'font', type: 'string', required: false, description: 'Font id.' },
      { name: 'fontSize', type: 'number', required: false, description: 'Base font size.' },
      { name: 'rounding', type: 'number', required: false, description: 'Corner rounding in pixels.' },
    ],
  },
  {
    name: 'action',
    description: 'Add, update or remove a widget action (toast, goto, webhook, discord, open_url, close, minimize and more).',
    args: [
      { name: 'op', type: 'add|update|remove', required: false, description: 'Action operation; defaults to add.' },
      { name: 'widget', type: 'string', required: true, description: 'Widget id or label.' },
      { name: 'page', type: 'string', required: false, description: 'Limit the widget search to a page.' },
      { name: 'type', type: 'string', required: false, description: 'Action type for add.' },
      { name: 'fields', type: 'object', required: false, description: 'Action fields; only keys valid for the type are kept.' },
      { name: 'index', type: 'number', required: false, description: 'Which action to update or remove.' },
    ],
  },
  {
    name: 'code',
    description: 'Read, write, clear or create custom/raw widget code. Strips Markdown fences and keeps @widget/@page markers. Never executes code.',
    args: [
      { name: 'op', type: 'read|write|clear|create', required: false, description: 'Code operation; defaults to read.' },
      { name: 'widget', type: 'string', required: false, description: 'Target widget id or label.' },
      { name: 'page', type: 'string', required: false, description: 'Target page id or name.' },
      { name: 'code', type: 'string', required: false, description: 'Source code for write/create.' },
      { name: 'type', type: 'custom|raw', required: false, description: 'Widget type for create.' },
    ],
  },
  {
    name: 'menu',
    description: 'Apply a reusable interface preset — GUI, DUI, IMGUI, NUI or UI — to the project. Includes glass/web NUI, trainer, dashboard, sidebar, HUD, combat, minimal, radial, overlay, inventory, loadout and quest layouts. Returns a reviewable project.',
    args: [
      { name: 'type', type: 'nui|trainer|dashboard|sidebar|tabbed|hud|settings|combat|minimal|radial|overlay|inventory|loadout|quest', required: false, description: 'Preset id; defaults to nui.' },
      { name: 'name', type: 'string', required: false, description: 'Saved menu name.' },
      { name: 'title', type: 'string', required: false, description: 'On-screen title.' },
      { name: 'key', type: 'string', required: false, description: 'Toggle key; defaults to Insert.' },
    ],
  },
  {
    name: 'widget',
    description: 'Duplicate, remove, move or resize an existing widget. Duplicate returns a new id offset from the original; remove also cleans up child and action references.',
    args: [
      { name: 'op', type: 'duplicate|remove|move|resize', required: true, description: 'Widget operation.' },
      { name: 'widget', type: 'string', required: true, description: 'Widget id or label.' },
      { name: 'page', type: 'string', required: false, description: 'Limit lookup to a page id or name.' },
      { name: 'x', type: 'number', required: false, description: 'Absolute x for move, or dx for duplicate offset.' },
      { name: 'y', type: 'number', required: false, description: 'Absolute y for move, or dy for duplicate offset.' },
      { name: 'w', type: 'number', required: false, description: 'Width for resize.' },
      { name: 'h', type: 'number', required: false, description: 'Height for resize.' },
    ],
  },
  {
    name: 'usage',
    description: 'Explain how to read a widget value from generated C++, C# and Rust code (GetBool / GetFloat / GetText). Read-only.',
    args: [
      { name: 'widget', type: 'string', required: false, description: 'Widget id or label; omit to explain every interactive widget.' },
    ],
  },
  {
    name: 'snippet',
    description: 'Generate a short read/react/set example for a widget in C++, C#, Rust, JavaScript/TypeScript, Python or Go. Read-only; non-export languages use a generic illustrative adapter.',
    args: [
      { name: 'op', type: 'read|react|set', required: false, description: 'Snippet kind; defaults to read.' },
      { name: 'widget', type: 'string', required: false, description: 'Widget id or label.' },
      { name: 'language', type: 'cpp|csharp|rust|javascript|typescript|python|go', required: false, description: 'Target language; defaults to cpp.' },
      { name: 'target', type: 'string', required: false, description: 'Widget id for set snippets.' },
      { name: 'value', type: 'string', required: false, description: 'Value for set snippets.' },
    ],
  },
  {
    name: 'loaderStyle',
    description: 'List or apply a visual loading-screen style (32 styles incl. Aurora Orbit, Terminal Boot, Neon Tunnel, Violet Split, Solar Hero, Compact Pill). UI templates only. Ops: list (read-only), apply (reviewable loader project), surprise, palette (colours only, pages untouched), addPage (new page, project preserved), export (style JSON), import (apply exported JSON). Options: title, percent, tagline, status, accent, accent2, bg, showActions.',
    args: [
      { name: 'op', type: 'list|apply|surprise|palette|addPage|export|import', required: false, description: 'Defaults to apply when a style is named, otherwise list.' },
      { name: 'style', type: 'string', required: false, description: 'Style id or name, e.g. aurora-orbit or Aurora Orbit.' },
      { name: 'title', type: 'string', required: false, description: 'Loader title; defaults to the project name.' },
      { name: 'percent', type: 'number', required: false, description: 'Progress shown on the loader, 0-100. Defaults to 68.' },
      { name: 'tagline', type: 'string', required: false, description: 'Custom tagline text.' },
      { name: 'status', type: 'string', required: false, description: 'Custom status text.' },
      { name: 'accent', type: 'string', required: false, description: 'Accent colour #RRGGBB.' },
      { name: 'accent2', type: 'string', required: false, description: 'Second accent colour #RRGGBB.' },
      { name: 'bg', type: 'string', required: false, description: 'Background colour #RRGGBB.' },
      { name: 'showActions', type: 'boolean', required: false, description: 'Show Cancel/Retry buttons. Defaults to true.' },
      { name: 'json', type: 'string', required: false, description: 'Exported loader-style JSON for op=import.' },
      { name: 'versionText', type: 'string', required: false, description: 'Version label shown bottom-left, e.g. v2.13.0.' },
      { name: 'footerText', type: 'string', required: false, description: 'Footer text shown bottom-right.' },
      { name: 'cancelText', type: 'string', required: false, description: 'Cancel button label.' },
      { name: 'retryText', type: 'string', required: false, description: 'Retry button label.' },
    ],
  },
  {
    name: 'capabilities',
    description: 'What Wicked-Builder can do and share: languages (C++/C#/Rust), C++ backends (DX9/DX11/DX12/OpenGL/Vulkan), widget/background/loader counts, F6 test + F5 build shortcuts. Ops: report (read-only), exportCheck (UI-only export readiness), share (community bundle JSON), importBundle (reviewable project from bundle JSON), drawing (build UI from a sketch description, one control per line like "slider: Volume").',
    args: [
      { name: 'op', type: 'report|exportCheck|share|importBundle|drawing', required: false, description: 'Defaults to report.' },
      { name: 'json', type: 'string', required: false, description: 'Bundle JSON for op=importBundle.' },
      { name: 'description', type: 'string', required: false, description: 'Sketch description for op=drawing, one control per line.' },
      { name: 'name', type: 'string', required: false, description: 'Project name for op=drawing.' },
    ],
  },
  {
    name: 'loginFlow',
    description: 'Login-loader styles (10) and multi-page flows: login → product selection → launch/progress → home, welcome/key variants, redirect link buttons (forgot/register/help as page or validated https). UI templates only — sign-in navigates pages, credentials are never stored or sent. Ops: list, apply, addPage, flow.',
    args: [
      { name: 'op', type: 'list|apply|addPage|flow', required: false, description: 'Defaults to apply when a style is named, otherwise list.' },
      { name: 'style', type: 'string', required: false, description: 'Login style id, e.g. login-aurora.' },
      { name: 'kind', type: 'string', required: false, description: 'Flow kind for op=flow: login-products-launch, login-launch, welcome-login-home, key-products-launch.' },
      { name: 'title', type: 'string', required: false, description: 'App title.' },
      { name: 'products', type: 'array', required: false, description: 'Product/plan names for the selection page (max 6).' },
      { name: 'helpUrl', type: 'string', required: false, description: 'Validated https help link.' },
      { name: 'forgotUrl', type: 'string', required: false, description: 'Validated https forgot-password link.' },
      { name: 'registerUrl', type: 'string', required: false, description: 'Validated https register link.' },
    ],
  },
  {
    name: 'redirect',
    description: 'Redirect/navigation buttons between pages (goto) and safe external links (https only, no embedded credentials). Ops: audit (dangling gotos, unsafe URLs, unreachable pages), add (button to a page or https URL), nav (nav row on every page), validateUrl.',
    args: [
      { name: 'op', type: 'audit|add|nav|validateUrl', required: false, description: 'Defaults to audit.' },
      { name: 'label', type: 'string', required: false, description: 'Button label for op=add.' },
      { name: 'page', type: 'string', required: false, description: 'Page to put the button on.' },
      { name: 'to', type: 'string', required: false, description: 'Destination page id/name.' },
      { name: 'url', type: 'string', required: false, description: 'External https URL destination.' },
    ],
  },
  {
    name: 'trainerPreset',
    description: 'Single-player trainer UI presets (8: story, sandbox, photo, accessibility, practice, retro, cozy, own-game mod menu) with Trainer/Hotkeys/Profiles pages. UI/config state only — no memory editing, injection, anti-cheat bypass or online use. Ops: list, apply.',
    args: [
      { name: 'op', type: 'list|apply', required: false, description: 'Defaults to apply when a preset is named, otherwise list.' },
      { name: 'preset', type: 'string', required: false, description: 'Preset id, e.g. trainer-story.' },
      { name: 'title', type: 'string', required: false, description: 'Menu title.' },
      { name: 'profiles', type: 'array', required: false, description: 'Profile names (max 3).' },
    ],
  },
  {
    name: 'licensing',
    description: 'Redeem-key / key-status / HWID device / license-admin pages for your own software licensing, plus masked key/HWID helpers, .env template (names only) and client scaffold. Seller/API keys stay in host .env, never bundled or in chat; HWID shown masked, stored hashed server-side, resets audited. Ops: flow, env, scaffold, checkKey, auditEntry.',
    args: [
      { name: 'op', type: 'flow|env|scaffold|checkKey|auditEntry', required: false, description: 'Defaults to flow.' },
      { name: 'title', type: 'string', required: false, description: 'App title.' },
      { name: 'plan', type: 'string', required: false, description: 'Plan name shown on key status.' },
      { name: 'deviceLimit', type: 'number', required: false, description: 'Device limit shown on key status.' },
      { name: 'supportUrl', type: 'string', required: false, description: 'Validated https support link.' },
      { name: 'key', type: 'string', required: false, description: 'Key to format-check/mask (never logged in full).' },
    ],
  },
  {
    name: 'plugins',
    description: 'Declarative plugins (manifest data only — templates/themes/widget presets/AI chips/loader styles; never code execution) that install disabled until explicitly enabled, plus keyless API URL builders (DiceBear, Picsum, Placehold.co, UI Avatars — no signup/key, offline tools never fetch). Ops: list, install, enable, disable, remove, apis, url.',
    args: [
      { name: 'op', type: 'list|install|enable|disable|remove|apis|url', required: false, description: 'Defaults to list.' },
      { name: 'manifest', type: 'object', required: false, description: 'Plugin manifest for op=install.' },
      { name: 'json', type: 'string', required: false, description: 'Plugin manifest JSON for op=install.' },
      { name: 'id', type: 'string', required: false, description: 'Plugin id, or keyless API id for op=url.' },
      { name: 'seed', type: 'string', required: false, description: 'Seed/name text for keyless avatar/photo URLs.' },
    ],
  },
  {
    name: 'assistant',
    description: 'Conversational offline assistant: talk (multi-turn, pass context back), plan, create (describe → project/pages/widgets), edit (instruction → reviewable change), explain (project/generated code), buildCheck (doctor+validate+export+redirects, plain errors), fix. Review/undo-safe; no silent fallback. Provider chat uses your own key/host-held secrets only.',
    args: [
      { name: 'op', type: 'talk|plan|create|edit|explain|buildCheck|fix', required: false, description: 'Defaults to talk.' },
      { name: 'message', type: 'string', required: false, description: 'Chat message / edit instruction.' },
      { name: 'description', type: 'string', required: false, description: 'What to create, for op=create/plan.' },
      { name: 'context', type: 'object', required: false, description: 'Multi-turn context {goal, history} from the previous reply.' },
      { name: 'title', type: 'string', required: false, description: 'Project title for op=create.' },
    ],
  },
  {
    name: 'buttons',
    description: 'Button lab: 24 button styles (aurora/sunset/ocean/royal gradients, neon/cyber/mono outlines, danger/success/warning/info, glass/frost, pill/squircle/sharp, nav/tab/link) and 10 button packs (primary, confirm, social, nav, tabs, toolbar, pagination, stepper, status, icon row). Ops: list, apply (style to all/page/widget buttons), pack (drop a ready-made row), audit (dead/tiny/duplicate/low-contrast buttons, read-only), fix (grow targets, tooltips, hand cursor), export/import style JSON.',
    args: [
      { name: 'op', type: 'list|apply|pack|audit|fix|export|import', required: false, description: 'Defaults to apply when a style is named, pack when a pack is named, otherwise list.' },
      { name: 'style', type: 'string', required: false, description: 'Button style id, e.g. btn-aurora or aurora.' },
      { name: 'pack', type: 'string', required: false, description: 'Button pack id, e.g. pack-social or social.' },
      { name: 'page', type: 'string', required: false, description: 'Limit to a page id or name.' },
      { name: 'widget', type: 'string', required: false, description: 'Limit apply to one button id or label.' },
      { name: 'json', type: 'string', required: false, description: 'Exported button-style JSON for op=import.' },
    ],
  },
  {
    name: 'vfx',
    description: 'Animations/VFX/themes/widgets lab: 20 VFX presets (aurora, starfield, sakura, matrix, glitch, lightning, fireworks, vortex, reduced-motion), 12 animation choreographies (cascade, pop, bounce, zoom, cinematic, none), 12 theme packs (theme+VFX+animation together), 8 widget packs (stats row, settings, profile, media, status, form, search, rating). Ops: list, vfx, anim, themePack, widgetPack, audit (motion, read-only), fix (cap delays/heavy effects), export/import VFX JSON. Reduced-motion turns animation/effect off.',
    args: [
      { name: 'op', type: 'list|vfx|anim|themePack|widgetPack|audit|fix|export|import', required: false, description: 'Defaults from named preset, otherwise list.' },
      { name: 'preset', type: 'string', required: false, description: 'Preset/pack id or name.' },
      { name: 'page', type: 'string', required: false, description: 'Limit choreography/widget pack to a page.' },
      { name: 'intensity', type: 'number', required: false, description: 'Animation intensity 0.25-2.' },
      { name: 'json', type: 'string', required: false, description: 'Exported VFX JSON for op=import.' },
    ],
  },
  {
    name: 'batch',
    description: 'Run several local tools in one reviewable plan, in order. Use for compound requests like "add a slider and a toast button". Steps share one project; "$last" refers to the widget added by the previous step.',
    args: [
      { name: 'calls', type: 'array', required: true, description: 'Ordered list of {tool, args} calls. Maximum 12.' },
    ],
  },
];

/** Composite workflows built from the local tools. */
export const AI_TOOL_WORKFLOWS = [
  { name: 'doctor.fix', description: 'Plan/act/verify loop: doctor → targeted repairs (geometry, duplicate IDs, markers, start page, broken actions, contrast) → doctor again. Returns a reviewable project.' },
];

const TOOL_NAMES = new Set([...AI_TOOLS.map((t) => t.name), ...AI_TOOL_WORKFLOWS.map((t) => t.name)]);

/** Prompt fragment for Ask mode. Kept separate so the Edit patch format is untouched. */
export function toolCatalogText() {
  const lines = AI_TOOLS.map((tool) => {
    const args = tool.args.map((a) => a.name + (a.required ? '' : '?')).join(', ');
    return '- ' + tool.name + '(' + args + '): ' + tool.description;
  });
  return [
    'LOCAL TOOLS (offline, no key, no network)',
    'Wicked can run deterministic local tools on this project:',
    ...lines,
    '- doctor.fix(): ' + AI_TOOL_WORKFLOWS[0].description,
    'Slash shortcuts: /doctor /fix /validate /bulk <op> /kit <id> /widget <type> /loader <style> /caps /share /export-check',
    '/login <style|flow> /redirect <audit|nav> /trainer <preset> /redeem /plugins /apis /assistant <op> /tidy /snap /buttons <style|pack|audit|fix> /vfx <preset|audit|fix> /anim <preset> /themepack <pack> /widgetpack <pack>.',
    'Login flows, trainer presets (single-player UI only) and redeem/HWID pages are UI templates; credentials/keys are never stored, sent or logged in full.',
    '/menu <preset> /edit <op> /usage <widget> /snippet <op> /page <op> /theme <preset> /action <widget> <type> /code <op>.',
    'Loader styles are visual loading screens only: "make an aurora orbit loader", "list loader styles", "surprise loader style", or /loader terminal-boot.',
    'usage/snippet support cpp, csharp, rust, javascript, typescript, python and go.',
    '/menu builds GUI, DUI, IMGUI, NUI and UI layouts; "nui" is the glass/web preset.',
    'Separate several',
    'shortcuts with ";" to build a multi-step plan, or use batch(calls).',
    'If the user asks for an audit, validation, bulk widget edit, kit/template build,',
    'an interface/menu layout, adding widgets/pages, themes, actions, custom code or a compound request, answer',
    'with ONLY {"tool":"name","args":{...}} instead of normal prose. Otherwise',
    'answer normally. Never invent a tool name, and never claim a tool ran unless a',
    'tool result appears in the conversation. Local Wicked routes these requests itself.',
  ].join('\n');
}

function cloneProject(project) {
  return JSON.parse(JSON.stringify(project));
}

// ---- project diff (feeds the review card and dry-run preview) --------------

const DIFF_WIDGET_KEYS = ['type', 'text', 'x', 'y', 'w', 'h', 'opacity', 'locked', 'hidden',
  'parent', 'visibleIf', 'enabledIf', 'tooltip', 'anim', 'code'];

function shortValue(value) {
  const text = value == null ? String(value) : JSON.stringify(value);
  return text.length > 28 ? text.slice(0, 27) + '…' : text;
}

function diffMap(a, b, prefix) {
  const out = [];
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const key of keys) {
    if (JSON.stringify(a?.[key]) !== JSON.stringify(b?.[key])) {
      out.push({ key: prefix + key, from: a?.[key], to: b?.[key] });
    }
  }
  return out;
}

function diffActions(a, b) {
  const before = Array.isArray(a) ? a : [];
  const after = Array.isArray(b) ? b : [];
  const fields = [];
  const stats = { added: 0, removed: 0, changed: 0 };
  for (let i = 0; i < Math.max(before.length, after.length); i++) {
    const av = before[i], bv = after[i];
    if (!av && bv) { stats.added++; fields.push('actions[' + i + ']'); }
    else if (av && !bv) { stats.removed++; fields.push('actions[' + i + ']'); }
    else if (JSON.stringify(av) !== JSON.stringify(bv)) {
      stats.changed++;
      for (const entry of diffMap(av, bv, 'actions[' + i + '].')) fields.push(entry.key);
    }
  }
  return { fields, stats };
}

/** Pure, read-only summary of what a tool would change. Never mutates either project. */
export function diffProjects(before, after) {
  const diff = {
    pages: { added: [], removed: [], renamed: [], reordered: false },
    widgets: { added: [], removed: [], changed: [] },
    settings: { changed: [] },
    actions: { added: 0, removed: 0, changed: 0 },
    count: 0,
  };
  if (!before || !after || !Array.isArray(before.pages) || !Array.isArray(after.pages)) return diff;

  const pagesBefore = new Map(before.pages.map((p) => [p.id, p]));
  const pagesAfter = new Map(after.pages.map((p) => [p.id, p]));
  for (const [id, page] of pagesAfter) {
    if (!pagesBefore.has(id)) diff.pages.added.push({ id, name: page.name || id });
  }
  for (const [id, page] of pagesBefore) {
    const next = pagesAfter.get(id);
    if (!next) diff.pages.removed.push({ id, name: page.name || id });
    else if (page.name !== next.name) diff.pages.renamed.push({ id, from: page.name, to: next.name });
  }
  diff.pages.reordered = JSON.stringify(before.pages.map((p) => p.id)) !== JSON.stringify(after.pages.map((p) => p.id));

  const widgetsBefore = new Map();
  const widgetsAfter = new Map();
  for (const page of before.pages) for (const w of page.widgets || []) widgetsBefore.set(w.id, { widget: w, pageId: page.id });
  for (const page of after.pages) for (const w of page.widgets || []) widgetsAfter.set(w.id, { widget: w, pageId: page.id });

  for (const [id, entry] of widgetsAfter) {
    if (!widgetsBefore.has(id)) diff.widgets.added.push({ id, pageId: entry.pageId, type: entry.widget.type, text: entry.widget.text || '' });
  }
  for (const [id, entry] of widgetsBefore) {
    const current = widgetsAfter.get(id);
    if (!current) {
      diff.widgets.removed.push({ id, pageId: entry.pageId, type: entry.widget.type, text: entry.widget.text || '' });
      continue;
    }
    const fields = [];
    for (const key of DIFF_WIDGET_KEYS) {
      if (JSON.stringify(entry.widget[key]) !== JSON.stringify(current.widget[key])) fields.push(key);
    }
    for (const change of diffMap(entry.widget.props || {}, current.widget.props || {}, 'props.')) fields.push(change.key);
    const actions = diffActions(entry.widget.actions, current.widget.actions);
    fields.push(...actions.fields);
    diff.actions.added += actions.stats.added;
    diff.actions.removed += actions.stats.removed;
    diff.actions.changed += actions.stats.changed;
    if (fields.length) diff.widgets.changed.push({ id, pageId: current.pageId, fields });
  }

  for (const key of ['name', 'type', 'language', 'backend', 'startPage', 'kit']) {
    if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
      diff.settings.changed.push({ key, from: before[key], to: after[key] });
    }
  }
  for (const section of ['style', 'window', 'titlebar', 'background']) {
    diff.settings.changed.push(...diffMap(before[section] || {}, after[section] || {}, section + '.'));
  }

  diff.count = diff.pages.added.length + diff.pages.removed.length + diff.pages.renamed.length
    + (diff.pages.reordered ? 1 : 0) + diff.widgets.added.length + diff.widgets.removed.length
    + diff.widgets.changed.length + diff.settings.changed.length
    + diff.actions.added + diff.actions.removed + diff.actions.changed;
  return diff;
}

/** Compact, human-readable change lines for the tool-result card. */
export function formatToolDiff(diff) {
  if (!diff || !diff.count) return [];
  const lines = [];
  for (const p of diff.pages.added) lines.push({ kind: 'add', text: '+ page "' + p.name + '"' });
  for (const p of diff.pages.removed) lines.push({ kind: 'remove', text: '- page "' + p.name + '"' });
  for (const p of diff.pages.renamed) lines.push({ kind: 'change', text: '~ page "' + p.from + '" → "' + p.to + '"' });
  if (diff.pages.reordered) lines.push({ kind: 'change', text: '~ page order' });
  for (const w of diff.widgets.added) lines.push({ kind: 'add', text: '+ ' + w.type + ' "' + w.text + '" (' + w.id + ')' });
  for (const w of diff.widgets.removed) lines.push({ kind: 'remove', text: '- ' + w.type + ' "' + w.text + '" (' + w.id + ')' });
  for (const w of diff.widgets.changed) {
    const fields = w.fields.slice(0, 4).join(', ');
    lines.push({ kind: 'change', text: '~ ' + w.id + ': ' + fields + (w.fields.length > 4 ? ' +' + (w.fields.length - 4) : '') });
  }
  for (const s of diff.settings.changed) {
    lines.push({ kind: 'change', text: '~ ' + s.key + ': ' + shortValue(s.from) + ' → ' + shortValue(s.to) });
  }
  return lines;
}

function counts(findings) {
  const out = { error: 0, warning: 0, info: 0 };
  for (const f of findings || []) if (f && f.severity in out) out[f.severity]++;
  return out;
}

function summaryFor(label, findings) {
  const c = counts(findings);
  const total = c.error + c.warning + c.info;
  if (!total) return label + ' found no problems. Everything looks good.';
  return label + ' found ' + total + ' issue(s): ' + c.error + ' error(s), ' + c.warning + ' warning(s), ' + c.info + ' info.';
}

// ---- tool 1: doctor --------------------------------------------------------

/** WCAG-style contrast between two CSS colours. */
function contrastRatio(a, b) {
  const la = luminance(String(a || ''));
  const lb = luminance(String(b || ''));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** checkProject() only flags an empty startPage, not one pointing at a deleted page. */
function staleStartPageFindings(project) {
  if (!project || typeof project !== 'object' || !Array.isArray(project.pages) || !project.pages.length) return [];
  const id = project.startPage;
  if (!id || project.pages.some((p) => p.id === id)) return [];
  return [{
    severity: 'error',
    message: 'Start page "' + id + '" does not exist.',
    fix: 'Choose an existing start page.',
  }];
}

/** Doctor extras that checkProject() does not cover: text/background contrast. */
function contrastFindings(project) {
  if (!project || typeof project !== 'object' || !project.style || !project.window) return [];
  const out = [];
  const pairs = [
    ['style.text', 'window.bg', 'Primary text', 'window background'],
    ['style.buttonText', 'style.button', 'Button label', 'button fill'],
  ];
  for (const [fgPath, bgPath, fgName, bgName] of pairs) {
    const fg = fgPath.startsWith('style.') ? project.style[fgPath.slice(6)] : project.window[fgPath.slice(7)];
    const bg = bgPath.startsWith('style.') ? project.style[bgPath.slice(6)] : project.window[bgPath.slice(7)];
    if (typeof fg !== 'string' || typeof bg !== 'string') continue;
    if (contrastRatio(fg, bg) < 2.5) {
      out.push({
        severity: 'warning',
        message: 'Low contrast: ' + fgName + ' on ' + bgName + '.',
        fix: 'Switch the foreground to a high-contrast colour.',
        contrast: { fgPath, bgPath },
      });
    }
  }
  return out;
}

function toolDoctor(project, args = {}) {
  const all = checkProject(project).concat(contrastFindings(project), staleStartPageFindings(project));
  const min = args.severity;
  const findings = min && min in SEVERITY_RANK
    ? all.filter((f) => SEVERITY_RANK[f.severity] <= SEVERITY_RANK[min])
    : all;
  return { ok: true, tool: 'doctor', findings, counts: counts(findings), summary: summaryFor('Project Doctor', findings) };
}

// ---- tool 2: validate ------------------------------------------------------

function toolValidate(project) {
  const findings = [];
  const add = (severity, message, extra = {}) => findings.push({ severity, message, fix: extra.fix || 'Fix the project structure.', ...extra });
  if (!project || typeof project !== 'object' || Array.isArray(project)) {
    return { ok: true, tool: 'validate', findings: [{ severity: 'error', message: 'No valid project is open.', fix: 'Open or create a project first.' }], counts: { error: 1, warning: 0, info: 0 }, summary: 'No valid project is open.' };
  }
  if (!Array.isArray(project.pages) || !project.pages.length) add('error', 'Project must have at least one page.', { fix: 'Add a page.' });
  const pageIds = new Set();
  for (const page of project.pages || []) {
    if (!page || typeof page !== 'object') { add('error', 'A page entry is not an object.'); continue; }
    if (typeof page.id !== 'string' || !page.id.trim()) add('error', 'A page has no valid id.', { pageId: page.id });
    else if (pageIds.has(page.id)) add('error', 'Duplicate page id "' + page.id + '".', { pageId: page.id });
    else pageIds.add(page.id);
    if (typeof page.name !== 'string' || !page.name.trim()) add('warning', 'Page "' + page.id + '" has no name.', { pageId: page.id });
    if (!Array.isArray(page.widgets)) add('error', 'Page "' + page.id + '" has no widgets array.', { pageId: page.id });
    for (const widget of page.widgets || []) {
      const base = { pageId: page.id, widgetId: widget && widget.id };
      if (!widget || typeof widget !== 'object') { add('error', 'A widget entry is not an object.', base); continue; }
      if (typeof widget.id !== 'string' || !ID_RE.test(widget.id)) add('error', 'Widget has invalid id "' + String(widget.id) + '".', base);
      if (typeof widget.type !== 'string' || !widget.type) add('error', 'Widget "' + widget.id + '" has no type.', base);
      for (const key of ['x', 'y', 'w', 'h']) if (!Number.isFinite(Number(widget[key]))) add('warning', 'Widget "' + widget.id + '" has non-numeric ' + key + '.', base);
      if ((Number(widget.w) > 0 && Number(widget.w) < 8) || (Number(widget.h) > 0 && Number(widget.h) < 8)) add('warning', 'Widget "' + widget.id + '" is smaller than 8px.', base);
    }
  }
  if (!project.startPage || !pageIds.has(project.startPage)) add('warning', 'Start page is missing or unknown; the first page will be used.', { fix: 'Choose a start page.' });
  if (project.language && !(project.language in LANGUAGES)) add('warning', 'Unknown output language "' + project.language + '".', { fix: 'Choose cpp, csharp or rust.' });
  if (!project.window || typeof project.window !== 'object') add('warning', 'Project has no window settings.', { fix: 'Rebuild window settings.' });
  const c = counts(findings);
  const total = c.error + c.warning + c.info;
  return {
    ok: true,
    tool: 'validate',
    findings,
    counts: c,
    summary: total
      ? 'Validation found ' + total + ' issue(s): ' + c.error + ' error(s), ' + c.warning + ' warning(s).'
      : 'Project structure is valid.',
  };
}

// ---- shared selection ------------------------------------------------------

function selectWidgets(project, selector = {}) {
  const out = [];
  const ids = Array.isArray(selector.ids) ? new Set(selector.ids.map(String)) : null;
  const textNeedle = selector.text == null ? '' : String(selector.text).toLowerCase();
  for (const page of project.pages || []) {
    if (selector.page && page.id !== selector.page && page.name !== selector.page) continue;
    for (const widget of page.widgets || []) {
      if (selector.type && widget.type !== selector.type) continue;
      if (selector.id && widget.id !== selector.id) continue;
      if (ids && !ids.has(String(widget.id))) continue;
      if (textNeedle && !String(widget.text || '').toLowerCase().includes(textNeedle)) continue;
      out.push({ page, widget });
    }
  }
  return out;
}

function num(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

// ---- tool 3: bulkEdit ------------------------------------------------------

function toolBulkEdit(project, args = {}) {
  const op = String(args.op || '');
  const selector = args.selector || {};
  const selected = selectWidgets(project, selector);
  const next = cloneProject(project);
  const chosen = selectWidgets(next, selector);
  let changed = 0;

  if (!['align', 'distribute', 'offset', 'set', 'lock', 'hide', 'rename', 'group', 'ungroup', 'fixGeometry', 'snap', 'tidy', 'overlaps'].includes(op)) {
    return { ok: false, tool: 'bulkEdit', error: 'unknown_op', summary: 'Unknown bulk operation "' + op + '".' };
  }
  if (op === 'overlaps') {
    const pairs = (project.pages || []).flatMap((page) => findOverlaps(page.widgets || []).map((pair) => ({ page: page.id, ...pair })));
    return { ok: true, tool: 'bulkEdit', overlaps: pairs, stats: { overlaps: pairs.length },
      summary: pairs.length ? pairs.length + ' overlapping pair(s): ' + pairs.slice(0, 4).map((x) => x.a + ' × ' + x.b).join(', ') + '. Run bulkEdit tidy to fix.' : 'No overlapping widgets.' };
  }
  if (!chosen.length) return { ok: true, tool: 'bulkEdit', project: next, stats: { changed: 0 }, summary: 'No widgets matched that selector.' };

  const byPage = new Map();
  for (const entry of chosen) {
    if (!byPage.has(entry.page.id)) byPage.set(entry.page.id, []);
    byPage.get(entry.page.id).push(entry.widget);
  }

  if (op === 'set') {
    const patch = {};
    for (const [key, value] of Object.entries(args.patch || {})) if (SAFE_PATCH_KEYS.has(key)) patch[key] = value;
    if (!Object.keys(patch).length) return { ok: false, tool: 'bulkEdit', error: 'empty_patch', summary: 'No safe keys were provided for set.' };
    for (const [pageId, widgets] of byPage) {
      const page = next.pages.find((p) => p.id === pageId);
      page.widgets = bulkPatch(page.widgets, widgets.map((w) => w.id), patch);
      changed += widgets.length;
    }
  } else if (op === 'offset') {
    const dx = num(args.dx, 0), dy = num(args.dy, 0);
    for (const [pageId, widgets] of byPage) {
      const page = next.pages.find((p) => p.id === pageId);
      page.widgets = bulkOffset(page.widgets, widgets.map((w) => w.id), dx, dy);
      changed += widgets.length;
    }
  } else if (op === 'lock' || op === 'hide') {
    const key = op === 'lock' ? 'locked' : 'hidden';
    const value = args.value == null ? true : !!args.value;
    for (const { widget } of chosen) { widget[key] = value; changed++; }
  } else if (op === 'rename') {
    const from = String(args.from == null ? '' : args.from);
    const to = String(args.to == null ? '' : args.to);
    if (!from) return { ok: false, tool: 'bulkEdit', error: 'missing_from', summary: 'Rename needs a "from" text.' };
    const needle = from.toLowerCase();
    for (const { widget } of chosen) {
      const text = String(widget.text || '');
      if (!text) continue;
      const at = text.toLowerCase().indexOf(needle);
      if (at < 0) continue;
      widget.text = text.slice(0, at) + to + text.slice(at + from.length);
      changed++;
    }
  } else if (op === 'align' || op === 'distribute') {
    for (const widgets of byPage.values()) {
      if (widgets.length < 2) continue;
      const xs = widgets.map((w) => num(w.x, 0)), ys = widgets.map((w) => num(w.y, 0));
      const rights = widgets.map((w) => num(w.x, 0) + num(w.w, 0));
      const bottoms = widgets.map((w) => num(w.y, 0) + num(w.h, 0));
      const minX = Math.min(...xs), maxR = Math.max(...rights);
      const minY = Math.min(...ys), maxB = Math.max(...bottoms);
      for (const widget of widgets) {
        const w = num(widget.w, 0), h = num(widget.h, 0);
        if (op === 'align') {
          if (args.value === 'left') widget.x = minX;
          else if (args.value === 'right') widget.x = maxR - w;
          else if (args.value === 'center') widget.x = Math.round((minX + maxR - w) / 2);
          else if (args.value === 'top') widget.y = minY;
          else if (args.value === 'bottom') widget.y = maxB - h;
          else if (args.value === 'middle') widget.y = Math.round((minY + maxB - h) / 2);
        } else {
          const horizontal = args.value !== 'vertical';
          if (horizontal) {
            const totalW = widgets.reduce((sum, x) => sum + num(x.w, 0), 0);
            const gap = (maxR - minX - totalW) / (widgets.length - 1);
            let cursor = minX;
            for (const other of widgets) { other.x = Math.round(cursor); cursor += num(other.w, 0) + gap; }
            changed += widgets.length;
            continue;
          }
          const totalH = widgets.reduce((sum, x) => sum + num(x.h, 0), 0);
          const gap = (maxB - minY - totalH) / (widgets.length - 1);
          let cursor = minY;
          for (const other of widgets) { other.y = Math.round(cursor); cursor += num(other.h, 0) + gap; }
          changed += widgets.length;
          continue;
        }
        changed++;
      }
    }
  } else if (op === 'group' || op === 'ungroup') {
    for (const [pageId, widgets] of byPage) {
      const page = next.pages.find((p) => p.id === pageId);
      if (op === 'group') {
        const result = groupWidgets(page.widgets, widgets.map((w) => w.id), String(args.value || 'Group'));
        page.widgets = result.widgets;
        changed += result.count;
      } else {
        const groupId = String(args.value || args.groupId || widgets[0].id);
        const result = ungroupWidgets(page.widgets, groupId);
        page.widgets = result.widgets;
        changed += result.count;
      }
    }
  } else if (op === 'fixGeometry') {
    const winW = num(next.window && next.window.width, 0);
    const winH = num(next.window && next.window.height, 0);
    for (const { widget } of chosen) {
      let x = num(widget.x, 0), y = num(widget.y, 0);
      let w = num(widget.w, 0), h = num(widget.h, 0);
      w = Math.max(8, w); h = Math.max(8, h);
      x = Math.max(0, Math.round(x / 8) * 8);
      y = Math.max(0, Math.round(y / 8) * 8);
      if (winW > 0) x = Math.min(x, Math.max(0, winW - w));
      if (winH > 0) y = Math.min(y, Math.max(0, winH - h));
      widget.x = x; widget.y = y; widget.w = w; widget.h = h;
      changed++;
    }
  } else if (op === 'snap' || op === 'tidy') {
    const grid = Math.max(1, Math.min(64, num(args.grid, 8)));
    for (const [pageId] of byPage) {
      const page = next.pages.find((pg) => pg.id === pageId);
      if (op === 'snap') { page.widgets = snapWidgets(page.widgets, grid); changed += page.widgets.length; }
      else {
        const result = tidyPage(page.widgets, { width: num(next.window?.width, 760), height: num(next.window?.height, 480) }, grid);
        page.widgets = result.widgets; changed += result.moved;
      }
    }
  }

  const labels = { align: 'aligned', distribute: 'distributed', offset: 'moved', set: 'updated', lock: 'locked', hide: 'hidden', rename: 'renamed', group: 'grouped', ungroup: 'ungrouped', fixGeometry: 'repaired', snap: 'snapped', tidy: 'tidied' };
  return {
    ok: true,
    tool: 'bulkEdit',
    project: next,
    stats: { changed },
    summary: 'Bulk edit ' + (labels[op] || 'applied') + ' ' + changed + ' widget(s)' + (selector.page ? ' on ' + selector.page : '') + '.',
  };
}

// ---- tool 4: applyKit ------------------------------------------------------

function toolApplyKit(project, args = {}) {
  const kind = String(args.kind || '');
  const id = String(args.id || '');
  let next = null;
  if (kind === 'kit') {
    next = buildKitProject(id, { name: args.name || project.name, language: project.language || 'cpp', backend: project.backend || 'dx11' });
  } else if (kind === 'premade') {
    next = buildPremade(id);
  } else if (kind === 'template') {
    const known = Object.values(TEMPLATES).flat().some((t) => t.id === id);
    if (!known) return { ok: false, tool: 'applyKit', error: 'unknown_template', summary: 'Unknown template "' + id + '".' };
    const type = args.type || project.type || 'window';
    next = buildFromTemplate({
      name: args.name || project.name,
      type,
      language: args.language || project.language || 'cpp',
      backend: args.backend || project.backend || 'dx11',
      template: id,
      preset: args.preset || 'wicked',
      login: args.login || 'password',
    });
  } else {
    return { ok: false, tool: 'applyKit', error: 'unknown_kind', summary: 'Kit kind must be kit, premade or template.' };
  }
  if (!next) return { ok: false, tool: 'applyKit', error: 'not_found', summary: 'Could not find ' + kind + ' "' + id + '".' };
  return { ok: true, tool: 'applyKit', project: next, stats: { pagesAdded: (next.pages || []).length }, summary: 'Built a new project from ' + kind + ' "' + id + '" (' + (next.pages || []).length + ' page(s)).' };
}

// ---- shared helpers for the design tools ----------------------------------

function findPage(project, ref) {
  if (!ref) return (project.pages || [])[0] || null;
  const key = String(ref).toLowerCase();
  return (project.pages || []).find((p) => p.id === ref || String(p.id).toLowerCase() === key || String(p.name || '').toLowerCase() === key) || null;
}

function findWidget(project, ref, pageRef) {
  const pages = pageRef ? [findPage(project, pageRef)].filter(Boolean) : (project.pages || []);
  const key = String(ref == null ? '' : ref).toLowerCase();
  if (!key) return null;
  for (const page of pages) {
    for (const widget of page.widgets || []) {
      const text = String(widget.text || '').toLowerCase();
      if (widget.id === ref || String(widget.id).toLowerCase() === key || text === key || text.includes(key)) return { page, widget };
    }
  }
  return null;
}

function overlaps(a, b, gap = 0) {
  return a.x < b.x + b.w + gap && a.x + a.w + gap > b.x && a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;
}

/** Find the first free 8px-grid slot inside the window, below the titlebar. */
function autoPlace(page, widget, project) {
  const margin = 24;
  const top = (project.titlebar?.enabled ? num(project.titlebar.height, 0) : 0) + 16;
  const winW = num(project.window?.width, 800);
  const winH = num(project.window?.height, 600);
  const w = Math.max(8, Math.min(num(widget.w, 120), winW - margin * 2));
  const h = Math.max(8, num(widget.h, 40));
  for (let y = top; y + h <= winH - margin; y += h + 12) {
    for (let x = margin; x + w <= winW - margin; x += 8) {
      const box = { x, y, w, h };
      if (!(page.widgets || []).some((other) => overlaps(box, other, 6))) return { x, y };
    }
  }
  return { x: margin, y: top };
}

/** Build a widget from a tool spec. Only valid prop keys survive. */
function buildWidget(project, spec = {}) {
  const type = String(spec.type || '');
  if (!WIDGETS[type]) return { error: 'unknown_widget', message: 'Unknown widget type "' + type + '".' };
  const allowed = new Set((WIDGETS[type].props || []).map((p) => p.key));
  const props = {};
  for (const [key, value] of Object.entries(spec.props || {})) if (allowed.has(key)) props[key] = value;
  const ids = new Set(project.pages.flatMap((p) => (p.widgets || []).map((w) => w.id)));
  const wanted = String(spec.id || '');
  const id = wanted && ID_RE.test(wanted) && !ids.has(wanted) ? wanted : nextWidgetId(project, type);
  const widget = createWidget(type, id, Math.round(num(spec.x, 0)), Math.round(num(spec.y, 0)), {
    ...(spec.text == null ? {} : { text: String(spec.text) }),
    ...(spec.w == null ? {} : { w: Math.max(8, Math.round(num(spec.w, 0))) }),
    ...(spec.h == null ? {} : { h: Math.max(8, Math.round(num(spec.h, 0))) }),
    ...(Object.keys(props).length ? { props } : {}),
  });
  const style = (STYLE_PRESETS[type] || []).find((s) => s.id === spec.style);
  if (style) applyStylePreset(widget, style);
  if (type === 'custom' && typeof spec.code === 'string') widget.code = cleanCodeSnippet(spec.code);
  return { widget };
}

function cleanCodeSnippet(text) {
  return String(text == null ? '' : text)
    .replace(/\r\n/g, '\n')
    .replace(/^\s*```[\w#+-]*\n?|\n?```\s*$/g, '')
    .trim();
}

/** Keep the load-bearing generated markers when replacing widget code. */
function withMarkers(existing, incoming) {
  const old = String(existing || '');
  const body = cleanCodeSnippet(incoming);
  if (/@\bpage\b/i.test(old) && !/@\bpage\b/i.test(body)) return '// @page\n' + body + '\n// @endpage';
  if (/@\bwidget\b/i.test(old) && !/@\bwidget\b/i.test(body)) return '// @widget\n' + body + '\n// @endwidget';
  return body;
}

function codeEntries(project) {
  const out = [];
  for (const page of project.pages || []) {
    for (const widget of page.widgets || []) {
      const code = typeof widget.code === 'string' ? widget.code : (typeof widget.props?.code === 'string' ? widget.props.code : null);
      if (widget.type === 'raw' || widget.type === 'custom' || code != null) {
        out.push({ pageId: page.id, widgetId: widget.id, type: widget.type, code: code || '' });
      }
    }
  }
  return out;
}

// ---- tool 5: addWidget -----------------------------------------------------

function toolAddWidget(project, args = {}) {
  const next = cloneProject(project);
  const page = findPage(next, args.page);
  if (!page) return { ok: false, tool: 'addWidget', error: 'no_page', summary: 'Page "' + String(args.page || '') + '" was not found.' };
  const specs = Array.isArray(args.widgets) && args.widgets.length ? args.widgets : [args];
  const count = Math.max(1, Math.min(20, num(args.count, 1)));
  const layout = String(args.layout || 'grid');
  const ids = [];
  let baseX = 0, baseY = 0, stepX = 0, stepY = 0;
  for (let i = 0; i < count; i++) {
    const spec = { ...specs[i % specs.length] };
    const built = buildWidget(next, spec);
    if (built.error) return { ok: false, tool: 'addWidget', error: built.error, summary: built.message };
    const widget = built.widget;
    let x, y;
    if (i === 0) {
      const explicitX = num(spec.x, NaN), explicitY = num(spec.y, NaN);
      if (Number.isFinite(explicitX) && Number.isFinite(explicitY)) {
        x = explicitX; y = explicitY;
      } else {
        const spot = autoPlace(page, widget, next);
        x = spot.x; y = spot.y;
      }
      baseX = x; baseY = y;
      stepX = widget.w + 12;
      stepY = widget.h + 12;
    } else if (layout === 'row') {
      x = baseX + i * stepX; y = baseY;
    } else if (layout === 'column') {
      x = baseX; y = baseY + i * stepY;
    } else {
      x = baseX + (i % 3) * stepX;
      y = baseY + Math.floor(i / 3) * stepY;
    }
    widget.x = Math.round(x);
    widget.y = Math.round(y);
    page.widgets.push(widget);
    ids.push(widget.id);
  }
  return {
    ok: true, tool: 'addWidget', project: next,
    stats: { added: ids.length, ids, pageId: page.id },
    summary: 'Added ' + ids.length + ' widget(s) to "' + (page.name || page.id) + '": ' + ids.join(', ') + '.',
  };
}

// ---- tool 6: page ----------------------------------------------------------

function toolPage(project, args = {}) {
  const op = String(args.op || (args.name ? 'add' : ''));
  const next = cloneProject(project);
  const ref = args.page || args.id || args.name;
  const page = findPage(next, ref);

  if (op === 'add') {
    const name = String(args.name || args.title || 'New page');
    const base = args.id ? sanitizeId(args.id, 'page') : nextPageId(next, 'page');
    let id = base, suffix = 2;
    while (next.pages.some((p) => p.id === id)) id = base + '_' + suffix++;
    const created = createPage(id, name);
    next.pages.push(created);
    const added = [];
    for (const spec of (Array.isArray(args.widgets) ? args.widgets : [])) {
      const built = buildWidget(next, spec);
      if (built.error) continue;
      const spot = autoPlace(created, built.widget, next);
      built.widget.x = num(spec.x, spot.x);
      built.widget.y = num(spec.y, spot.y);
      created.widgets.push(built.widget);
      added.push(built.widget.id);
    }
    return { ok: true, tool: 'page', project: next, stats: { op, pageId: id, widgets: added.length }, summary: 'Added page "' + name + '" with ' + added.length + ' widget(s).' };
  }
  if (!page) return { ok: false, tool: 'page', error: 'no_page', summary: 'Page "' + String(ref || '') + '" was not found.' };

  if (op === 'rename') {
    const name = String(args.to || args.name || '').trim();
    if (!name) return { ok: false, tool: 'page', error: 'missing_name', summary: 'Rename needs a new name.' };
    const old = page.name;
    page.name = name;
    return { ok: true, tool: 'page', project: next, stats: { op, pageId: page.id }, summary: 'Renamed page "' + old + '" to "' + name + '".' };
  }
  if (op === 'remove') {
    if (next.pages.length <= 1) return { ok: false, tool: 'page', error: 'last_page', summary: 'Cannot remove the last page.' };
    next.pages.splice(next.pages.indexOf(page), 1);
    if (next.startPage === page.id) next.startPage = next.pages[0].id;
    return { ok: true, tool: 'page', project: next, stats: { op, pageId: page.id }, summary: 'Removed page "' + page.name + '".' };
  }
  if (op === 'reorder') {
    const index = Math.max(0, Math.min(next.pages.length - 1, num(args.index, 0)));
    next.pages.splice(next.pages.indexOf(page), 1);
    next.pages.splice(index, 0, page);
    return { ok: true, tool: 'page', project: next, stats: { op, pageId: page.id, index }, summary: 'Moved page "' + page.name + '" to position ' + (index + 1) + '.' };
  }
  if (op === 'select' || op === 'start') {
    next.startPage = page.id;
    return { ok: true, tool: 'page', project: next, stats: { op, pageId: page.id }, summary: 'Start page is now "' + page.name + '".' };
  }
  return { ok: false, tool: 'page', error: 'unknown_op', summary: 'Unknown page operation "' + op + '".' };
}

// ---- tool 7: theme ---------------------------------------------------------

function toolTheme(project, args = {}) {
  const next = cloneProject(project);
  const changes = [];
  if (args.preset) {
    const preset = String(args.preset);
    if (!(preset in PRESETS)) return { ok: false, tool: 'theme', error: 'unknown_preset', summary: 'Unknown theme preset "' + preset + '".' };
    applyPreset(next, preset);
    changes.push('preset:' + preset);
  }
  const colors = args.color && typeof args.color === 'object' ? args.color : (args.key ? { [args.key]: args.value } : {});
  for (const [key, value] of Object.entries(colors)) {
    if (!THEME_KEYS.includes(key) && !['rounding', 'font', 'fontSize', 'toastBg'].includes(key)) continue;
    next.style[key] = value;
    changes.push(key);
  }
  if (args.effect) {
    const effect = String(args.effect);
    if (!EFFECTS.includes(effect)) return { ok: false, tool: 'theme', error: 'unknown_effect', summary: 'Unknown background effect "' + effect + '".' };
    next.background.effect = effect;
    changes.push('effect:' + effect);
  }
  if (args.font) {
    const font = String(args.font);
    if (!FONTS.includes(font)) return { ok: false, tool: 'theme', error: 'unknown_font', summary: 'Unknown font "' + font + '".' };
    next.style.font = font;
    changes.push('font:' + font);
  }
  if (args.fontSize != null) { next.style.fontSize = Math.max(6, Math.min(72, num(args.fontSize, 15))); changes.push('fontSize'); }
  if (args.rounding != null) { next.style.rounding = Math.max(0, Math.min(32, num(args.rounding, 8))); changes.push('rounding'); }
  if (args.background && typeof args.background === 'object') {
    for (const [key, value] of Object.entries(args.background)) {
      if (key in next.background && typeof value === typeof next.background[key]) { next.background[key] = value; changes.push('background.' + key); }
    }
  }
  if (!changes.length) return { ok: false, tool: 'theme', error: 'empty', summary: 'No theme change was specified.' };
  return { ok: true, tool: 'theme', project: next, stats: { changes }, summary: 'Theme updated — ' + changes.join(', ') + '.' };
}

// ---- tool 8: action --------------------------------------------------------

function toolAction(project, args = {}) {
  const op = String(args.op || 'add');
  const next = cloneProject(project);
  const hit = findWidget(next, args.widget ?? args.id ?? args.text, args.page);
  if (!hit) return { ok: false, tool: 'action', error: 'no_widget', summary: 'Widget "' + String(args.widget || '') + '" was not found.' };
  const widget = hit.widget;
  const actions = Array.isArray(widget.actions) ? widget.actions : (widget.actions = []);

  if (op === 'add') {
    const type = String(args.type || args.action || '');
    if (!(type in ACTIONS)) return { ok: false, tool: 'action', error: 'unknown_action', summary: 'Unknown action type "' + type + '".' };
    const action = defaultAction(type, next);
    const allowed = new Set(ACTIONS[type].args.map((a) => a[0]));
    for (const [key, value] of Object.entries(args.fields || {})) {
      if (allowed.has(key) && (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')) action[key] = String(value);
    }
    if (type === 'toast' && args.toast) action.text = String(args.toast);
    actions.push(action);
    return { ok: true, tool: 'action', project: next, stats: { op, type, widgetId: widget.id, count: actions.length }, summary: 'Added ' + type + ' action to "' + widget.id + '".' };
  }
  if (op === 'remove' || op === 'update') {
    const index = op === 'remove' ? num(args.index, actions.length - 1) : num(args.index, 0);
    const action = actions[index];
    if (!action) return { ok: false, tool: 'action', error: 'bad_index', summary: 'No action at index ' + index + '.' };
    if (op === 'remove') actions.splice(index, 1);
    else {
      const allowed = new Set((ACTIONS[action.type]?.args || []).map((a) => a[0]));
      for (const [key, value] of Object.entries(args.fields || {})) {
        if (allowed.has(key) && (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')) action[key] = String(value);
      }
    }
    return { ok: true, tool: 'action', project: next, stats: { op, type: action.type, widgetId: widget.id }, summary: (op === 'remove' ? 'Removed ' : 'Updated ') + action.type + ' action on "' + widget.id + '".' };
  }
  return { ok: false, tool: 'action', error: 'unknown_op', summary: 'Unknown action operation "' + op + '".' };
}

// ---- tool 9: code ----------------------------------------------------------

function toolCode(project, args = {}) {
  const op = String(args.op || 'read');
  const next = cloneProject(project);
  const ref = args.widget ?? args.id;

  if (op === 'read') {
    const entries = ref ? codeEntries(next).filter((e) => e.widgetId === ref || String(e.widgetId).toLowerCase() === String(ref).toLowerCase()) : codeEntries(next);
    return { ok: true, tool: 'code', entries, stats: { count: entries.length }, summary: entries.length ? 'Found ' + entries.length + ' code block(s).' : 'No custom code found.' };
  }
  if (op === 'create') {
    const code = cleanCodeSnippet(args.code);
    if (!code) return { ok: false, tool: 'code', error: 'missing_code', summary: 'No code was provided.' };
    const page = findPage(next, args.page);
    if (!page) return { ok: false, tool: 'code', error: 'no_page', summary: 'Page not found.' };
    const type = String(args.type) === 'raw' ? 'raw' : 'custom';
    let widget;
    if (type === 'raw') {
      widget = createRaw(code);
      widget.w = Math.max(8, num(args.w, 140));
      widget.h = Math.max(8, num(args.h, 48));
    } else {
      widget = createWidget('custom', nextWidgetId(next, 'custom'), 24, 24, { text: String(args.text || 'Custom') });
      widget.code = withMarkers('', code);
    }
    const spot = autoPlace(page, widget, next);
    widget.x = num(args.x, spot.x);
    widget.y = num(args.y, spot.y);
    page.widgets.push(widget);
    return { ok: true, tool: 'code', project: next, stats: { op, widgetId: widget.id, type }, summary: 'Created ' + type + ' widget "' + widget.id + '" with custom code.' };
  }

  const hit = ref ? findWidget(next, ref, args.page) : null;
  if (!hit) return { ok: false, tool: 'code', error: 'no_widget', summary: 'Widget "' + String(ref || '') + '" was not found.' };
  const widget = hit.widget;
  const slot = typeof widget.code === 'string' ? 'code' : (typeof widget.props?.code === 'string' ? 'props.code' : null);

  if (op === 'write') {
    const code = cleanCodeSnippet(args.code);
    if (!code) return { ok: false, tool: 'code', error: 'missing_code', summary: 'No code was provided.' };
    if (!slot) return { ok: false, tool: 'code', error: 'no_code_slot', summary: 'Widget "' + widget.id + '" has no code slot.' };
    const existing = slot === 'code' ? widget.code : widget.props.code;
    const updated = withMarkers(existing, code);
    if (slot === 'code') widget.code = updated;
    else widget.props.code = updated;
    return { ok: true, tool: 'code', project: next, stats: { op, widgetId: widget.id }, summary: 'Updated code on "' + widget.id + '".' };
  }
  if (op === 'clear') {
    if (!slot) return { ok: false, tool: 'code', error: 'no_code_slot', summary: 'Widget "' + widget.id + '" has no code slot.' };
    if (slot === 'code') widget.code = '';
    else widget.props.code = '';
    return { ok: true, tool: 'code', project: next, stats: { op, widgetId: widget.id }, summary: 'Cleared code on "' + widget.id + '".' };
  }
  return { ok: false, tool: 'code', error: 'unknown_op', summary: 'Unknown code operation "' + op + '".' };
}

// ---- tool: menu — apply a reusable interface preset -------------------------

function toolMenu(project, args = {}) {
  const type = String(args.type || 'nui').toLowerCase();
  if (!MENU_TYPES[type]) {
    return { ok: false, tool: 'menu', error: 'unknown_type', summary: 'Unknown menu preset "' + type + '".' };
  }
  const next = cloneProject(project);
  const menu = createMenu({
    type,
    name: args.name,
    title: args.title,
    key: args.key,
    style: args.style,
  });
  const applied = applyMenuToProject(next, menu);
  const pages = (applied.pages || []).length;
  const widgets = (applied.pages || []).reduce((n, p) => n + (p.widgets || []).length, 0);
  return {
    ok: true, tool: 'menu', project: applied,
    stats: { type, pages, widgets, style: menu.style },
    summary: 'Applied ' + MENU_TYPES[type].label + ' preset — ' + pages + ' pages, ' + widgets + ' widgets.',
  };
}

// ---- tool: widget — focused single-widget operations ------------------------

function toolWidget(project, args = {}) {
  const op = String(args.op || '');
  if (!['duplicate', 'remove', 'move', 'resize'].includes(op)) {
    return { ok: false, tool: 'widget', error: 'unknown_op', summary: 'Unknown widget operation "' + op + '".' };
  }
  const ref = matchWidgetRef(project, args.widget || args.id || '');
  if (!ref) return { ok: false, tool: 'widget', error: 'no_widget', summary: 'No widget matches "' + String(args.widget || '') + '".' };
  const next = cloneProject(project);
  const page = (next.pages || []).find((p) => p.id === ref.pageId);
  const index = page ? (page.widgets || []).findIndex((w) => w.id === ref.id) : -1;
  if (index < 0) return { ok: false, tool: 'widget', error: 'no_widget', summary: 'Widget "' + ref.id + '" was not found.' };
  const widget = page.widgets[index];

  if (op === 'duplicate') {
    const copy = JSON.parse(JSON.stringify(widget));
    copy.id = nextWidgetId(next, widget.type);
    copy.x = Math.max(0, widget.x + num(args.dx !== undefined ? args.dx : args.x, 24));
    copy.y = Math.max(0, widget.y + num(args.dy !== undefined ? args.dy : args.y, 24));
    copy.actions = (copy.actions || []).map((a) => ({ ...a }));
    page.widgets.splice(index + 1, 0, copy);
    return { ok: true, tool: 'widget', project: next, stats: { op, widgetId: copy.id, sourceId: widget.id },
      summary: 'Duplicated "' + widget.id + '" as "' + copy.id + '".' };
  }

  if (op === 'remove') {
    const removed = new Set([widget.id]);
    for (const other of (next.pages || []).flatMap((p) => p.widgets || [])) {
      if (other.parent === widget.id) removed.add(other.id);
    }
    for (const p of next.pages || []) {
      p.widgets = (p.widgets || []).filter((w) => !removed.has(w.id));
      for (const w of p.widgets || []) {
        for (const a of w.actions || []) {
          for (const key of ACTION_WIDGET_REFS) if (removed.has(a[key])) a[key] = '';
        }
        for (const key of ['visibleIf', 'enabledIf']) {
          if (removed.has(String(w[key] || '').replace(/[^A-Za-z0-9_]/g, ''))) w[key] = '';
        }
      }
    }
    return { ok: true, tool: 'widget', project: next, stats: { op, widgetId: widget.id, removed: removed.size },
      summary: 'Removed "' + widget.id + '" and ' + (removed.size - 1) + ' child widget(s).' };
  }

  if (op === 'move') {
    widget.x = Math.max(0, Math.round(num(args.x, widget.x)));
    widget.y = Math.max(0, Math.round(num(args.y, widget.y)));
    return { ok: true, tool: 'widget', project: next, stats: { op, widgetId: widget.id, x: widget.x, y: widget.y },
      summary: 'Moved "' + widget.id + '" to (' + widget.x + ', ' + widget.y + ').' };
  }

  widget.w = Math.max(8, Math.round(num(args.w, widget.w)));
  widget.h = Math.max(8, Math.round(num(args.h, widget.h)));
  return { ok: true, tool: 'widget', project: next, stats: { op, widgetId: widget.id, w: widget.w, h: widget.h },
    summary: 'Resized "' + widget.id + '" to ' + widget.w + ' × ' + widget.h + '.' };
}

// ---- tool: usage — explain generated value reads ----------------------------

const VALUE_GETTERS = {
  bool: ['checkbox', 'switch', 'toggle', 'hotkey', 'radio'],
  float: ['slider', 'number', 'progress', 'rating', 'stepper', 'sparkline', 'progressring'],
  text: ['input', 'textarea', 'password', 'text', 'combo', 'searchbox', 'taginput', 'badge', 'stat'],
};

function getterKind(type) {
  for (const [kind, types] of Object.entries(VALUE_GETTERS)) if (types.includes(type)) return kind;
  return null;
}

/** Export targets are cpp/csharp/rust. The rest are illustrative adapter
 *  examples for the AI only — the app never builds or executes them. */
const USAGE_LANGUAGES = {
  cpp: { label: 'C++', get: { bool: 'kv::GetBool', float: 'kv::GetFloat', text: 'kv::GetText' }, set: 'kv::Set' },
  csharp: { label: 'C#', get: { bool: 'Kavro.GetBool', float: 'Kavro.GetFloat', text: 'Kavro.GetText' }, set: 'Kavro.Set' },
  rust: { label: 'Rust', get: { bool: 'k.get_bool', float: 'k.get_float', text: 'k.get_text' }, set: 'k.set' },
  javascript: { label: 'JavaScript', get: { bool: 'wicked.getBool', float: 'wicked.getFloat', text: 'wicked.getText' }, set: 'wicked.set' },
  typescript: { label: 'TypeScript', get: { bool: 'wicked.getBool', float: 'wicked.getFloat', text: 'wicked.getText' }, set: 'wicked.set' },
  python: { label: 'Python', get: { bool: 'wicked.get_bool', float: 'wicked.get_float', text: 'wicked.get_text' }, set: 'wicked.set' },
  go: { label: 'Go', get: { bool: 'wicked.GetBool', float: 'wicked.GetFloat', text: 'wicked.GetText' }, set: 'wicked.Set' },
};

function toolUsage(project, args = {}) {
  const only = String(args.language || '').toLowerCase();
  const langs = only ? (USAGE_LANGUAGES[only] ? [only] : []) : Object.keys(USAGE_LANGUAGES);
  if (!langs.length) {
    return { ok: false, tool: 'usage', error: 'unknown_language', summary: 'Unknown language "' + only + '".' };
  }
  const wanted = String(args.widget || '').trim();
  let widgets = (project?.pages || []).flatMap((page) =>
    (page.widgets || []).filter((w) => w.type !== 'raw' && w.type !== 'custom')
      .map((w) => ({ id: w.id, type: w.type })));
  if (wanted) {
    const ref = matchWidgetRef(project, wanted);
    widgets = ref ? widgets.filter((w) => w.id === ref.id) : [];
  } else {
    widgets = widgets.filter((w) => getterKind(w.type));
  }
  if (!widgets.length) {
    return { ok: true, tool: 'usage', snippets: [], text: 'No readable widget values found.',
      summary: 'No matching widget with a readable value was found.' };
  }
  const snippets = widgets.map((w) => {
    const kind = getterKind(w.type) || 'text';
    const q = '"' + w.id + '"';
    const entry = { widgetId: w.id, type: w.type, kind };
    for (const lang of langs) entry[lang] = USAGE_LANGUAGES[lang].get[kind] + '(' + q + ')';
    return entry;
  });
  const lines = snippets.map((s) =>
    s.widgetId + ' [' + s.kind + ']  ' + langs.map((l) => USAGE_LANGUAGES[l].label + ' ' + s[l]).join('  |  '));
  const illustrative = langs.some((l) => !['cpp', 'csharp', 'rust'].includes(l));
  return {
    ok: true, tool: 'usage', snippets, languages: langs,
    text: 'Widget value reads:\n' + lines.join('\n')
      + (illustrative ? '\nNote: JavaScript/TypeScript/Python/Go use a generic wicked adapter; export targets remain C++/C#/Rust.' : ''),
    summary: 'Widget reads: ' + snippets.slice(0, 3).map((s) =>
      s.widgetId + ' → ' + langs.map((l) => s[l]).join(' / ')).join('; ')
      + (snippets.length > 3 ? ' …' : '')
      + (illustrative ? ' (JS/TS/Python/Go illustrative only)' : ''),
  };
}

// ---- tool: snippet — small offline examples in several languages ------------

function toolSnippet(project, args = {}) {
  const lang = String(args.language || 'cpp').toLowerCase();
  const spec = USAGE_LANGUAGES[lang];
  if (!spec) return { ok: false, tool: 'snippet', error: 'unknown_language', summary: 'Unknown language "' + lang + '".' };
  const op = String(args.op || 'read');
  if (!['read', 'react', 'set'].includes(op)) {
    return { ok: false, tool: 'snippet', error: 'unknown_op', summary: 'Unknown snippet operation "' + op + '".' };
  }
  const ref = args.widget ? matchWidgetRef(project, args.widget) : null;
  const id = ref ? ref.id : String(args.id || args.widget || 'MyWidget').replace(/[^A-Za-z0-9_]/g, '') || 'MyWidget';
  const kind = ref ? (getterKind(ref.type) || 'text') : (args.kind === 'bool' || args.kind === 'float' ? args.kind : 'text');
  const q = '"' + id + '"';
  const get = spec.get[kind] + '(' + q + ')';
  const target = '"' + String(args.target || 'Status').replace(/[^A-Za-z0-9_]/g, '') + '"';
  const value = '"' + String(args.value || 'Ready').replace(/"/g, '\\"') + '"';
  let code;
  if (op === 'read') {
    const decl = {
      cpp: 'auto value = ', csharp: 'var value = ', rust: 'let value = ',
      javascript: 'const value = ', typescript: 'const value = ', python: 'value = ', go: 'value := ',
    }[lang];
    code = decl + get + ({ cpp: ';', csharp: ';', rust: ';', javascript: ';', typescript: ';', go: '' }[lang] || '');
  } else if (op === 'react') {
    const cond = kind === 'bool' ? get : (get + (lang === 'rust' ? ' > 0.0' : ' > 0'));
    code = lang === 'python'
      ? 'if ' + cond + ':\n    pass'
      : 'if (' + cond + ') { /* react here */ }';
  } else {
    const call = spec.set + '(' + target + ', ' + value + ')';
    code = call + ({ python: '', go: '' }[lang] !== undefined ? '' : ';');
  }
  const note = ['cpp', 'csharp', 'rust'].includes(lang) ? '' :
    '\n// Illustrative adapter only — export targets are C++/C#/Rust.';
  return {
    ok: true, tool: 'snippet', language: lang, code: code + note,
    summary: spec.label + ' ' + op + ': ' + code.replace(/\s*\n\s*/g, ' ').trim(),
  };
}

// ---- doctor repair primitives ----------------------------------------------

const ACTION_PAGE_REFS = ['page', 'pageId', 'targetPage'];
const ACTION_WIDGET_REFS = ['target', 'userField', 'passField', 'keyField', 'widget', 'widgetId'];

function repairResult(project, changed, summary, stats = {}) {
  return { changed, project, summary, stats };
}

/** Give repeated page/widget IDs a unique suffix. The first occurrence is kept
 *  so all existing references continue to resolve. */
function repairDuplicateIds(project) {
  const next = cloneProject(project);
  const usedPages = new Set();
  const usedWidgets = new Set();
  const renamed = [];
  for (const page of next.pages || []) {
    if (usedPages.has(page.id)) {
      const old = page.id;
      let n = 2, id;
      do { id = sanitizeId(old + '_' + n++); } while (usedPages.has(id));
      page.id = id;
      renamed.push('page ' + old + ' → ' + id);
    }
    usedPages.add(page.id);
    for (const widget of page.widgets || []) {
      if (usedWidgets.has(widget.id)) {
        const old = widget.id;
        let n = 2, id;
        do { id = sanitizeId(old + '_' + n++); } while (usedWidgets.has(id));
        widget.id = id;
        renamed.push('widget ' + old + ' → ' + id);
      }
      usedWidgets.add(widget.id);
    }
  }
  if (!renamed.length) return repairResult(next, 0, 'No duplicate IDs to rename.');
  return repairResult(next, renamed.length,
    'Renamed ' + renamed.length + ' duplicate ID(s): ' + renamed.slice(0, 4).join(', ') + '.',
    { renamed });
}

/** Balance @widget/@endwidget and @page/@endpage pairs in embedded code. */
function repairMarkers(project) {
  const next = cloneProject(project);
  const balanced = (code, openRe, closeRe, openLine, closeLine) => {
    const opens = (code.match(openRe) || []).length;
    const closes = (code.match(closeRe) || []).length;
    if (opens === closes) return { code, changed: 0 };
    let out = code;
    if (opens > closes) {
      out = out.replace(/\s*$/, '') + '\n' + Array(opens - closes).fill(closeLine).join('\n') + '\n';
    } else {
      out = Array(closes - opens).fill(openLine).join('\n') + '\n' + out;
    }
    return { code: out, changed: Math.abs(opens - closes) };
  };
  let changed = 0;
  for (const page of next.pages || []) {
    for (const widget of page.widgets || []) {
      const slot = typeof widget.code === 'string' ? 'code' : (typeof widget.props?.code === 'string' ? 'props' : null);
      if (!slot) continue;
      const code = slot === 'code' ? widget.code : widget.props.code;
      const widgets = balanced(code, /@widget\b/g, /@endwidget\b/g,
        '// @widget ' + widget.id, '// @endwidget');
      const pages = balanced(widgets.code, /@page\b/g, /@endpage\b/g,
        '// @page ' + page.id + ' "' + (page.name || page.id) + '"', '// @endpage');
      changed += widgets.changed + pages.changed;
      if (slot === 'code') widget.code = pages.code; else widget.props.code = pages.code;
    }
  }
  return repairResult(next, changed, changed
    ? 'Rebalanced ' + changed + ' code marker(s).'
    : 'All code markers are already balanced.', { markers: changed });
}

/** Point startPage at a real page when it is missing or stale. */
function repairStartPage(project) {
  const next = cloneProject(project);
  const pages = next.pages || [];
  if (!pages.length) return repairResult(next, 0, 'No pages exist to choose a start page from.');
  if (next.startPage && pages.some((p) => p.id === next.startPage)) {
    return repairResult(next, 0, 'Start page is already valid.');
  }
  const id = pages[0].id;
  next.startPage = id;
  return repairResult(next, 1, 'Set start page to "' + id + '".', { startPage: id });
}

/** Drop unusable actions and clear dangling widget/page references. */
function repairBrokenActions(project) {
  const next = cloneProject(project);
  const pageIds = new Set((next.pages || []).map((p) => p.id));
  const widgetIds = new Set();
  for (const page of next.pages || []) for (const w of page.widgets || []) widgetIds.add(w.id);
  let changed = 0;
  for (const page of next.pages || []) {
    for (const widget of page.widgets || []) {
      if (Array.isArray(widget.actions)) {
        const kept = [];
        for (const action of widget.actions) {
          if (!action || !ACTIONS[action.type]) { changed++; continue; }
          let unusable = false;
          for (const key of ACTION_PAGE_REFS) {
            if (action[key] && !pageIds.has(action[key])) { action[key] = ''; changed++; }
          }
          for (const key of ACTION_WIDGET_REFS) {
            if (action[key] && !widgetIds.has(action[key])) {
              if (action.type === 'set' || action.type === 'toggle') { unusable = true; changed++; }
              else { action[key] = ''; changed++; }
            }
          }
          if (!unusable) kept.push(action);
        }
        widget.actions = kept;
      }
      for (const key of ['visibleIf', 'enabledIf']) {
        if (typeof widget[key] === 'string' && widget[key]) {
          const ref = widget[key].replace(/[^A-Za-z0-9_]/g, '');
          if (ref && !widgetIds.has(ref)) { widget[key] = ''; changed++; }
        }
      }
      if (widget.parent && !widgetIds.has(widget.parent)) { widget.parent = ''; changed++; }
    }
  }
  return repairResult(next, changed, changed
    ? 'Repaired ' + changed + ' broken action/reference(s).'
    : 'No broken actions or references found.', { references: changed });
}

/** Raise foreground colours that fail the doctor's contrast check. */
function repairContrast(project) {
  const next = cloneProject(project);
  const pick = (path) => path.startsWith('style.')
    ? next.style[path.slice(6)] : next.window[path.slice(7)];
  const put = (path, value) => {
    if (path.startsWith('style.')) next.style[path.slice(6)] = value;
    else next.window[path.slice(7)] = value;
  };
  let changed = 0;
  for (const finding of contrastFindings(next)) {
    if (!finding.contrast) continue;
    const { fgPath, bgPath } = finding.contrast;
    const bg = pick(bgPath);
    const best = contrastRatio('#FFFFFF', bg) >= contrastRatio('#0B0F17', bg) ? '#FFFFFF' : '#0B0F17';
    put(fgPath, best);
    changed++;
  }
  return repairResult(next, changed, changed
    ? 'Raised ' + changed + ' foreground colour(s) for contrast.'
    : 'Contrast is already acceptable.', { contrast: changed });
}

// ---- composite: doctor.fix — plan / act / verify loop -----------------------

function workflowDoctorFix(project, args = {}) {
  const steps = [];
  const before = toolDoctor(project, args);
  steps.push({ step: steps.length + 1, tool: 'doctor', summary: before.summary, counts: before.counts });
  const found = before.findings || [];
  const flagged = (re) => found.some((f) => re.test(f.message));

  let current = project;
  let totalChanged = 0;

  // Geometry is always attempted first; this preserves the original plan shape.
  const repairable = new Set(
    found.filter((f) => f.widgetId && /outside|clipped|negative|smaller than 8px|non-finite/i.test(f.message))
      .map((f) => f.widgetId)
  );
  const fixArgs = { op: 'fixGeometry', selector: repairable.size ? { ids: [...repairable] } : {} };
  const geometry = toolBulkEdit(current, fixArgs);
  if (geometry.project) current = geometry.project;
  const geometryChanged = geometry.stats?.changed || 0;
  totalChanged += geometryChanged;
  steps.push({ step: steps.length + 1, tool: 'bulkEdit', summary: geometry.summary, changed: geometryChanged });

  // Structural repairs are only planned when the matching finding is present.
  const repairs = [
    ['duplicate', /duplicate/i, repairDuplicateIds],
    ['markers', /unbalanced @/i, repairMarkers],
    ['startPage', /no start page|start page .* does not exist/i, repairStartPage],
    ['actions', /unknown action type|points to missing|has no .* widget selected/i, repairBrokenActions],
    ['contrast', /low contrast/i, repairContrast],
  ];
  for (const [label, pattern, repair] of repairs) {
    if (!flagged(pattern)) continue;
    const result = repair(current);
    if (!result || !result.changed) continue;
    current = result.project;
    totalChanged += result.changed;
    steps.push({ step: steps.length + 1, tool: 'doctor.fix', label, summary: result.summary, changed: result.changed });
  }

  const after = toolDoctor(current, args);
  steps.push({ step: steps.length + 1, tool: 'doctor', summary: after.summary, counts: after.counts });

  return {
    ok: true,
    tool: 'doctor.fix',
    project: current,
    stats: { ...(geometry.stats || {}), changed: totalChanged, repairs: steps.length - 2 },
    steps,
    findings: after.findings,
    summary: 'Doctor applied ' + totalChanged + ' repair(s) across ' + (steps.length - 2) + ' step(s). ' + after.summary,
  };
}

// ---- composite: batch — sequential multi-tool plan -------------------------

/** Replace cheap reference tokens with ids discovered by earlier plan steps. */
function resolveRefs(value, ctx) {
  if (typeof value === 'string') {
    if (value === '$last' || value === '$lastWidget' || value === 'it') return ctx.lastWidgetId || value;
    if (value === '$lastPage') return ctx.lastPageId || value;
    return value;
  }
  if (Array.isArray(value)) return value.map((entry) => resolveRefs(entry, ctx));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, entry] of Object.entries(value)) out[key] = resolveRefs(entry, ctx);
    return out;
  }
  return value;
}

function stepWidgetIds(result) {
  const stats = result.stats || {};
  if (Array.isArray(stats.widgetIds)) return stats.widgetIds;
  if (Array.isArray(stats.ids)) return stats.ids;
  if (stats.widgetId) return [stats.widgetId];
  return [];
}

function toolLoaderStyle(project, args = {}) {
  const op = String(args.op || (args.style ? 'apply' : 'list')).toLowerCase();
  if (op === 'list') {
    const styles = loaderStyleInfo();
    return {
      ok: true, tool: 'loaderStyle', styles,
      summary: 'Loader styles (' + styles.length + '): ' + styles.map((x) => x.name + ' (' + x.id + ')').join(', ') + '.',
    };
  }
  if (!['apply', 'surprise', 'palette', 'addpage', 'export', 'import'].includes(op)) {
    return { ok: false, tool: 'loaderStyle', error: 'unknown_op', summary: 'Loader style op must be list, apply, surprise, palette, addPage, export or import.' };
  }
  const options = {
    title: args.title || project.name, percent: args.percent, tagline: args.tagline,
    status: args.status, accent: args.accent, accent2: args.accent2, bg: args.bg,
    showActions: args.showActions === false || args.showActions === 'false' ? false : undefined,
    versionText: args.versionText, footerText: args.footerText,
    cancelText: args.cancelText, retryText: args.retryText,
  };
  let style = null;
  if (op === 'import') {
    style = parseLoaderStyle(args.json || args.style);
    if (!style) return { ok: false, tool: 'loaderStyle', error: 'invalid_style_json', summary: 'That loader-style JSON is not valid. Export one first with op=export.' };
  } else if (op === 'surprise') {
    style = pickLoaderStyle(args.seed || args.title || project.name || 'wicked');
  } else {
    style = findLoaderStyle(args.style || args.id || args.name);
  }
  if (!style) {
    return {
      ok: false, tool: 'loaderStyle', error: 'unknown_style',
      summary: 'Unknown loader style "' + String(args.style || '') + '". Try: ' + LOADER_STYLES.map((x) => x.id).join(', ') + '.',
    };
  }
  if (op === 'export') {
    const json = serializeLoaderStyle(style, {
      ...(options.accent ? { accent: options.accent } : {}),
      ...(options.accent2 ? { accent2: options.accent2 } : {}),
      ...(options.bg ? { bg: options.bg } : {}),
      ...(options.tagline ? { tagline: options.tagline } : {}),
      ...(options.status ? { status: options.status } : {}),
    });
    return { ok: true, tool: 'loaderStyle', json, stats: { style: style.id }, summary: 'Exported ' + style.name + ' loader style JSON. Share it or import it later with op=import.' };
  }
  const next = cloneProject(project);
  if (op === 'palette') {
    applyLoaderPalette(next, style, options);
    return { ok: true, tool: 'loaderStyle', project: next, stats: { style: style.id, op }, summary: 'Applied the ' + style.name + ' palette only — pages untouched. Review, then Apply or Discard.' };
  }
  if (op === 'addpage') {
    addLoaderStylePage(next, style, { ...options, makeStart: args.makeStart === true });
    return { ok: true, tool: 'loaderStyle', project: next, stats: { style: style.id, op, pages: next.pages.length }, summary: 'Added ' + style.name + ' as a new page (' + next.pages.length + ' pages total). Review, then Apply or Discard.' };
  }
  applyLoaderStyle(next, style, { ...options, title: options.title || style.name });
  return {
    ok: true, tool: 'loaderStyle', project: next,
    stats: { style: style.id, layout: style.layout, widgets: next.pages[0].widgets.length },
    summary: 'Built the ' + style.name + ' loader style (' + next.pages[0].widgets.length + ' widgets). Review, then Apply or Discard.',
  };
}

function toolCapabilities(project, args = {}) {
  const op = String(args.op || 'report').toLowerCase();
  if (op === 'report') {
    return { ok: true, tool: 'capabilities', report: capabilityReport(), summary: capabilitySummary() };
  }
  if (op === 'exportcheck') {
    const r = exportReadiness(project);
    return {
      ok: r.ok, tool: 'capabilities', readiness: r,
      summary: (r.ok ? 'Export ready: ' : 'Export blocked: ') + r.language + (r.backend ? ' / ' + r.backend : '') +
        ', ' + r.widgets + ' widgets, ' + (r.uiOnly ? 'UI-only' : 'NOT UI-only') + '.' +
        (r.errors.length ? ' Errors: ' + r.errors.join(' ') : '') +
        (r.warnings.length ? ' Warnings: ' + r.warnings.join(' ') : ''),
    };
  }
  if (op === 'share') {
    const json = serializeProjectBundle(project, project.assets || []);
    return { ok: true, tool: 'capabilities', json, fileName: bundleFileName(project), summary: 'Community bundle ready: ' + bundleFileName(project) + ' (' + json.length + ' chars). Share the file; anyone can import it here.' };
  }
  if (op === 'importbundle') {
    try {
      const parsed = parseProjectBundle(args.json || '');
      return { ok: true, tool: 'capabilities', project: parsed.project, summary: 'Imported bundle "' + (parsed.project.name || 'project') + '". Review, then Apply or Discard.' };
    } catch (e) {
      return { ok: false, tool: 'capabilities', error: 'invalid_bundle', summary: 'That bundle is not valid: ' + e.message };
    }
  }
  if (op === 'drawing') {
    if (!String(args.description || '').trim()) {
      return { ok: false, tool: 'capabilities', error: 'no_description', summary: 'Describe the drawing one control per line, e.g. "slider: Volume" then "button: Start".' };
    }
    const { project: next, controls } = drawingProject(args.description, { name: args.name });
    return { ok: true, tool: 'capabilities', project: next, stats: { controls }, summary: 'Built ' + controls + ' controls from your drawing. Review, then Apply or Discard.' };
  }
  return { ok: false, tool: 'capabilities', error: 'unknown_op', summary: 'Capabilities op must be report, exportCheck, share, importBundle or drawing.' };
}

function toolLoginFlow(project, args = {}) {
  if (args.style === 'flow') args = { ...args, op: 'flow', style: undefined };
  if (args.style === 'list') args = { ...args, op: 'list', style: undefined };
  const op = String(args.op || (args.style ? 'apply' : 'list')).toLowerCase();
  if (op === 'list') {
    const styles = loginStyleInfo();
    return { ok: true, tool: 'loginFlow', styles, flows: FLOW_KINDS,
      summary: 'Login styles (' + styles.length + '): ' + styles.map((x) => x.name + ' (' + x.id + ')').join(', ') +
        '. Flows: ' + FLOW_KINDS.join(', ') + '. UI templates only — sign-in navigates pages, nothing stores or sends credentials.' };
  }
  const next = cloneProject(project);
  const options = { title: args.title || project.name, tagline: args.tagline, mode: args.mode,
    showRemember: args.showRemember === false ? false : undefined, signInText: args.signInText,
    userLabel: args.userLabel, passLabel: args.passLabel, percent: args.percent,
    forgotUrl: args.forgotUrl, registerUrl: args.registerUrl, helpUrl: args.helpUrl,
    forgotPage: args.forgotPage, registerPage: args.registerPage, helpPage: args.helpPage,
    products: args.products, nav: args.nav === false ? false : undefined };
  if (op === 'flow') {
    buildLoginFlow(next, { ...options, style: args.style, kind: args.kind });
    const audit = auditRedirects(next);
    return { ok: true, tool: 'loginFlow', project: next,
      stats: { pages: next.pages.length, kind: args.kind || 'login-products-launch', redirectProblems: audit.problems.length },
      summary: 'Built login flow (' + next.pages.map((p) => p.id).join(' → ') + ') with redirect buttons wired. Review, then Apply or Discard.' };
  }
  if (op === 'apply' || op === 'addpage') {
    const style = findLoginStyle(args.style || args.id || args.name);
    if (!style) return { ok: false, tool: 'loginFlow', error: 'unknown_style',
      summary: 'Unknown login style "' + String(args.style || '') + '". Try: ' + LOGIN_STYLES.map((x) => x.id).join(', ') + '.' };
    if (op === 'addpage') {
      const temp = cloneProject(project);
      applyLoginStyle(temp, style, { ...options, nextPage: args.nextPage || temp.startPage });
      const page = temp.pages[0];
      const ids = new Set(next.pages.map((p) => p.id));
      let pageId = 'login'; let n = 2;
      while (ids.has(pageId)) pageId = 'login_' + (n++);
      page.id = pageId;
      next.pages = [...next.pages, page];
      return { ok: true, tool: 'loginFlow', project: next, stats: { style: style.id, pageId },
        summary: 'Added ' + style.name + ' as page "' + pageId + '". Review, then Apply or Discard.' };
    }
    applyLoginStyle(next, style, { ...options, nextPage: args.nextPage || 'login' });
    return { ok: true, tool: 'loginFlow', project: next, stats: { style: style.id },
      summary: 'Built the ' + style.name + ' login page (UI template only). Review, then Apply or Discard.' };
  }
  return { ok: false, tool: 'loginFlow', error: 'unknown_op', summary: 'Login flow op must be list, apply, addPage or flow.' };
}

function toolRedirect(project, args = {}) {
  const op = String(args.op || 'audit').toLowerCase();
  if (op === 'audit' || op === 'check') {
    const audit = auditRedirects(project);
    return { ok: audit.ok, tool: 'redirect', audit,
      summary: audit.ok
        ? 'Redirect audit clean: ' + audit.buttons + ' navigation/link button(s) across ' + audit.pages + ' page(s), all targets exist and links are https.'
        : 'Redirect problems: ' + audit.problems.map((p) => p.message).join(' ') };
  }
  const next = cloneProject(project);
  if (op === 'add' || op === 'button') {
    const result = addRedirectButton(next, args);
    if (!result.ok) return { ok: false, tool: 'redirect', error: result.error, summary: result.summary };
    return { ok: true, tool: 'redirect', project: next, stats: { widgetId: result.widgetId, target: result.target },
      summary: result.summary + ' Review, then Apply or Discard.' };
  }
  if (op === 'nav' || op === 'navbar') {
    const result = wireNavBar(next);
    if (!result.ok) return { ok: false, tool: 'redirect', error: result.error, summary: result.summary };
    return { ok: true, tool: 'redirect', project: next, stats: { added: result.added },
      summary: result.summary + ' Review, then Apply or Discard.' };
  }
  if (op === 'validateurl') {
    const check = validateSafeUrl(args.url);
    return { ok: check.ok, tool: 'redirect', url: check.url || null,
      summary: check.ok ? 'Safe https link: ' + check.url : check.error };
  }
  return { ok: false, tool: 'redirect', error: 'unknown_op', summary: 'Redirect op must be audit, add, nav or validateUrl.' };
}

function toolTrainerPreset(project, args = {}) {
  const op = String(args.op || (args.preset || args.style ? 'apply' : 'list')).toLowerCase();
  if (op === 'list') {
    const presets = trainerPresetInfo();
    return { ok: true, tool: 'trainerPreset', presets,
      summary: 'Single-player trainer presets (' + presets.length + '): ' + presets.map((x) => x.name + ' (' + x.id + ')').join(', ') +
        '. UI/config state only — no memory editing, injection or online use.' };
  }
  if (op !== 'apply') return { ok: false, tool: 'trainerPreset', error: 'unknown_op', summary: 'Trainer preset op must be list or apply.' };
  const preset = findTrainerPreset(args.preset || args.style || args.id || args.name);
  if (!preset) return { ok: false, tool: 'trainerPreset', error: 'unknown_preset',
    summary: 'Unknown trainer preset "' + String(args.preset || args.style || '') + '". Try: ' + TRAINER_PRESETS.map((x) => x.id).join(', ') + '.' };
  const next = cloneProject(project);
  applyTrainerPreset(next, preset, { title: args.title || project.name, profiles: args.profiles });
  return { ok: true, tool: 'trainerPreset', project: next,
    stats: { preset: preset.id, pages: next.pages.length, singlePlayerOnly: true },
    summary: 'Built ' + preset.name + ' (Trainer/Hotkeys/Profiles, single-player UI only). Review, then Apply or Discard.' };
}

function toolLicensing(project, args = {}) {
  const op = String(args.op || 'flow').toLowerCase();
  if (op === 'env') {
    return { ok: true, tool: 'licensing', text: licensingEnvTemplate(args.provider),
      summary: 'Licensing .env template (names only). Real seller/API keys go in your host .env — never in chat or the client.' };
  }
  if (op === 'scaffold' || op === 'client') {
    return { ok: true, tool: 'licensing', text: licensingClientScaffold({ appName: args.title || project.name }),
      summary: 'Licensing client scaffold ready. It sends the entered key + HWID hash to YOUR backend; secrets stay server-side. Live proof needs your backend keys.' };
  }
  if (op === 'checkkey' || op === 'mask') {
    const check = validateKeyFormat(args.key || '');
    return { ok: check.ok, tool: 'licensing', masked: check.masked,
      summary: check.ok ? 'Key format looks right. Display/log it only as ' + check.masked + '.' : check.error };
  }
  if (op === 'auditentry') {
    const entry = licensingAuditEntry(args.event || 'hwid-reset', args);
    return { ok: true, tool: 'licensing', entry, summary: 'Audit entry (masked): ' + JSON.stringify(entry) };
  }
  if (op === 'flow' || op === 'apply') {
    const next = cloneProject(project);
    buildLicensingFlow(next, { title: args.title || project.name, plan: args.plan, expiry: args.expiry,
      deviceLimit: args.deviceLimit, supportUrl: args.supportUrl, startPage: args.startPage });
    return { ok: true, tool: 'licensing', project: next, stats: { pages: next.pages.length },
      summary: 'Built licensing pages (Redeem → Key Status → Device/HWID → Admin) with masked key/HWID display. UI only — wire your backend with host .env keys. Review, then Apply or Discard.' };
  }
  return { ok: false, tool: 'licensing', error: 'unknown_op', summary: 'Licensing op must be flow, env, scaffold, checkKey or auditEntry.' };
}

function toolPlugins(project, args = {}) {
  const op = String(args.op || 'list').toLowerCase();
  if (op === 'apis' || op === 'keyless') {
    const apis = keylessApiInfo();
    return { ok: true, tool: 'plugins', apis,
      summary: 'Keyless APIs (no signup, no key): ' + apis.map((a) => a.name).join(', ') +
        '. URL builders only — offline tools never fetch. Respect rate limits; no IP/proxy rotation to dodge limits.' };
  }
  if (op === 'url') {
    const result = keylessUrl(args.api || args.id, args);
    return { ok: result.ok, tool: 'plugins', url: result.url || null, summary: result.summary };
  }
  if (op === 'list') {
    const installed = (project.plugins || []).map((p) => ({ id: p.id, name: p.name, version: p.version, enabled: !!p.enabled, permissions: p.permissions }));
    const contributions = pluginContributions(project);
    const counts = Object.entries(contributions).map(([k, v]) => k + ': ' + v.length).join(', ');
    return { ok: true, tool: 'plugins', plugins: installed, contributions,
      summary: installed.length
        ? 'Plugins: ' + installed.map((p) => p.name + ' v' + p.version + ' (' + (p.enabled ? 'enabled' : 'disabled') + ')').join(', ') + '. Active contributions — ' + counts + '.'
        : 'No plugins installed. Plugins are declarative data (templates/themes/presets/chips), install disabled, and never run code.' };
  }
  const next = cloneProject(project);
  if (op === 'install') {
    const manifest = args.manifest || (args.json ? parsePlugin(args.json) : null);
    if (!manifest) return { ok: false, tool: 'plugins', error: 'invalid_manifest', summary: 'That plugin manifest JSON is not valid. Plugins are declarative data with id, name, version, permissions and contributes.' };
    const result = installPlugin(next, manifest);
    if (!result.ok) return { ok: false, tool: 'plugins', error: 'invalid_manifest', summary: result.summary };
    return { ok: true, tool: 'plugins', project: next, stats: { plugin: result.plugin.id, enabled: false },
      summary: result.summary + ' Review, then Apply or Discard.' };
  }
  if (op === 'enable' || op === 'disable') {
    const result = setPluginEnabled(next, args.id || args.plugin, op === 'enable');
    if (!result.ok) return { ok: false, tool: 'plugins', error: result.error, summary: result.summary };
    return { ok: true, tool: 'plugins', project: next, summary: result.summary + ' Review, then Apply or Discard.' };
  }
  if (op === 'remove') {
    const result = removePlugin(next, args.id || args.plugin);
    if (!result.ok) return { ok: false, tool: 'plugins', error: result.error, summary: result.summary };
    return { ok: true, tool: 'plugins', project: next, summary: result.summary + ' Review, then Apply or Discard.' };
  }
  return { ok: false, tool: 'plugins', error: 'unknown_op', summary: 'Plugins op must be list, install, enable, disable, remove, apis or url.' };
}

// ---- assistant: talk / plan / create / edit / explain / build-check ---------
// Offline and honest: this runs the deterministic local tools. Provider-backed
// chat (user's own key, host-held) can call the same tools; nothing here
// pretends a model answered when it did not.

function assistantPlan(description) {
  const text = String(description || '').toLowerCase();
  const steps = ['Understand the request and pick pages/widgets'];
  if (/login|sign in|key/.test(text)) steps.push('Build login/redeem pages with redirect buttons');
  if (/trainer|hotkey|profile/.test(text)) steps.push('Apply a single-player trainer preset (UI state only)');
  if (/loader|loading|splash/.test(text)) steps.push('Apply a loader style');
  steps.push('Add/edit widgets, pages and actions', 'Validate + doctor + redirect audit', 'Export check (language/backend/UI-only)', 'Review diff, then Apply or Discard (undo-safe)');
  return steps;
}

function assistantCreate(project, args) {
  const description = String(args.description || args.text || '').trim();
  if (!description) return { ok: false, tool: 'assistant', error: 'no_description',
    summary: 'Describe what to build, e.g. "a login flow with product selection" or one control per line like "slider: Volume".' };
  const lower = description.toLowerCase();
  const title = args.title || args.name || project.name || 'Wicked';
  if (/redeem|licen[cs]e|hwid|activate.*key/.test(lower)) {
    return toolLicensing(project, { op: 'flow', title });
  }
  if (/trainer|hotkey|single[- ]player/.test(lower)) {
    const preset = TRAINER_PRESETS.find((t) => lower.includes(t.id) || lower.includes(t.name.toLowerCase())) || TRAINER_PRESETS[0];
    return toolTrainerPreset(project, { op: 'apply', preset: preset.id, title });
  }
  if (/login|sign in/.test(lower)) {
    const style = LOGIN_STYLES.find((s) => lower.includes(s.id) || lower.includes(s.name.toLowerCase()));
    if (/flow|product|page|launch|welcome/.test(lower)) {
      return toolLoginFlow(project, { op: 'flow', style: style?.id, title,
        kind: /welcome/.test(lower) ? 'welcome-login-home' : /key/.test(lower) ? 'key-products-launch' : 'login-products-launch' });
    }
    return toolLoginFlow(project, { op: 'apply', style: style?.id || 'login-aurora', title });
  }
  const loaderHit = LOADER_STYLES.find((s) => lower.includes(s.id) || lower.includes(s.name.toLowerCase()));
  if (loaderHit || /\b(loader|loading|splash)\b/.test(lower)) {
    return toolLoaderStyle(project, { op: 'apply', style: loaderHit?.id || pickLoaderStyle(description).id, title });
  }
  if (/[:;]|\n/.test(description)) {
    return toolCapabilities(project, { op: 'drawing', description, name: title });
  }
  // "a settings page with a volume slider and a save button" style requests.
  const types = ['slider', 'button', 'toggle', 'checkbox', 'input', 'password', 'combo', 'progress', 'badge', 'text', 'header'];
  const found = types.filter((t) => new RegExp('\\b' + t + 's?\\b').test(lower));
  if (found.length) {
    const lines = found.map((t) => {
      const label = new RegExp('([a-z][a-z ]{0,24}?)\\s+' + t + '\\b').exec(lower)?.[1]?.trim();
      return t + ': ' + (label ? label.replace(/\b(a|an|the|with|and)\b/g, '').trim() || t : t);
    });
    return toolCapabilities(project, { op: 'drawing', description: lines.join('\n'), name: title });
  }
  return { ok: false, tool: 'assistant', error: 'unclear_description',
    summary: 'I could not turn that into UI offline — no silent fallback. Try naming a login flow, loader style, trainer preset, redeem pages, or list controls like "slider: Volume; button: Save".' };
}

function toolAssistant(project, args = {}) {
  const op = String(args.op || 'talk').toLowerCase();
  const context = (args.context && typeof args.context === 'object') ? args.context : {};
  const history = Array.isArray(context.history) ? context.history.slice(-12) : [];
  if (op === 'talk' || op === 'chat') {
    const message = String(args.message || args.text || '').trim();
    const goal = String(args.goal || context.goal || '').trim();
    const routed = message ? detectToolRequestInner(message, project) : null;
    const reply = !message
      ? 'Tell me what to build or change — a login flow, loader style, trainer preset, redeem pages, or an edit like "add a volume slider". I run offline local tools; provider chat needs your own key.'
      : routed && routed.tool !== 'assistant'
        ? 'I can do that with the local ' + routed.tool + ' tool. Say "do it" (or use op=edit) and I will prepare a reviewable change — nothing applies without your Apply.'
        : 'I heard: "' + message.slice(0, 160) + '". Offline I can create login flows, loaders, trainer presets and redeem pages, edit widgets/pages/actions, explain this project, and run build checks. Name one and I will plan it.';
    return { ok: true, tool: 'assistant', reply, offline: true,
      context: { goal: goal || message, history: [...history, { role: 'user', text: message }, { role: 'assistant', text: reply }] },
      suggestions: ['/login flow', '/loader aurora-orbit', '/trainer trainer-story', '/redeem', '/redirect audit', '/buttons audit', '/vfx audit', '/themepack theme-wicked-aurora', 'assistant buildCheck'],
      summary: reply };
  }
  if (op === 'plan') {
    const steps = assistantPlan(args.description || args.message || context.goal);
    return { ok: true, tool: 'assistant', steps, offline: true,
      context: { goal: String(args.description || context.goal || ''), history },
      summary: 'Plan: ' + steps.map((s, i) => (i + 1) + ') ' + s).join(' ') };
  }
  if (op === 'create' || op === 'build') {
    const result = assistantCreate(project, args);
    return { ...result, tool: 'assistant', via: result.tool, offline: true,
      summary: result.summary + (result.project ? ' Next: validate/build-check, then export (F6 test, F5 build on Windows).' : '') };
  }
  if (op === 'edit') {
    const instruction = String(args.instruction || args.message || args.text || '').trim();
    if (!instruction) return { ok: false, tool: 'assistant', error: 'no_instruction', summary: 'Say what to edit, e.g. "add a save button" or "apply neon tunnel loader".' };
    const routed = detectToolRequestInner(instruction, project);
    if (!routed || routed.tool === 'assistant') {
      return { ok: false, tool: 'assistant', error: 'unclear_edit',
        summary: 'I could not map that edit to a local tool — nothing was changed (no silent fallback). Try "add a <widget>", "rename all X to Y", "/loader <style>", "/login flow", or "tidy the page".' };
    }
    const result = runAiTool(project, routed);
    return { ...result, tool: 'assistant', via: routed.tool, offline: true };
  }
  if (op === 'explain') {
    const pages = (project.pages || []).map((page) => {
      const kinds = {};
      for (const w of page.widgets || []) kinds[w.type] = (kinds[w.type] || 0) + 1;
      const actions = (page.widgets || []).flatMap((w) => (w.actions || []).map((a) => a.type));
      return { id: page.id, name: page.name, widgets: (page.widgets || []).length, kinds, actions: [...new Set(actions)] };
    });
    const audit = auditRedirects(project);
    return { ok: true, tool: 'assistant', pages, offline: true,
      summary: 'Project "' + (project.name || 'unnamed') + '" (' + (project.language || 'cpp') + (project.backend ? '/' + project.backend : '') +
        ', start: ' + (project.startPage || '?') + '): ' + pages.map((p) =>
          p.id + ' has ' + p.widgets + ' widget(s)' + (p.actions.length ? ' with ' + p.actions.join('/') + ' actions' : '')).join('; ') +
        '. Redirects: ' + (audit.ok ? 'all wired' : audit.problems.length + ' problem(s)') +
        '. Generated code draws these pages each frame; widget values are read with GetBool/GetFloat/GetText (see usage tool).' };
  }
  if (op === 'buildcheck' || op === 'build-check' || op === 'check') {
    const doctor = toolDoctor(project, {});
    const validate = toolValidate(project);
    const readiness = exportReadiness(project);
    const audit = auditRedirects(project);
    const problems = [
      ...(doctor.findings || []).filter((f) => f.severity === 'error').map((f) => f.message),
      ...(validate.errors || []),
      ...readiness.errors,
      ...audit.problems.map((p) => p.message),
    ];
    return { ok: problems.length === 0, tool: 'assistant', offline: true,
      checks: { doctor: doctor.counts || null, validateOk: validate.ok, readiness, redirectProblems: audit.problems.length },
      summary: problems.length
        ? 'Build check found ' + problems.length + ' problem(s): ' + problems.slice(0, 6).join(' ') + ' Fix with assistant op=fix, then re-check. F6 tests in-app; F5 build runs on Windows.'
        : 'Build check clean: doctor, schema, export readiness (' + readiness.language + (readiness.backend ? '/' + readiness.backend : '') +
          ', ' + readiness.widgets + ' widgets, ' + (readiness.uiOnly ? 'UI-only' : 'not UI-only') + ') and redirects all pass. F6 tests in-app; F5 build/export runs on Windows.' };
  }
  if (op === 'fix') {
    const result = workflowDoctorFix(project, args);
    return { ...result, tool: 'assistant', via: 'doctor.fix', offline: true };
  }
  return { ok: false, tool: 'assistant', error: 'unknown_op', summary: 'Assistant op must be talk, plan, create, edit, explain, buildCheck or fix.' };
}

function workflowBatch(project, args = {}) {
  const calls = (Array.isArray(args.calls) ? args.calls : []).slice(0, 12);
  if (!calls.length) return { ok: false, tool: 'batch', error: 'empty_plan', summary: 'The plan has no steps.' };
  const steps = [];
  const ctx = { lastWidgetId: null, lastPageId: null };
  let current = project;
  for (let i = 0; i < calls.length; i++) {
    const call = calls[i] || {};
    const name = String(call.tool || call.name || '');
    if (!TOOL_NAMES.has(name) || name === 'batch') {
      return { ok: false, tool: 'batch', error: 'unknown_step', steps, summary: 'Unknown plan step "' + name + '".' };
    }
    const callArgs = resolveRefs(call.args || {}, ctx);
    const result = runAiTool(current, { tool: name, args: callArgs });
    steps.push({
      step: i + 1, tool: name, summary: result.summary, ok: result.ok,
      ...(result.error ? { error: result.error } : {}),
    });
    if (!result.ok) {
      return { ok: false, tool: 'batch', error: 'step_failed', steps, summary: 'Step ' + (i + 1) + ' (' + name + ') failed: ' + result.summary };
    }
    if (result.project) {
      current = result.project;
      const ids = stepWidgetIds(result);
      if (ids.length) ctx.lastWidgetId = ids[ids.length - 1];
      if (result.stats?.pageId) ctx.lastPageId = result.stats.pageId;
      if (callArgs.page) ctx.lastPageId = callArgs.page;
      if (name === 'page' && current.pages?.length) ctx.lastPageId = current.pages.at(-1).id;
    }
  }
  return {
    ok: true,
    tool: 'batch',
    project: current,
    steps,
    stats: { steps: calls.length },
    summary: 'Ran ' + calls.length + ' offline step(s): ' + steps.map((s) => s.tool).join(' → ') + '.',
  };
}

// ---- buttons: styles, packs, audit, fix ------------------------------------
function toolButtons(project, args = {}) {
  const op = args.op || (args.pack ? 'pack' : args.style ? 'apply' : 'list');
  if (op === 'list') {
    return { ok: true, tool: 'buttons', styles: buttonStyleInfo(), packs: buttonPackInfo(),
      summary: BUTTON_STYLES.length + ' button styles and ' + BUTTON_PACKS.length + ' button packs. Try /buttons btn-aurora, /buttons pack-social, /buttons audit.' };
  }
  if (op === 'audit') {
    const report = auditButtons(project);
    return { ok: true, tool: 'buttons', ...report,
      summary: report.findings.length ? report.total + ' buttons, ' + report.findings.length + ' issue(s): ' + report.findings.slice(0, 5).map((f) => f.message).join(' ')
        : report.total + ' buttons checked — no dead, tiny, duplicate or low-contrast buttons.' };
  }
  if (op === 'export') {
    const json = serializeButtonStyle(args.style);
    if (!json) return { ok: false, tool: 'buttons', error: 'unknown_style', summary: 'Name a button style to export, e.g. btn-aurora. /buttons list shows them all.' };
    return { ok: true, tool: 'buttons', json, summary: 'Exported button style JSON. Import it later with op=import.' };
  }
  const next = cloneProject(project);
  if (op === 'fix') {
    const { fixed } = fixButtons(next);
    return { ok: true, tool: 'buttons', project: next, stats: { fixed },
      summary: fixed ? 'Fixed ' + fixed + ' button(s): bigger targets, tooltips, hand cursor. Review, then Apply or Discard.' : 'Buttons already meet the size/tooltip/cursor checks — nothing to fix.' };
  }
  if (op === 'pack') {
    const pack = findButtonPack(args.pack || args.style);
    if (!pack) return { ok: false, tool: 'buttons', error: 'unknown_pack', summary: 'Unknown button pack. Packs: ' + BUTTON_PACKS.map((x) => x.id).join(', ') + '.' };
    const result = addButtonPack(next, pack, { page: args.page });
    if (!result) return { ok: false, tool: 'buttons', error: 'no_page', summary: 'Project has no page to add buttons to.' };
    return { ok: true, tool: 'buttons', project: next, stats: result,
      summary: 'Added the ' + pack.name + ' button pack (' + result.added.length + ' buttons) to ' + result.page + '. Review, then Apply or Discard.' };
  }
  if (op === 'apply' || op === 'import') {
    const style = op === 'import' ? parseButtonStyle(args.json) : findButtonStyle(args.style || args.pack);
    if (!style) return { ok: false, tool: 'buttons', error: op === 'import' ? 'invalid_style_json' : 'unknown_style',
      summary: op === 'import' ? 'That button-style JSON is not valid. Export one first with op=export.'
        : 'Unknown button style. Styles: ' + BUTTON_STYLES.map((x) => x.id).join(', ') + '.' };
    const result = applyButtonStyle(next, style, { page: args.page, widget: args.widget });
    if (!result || !result.changed) return { ok: false, tool: 'buttons', error: 'no_buttons', summary: 'No buttons matched — add a button first, or check the page/widget name.' };
    return { ok: true, tool: 'buttons', project: next, stats: result,
      summary: 'Applied ' + style.name + ' to ' + result.changed + ' button(s). Review, then Apply or Discard.' };
  }
  return { ok: false, tool: 'buttons', error: 'unknown_op', summary: 'Buttons op must be list, apply, pack, audit, fix, export or import.' };
}


// ---- vfx: animations, effects, theme packs, widget packs ------------------
function toolVfx(project, args = {}) {
  const ref = args.preset || args.style || args.pack;
  let op = args.op;
  if (!op && ['list','audit','fix','export'].includes(ref)) op = ref;
  if (!op) op = !ref ? 'list' : findThemePack(ref) ? 'themePack' : findWidgetPack(ref) ? 'widgetPack' : findAnimPreset(ref) ? 'anim' : 'vfx';
  if (op === 'list') return { ok: true, tool: 'vfx', vfx: vfxPresetInfo(), animations: animPresetInfo(), themePacks: themePackInfo(), widgetPacks: widgetPackInfo(),
    summary: VFX_PRESETS.length + ' VFX presets, ' + ANIM_PRESETS.length + ' animation choreographies, ' + THEME_PACKS.length + ' theme packs, ' + WIDGET_PACKS.length + ' widget packs. Try /vfx vfx-matrix, /anim anim-cascade, /themepack theme-dracula-storm, /widgetpack widgets-stats-row.' };
  if (op === 'audit') { const r = auditMotion(project); return { ok: true, tool: 'vfx', ...r,
    summary: r.findings.length ? r.animated + '/' + r.total + ' widgets animated, effect ' + r.effect + ', ' + r.findings.length + ' motion issue(s): ' + r.findings.slice(0,5).map(f=>f.message).join(' ')
      : r.animated + '/' + r.total + ' widgets animated, effect ' + r.effect + ' — motion looks healthy.' }; }
  if (op === 'export') { const json = serializeVfxPreset(ref); if (!json) return { ok:false, tool:'vfx', error:'unknown_preset', summary:'Name a VFX preset to export, e.g. vfx-matrix.' };
    return { ok:true, tool:'vfx', json, summary:'Exported VFX preset JSON. Import it later with op=import.' }; }
  const next = cloneProject(project);
  const opts = { page: args.page, intensity: args.intensity };
  if (op === 'fix') { const { fixed } = fixMotion(next); return { ok:true, tool:'vfx', project:next, stats:{fixed},
    summary: fixed ? 'Calmed motion in ' + fixed + ' place(s): capped delays/durations/heavy effects. Review, then Apply or Discard.' : 'Motion already within healthy limits — nothing to fix.' }; }
  if (op === 'widgetPack') { const pack = findWidgetPack(ref);
    if (!pack) return { ok:false, tool:'vfx', error:'unknown_pack', summary:'Unknown widget pack. Packs: ' + WIDGET_PACKS.map(x=>x.id).join(', ') + '.' };
    const result = addWidgetPack(next, pack, opts);
    if (!result) return { ok:false, tool:'vfx', error:'no_page', summary:'Project has no page to add widgets to.' };
    return { ok:true, tool:'vfx', project:next, stats:result, summary:'Added the ' + pack.name + ' widget pack (' + result.added.length + ' widgets) to ' + result.page + '. Review, then Apply or Discard.' }; }
  if (op === 'themePack') { const pack = findThemePack(ref);
    if (!pack) return { ok:false, tool:'vfx', error:'unknown_pack', summary:'Unknown theme pack. Packs: ' + THEME_PACKS.map(x=>x.id).join(', ') + '.' };
    const result = applyThemePack(next, pack, opts);
    return { ok:true, tool:'vfx', project:next, stats:result, summary:'Applied theme pack ' + pack.name + ' (theme + VFX + animation). Review, then Apply or Discard.' }; }
  if (op === 'anim') { const preset = findAnimPreset(ref);
    if (!preset) return { ok:false, tool:'vfx', error:'unknown_preset', summary:'Unknown animation. Animations: ' + ANIM_PRESETS.map(x=>x.id).join(', ') + '.' };
    const result = applyAnimPreset(next, preset, opts);
    return { ok:true, tool:'vfx', project:next, stats:result, summary:'Applied ' + preset.name + ' choreography to ' + result.changed + ' widget(s). Review, then Apply or Discard.' }; }
  if (op === 'vfx' || op === 'import') { const preset = op === 'import' ? parseVfxPreset(args.json) : findVfxPreset(ref);
    if (!preset) return { ok:false, tool:'vfx', error: op==='import'?'invalid_vfx_json':'unknown_preset',
      summary: op==='import' ? 'That VFX JSON is not valid. Export one first with op=export.' : 'Unknown VFX preset. Presets: ' + VFX_PRESETS.map(x=>x.id).join(', ') + '.' };
    const result = applyVfxPreset(next, preset, opts);
    return { ok:true, tool:'vfx', project:next, stats:result, summary:'Applied VFX ' + preset.name + ' (' + result.effect + ') to ' + result.changed + ' widget(s). Review, then Apply or Discard.' }; }
  return { ok:false, tool:'vfx', error:'unknown_op', summary:'VFX op must be list, vfx, anim, themePack, widgetPack, audit, fix, export or import.' };
}

const TOOL_FNS = {
  doctor: toolDoctor,
  validate: toolValidate,
  bulkEdit: toolBulkEdit,
  applyKit: toolApplyKit,
  addWidget: toolAddWidget,
  page: toolPage,
  theme: toolTheme,
  action: toolAction,
  code: toolCode,
  menu: toolMenu,
  widget: toolWidget,
  usage: toolUsage,
  snippet: toolSnippet,
  loaderStyle: toolLoaderStyle,
  capabilities: toolCapabilities,
  loginFlow: toolLoginFlow,
  redirect: toolRedirect,
  trainerPreset: toolTrainerPreset,
  licensing: toolLicensing,
  plugins: toolPlugins,
  assistant: toolAssistant,
  buttons: toolButtons,
  vfx: toolVfx,
  batch: workflowBatch,
};

/** Execute a validated tool call. Never throws. */
export function runAiTool(project, call) {
  const name = call && (call.tool || call.name);
  if (!name) return { ok: false, error: 'no_tool', summary: 'No tool was named.' };
  if (!TOOL_NAMES.has(name)) return { ok: false, error: 'unknown_tool', summary: 'Unknown local tool "' + String(name) + '".' };
  try {
    const result = name === 'doctor.fix' ? workflowDoctorFix(project, call.args || {}) : TOOL_FNS[name](project, call.args || {});
    return result && result.ok && result.project ? { ...result, diff: diffProjects(project, result.project) } : result;
  } catch (error) {
    return { ok: false, tool: name, error: 'tool_error', summary: 'Local tool failed: ' + (error && error.message ? error.message : String(error)) };
  }
}

/** Parse a tool call emitted by a remote model that followed toolCatalogText(). */
export function parseToolCall(text) {
  const source = String(text == null ? '' : text);
  const start = source.indexOf('{');
  if (start < 0) return null;
  let depth = 0, quote = null, escaped = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        try {
          const value = JSON.parse(source.slice(start, i + 1));
          if (value && TOOL_NAMES.has(value.tool)) return { tool: value.tool, args: value.args || {} };
        } catch { /* not a tool object */ }
        return null;
      }
    }
  }
  return null;
}

function matchId(text, candidates) {
  const hay = text.toLowerCase();
  const flat = hay.replace(/[^a-z0-9]/g, '');
  for (const candidate of candidates) {
    const id = String(candidate.id || candidate);
    if (hay.includes(id.toLowerCase())) return id;
    if (flat.includes(id.toLowerCase().replace(/[^a-z0-9]/g, ''))) return id;
    const name = candidate.name;
    if (name) {
      const plain = String(name).toLowerCase();
      if (hay.includes(plain) || flat.includes(plain.replace(/[^a-z0-9]/g, ''))) return id;
    }
  }
  return null;
}

function labelAfter(text, pattern) {
  const match = pattern.exec(text);
  if (!match) return null;
  return String(match[1] || '').trim().replace(/^["'`\s]+|["'`\s.,!?]+$/g, '');
}

function firstQuoted(text) {
  const match = /["'`]([^"'`\n]{1,80})["'`]/.exec(text);
  return match ? match[1].trim() : null;
}

function matchWidgetRef(project, text) {
  const widgets = (project?.pages || []).flatMap((page) =>
    (page.widgets || []).map((widget) => ({ id: widget.id, name: widget.text || widget.id, pageId: page.id, type: widget.type })));
  const id = matchId(text, widgets);
  return id ? widgets.find((w) => w.id === id) || null : null;
}

/** Prefer the longest id so "icon button" resolves to `iconbutton`, not `button`. */
function matchLongest(text, ids, nameFn = (id) => id) {
  for (const id of [...ids].sort((a, b) => b.length - a.length)) {
    if (matchId(text, [{ id, name: nameFn(id) }])) return id;
  }
  return null;
}

const COLOR_WORDS = {
  purple: '#8B5CF6', violet: '#8B5CF6', lavender: '#A78BFA', pink: '#EC4899',
  magenta: '#D946EF', red: '#EF4444', crimson: '#DC2626', orange: '#F97316',
  amber: '#F59E0B', yellow: '#FACC15', gold: '#D4AF37', green: '#22C55E',
  emerald: '#10B981', teal: '#14B8A6', cyan: '#06B6D4', blue: '#3B82F6',
  navy: '#1E3A8A', indigo: '#6366F1', white: '#F8FAFC', black: '#0B0F17',
  gray: '#94A3B8', grey: '#94A3B8', silver: '#CBD5E1', neon: '#00E0B8',
};

function colorWord(text) {
  const lower = String(text || '').toLowerCase();
  const hex = /#[0-9a-f]{6}\b/i.exec(lower);
  if (hex) return hex[0];
  for (const [word, value] of Object.entries(COLOR_WORDS)) {
    if (new RegExp('\\b' + word + '\\b', 'i').test(lower)) return value;
  }
  return null;
}

/**
 * Deterministic local router. Runs before any model call, so the built-in
 * offline provider can perform real work without a model emitting tool JSON.
 * Returns null for ordinary edit/ask requests.
 */
// ---- slash commands + compound plans ---------------------------------------

const SLASH_SPECS = {
  doctor: { tool: 'doctor' },
  fix: { tool: 'doctor.fix' },
  validate: { tool: 'validate' },
  bulk: { tool: 'bulkEdit', first: 'op', bare: 'value' },
  kit: { tool: 'applyKit', first: 'id', fixed: { kind: 'kit' } },
  widget: { tool: 'addWidget', first: 'type', second: 'text', nested: { key: 'props', except: ['type', 'text', 'page', 'x', 'y', 'w', 'h', 'count', 'style', 'layout', 'name'] } },
  page: { tool: 'page', first: 'op', second: 'name', bare: 'value' },
  theme: { tool: 'theme', first: 'preset' },
  action: { tool: 'action', first: 'widget', second: 'type', nested: { key: 'fields', except: ['op', 'widget', 'page', 'type', 'fields', 'index'] } },
  code: { tool: 'code', first: 'op' },
  menu: { tool: 'menu', first: 'type', second: 'title' },
  edit: { tool: 'widget', first: 'op', second: 'widget' },
  usage: { tool: 'usage', bare: 'widget' },
  snippet: { tool: 'snippet', first: 'op', second: 'widget' },
  duplicate: { tool: 'widget', fixed: { op: 'duplicate' }, bare: 'widget' },
  remove: { tool: 'widget', fixed: { op: 'remove' }, bare: 'widget' },
  move: { tool: 'widget', fixed: { op: 'move' }, bare: 'widget' },
  resize: { tool: 'widget', fixed: { op: 'resize' }, bare: 'widget' },
  loader: { tool: 'loaderStyle', first: 'style' },
  loaders: { tool: 'loaderStyle', fixed: { op: 'list' } },
  caps: { tool: 'capabilities', fixed: { op: 'report' } },
  capabilities: { tool: 'capabilities', fixed: { op: 'report' } },
  share: { tool: 'capabilities', fixed: { op: 'share' } },
  'export-check': { tool: 'capabilities', fixed: { op: 'exportCheck' } },
  login: { tool: 'loginFlow', first: 'style' },
  logins: { tool: 'loginFlow', fixed: { op: 'list' } },
  flow: { tool: 'loginFlow', fixed: { op: 'flow' }, first: 'kind' },
  redirect: { tool: 'redirect', first: 'op' },
  nav: { tool: 'redirect', fixed: { op: 'nav' } },
  trainer: { tool: 'trainerPreset', first: 'preset' },
  trainers: { tool: 'trainerPreset', fixed: { op: 'list' } },
  redeem: { tool: 'licensing', fixed: { op: 'flow' } },
  licensing: { tool: 'licensing', first: 'op' },
  plugins: { tool: 'plugins', fixed: { op: 'list' } },
  plugin: { tool: 'plugins', first: 'op', second: 'id' },
  apis: { tool: 'plugins', fixed: { op: 'apis' } },
  assistant: { tool: 'assistant', first: 'op', bare: 'message' },
  tidy: { tool: 'bulkEdit', fixed: { op: 'tidy' } },
  snap: { tool: 'bulkEdit', fixed: { op: 'snap' } },
  overlaps: { tool: 'bulkEdit', fixed: { op: 'overlaps' } },
  buttons: { tool: 'buttons', first: 'style' },
  buttonpack: { tool: 'buttons', fixed: { op: 'pack' }, first: 'pack' },
  vfx: { tool: 'vfx', first: 'preset' },
  anim: { tool: 'vfx', fixed: { op: 'anim' }, first: 'preset' },
  themepack: { tool: 'vfx', fixed: { op: 'themePack' }, first: 'preset' },
  widgetpack: { tool: 'vfx', fixed: { op: 'widgetPack' }, first: 'preset' },
};

function slashKeyValue(text) {
  const args = {};
  const pattern = /(?:^|\s)([\w-]+)\s*=\s*("[^"]*"|'[^']*'|\[[^\]]*\]|\{[^\}]*\}|-?\d+(?:\.\d+)?|true|false|[^\s]+)/gi;
  let match;
  while ((match = pattern.exec(text))) {
    let value = match[2];
    if (/^".*"$|^'.*'$/.test(value)) value = value.slice(1, -1);
    else if (value === 'true') value = true;
    else if (value === 'false') value = false;
    else if (/^-?\d+(?:\.\d+)?$/.test(value)) value = Number(value);
    else if (value.startsWith('[') || value.startsWith('{')) { try { value = JSON.parse(value); } catch { /* keep literal */ } }
    args[match[1]] = value;
  }
  return args;
}

/** Parse a single `/tool args...` shortcut. Returns null for unknown commands. */
export function parseSlashCommand(text) {
  const source = String(text == null ? '' : text).trim();
  const match = /^\/([a-z][\w.-]*)\s*([\s\S]*)$/i.exec(source);
  if (!match) return null;
  const name = match[1].toLowerCase();
  const spec = SLASH_SPECS[name];
  if (!spec) return null;
  const rest = match[2].trim();
  const tokens = (rest.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) || []).map((token) => token.replace(/^["']|["']$/g, ''));
  const keyed = slashKeyValue(rest);
  const args = { ...(spec.fixed || {}) };
  let at = 0;
  if (spec.first && tokens.length) args[spec.first] = tokens[at++];
  if (spec.second && tokens.length > at) args[spec.second] = tokens[at++];
  if (spec.bare && tokens.length > at && !Object.prototype.hasOwnProperty.call(keyed, spec.bare)) args[spec.bare] = tokens[at];
  for (const [key, value] of Object.entries(keyed)) {
    if (spec.nested && !spec.nested.except.includes(key) && !['op', 'widget', 'page', 'type', 'fields', 'index', 'props'].includes(key)) {
      args[spec.nested.key] = { ...(args[spec.nested.key] || {}), [key]: value };
    } else {
      args[key] = value;
    }
  }
  if (spec.tool === 'vfx' && args.preset && ['list','audit','fix'].includes(String(args.preset).toLowerCase())) { args.op = String(args.preset).toLowerCase(); delete args.preset; }
  if (spec.tool === 'buttons' && args.style) {
    const word = String(args.style).toLowerCase();
    if (['list', 'audit', 'fix'].includes(word)) { args.op = word; delete args.style; }
    else if (word.startsWith('pack-') || findButtonPack(word)) { args.op = 'pack'; args.pack = args.style; delete args.style; }
  }
  return { tool: spec.tool, args };
}

const COMPOUND_SPLIT = /\s+(?:then|after that|next|followed by)\s+/i;

/** Detect a multi-tool plan. Returns a `batch` call, or null for ordinary input. */
export function detectToolPlan(text, project) {
  const source = String(text == null ? '' : text).trim();

  if (source.startsWith('/') && /[;|]/.test(source)) {
    const calls = source.split(/\s*[;|]\s*/).filter(Boolean).map(parseSlashCommand).filter(Boolean);
    if (calls.length > 1) return { tool: 'batch', args: { calls } };
  }

  const whole = detectToolRequestInner(source, project);
  // Whole-project intents (pages, kits, audits, bulk edits, themes) are never split.
  if (!whole || !['addWidget', 'action', 'code'].includes(whole.tool)) return null;

  const parts = source.split(COMPOUND_SPLIT).filter(Boolean);
  if (parts.length > 1) {
    const calls = parts.map((part) => detectToolRequestInner(part, project)).filter(Boolean);
    if (calls.length > 1) return { tool: 'batch', args: { calls } };
  }

  const add = /^\s*(?:add|create|insert|make|give me)\s+([\s\S]+)$/i.exec(source);
  if (add && !/\b(?:page|tab)\b/i.test(source)) {
    const segments = add[1].split(/\s+and\s+(?=(?:a|an|the)\s+)/i).map((part) => part.trim()).filter(Boolean);
    const widgetTypes = Object.keys(WIDGETS);
    const distinct = new Set();
    for (const segment of segments) {
      const type = matchLongest(segment, widgetTypes, (id) => id.replace(/([a-z])([A-Z])/g, '$1 $2'));
      if (type) distinct.add(type);
    }
    if (segments.length > 1 && distinct.size > 1) {
      const calls = [];
      for (const segment of segments) {
        const call = detectToolRequestInner('add ' + segment, project);
        if (call && call.tool === 'addWidget') calls.push(call);
        if (/\b(?:toast|notification)\b/i.test(segment)) calls.push({ tool: 'action', args: { widget: '$last', type: 'toast', fields: { text: 'Done' } } });
      }
      if (calls.length > 1) return { tool: 'batch', args: { calls } };
    }
  }
  return null;
}

/** Public router: slash shortcut → compound plan → ordinary single tool. */
export function detectToolRequest(text, project) {
  const plan = detectToolPlan(text, project);
  if (plan) return plan;
  const slash = parseSlashCommand(text);
  if (slash) return slash;
  return detectToolRequestInner(text, project);
}

function detectToolRequestInner(text, project) {
  const request = String(text == null ? '' : text);

  if (/audit\s+(?:and\s+)?fix|fix\s+(?:all|the|my|every)|repair\s+(?:my|the|all)/i.test(request) && /\b(menus?|projects?|widgets?|issues?|problems?|layout)\b/i.test(request)) {
    return { tool: 'doctor.fix', args: {} };
  }
  if (/\b(audit|check|fix)\b[^.!?]*\bbuttons?\b/i.test(request)) {
    return { tool: 'buttons', args: { op: /\bfix\b/i.test(request) ? 'fix' : 'audit' } };
  }
  if (/\b(audit|check|fix)\b[^.!?]*\b(animations?|motion|vfx|effects?)\b/i.test(request)) {
    return { tool: 'vfx', args: { op: /\bfix\b/i.test(request) ? 'fix' : 'audit' } };
  }
  if (/\b(validate|schema check|structure check)\b/i.test(request)) return { tool: 'validate', args: {} };
  if (/\b(audit|project doctor|doctor|find (problems|issues)|check (my |the )?(project|menu|layout))\b/i.test(request)) return { tool: 'doctor', args: {} };

  if (/\b(list|show|what)\b/i.test(request) && /\bbutton (styles?|packs?)\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'list' } };
  }
  if (/\b(audit|check)\b[^.!?]*\bbuttons?\b|\bdead buttons?\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'audit' } };
  }
  if (/\bfix\b[^.!?]*\bbuttons?\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'fix' } };
  }
  const packHit = BUTTON_PACKS.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (packHit && /\b(button|pack|row|add|make)\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'pack', pack: packHit.id } };
  }
  if (/\b(social|discord|youtube)\b/i.test(request) && /\bbuttons?\b/i.test(request) && /\b(add|make|create)\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'pack', pack: 'pack-social' } };
  }
  const buttonStyleHit = BUTTON_STYLES.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (buttonStyleHit && /\bbuttons?\b/i.test(request) && /\b(apply|make|use|style|restyle)\b/i.test(request)) {
    return { tool: 'buttons', args: { op: 'apply', style: buttonStyleHit.id } };
  }
  if (/\b(list|show|what)\b/i.test(request) && /\b(vfx|animations?|theme packs?|widget packs?)\b/i.test(request)) {
    return { tool: 'vfx', args: { op: 'list' } };
  }
  if (/\b(reduced motion|no animations?|turn off animations?|disable animations?)\b/i.test(request)) {
    return { tool: 'vfx', args: { op: 'vfx', preset: 'vfx-reduced-motion' } };
  }
  const themePackHit = THEME_PACKS.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (themePackHit && /\b(theme|apply|use|make|pack)\b/i.test(request)) return { tool: 'vfx', args: { op: 'themePack', preset: themePackHit.id } };
  const widgetPackHit = WIDGET_PACKS.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (widgetPackHit && /\b(add|make|pack|widgets?)\b/i.test(request)) return { tool: 'vfx', args: { op: 'widgetPack', preset: widgetPackHit.id } };
  const animHit = ANIM_PRESETS.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (animHit && /\b(anim|choreography|entrance|apply|make)\b/i.test(request)) return { tool: 'vfx', args: { op: 'anim', preset: animHit.id } };
  const vfxHit = VFX_PRESETS.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (vfxHit && /\b(vfx|effect|background|apply|make|use)\b/i.test(request)) return { tool: 'vfx', args: { op: 'vfx', preset: vfxHit.id } };

  if (/\b(list|show|what)\b/i.test(request) && /\bloader (styles?|templates?)\b/i.test(request)) {
    return { tool: 'loaderStyle', args: { op: 'list' } };
  }
  if (/\b(what can (you|wicked|it) do|capabilities|features list|backends?|dx9|dx11|dx12|vulkan|opengl)\b/i.test(request) && !/\bloader\b/i.test(request)) {
    return { tool: 'capabilities', args: { op: 'report' } };
  }
  if (/\b(export check|ready to export|ui[- ]only)\b/i.test(request)) {
    return { tool: 'capabilities', args: { op: 'exportCheck' } };
  }
  if (/\b(share (this|my) project|community bundle|export bundle)\b/i.test(request)) {
    return { tool: 'capabilities', args: { op: 'share' } };
  }
  if (/\b(from (my |a )?(drawing|sketch)|drawing to ui|sketch to ui)\b/i.test(request)) {
    const desc = request.split(/[:\n]/).slice(1).join('\n').trim();
    return { tool: 'capabilities', args: { op: 'drawing', description: desc || request } };
  }
  if (/\b(surprise|random|pick)\b/i.test(request) && /\bloader\b/i.test(request)) {
    return { tool: 'loaderStyle', args: { op: 'surprise' } };
  }
  if (/\b(list|show|what)\b/i.test(request) && /\blogin (styles?|templates?)\b/i.test(request)) {
    return { tool: 'loginFlow', args: { op: 'list' } };
  }
  if (/\b(redeem|licen[cs]e key|hwid|key status|activate (my )?key)\b/i.test(request) && /\b(make|build|create|add|page|flow|template|show)\b/i.test(request)) {
    return { tool: 'licensing', args: { op: 'flow' } };
  }
  if (/\btrainer\b/i.test(request) && /\b(list|show|what)\b/i.test(request)) {
    return { tool: 'trainerPreset', args: { op: 'list' } };
  }
  const trainerHit = TRAINER_PRESETS.find((t) => request.toLowerCase().includes(t.id) || request.toLowerCase().includes(t.name.toLowerCase()));
  if (trainerHit || (/\btrainer\b/i.test(request) && /\b(make|build|create|apply|use|single[- ]player)\b/i.test(request) && !/\b(imgui|gui|dui|nui|menu|overlay)\b/i.test(request))) {
    return { tool: 'trainerPreset', args: { op: 'apply', preset: trainerHit?.id || 'trainer-story' } };
  }
  if (/\b(redirect|navigation) (audit|check)\b|\bcheck (my )?(redirects|links|buttons)\b/i.test(request)) {
    return { tool: 'redirect', args: { op: 'audit' } };
  }
  if (/\b(add|wire|make)\b[^.!?]*\bnav(igation)? (bar|buttons?)\b/i.test(request)) {
    return { tool: 'redirect', args: { op: 'nav' } };
  }
  const redirectMatch = /\b(?:add|make|create)\b[^.!?]*\bbutton\b[^.!?]*\b(?:to|opens?|goes to|redirects? to)\s+(https:\/\/[^\s"'`]+|[a-z][\w-]*)/i.exec(request);
  if (redirectMatch && /\bredirect|link|button\b/i.test(request)) {
    const dest = redirectMatch[1];
    const label = labelAfter(request, /\bbutton\s+(?:called|named|labelled|labeled)\s+["'`]?([^"'`\n.!?]+?)["'`]?\s+(?:to|that|which)\b/i) || 'Continue';
    return { tool: 'redirect', args: { op: 'add', label, ...(dest.startsWith('https://') ? { url: dest } : { to: dest }) } };
  }
  if (/\b(login|sign[- ]in)\b/i.test(request) && /\b(flow|product|launch|pages?)\b/i.test(request) && /\b(make|build|create|add)\b/i.test(request)) {
    const style = LOGIN_STYLES.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
    return { tool: 'loginFlow', args: { op: 'flow', ...(style ? { style: style.id } : {}),
      kind: /welcome/i.test(request) ? 'welcome-login-home' : /key/i.test(request) ? 'key-products-launch' : 'login-products-launch' } };
  }
  const loginHit = LOGIN_STYLES.find((x) => request.toLowerCase().includes(x.id) || request.toLowerCase().includes(x.name.toLowerCase()));
  if (loginHit && /\b(login|sign[- ]in)\b/i.test(request)) {
    return { tool: 'loginFlow', args: { op: 'apply', style: loginHit.id } };
  }
  if (/\b(keyless|no[- ]key|free) apis?\b|\bplugins?\b/i.test(request) && /\b(list|show|what)\b/i.test(request)) {
    return { tool: 'plugins', args: { op: /api/i.test(request) ? 'apis' : 'list' } };
  }
  if (/\b(tidy|clean up|de-?overlap)\b[^.!?]*\b(page|layout|widgets?)\b/i.test(request)) {
    return { tool: 'bulkEdit', args: { op: 'tidy' } };
  }
  if (/\b(build check|ready to build|check before (export|build))\b/i.test(request)) {
    return { tool: 'assistant', args: { op: 'buildCheck' } };
  }
  if (/\bexplain\b[^.!?]*\b(project|code|pages?)\b/i.test(request)) {
    return { tool: 'assistant', args: { op: 'explain' } };
  }
  const loaderStyleNamed = LOADER_STYLES.find((style) =>
    request.toLowerCase().includes(style.id) || request.toLowerCase().includes(style.name.toLowerCase()));
  if (loaderStyleNamed && /\bpalette\b/i.test(request)) {
    return { tool: 'loaderStyle', args: { op: 'palette', style: loaderStyleNamed.id } };
  }
  if (loaderStyleNamed && /\bnew page\b/i.test(request)) {
    return { tool: 'loaderStyle', args: { op: 'addPage', style: loaderStyleNamed.id } };
  }
  if (loaderStyleNamed && /\bexport\b/i.test(request) && /\bloader\b/i.test(request)) {
    return { tool: 'loaderStyle', args: { op: 'export', style: loaderStyleNamed.id } };
  }
  const loaderStyleHit = LOADER_STYLES.find((style) =>
    request.toLowerCase().includes(style.id) || request.toLowerCase().includes(style.name.toLowerCase()));
  if (loaderStyleHit && /\b(loader|loading|splash)\b/i.test(request)) {
    const title = labelAfter(request, /\b(?:called|named|titled)\s+["'`]?([^"'`\n.!?]+)["'`]?/i);
    return { tool: 'loaderStyle', args: { op: 'apply', style: loaderStyleHit.id, ...(title ? { title: title.trim() } : {}) } };
  }

  if (/\b(apply|use|load|build|start from|make me)\b/i.test(request) && /\b(kit|premade|template)\b/i.test(request)) {
    const kitId = matchId(request, UI_KIT_IDS.map((id) => ({ id, name: (listKits().find((k) => k.id === id) || {}).name })));
    const premadeId = matchId(request, premadeInfo());
    const templateId = matchId(request, Object.values(TEMPLATES).flat().map((t) => ({ id: t.id, name: t.id })));
    if (premadeId) return { tool: 'applyKit', args: { kind: 'premade', id: premadeId } };
    if (kitId) return { tool: 'applyKit', args: { kind: 'kit', id: kitId } };
    if (templateId) return { tool: 'applyKit', args: { kind: 'template', id: templateId } };
  }

  // ---- interface/menu presets (GUI, DUI, IMGUI, NUI, UI) --------------------

  const referenceStyle = /\b(?:sosa(?:[\s-]+style)?|nexusvibes|web[\s-]*menu|webglass|glassmorphic)\b/i.test(request);
  const genericGlass = /\b(?:glass|translucent|blur|web)\b/i.test(request);
  const interfaceWord = /\b(?:gui|dui|imgui|nui|ui|menu|overlay)\b/i.test(request) || referenceStyle;
  const menuType = matchLongest(request, Object.keys(MENU_TYPES), (id) => id.replace(/-/g, ' '));
  if (interfaceWord && (/\b(?:make|build|create|generate|apply|use|design|start|give me|add|load)\b/i.test(request) || menuType)) {
    const type = referenceStyle || (genericGlass && !menuType) ? 'nui' : (menuType || (genericGlass ? 'nui' : 'trainer'));
    const name = labelAfter(request, /\b(?:called|named|titled|entitled)\s+["'`]?([^"'`\n.!?]+)["'`]?/i)
      || firstQuoted(request);
    return { tool: 'menu', args: { type, ...(name ? { name: String(name).trim(), title: String(name).trim() } : {}) } };
  }

  // ---- design tools: code, action, page, theme, addWidget -------------------

  if (/\b(?:custom\s+)?code|snippet|script\b/i.test(request)) {
    const fenced = /```[\w#+-]*\s*\n?([\s\S]*?)```/.exec(request);
    const inline = /\b(?:code|snippet)\s*(?:to|is|:|=)\s*([\s\S]+)$/i.exec(request);
    const code = fenced ? fenced[1] : inline ? inline[1] : null;
    const widgetRef = matchWidgetRef(project, request);
    const pageRef = matchId(request, project?.pages || []);
    const scope = widgetRef ? { widget: widgetRef.id, page: widgetRef.pageId } : pageRef ? { page: pageRef } : {};
    if (/\b(?:create|new|add|insert)\b/i.test(request) && code) {
      return { tool: 'code', args: { ...scope, op: 'create', type: /\braw\b/i.test(request) ? 'raw' : 'custom', code } };
    }
    if (/\b(?:clear|remove|delete|empty|wipe)\b/i.test(request)) {
      return { tool: 'code', args: { ...scope, op: 'clear' } };
    }
    if (code && /\b(?:write|replace|set|update|change|put)\b/i.test(request)) {
      return { tool: 'code', args: { ...scope, op: 'write', code } };
    }
    const scopedCode = /\b(?:my|this|project|widget|custom|raw|snippet)\b/i.test(request) || matchWidgetRef(project, request);
    if (/\b(?:read|show|view|list|print|get|what|which)\b/i.test(request) && scopedCode) {
      return { tool: 'code', args: scope };
    }
  }

  const actionSignal = /\baction\b|\b(?:toast|webhook|discord|go\s*to|goto|minimize|fullscreen|open\s*url|notification)\b/i.test(request);
  if (actionSignal && /\b(?:add|create|set|update|change|remove|delete|attach|give)\b/i.test(request)) {
    let widgetRef = matchWidgetRef(project, request);
    if (!widgetRef) {
      // The label may be a widget the user is about to add; pass it through so
      // the tool can report a precise "widget not found" instead of creating
      // a new widget behind the user's back.
      const named = labelAfter(request, /\b(?:to|on|for)\s+(?:the\s+)?["'`]?([^"'`\n.!?]+?)["'`]?\s+(?:button|widget|switch|toggle|slider|checkbox|input)\b/i);
      if (named) widgetRef = { id: named, pageId: null, name: named };
    }
    if (widgetRef) {
      const op = /\b(?:remove|delete|drop)\b/i.test(request) ? 'remove'
        : /\b(?:update|change|edit|modify)\b/i.test(request) ? 'update' : 'add';
      let type = /\btoast|notification\b/i.test(request) ? 'toast'
        : /\bwebhook\b/i.test(request) ? 'webhook'
        : /\bdiscord\b/i.test(request) ? 'discord'
        : /\b(?:go\s*to|goto|navigate)\b/i.test(request) ? 'goto'
        : /\bminimize\b/i.test(request) ? 'minimize'
        : /\bfullscreen\b/i.test(request) ? 'fullscreen'
        : /\bopen\s*url\b/i.test(request) ? 'open_url'
        : /\blogin\b/i.test(request) ? 'login'
        : matchLongest(request, Object.keys(ACTIONS), (id) => id.replace(/_/g, ' '));
      if (type || op !== 'add') {
        const fields = {};
        const message = labelAfter(request, /\b(?:saying|says|say|message|with\s+(?:the\s+)?text)\s*[:=]?\s*["'`]?([^"'`\n.!?]+)["'`]?/i)
          || labelAfter(request, /\btoast\s+(?:text|message)\s*[:=]?\s*["'`]?([^"'`\n.!?]+)["'`]?/i)
          || firstQuoted(request);
        if (message) fields.text = message;
        const url = /https?:\/\/[^\s"'`]+/i.exec(request);
        if (url) fields.url = url[0];
        const target = matchId(request, project?.pages || []);
        if (target) fields.page = target;
        return { tool: 'action', args: { op, widget: widgetRef.id, page: widgetRef.pageId, ...(type ? { type } : {}), ...(Object.keys(fields).length ? { fields } : {}) } };
      }
    }
  }

  const bulkRename = /\brename\s+(?:all|every)\b|\bacross\s+(?:all|every|the\s+)?\s*pages\b|\bon\s+all\s+pages\b/i.test(request);
  if (!bulkRename && (/\b(?:add|create|new|make|insert|rename|remove|delete|reorder|move|select)\b[^.!?]*\b(?:page|tab)\b|\b(?:page|tab)\b[^.!?]*\b(?:rename|remove|delete|reorder|move|select)\b/i.test(request))) {
    const pageRef = matchId(request, project?.pages || []);
    const op = /\b(?:rename)\b/i.test(request) ? 'rename'
      : /\b(?:remove|delete|drop)\b/i.test(request) ? 'remove'
      : /\b(?:reorder|move)\b/i.test(request) ? 'reorder'
      : /\b(?:select|start|open)\b/i.test(request) ? 'select' : 'add';
    if (op === 'add') {
      const name = labelAfter(request, /\b(?:called|named|titled|entitled)\s+["'`]?([^"'`\n.!?]+)["'`]?/i)
        || labelAfter(request, /\b(?:page|tab)\s+for\s+(?:the\s+)?["'`]?([^"'`\n.!?,]+?)["'`]?(?:\s+(?:with|that|which|containing|and|having)\b|[.!?]|$)/i)
        || labelAfter(request, /^\s*(?:add|create|new|make)\s+(?:a\s+|an\s+|the\s+)?["'`]?((?!(?:a|an|the)\b)[^"'`\n.!?\s]+)["'`]?\s+(?:page|tab)\b/i)
        || labelAfter(request, /\b(?:page|tab)\s+(?:called\s+|named\s+)?["'`]?([^"'`\n.!?]+?)["'`]?(?:\s+(?:with|that|which|containing|and)\b|[.!?]|$)/i)
        || /^\s*(?:add|create|new|make)\s+(?:a\s+)?(?:new\s+)?(?:page|tab)\s+(?:for\s+)?["'`]?([^"'`\n.!?]+)["'`]?/i.exec(request)?.[1]
        || 'New page';
      const TITLE_ALIASES = { title: 'text', headline: 'text', label: 'text' };
      const seedTypes = new Set();
      const widgets = [];
      const addSeed = (type, count) => {
        if (seedTypes.has(type)) return;
        seedTypes.add(type);
        for (let i = 0; i < Math.min(20, count); i++) widgets.push({ type });
      };
      for (const type of Object.keys(WIDGETS)) {
        const match = new RegExp('\\b(?:(\\d+)\\s+)?' + type + 's?\\b', 'i').exec(request);
        if (match) addSeed(type, match[1] ? Number(match[1]) : 1);
      }
      for (const [alias, type] of Object.entries(TITLE_ALIASES)) {
        if (new RegExp('\\b' + alias + 's?\\b', 'i').test(request)) addSeed(type, 1);
      }
      return { tool: 'page', args: { op: 'add', name: String(name).trim(), ...(widgets.length ? { widgets } : {}) } };
    }
    if (!pageRef) return null;
    const args = { op, page: pageRef };
    if (op === 'rename') {
      args.to = labelAfter(request, /\b(?:to|as)\s+["'`]?([^"'`\n.!?]+)["'`]?/i) || firstQuoted(request) || '';
    }
    if (op === 'reorder') {
      const at = /\b(?:position|index|number)\s+(\d+)/i.exec(request) || /\b(?:to|at)\s+(\d+)(?:st|nd|rd|th)?\b/i.exec(request);
      args.index = at ? Math.max(0, Number(at[1]) - 1) : 0;
    }
    return { tool: 'page', args };
  }

  const themeSignal = /\b(?:theme|preset|palette|accent|rounding|rounded|font|fontsize|effect|background|scheme)\b/i.test(request)
    || /#[0-9a-f]{6}\b/i.test(request);
  if (themeSignal) {
    const args = {};
    const preset = matchLongest(request, Object.keys(PRESETS), (id) => id.replace(/-/g, ' '));
    if (preset && /\b(?:theme|preset|palette|style|apply|use|switch)\b/i.test(request)) args.preset = preset;
    const color = colorWord(request);
    if (color && /\b(?:accent|colou?r|make|set|use|purple|pink|red|orange|yellow|gold|green|blue|cyan|teal|navy|indigo|white|black|gray|grey|neon)\b/i.test(request)) {
      args.color = { accent: color, accent2: color };
    }
    const font = matchLongest(request, FONTS);
    if (font && /\bfont\b/i.test(request)) args.font = font;
    const effect = matchLongest(request, EFFECTS);
    if (effect && /\beffect|background\b/i.test(request)) args.effect = effect;
    const size = /\b(?:font\s*size|fontsize)\s*(?:to|of|=|:)?\s*(\d+)/i.exec(request);
    if (size) args.fontSize = Number(size[1]);
    const rounding = /\bround(?:ing)?\s*(?:to|of|=|:)?\s*(\d+)/i.exec(request);
    if (rounding) args.rounding = Number(rounding[1]);
    else if (/\brounded\b/i.test(request)) args.rounding = 16;
    if (Object.keys(args).length) return { tool: 'theme', args };
  }

  const widgetType = matchLongest(request, Object.keys(WIDGETS), (id) => id.replace(/([a-z])([A-Z])/g, '$1 $2'));
  if (/\b(?:add|insert|create|place|put|draw|generate|give me)\b/i.test(request) && widgetType) {
    const args = { type: widgetType };
    const text = labelAfter(request, /\b(?:named|called|labeled|labelled|titled|with\s+(?:the\s+)?(?:label|text))\s+["'`]?([^"'`\n.!?]+)["'`]?/i)
      || firstQuoted(request);
    if (text) args.text = text;
    const page = matchId(request, project?.pages || []);
    if (page) args.page = page;
    const count = /\b(\d+)\s+(?:widgets?|(?:button|slider|toggle|switch|checkbox|text|badge|panel)s?)\b/i.exec(request);
    if (count && Number(count[1]) > 1) args.count = Math.min(20, Number(count[1]));
    for (const [key, pattern] of Object.entries({
      x: /\b(?:x|left)\s*[:=]?\s*(-?\d+)/i,
      y: /\b(?:y|top)\s*[:=]?\s*(-?\d+)/i,
      w: /\b(?:w|width)\s*[:=]?\s*(\d+)/i,
      h: /\b(?:h|height)\s*[:=]?\s*(\d+)/i,
    })) {
      const match = pattern.exec(request);
      if (match) args[key] = Number(match[1]);
    }
    const style = matchLongest(request, (STYLE_PRESETS[widgetType] || []).map((s) => s.id), (id) => id.replace(/-/g, ' '));
    if (style && !['default'].includes(style) && /\b(?:style|preset)\b/i.test(request)) args.style = style;
    return { tool: 'addWidget', args };
  }

  if (/\b(?:make|set|turn|paint|colour|color|use)\b[^.!?]*\b(?:purple|violet|lavender|pink|magenta|red|crimson|orange|amber|yellow|gold|green|emerald|teal|cyan|blue|navy|indigo|white|black|gray|grey|neon)\b/i.test(request)) {
    const color = colorWord(request);
    if (color) return { tool: 'theme', args: { color: { accent: color, accent2: color } } };
  }

  const align = /\b(?:align|line up)\b[^.!?]*\b(left|right|center|centre|top|bottom|middle)\b/i.exec(request);
  if (align) return { tool: 'bulkEdit', args: { op: 'align', value: align[1] === 'centre' ? 'center' : align[1].toLowerCase() } };

  if (/\bdistribute\b/i.test(request)) {
    return { tool: 'bulkEdit', args: { op: 'distribute', value: /vertical/i.test(request) ? 'vertical' : 'horizontal' } };
  }

  const offset = /move\s+(?:all|every|the)?\s*widgets?\s+(up|down|left|right)\s+by\s+(-?\d+)/i.exec(request);
  if (offset) {
    const amount = Number(offset[2]);
    const dy = offset[1] === 'down' ? amount : offset[1] === 'up' ? -amount : 0;
    const dx = offset[1] === 'right' ? amount : offset[1] === 'left' ? -amount : 0;
    return { tool: 'bulkEdit', args: { op: 'offset', dx, dy } };
  }

  if (/\block\s+(all|every)\b/i.test(request)) return { tool: 'bulkEdit', args: { op: 'lock', value: true } };
  if (/\bunlock\s+(all|every)\b/i.test(request)) return { tool: 'bulkEdit', args: { op: 'lock', value: false } };
  if (/\bhide\s+(all|every)\b/i.test(request)) return { tool: 'bulkEdit', args: { op: 'hide', value: true } };
  if (/\bshow\s+(all|every)\b/i.test(request)) return { tool: 'bulkEdit', args: { op: 'hide', value: false } };

  const rename = /rename\s+(?:all|every)\s+"?([^"\n]+?)"?\s+to\s+"?([^"\n]+?)"?\s*(?:$|across|every|on|\.)/i.exec(request)
    || /rename\s+(?:all|every)\s+(.+?)\s+to\s+(.+)$/i.exec(request);
  if (rename) return { tool: 'bulkEdit', args: { op: 'rename', from: rename[1].trim().replace(/^["']|["']$/g, ''), to: rename[2].trim().replace(/^["']|["']$/g, '') } };

  if (/\bgroup\s+(all|the|selected)\s+widgets\b/i.test(request)) return { tool: 'bulkEdit', args: { op: 'group', value: 'Group' } };

  return null;
}

export const aiTools = { AI_TOOLS_VERSION, AI_TOOLS, AI_TOOL_WORKFLOWS, toolCatalogText, runAiTool, parseToolCall, detectToolRequest, detectToolPlan, parseSlashCommand, diffProjects, formatToolDiff };
