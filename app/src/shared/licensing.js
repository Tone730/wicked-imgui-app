// licensing.js — redeem-key / key-status / HWID / admin UI templates and
// client integration scaffolding for YOUR OWN software licensing.
//
// UI + scaffolding only: pages, masked displays and the shape of backend
// calls. No secrets are bundled — seller/API keys belong in your host .env
// (see licensingEnvTemplate), never in chat, templates or exported code.
// Keys are shown masked and must never be logged in full. HWIDs are shown
// masked and must be stored hashed (SHA-256) server-side; reset requests
// are audited. This never bypasses or cracks anyone else's licensing.

import { createPage, createWidget } from './model.js';
import { validateSafeUrl } from './loginFlows.js';

export const LICENSING_PAGES = [
  { id: 'redeem-key-flow', name: 'Redeem Key', page: 'redeem' },
  { id: 'key-status', name: 'Key Status', page: 'status' },
  { id: 'hwid-reset', name: 'HWID Reset Request', page: 'device' },
  { id: 'license-admin', name: 'License Admin', page: 'admin' },
];

/** Mask a license key for display/logging: first + last group only. */
export function maskKey(key) {
  const raw = String(key || '').trim();
  if (raw.length <= 8) return raw ? '••••' : '';
  const groups = raw.split('-');
  if (groups.length >= 3) return groups[0] + '-••••-••••-' + groups[groups.length - 1];
  return raw.slice(0, 4) + '••••' + raw.slice(-4);
}
/** Mask a HWID/device id for display: keep 4 + 4 chars. */
export function maskHwid(hwid) {
  const raw = String(hwid || '').trim();
  if (raw.length <= 8) return raw ? '••••' : '';
  return raw.slice(0, 4) + '••••••••' + raw.slice(-4);
}
/** Display fingerprint only (FNV-1a). Server must store SHA-256, not this. */
export function hwidFingerprint(hwid) {
  const raw = String(hwid || '');
  let hash = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) { hash ^= raw.charCodeAt(i); hash = Math.imul(hash, 0x01000193) >>> 0; }
  return 'dev_' + hash.toString(16).padStart(8, '0');
}
/** Shape check for XXXX-XXXX-XXXX(-XXXX) style keys. Format only, not validity. */
export function validateKeyFormat(key) {
  const raw = String(key || '').trim().toUpperCase();
  const ok = /^[A-Z0-9]{4}(-[A-Z0-9]{4}){2,3}$/.test(raw);
  return { ok, masked: maskKey(raw), error: ok ? null : 'Key should look like XXXX-XXXX-XXXX-XXXX (letters/digits).' };
}

/** Env template for the licensing backend. Names only — values stay in host .env. */
export function licensingEnvTemplate(provider = 'keyauth-style') {
  return [
    '# Licensing backend for YOUR software. Put real values in your host .env only.',
    '# Never commit these, never paste them in chat/Discord, never ship them in the client.',
    'LICENSE_PROVIDER=' + provider,
    'LICENSE_API_URL=https://your-licensing-backend.example/api',
    'LICENSE_APP_NAME=',
    'LICENSE_SELLER_KEY=',
    'LICENSE_WEBHOOK_SECRET=',
    '# Server rules: store keys hashed/masked, store HWID as SHA-256 hash,',
    '# audit every HWID reset, rate-limit redeem attempts, expire keys server-side.',
  ].join('\n');
}

/**
 * Client integration scaffold (pseudocode-shaped JS the user adapts).
 * Contains no secrets; reads config from the environment at runtime.
 */
export function licensingClientScaffold(options = {}) {
  const app = String(options.appName || 'YourApp').replace(/[^A-Za-z0-9 ]/g, '');
  return [
    '// ' + app + ' licensing client scaffold — adapt to your backend.',
    '// Seller/API secrets live ONLY on your server (.env). The client sends',
    '// the user-entered key + a SHA-256 HWID hash; the server decides.',
    'async function redeemKey(key, hwidHash) {',
    '  const res = await fetch(process.env.LICENSE_API_URL + "/redeem", {',
    '    method: "POST", headers: { "content-type": "application/json" },',
    '    body: JSON.stringify({ app: "' + app + '", key, hwidHash }),',
    '  });',
    '  const data = await res.json(); // { ok, plan, expiresAt, devicesUsed, deviceLimit }',
    '  if (!data.ok) throw new Error(data.error || "Key not accepted");',
    '  return data; // never log the full key; display it masked',
    '}',
    'async function requestHwidReset(key, reason) {',
    '  // Server: verify key, write an audit entry, then clear the bound HWID hash.',
    '  const res = await fetch(process.env.LICENSE_API_URL + "/hwid-reset", {',
    '    method: "POST", headers: { "content-type": "application/json" },',
    '    body: JSON.stringify({ app: "' + app + '", key, reason }),',
    '  });',
    '  return res.json();',
    '}',
  ].join('\n');
}

/** Audit entry shape for HWID resets / key events. Masked by construction. */
export function licensingAuditEntry(event, details = {}) {
  return {
    event: String(event || 'event'),
    at: new Date().toISOString(),
    key: details.key ? maskKey(details.key) : null,
    device: details.hwid ? maskHwid(details.hwid) : null,
    fingerprint: details.hwid ? hwidFingerprint(details.hwid) : null,
    actor: String(details.actor || 'user'),
    reason: String(details.reason || '').slice(0, 200),
  };
}

const PALETTE = { accent: '#00E0B8', accent2: '#8B5CF6', bg: '#07141C', card: '#0D1B26', text: '#E6FFFA', dim: '#8FB8AD' };
function W(type, id, x, y, w, h, text, props = {}, actions = []) {
  const item = createWidget(type, id, x, y, { w, h, text, props });
  item.actions = actions;
  item.anim = { type: 'fade', delay: 0.05, duration: 0.4 };
  return item;
}
const goto = (page) => [{ type: 'goto', page }];
const toast = (text, kind = 'info') => [{ type: 'toast', text, kind }];

function shell(project, title) {
  project.type = 'loader';
  project.window = { ...project.window, width: 760, height: 480, title, bg: PALETTE.bg, bg2: PALETTE.card };
  project.titlebar = { ...project.titlebar, title };
  project.background = { ...(project.background || {}), effect: 'aurora', count: 36, speed: 0.6, opacity: 0.28, size: 1.4, color: PALETTE.accent, color2: PALETTE.accent2 };
  project.style = { ...project.style, accent: PALETTE.accent, accent2: PALETTE.accent2, text: PALETTE.text, textDim: PALETTE.dim, frame: PALETTE.card, border: PALETTE.accent };
}
function head(prefix, title, sub) {
  return [
    W('text', prefix + '_title', 130, 44, 500, 34, title.toUpperCase(),
      { fontSize: 25, bold: true, gradient: true, gradientFrom: PALETTE.accent, gradientTo: PALETTE.accent2, align: 'center' }),
    W('text', prefix + '_sub', 130, 84, 500, 18, sub, { fontSize: 12, color: PALETTE.dim, align: 'center' }),
  ];
}
function nav(pageId) {
  return LICENSING_PAGES.map((entry, i) =>
    W('button', 'nav_' + pageId + '_' + entry.page, 24 + i * 180, 436, 172, 30, entry.name,
      { variant: entry.page === pageId ? 'gradient' : 'ghost', bg: PALETTE.card, textColor: PALETTE.text }, goto(entry.page)));
}

/** Build redeem → status → device(HWID) → admin licensing pages. UI only. */
export function buildLicensingFlow(project, options = {}) {
  const title = String(options.title || project.name || 'Wicked');
  shell(project, title);
  const plan = String(options.plan || 'Pro');
  const expiry = String(options.expiry || '30 days after redeem');
  const deviceLimit = Math.max(1, Math.min(10, Number(options.deviceLimit) || 1));

  const redeem = createPage('redeem', 'Redeem Key');
  redeem.widgets = [...head('lic_redeem', 'Redeem your key', 'Enter the key you bought for ' + title),
    W('panel', 'lic_redeem_card', 200, 124, 360, 268, '', { rounding: 18, bg: PALETTE.card, border: PALETTE.accent, borderSize: 1 }),
    W('text', 'lic_redeem_lbl', 240, 152, 280, 16, 'License key', { fontSize: 11, color: PALETTE.dim, align: 'left' }),
    W('password', 'lic_redeem_inp_key', 240, 172, 280, 40, '', { placeholder: 'XXXX-XXXX-XXXX-XXXX', bg: PALETTE.bg }),
    W('button', 'lic_redeem_btn', 240, 232, 280, 42, 'Redeem key',
      { variant: 'gradient', bg: PALETTE.accent, bg2: PALETTE.accent2, bold: true },
      [...toast('Key submitted to your licensing backend (UI demo)', 'success'), { type: 'goto', page: 'status' }]),
    W('text', 'lic_redeem_note', 240, 290, 280, 32,
      'Keys are checked by your server and shown masked. Never share your key.',
      { fontSize: 10, color: PALETTE.dim, align: 'center' }),
    ...nav('redeem')];
  if (options.supportUrl) {
    const c = validateSafeUrl(options.supportUrl);
    if (c.ok) redeem.widgets.splice(redeem.widgets.length - 4, 0,
      W('button', 'lic_redeem_support', 240, 330, 280, 32, 'Need help? Contact support',
        { variant: 'ghost', bg: PALETTE.bg, textColor: PALETTE.text }, [{ type: 'open_url', url: c.url }]));
  }

  const status = createPage('status', 'Key Status');
  status.widgets = [...head('lic_status', 'Key status', 'Your license at a glance'),
    W('panel', 'lic_status_card', 180, 124, 400, 250, '', { rounding: 18, bg: PALETTE.card, border: PALETTE.accent, borderSize: 1 }),
    W('keyvalue', 'lic_status_kv', 220, 152, 320, 132,
      'Plan|' + plan + '|Status|Active|Expires|' + expiry + '|Devices|1 of ' + deviceLimit + '|Key|' + maskKey(options.exampleKey || 'WICK-XXXX-XXXX-7300'),
      { rowHeight: 24, padding: 8, bg: PALETTE.bg }),
    W('progress', 'lic_status_progress', 220, 302, 320, 10, '',
      { value: 0.72, gradient: true, fill: PALETTE.accent, fill2: PALETTE.accent2, showText: true }),
    W('button', 'lic_status_btn_device', 220, 332, 320, 36, 'Manage device (HWID)',
      { variant: 'ghost', bg: PALETTE.bg, textColor: PALETTE.text }, goto('device')),
    ...nav('status')];

  const device = createPage('device', 'Device');
  device.widgets = [...head('lic_device', 'This device', 'HWID is shown masked and stored hashed on your server'),
    W('panel', 'lic_device_card', 180, 124, 400, 268, '', { rounding: 18, bg: PALETTE.card, border: PALETTE.accent, borderSize: 1 }),
    W('keyvalue', 'lic_device_kv', 220, 152, 320, 96,
      'Device|' + maskHwid(options.exampleHwid || 'A1B2C3D4E5F6G7H8') + '|Fingerprint|' + hwidFingerprint(options.exampleHwid || 'A1B2C3D4E5F6G7H8') + '|Bound|Yes|Resets left|1',
      { rowHeight: 24, padding: 8, bg: PALETTE.bg }),
    W('text', 'lic_device_lbl_reason', 220, 262, 320, 16, 'Reason for reset (new PC, repair…)',
      { fontSize: 11, color: PALETTE.dim, align: 'left' }),
    W('input', 'lic_device_inp_reason', 220, 282, 320, 36, '', { value: '', bg: PALETTE.bg }),
    W('button', 'lic_device_btn_reset', 220, 332, 320, 40, 'Request HWID reset',
      { variant: 'gradient', bg: PALETTE.accent, bg2: PALETTE.accent2, bold: true },
      toast('Reset request sent — every reset is audited (UI demo)', 'info')),
    ...nav('device')];

  const admin = createPage('admin', 'License Admin');
  admin.widgets = [...head('lic_admin', 'License admin', 'Owner tools — seller keys stay in your host .env'),
    W('panel', 'lic_admin_card', 110, 124, 540, 268, '', { rounding: 18, bg: PALETTE.card, border: PALETTE.accent, borderSize: 1 }),
    W('keyvalue', 'lic_admin_stats', 150, 152, 460, 96,
      'Keys issued|—|Active|—|Expiring soon|—|HWID resets (30d)|—',
      { rowHeight: 24, padding: 8, bg: PALETTE.bg }),
    W('button', 'lic_admin_btn_generate', 150, 268, 220, 38, 'Generate keys',
      { variant: 'gradient', bg: PALETTE.accent, bg2: PALETTE.accent2, bold: true },
      toast('Wire to your backend seller API (host .env only)', 'info')),
    W('button', 'lic_admin_btn_revoke', 390, 268, 220, 38, 'Revoke a key',
      { variant: 'ghost', bg: PALETTE.bg, textColor: PALETTE.text },
      toast('Revoke by masked key lookup on your server', 'info')),
    W('button', 'lic_admin_btn_audit', 150, 318, 220, 38, 'View audit log',
      { variant: 'ghost', bg: PALETTE.bg, textColor: PALETTE.text },
      toast('Audit: masked keys, masked HWIDs, actor + reason', 'info')),
    W('button', 'lic_admin_btn_resets', 390, 318, 220, 38, 'HWID reset requests',
      { variant: 'ghost', bg: PALETTE.bg, textColor: PALETTE.text }, goto('device')),
    ...nav('admin')];

  project.pages = [redeem, status, device, admin];
  project.startPage = options.startPage && project.pages.some((p) => p.id === options.startPage)
    ? options.startPage : 'redeem';
  project.modified = Date.now();
  return project;
}
