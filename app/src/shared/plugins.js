// plugins.js — declarative plugin system + keyless API catalog.
//
// Plugins are DATA, not code: a manifest may declare templates, themes,
// widget presets and AI prompt chips. Nothing in a manifest is executed —
// there is no eval, no script loading and no network call. Plugins install
// DISABLED and only contribute after the user explicitly enables them
// (approval). Permissions are declared up front and scoped to what a
// declarative plugin may contribute.
//
// Keyless APIs below are genuinely free with no signup/key (verified
// 2027-01-01 against provider docs): DiceBear avatars (free, no auth,
// rate-limited), Lorem Picsum placeholder photos (no key), Placehold.co
// placeholders (no key), UI Avatars initials (no key). They are URL builders
// only — the offline tools never fetch. Respect each provider's terms and
// rate limits; never rotate IPs/proxies to dodge per-IP limits. If a
// provider is down or rate-limits you, fall back to local placeholders.

export const PLUGIN_PERMISSIONS = ['templates', 'themes', 'widgetPresets', 'aiChips', 'loaderStyles'];
export const PLUGIN_KIND = 'wicked-plugin';

const ID_RE = /^[a-z0-9][a-z0-9-]{1,48}$/;
const HEX_RE = /^#[0-9a-f]{6}$/i;

/** Validate a declarative plugin manifest. Returns {ok, errors, plugin}. */
export function validatePluginManifest(input) {
  const errors = [];
  const raw = input && typeof input === 'object' ? input : {};
  if (raw.kind && raw.kind !== PLUGIN_KIND) errors.push('kind must be "' + PLUGIN_KIND + '"');
  const id = String(raw.id || '').trim().toLowerCase();
  if (!ID_RE.test(id)) errors.push('id must be lowercase letters/digits/hyphens (2-49 chars)');
  if (!String(raw.name || '').trim()) errors.push('name is required');
  if (!/^\d+\.\d+\.\d+$/.test(String(raw.version || ''))) errors.push('version must be x.y.z');
  const permissions = Array.isArray(raw.permissions) ? raw.permissions : [];
  for (const perm of permissions) {
    if (!PLUGIN_PERMISSIONS.includes(perm)) errors.push('unknown permission "' + perm + '" (allowed: ' + PLUGIN_PERMISSIONS.join(', ') + ')');
  }
  // Declarative only: executable payloads are rejected outright.
  for (const key of ['script', 'code', 'eval', 'main', 'entry', 'url', 'download']) {
    if (raw[key] !== undefined) errors.push('"' + key + '" is not allowed — plugins are declarative data, never code');
  }
  const contributes = raw.contributes && typeof raw.contributes === 'object' ? raw.contributes : {};
  for (const key of Object.keys(contributes)) {
    if (!PLUGIN_PERMISSIONS.includes(key)) errors.push('contributes.' + key + ' is not a known contribution point');
    else if (!permissions.includes(key)) errors.push('contributes.' + key + ' needs the "' + key + '" permission declared');
  }
  const themes = Array.isArray(contributes.themes) ? contributes.themes : [];
  for (const theme of themes) {
    if (!theme || !ID_RE.test(String(theme.id || ''))) errors.push('each theme needs a valid id');
    for (const key of ['accent', 'accent2', 'bg', 'card']) {
      if (theme && theme[key] !== undefined && !HEX_RE.test(String(theme[key]))) errors.push('theme ' + (theme.id || '?') + ': ' + key + ' must be #RRGGBB');
    }
  }
  if (errors.length) return { ok: false, errors, plugin: null };
  return {
    ok: true, errors,
    plugin: {
      kind: PLUGIN_KIND, id, name: String(raw.name).slice(0, 80),
      version: String(raw.version), author: String(raw.author || '').slice(0, 80),
      description: String(raw.description || '').slice(0, 300),
      permissions: [...new Set(permissions)],
      contributes: JSON.parse(JSON.stringify(contributes)),
      enabled: false, // always installs disabled; user approval enables
    },
  };
}

/** Install a manifest into project.plugins (disabled). Re-install replaces. */
export function installPlugin(project, manifest) {
  const check = validatePluginManifest(manifest);
  if (!check.ok) return { ok: false, errors: check.errors, summary: 'Plugin rejected: ' + check.errors.join('; ') };
  project.plugins = (project.plugins || []).filter((p) => p.id !== check.plugin.id);
  project.plugins.push(check.plugin);
  project.modified = Date.now();
  return { ok: true, plugin: check.plugin, summary: 'Installed "' + check.plugin.name + '" v' + check.plugin.version + ' (disabled — enable it to use its contributions). Permissions: ' + (check.plugin.permissions.join(', ') || 'none') + '.' };
}

/** Enable/disable is the explicit user approval step. */
export function setPluginEnabled(project, id, enabled) {
  const plugin = (project?.plugins || []).find((p) => p.id === id);
  if (!plugin) return { ok: false, error: 'unknown_plugin', summary: 'No plugin "' + String(id || '') + '" installed.' };
  plugin.enabled = enabled === true;
  project.modified = Date.now();
  return { ok: true, plugin, summary: (plugin.enabled ? 'Enabled' : 'Disabled') + ' plugin "' + plugin.name + '".' };
}

export function removePlugin(project, id) {
  const before = (project?.plugins || []).length;
  project.plugins = (project?.plugins || []).filter((p) => p.id !== id);
  if (project.plugins.length === before) return { ok: false, error: 'unknown_plugin', summary: 'No plugin "' + String(id || '') + '" installed.' };
  project.modified = Date.now();
  return { ok: true, summary: 'Removed plugin "' + id + '".' };
}

/** Contributions from ENABLED plugins only, grouped by contribution point. */
export function pluginContributions(project) {
  const out = Object.fromEntries(PLUGIN_PERMISSIONS.map((k) => [k, []]));
  for (const plugin of project?.plugins || []) {
    if (!plugin.enabled) continue;
    for (const key of PLUGIN_PERMISSIONS) {
      const items = plugin.contributes?.[key];
      if (Array.isArray(items)) for (const item of items) out[key].push({ plugin: plugin.id, ...item });
    }
  }
  return out;
}

export function serializePlugin(plugin) {
  const check = validatePluginManifest(plugin);
  return check.ok ? JSON.stringify(check.plugin, null, 2) : null;
}
export function parsePlugin(json) {
  try {
    const check = validatePluginManifest(typeof json === 'string' ? JSON.parse(json) : json);
    return check.ok ? check.plugin : null;
  } catch { return null; }
}

// ---- keyless APIs (URL builders only; offline tools never fetch) -----------

export const KEYLESS_APIS = [
  { id: 'dicebear', name: 'DiceBear avatars', kind: 'avatar', keyless: true,
    docs: 'https://www.dicebear.com/integrations/http-api/',
    limits: 'Free, no auth. Public API rate-limited (50 req/s SVG, 10 req/s raster). Style licences vary by creator.',
    build: ({ seed = 'wicked', style = 'bottts', size = 128 } = {}) =>
      'https://api.dicebear.com/9.x/' + encodeURIComponent(style) + '/png?seed=' + encodeURIComponent(seed) + '&size=' + clampSize(size) },
  { id: 'picsum', name: 'Lorem Picsum photos', kind: 'photo', keyless: true,
    docs: 'https://picsum.photos/',
    limits: 'Free, no key. Placeholder photos (Unsplash-sourced); use a seed for stable images.',
    build: ({ seed = 'wicked', width = 600, height = 400 } = {}) =>
      'https://picsum.photos/seed/' + encodeURIComponent(seed) + '/' + clampSize(width, 2000) + '/' + clampSize(height, 2000) },
  { id: 'placehold', name: 'Placehold.co placeholders', kind: 'placeholder', keyless: true,
    docs: 'https://placehold.co/',
    limits: 'Free, no key. Deterministic colour placeholders with optional text.',
    build: ({ width = 600, height = 400, bg = '1C2230', fg = 'E6E9F0', text = 'Wicked' } = {}) =>
      'https://placehold.co/' + clampSize(width, 2000) + 'x' + clampSize(height, 2000) + '/' + hexPart(bg) + '/' + hexPart(fg) + '?text=' + encodeURIComponent(text) },
  { id: 'ui-avatars', name: 'UI Avatars initials', kind: 'avatar', keyless: true,
    docs: 'https://ui-avatars.com/',
    limits: 'Free, no key. Initials avatars from a name.',
    build: ({ name = 'Wicked Builder', size = 128, bg = '00E0B8', fg = '07141C' } = {}) =>
      'https://ui-avatars.com/api/?name=' + encodeURIComponent(name) + '&size=' + clampSize(size) + '&background=' + hexPart(bg) + '&color=' + hexPart(fg) },
];
function clampSize(value, max = 1024) {
  const n = Math.round(Number(value) || 128);
  return Math.max(16, Math.min(max, n));
}
function hexPart(value) {
  const raw = String(value || '').replace(/^#/, '');
  return /^[0-9a-f]{6}$/i.test(raw) ? raw.toUpperCase() : '1C2230';
}
export function keylessApiInfo() {
  return KEYLESS_APIS.map(({ id, name, kind, keyless, docs, limits }) => ({ id, name, kind, keyless, docs, limits }));
}
/** Build a keyless API URL. Pure string building — no network, no key. */
export function keylessUrl(id, options = {}) {
  const api = KEYLESS_APIS.find((a) => a.id === id);
  if (!api) return { ok: false, error: 'unknown_api', summary: 'Unknown keyless API "' + String(id || '') + '". Try: ' + KEYLESS_APIS.map((a) => a.id).join(', ') + '.' };
  return { ok: true, api: api.id, url: api.build(options), limits: api.limits,
    summary: api.name + ' URL ready (keyless, no signup). ' + api.limits + ' Offline fallback: local placeholder panel.' };
}
