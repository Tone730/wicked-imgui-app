// loginFlows.js — login-loader styles, multi-page flows and redirect buttons.
//
// UI templates only. A login page here is editable interface: username /
// password fields and buttons wired with the existing goto / open_url / toast
// actions. Nothing stores, transmits or checks credentials — the sign-in
// button simply navigates to the next page so the flow can be previewed.
// Wire your own authentication in your exported app; never put real
// credentials into a template.

import { createPage, createWidget } from './model.js';

export const LOGIN_STYLES = [
  { id: 'login-aurora', name: 'Aurora Login', layout: 'card', effect: 'aurora', accent: '#00E0B8', accent2: '#8B5CF6', bg: '#07141C', card: '#0D1B26', text: '#E6FFFA', dim: '#8FB8AD', tagline: 'Welcome back' },
  { id: 'login-split-violet', name: 'Violet Split Login', layout: 'split', effect: 'plasma', accent: '#A78BFA', accent2: '#F472B6', bg: '#120A24', card: '#1D1238', text: '#F5F0FF', dim: '#B8A6D9', tagline: 'Sign in to continue' },
  { id: 'login-key-gold', name: 'Gold Key Login', layout: 'key', effect: 'sparks', accent: '#FACC15', accent2: '#B45309', bg: '#171006', card: '#261A08', text: '#FFFBEB', dim: '#C9B083', tagline: 'Enter your key to continue' },
  { id: 'login-terminal', name: 'Terminal Login', layout: 'terminal', effect: 'scanlines', accent: '#22C55E', accent2: '#A3E635', bg: '#050807', card: '#0A120C', text: '#DCFCE7', dim: '#86A98F', tagline: 'Authenticate to proceed' },
  { id: 'login-glass', name: 'Glass Login', layout: 'card', effect: 'waves', accent: '#38BDF8', accent2: '#818CF8', bg: '#07101F', card: '#0C1830', text: '#E0F2FE', dim: '#93A8C4', tagline: 'Welcome back' },
  { id: 'login-neon', name: 'Neon Login', layout: 'split', effect: 'tunnel', accent: '#FF00FF', accent2: '#00FFFF', bg: '#0B0014', card: '#17002B', text: '#FFF0FF', dim: '#C4A6D9', tagline: 'Enter the tunnel' },
  { id: 'login-mono', name: 'Mono Login', layout: 'minimal', effect: 'none', accent: '#E5E7EB', accent2: '#9CA3AF', bg: '#0A0A0A', card: '#171717', text: '#FAFAFA', dim: '#A3A3A3', tagline: 'Sign in' },
  { id: 'login-forest', name: 'Forest Login', layout: 'card', effect: 'fireflies', accent: '#4ADE80', accent2: '#A7F3D0', bg: '#06130C', card: '#0C2116', text: '#ECFDF5', dim: '#9DBFA9', tagline: 'Welcome back to the grove' },
  { id: 'login-candy', name: 'Candy Login', layout: 'minimal', effect: 'confetti', accent: '#EC4899', accent2: '#FACC15', bg: '#1F0A1A', card: '#30102A', text: '#FFF1F7', dim: '#D8A7C3', tagline: 'Sweet to see you' },
  { id: 'login-ice', name: 'Ice Login', layout: 'key', effect: 'snow', accent: '#BAE6FD', accent2: '#E0F2FE', bg: '#071826', card: '#0E2A3F', text: '#F0F9FF', dim: '#A8C6D8', tagline: 'Enter your key to continue' },
  { id: 'login-violet-orbit', name: 'Violet Orbit Login', layout: 'card', effect: 'aurora', accent: '#A78BFA', accent2: '#F472B6', bg: '#120A24', card: '#1D1238', text: '#F5F0FF', dim: '#B8A6D9', tagline: 'Welcome back' },
  { id: 'login-emerald', name: 'Emerald Login', layout: 'split', effect: 'fireflies', accent: '#34D399', accent2: '#2DD4BF', bg: '#04150F', card: '#0A241B', text: '#ECFDF5', dim: '#8FB8A6', tagline: 'Sign in to continue' },
  { id: 'login-crimson', name: 'Crimson Login', layout: 'card', effect: 'glitch', accent: '#F43F5E', accent2: '#FB923C', bg: '#1A050B', card: '#2B0A14', text: '#FFF1F2', dim: '#D8A7B3', tagline: 'Welcome back' },
  { id: 'login-ocean-key', name: 'Ocean Key Login', layout: 'key', effect: 'waves', accent: '#22D3EE', accent2: '#38BDF8', bg: '#04141F', card: '#082238', text: '#ECFEFF', dim: '#8FB8CC', tagline: 'Enter your key to continue' },
  { id: 'login-rose', name: 'Rose Login', layout: 'minimal', effect: 'hearts', accent: '#FB7185', accent2: '#F472B6', bg: '#1F0A12', card: '#33111E', text: '#FFF1F2', dim: '#D8A7B8', tagline: 'Sweet to see you' },
  { id: 'login-graphite', name: 'Graphite Login', layout: 'terminal', effect: 'grid', accent: '#E2E8F0', accent2: '#94A3B8', bg: '#0C0F14', card: '#171D28', text: '#F8FAFC', dim: '#94A3B8', tagline: 'Authenticate to proceed' },
];
export const LOGIN_STYLE_IDS = LOGIN_STYLES.map((s) => s.id);

export function loginStyleInfo() {
  return LOGIN_STYLES.map(({ id, name, layout, tagline }) => ({ id, name, layout, tagline }));
}
export function findLoginStyle(ref) {
  const key = String(ref || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (!key) return null;
  return LOGIN_STYLES.find((s) => s.id === key || s.name.toLowerCase().replace(/\s+/g, '-') === key)
    || LOGIN_STYLES.find((s) => s.id.includes(key)) || null;
}

/** Only https links with a real host and no embedded credentials are safe. */
export function validateSafeUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return { ok: false, error: 'URL is empty.' };
  let parsed;
  try { parsed = new URL(raw); } catch { return { ok: false, error: 'Not a valid URL: ' + raw }; }
  if (parsed.protocol !== 'https:') return { ok: false, error: 'Only https:// links are allowed (got ' + parsed.protocol + ').' };
  if (parsed.username || parsed.password) return { ok: false, error: 'URLs with embedded credentials are not allowed.' };
  if (!parsed.hostname || !parsed.hostname.includes('.')) return { ok: false, error: 'URL needs a real host name.' };
  return { ok: true, url: parsed.toString() };
}

function W(type, id, x, y, w, h, text, props = {}, actions = []) {
  const item = createWidget(type, id, x, y, { w, h, text, props });
  item.actions = actions;
  item.anim = { type: 'fade', delay: 0.05, duration: 0.4 };
  return item;
}
const goto = (page) => [{ type: 'goto', page }];
const openUrl = (url) => [{ type: 'open_url', url }];

/**
 * Add a redirect/navigation button to a page. Target is either an existing
 * page id (goto) or a validated https URL (open_url). Returns {ok,...}.
 */
export function addRedirectButton(project, options = {}) {
  const page = (project?.pages || []).find((p) => p.id === options.page || p.name === options.page)
    || project?.pages?.[0];
  if (!page) return { ok: false, error: 'no_page', summary: 'Project has no page to add a button to.' };
  const label = String(options.label || 'Continue').slice(0, 60);
  let actions;
  let target;
  if (options.url) {
    const check = validateSafeUrl(options.url);
    if (!check.ok) return { ok: false, error: 'unsafe_url', summary: check.error };
    actions = openUrl(check.url); target = check.url;
  } else {
    const dest = (project.pages || []).find((p) => p.id === options.to || p.name === options.to);
    if (!dest) return { ok: false, error: 'unknown_page', summary: 'No page "' + String(options.to || '') + '". Pages: ' + project.pages.map((p) => p.id).join(', ') + '.' };
    actions = goto(dest.id); target = dest.id;
  }
  const taken = new Set(project.pages.flatMap((p) => (p.widgets || []).map((w) => w.id)));
  let id = 'btn_redirect_' + label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 24) || 'btn_redirect';
  let n = 2; const base = id;
  while (taken.has(id)) id = base + '_' + (n++);
  const y = Math.min(420, 40 + (page.widgets || []).length * 8);
  const btn = W('button', id, Number(options.x ?? 280), Number(options.y ?? y),
    Number(options.w ?? 200), 36, label, { variant: options.variant || 'gradient' }, actions);
  page.widgets = [...(page.widgets || []), btn];
  project.modified = Date.now();
  return { ok: true, widgetId: id, pageId: page.id, target, summary: 'Added "' + label + '" button on ' + page.id + ' → ' + target + '.' };
}

/** Audit every goto/open_url in the project: dangling pages, unsafe URLs, unreachable pages. */
export function auditRedirects(project) {
  const pages = project?.pages || [];
  const pageIds = new Set(pages.map((p) => p.id));
  const problems = [];
  const reached = new Set([project?.startPage].filter(Boolean));
  let buttons = 0;
  for (const page of pages) {
    for (const w of page.widgets || []) {
      for (const a of w.actions || []) {
        if (a.type === 'goto' || a.type === 'login' || a.type === 'keyLogin' || a.type === 'load') {
          if (a.page) {
            buttons++;
            if (!pageIds.has(a.page)) problems.push({ kind: 'dangling_goto', page: page.id, widget: w.id, target: a.page, message: w.id + ' on ' + page.id + ' goes to missing page "' + a.page + '".' });
            else reached.add(a.page);
          }
        } else if (a.type === 'open_url') {
          buttons++;
          const check = validateSafeUrl(a.url);
          if (!check.ok) problems.push({ kind: 'unsafe_url', page: page.id, widget: w.id, target: a.url, message: w.id + ' on ' + page.id + ': ' + check.error });
        }
      }
    }
  }
  const unreachable = pages.filter((p) => !reached.has(p.id)).map((p) => p.id);
  for (const id of unreachable) problems.push({ kind: 'unreachable_page', page: id, message: 'Page "' + id + '" is not reachable from the start page by any button.' });
  return { ok: problems.length === 0, buttons, pages: pages.length, unreachable, problems };
}

/** Add a nav row (one goto button per page) to every page that lacks one. */
export function wireNavBar(project, options = {}) {
  const pages = project?.pages || [];
  if (pages.length < 2) return { ok: false, error: 'one_page', summary: 'Nav bar needs at least 2 pages.' };
  let added = 0;
  for (const page of pages) {
    if ((page.widgets || []).some((w) => w.id.startsWith('nav_'))) continue;
    const bw = Math.min(150, Math.floor(700 / pages.length) - 8);
    pages.forEach((dest, i) => {
      page.widgets.push(W('button', 'nav_' + page.id + '_' + dest.id, 24 + i * (bw + 8), 436, bw, 30,
        dest.name || dest.id, { variant: dest.id === page.id ? 'gradient' : 'ghost' }, goto(dest.id)));
      added++;
    });
  }
  project.modified = Date.now();
  return { ok: true, added, summary: 'Wired nav buttons: ' + added + ' button(s) across ' + pages.length + ' pages.' };
}

function paintShell(project, style, title) {
  project.type = 'loader';
  project.window = { ...project.window, width: 760, height: 480, title, bg: style.bg, bg2: style.card };
  project.titlebar = { ...project.titlebar, title };
  project.background = { ...(project.background || {}), effect: style.effect, count: 42, speed: 0.7, opacity: style.effect === 'none' ? 0 : 0.3, size: 1.4, color: style.accent, color2: style.accent2 };
  project.style = { ...project.style, accent: style.accent, accent2: style.accent2, text: style.text, textDim: style.dim, frame: style.card, border: style.accent };
}

/** Build the login page widgets for a style. Sign-in navigates to nextPage (UI demo only). */
export function loginPageWidgets(style, options = {}) {
  const p = style.id.replace(/-/g, '_');
  const title = String(options.title || style.name.replace(/ Login$/, ''));
  const next = options.nextPage || 'products';
  const keyMode = style.layout === 'key' || options.mode === 'key';
  const links = [];
  const linkDefs = [
    ['forgot', options.forgotText || 'Forgot password?', options.forgotUrl, options.forgotPage],
    ['register', options.registerText || 'Create account', options.registerUrl, options.registerPage],
    ['help', options.helpText || 'Help', options.helpUrl, options.helpPage],
  ];
  for (const [slug, label, url, page] of linkDefs) {
    if (url) { const c = validateSafeUrl(url); if (c.ok) links.push([slug, label, openUrl(c.url)]); }
    else if (page) links.push([slug, label, goto(page)]);
  }
  const linkRow = (x, y, w) => links.map(([slug, label, actions], i) => {
    const bw = Math.floor(w / Math.max(1, links.length)) - 6;
    return W('button', p + '_link_' + slug, x + i * (bw + 6), y, bw, 28, label,
      { variant: 'ghost', bg: style.card, textColor: style.dim }, actions);
  });
  const fields = (x, y, w) => keyMode ? [
    W('text', p + '_lbl_key', x, y, w, 16, 'License key', { fontSize: 11, color: style.dim, align: 'left' }),
    W('password', p + '_inp_key', x, y + 20, w, 38, '', { placeholder: 'XXXX-XXXX-XXXX', bg: style.bg }),
  ] : [
    W('text', p + '_lbl_user', x, y, w, 16, options.userLabel || 'Username', { fontSize: 11, color: style.dim, align: 'left' }),
    W('input', p + '_inp_user', x, y + 20, w, 38, '', { value: '', bg: style.bg }),
    W('text', p + '_lbl_pass', x, y + 68, w, 16, options.passLabel || 'Password', { fontSize: 11, color: style.dim, align: 'left' }),
    W('password', p + '_inp_pass', x, y + 88, w, 38, '', { placeholder: 'Password', bg: style.bg }),
  ];
  const rememberY = keyMode ? 74 : 140;
  const form = (x, y, w) => [
    ...fields(x, y, w),
    ...(options.showRemember === false ? [] : [
      W('checkbox', p + '_chk_remember', x, y + rememberY, 160, 22, keyMode ? 'Remember key' : 'Remember me', { checked: false }),
    ]),
    W('button', p + '_btn_signin', x, y + rememberY + 30, w, 40, options.signInText || (keyMode ? 'Activate' : 'Sign in'),
      { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, goto(next)),
    ...linkRow(x, y + rememberY + 80, w),
    W('text', p + '_note', x, y + rememberY + 114, w, 16,
      'UI template only — wire your own sign-in. Nothing is stored or sent.',
      { fontSize: 10, color: style.dim, align: 'center' }),
  ];
  const head = (x, y, w, align = 'center') => [
    W('text', p + '_title', x, y, w, 34, title.toUpperCase(),
      { fontSize: 26, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align }),
    W('text', p + '_tagline', x, y + 40, w, 18, String(options.tagline || style.tagline),
      { fontSize: 12, color: style.dim, align }),
  ];
  if (style.layout === 'split') {
    return [
      W('panel', p + '_side', 0, 0, 320, 480, '', { rounding: 0, bg: style.card, border: style.accent, borderSize: 1 }),
      ...head(36, 150, 248, 'left'),
      W('badge', p + '_badge', 36, 230, 110, 22, 'SIGN IN', { bg: style.bg, color: style.accent }),
      ...form(380, 96, 320),
    ];
  }
  if (style.layout === 'terminal') {
    return [
      W('panel', p + '_card', 150, 36, 460, 420, '', { rounding: 10, bg: style.card, border: style.accent, borderSize: 1 }),
      ...head(190, 52, 380),
      W('logpanel', p + '_log', 190, 124, 380, 48, 'INFO|Waiting for sign-in|OK|Interface ready', { rowHeight: 20, padding: 8, bg: style.bg }),
      ...form(190, 182, 380),
    ];
  }
  if (style.layout === 'minimal') {
    return [...head(230, 62, 300), ...form(230, 150, 300)];
  }
  // card (default)
  return [
    W('panel', p + '_card', 200, 40, 360, 400, '', { rounding: 18, bg: style.card, border: style.accent, borderSize: 1 }),
    ...head(240, 62, 280),
    ...form(240, 140, 280),
  ];
}

/** Apply a login style as a single-page loader project. */
export function applyLoginStyle(project, ref, options = {}) {
  const style = typeof ref === 'object' && ref ? ref : findLoginStyle(ref);
  if (!project || !style) return null;
  const title = String(options.title || project.name || style.name);
  paintShell(project, style, title);
  const page = createPage('login', 'Login');
  page.widgets = loginPageWidgets(style, { ...options, title, nextPage: options.nextPage || 'login' });
  project.pages = [page];
  project.startPage = 'login';
  project.modified = Date.now();
  return project;
}

export const FLOW_KINDS = ['login-products-launch', 'login-launch', 'welcome-login-home', 'key-products-launch'];

/**
 * Multi-page flow: login → product/page selection → launch/progress → home.
 * Every button is a goto redirect; product cards, back buttons and a nav row
 * are wired for you. UI only.
 */
export function buildLoginFlow(project, options = {}) {
  const style = findLoginStyle(options.style) || LOGIN_STYLES[0];
  const kind = FLOW_KINDS.includes(options.kind) ? options.kind : 'login-products-launch';
  const title = String(options.title || project.name || 'Wicked');
  const products = (Array.isArray(options.products) && options.products.length
    ? options.products : ['Starter', 'Pro', 'Ultimate']).slice(0, 6).map((x) => String(x).slice(0, 40));
  paintShell(project, style, title);
  const p = style.id.replace(/-/g, '_');
  const pages = [];

  if (kind === 'welcome-login-home') {
    const welcome = createPage('welcome', 'Welcome');
    welcome.widgets = [
      W('text', p + '_welcome_title', 130, 120, 500, 44, title.toUpperCase(),
        { fontSize: 34, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'center' }),
      W('text', p + '_welcome_tag', 180, 176, 400, 20, String(options.tagline || style.tagline),
        { fontSize: 13, color: style.dim, align: 'center' }),
      W('button', p + '_btn_start', 280, 250, 200, 42, 'Get started',
        { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, goto('login')),
    ];
    pages.push(welcome);
  }

  const login = createPage('login', 'Login');
  login.widgets = loginPageWidgets(style, {
    ...options, title,
    mode: kind.startsWith('key-') ? 'key' : options.mode,
    nextPage: kind.includes('products') ? 'products' : (kind === 'welcome-login-home' ? 'home' : 'launch'),
  });
  pages.push(login);

  if (kind.includes('products')) {
    const sel = createPage('products', 'Select');
    sel.widgets = [
      W('text', p + '_sel_title', 130, 48, 500, 34, 'CHOOSE YOUR PLAN',
        { fontSize: 24, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'center' }),
      W('text', p + '_sel_tag', 180, 88, 400, 18, 'Pick one to continue', { fontSize: 12, color: style.dim, align: 'center' }),
    ];
    const cols = Math.min(3, products.length);
    const cw = 210, gap = 20, x0 = Math.floor((760 - (cols * cw + (cols - 1) * gap)) / 2);
    products.forEach((name, i) => {
      const x = x0 + (i % cols) * (cw + gap), y = 140 + Math.floor(i / cols) * 170;
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      sel.widgets.push(
        W('panel', p + '_card_' + slug, x, y, cw, 150, '', { rounding: 16, bg: style.card, border: style.accent, borderSize: 1 }),
        W('text', p + '_name_' + slug, x + 16, y + 18, cw - 32, 26, name,
          { fontSize: 18, bold: true, color: style.text, align: 'center' }),
        W('badge', p + '_badge_' + slug, x + 55, y + 56, 100, 22, i === 1 ? 'POPULAR' : 'PLAN', { bg: style.bg, color: style.accent }),
        W('button', p + '_pick_' + slug, x + 16, y + 98, cw - 32, 36, 'Select ' + name,
          { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, goto('launch')),
      );
    });
    sel.widgets.push(W('button', p + '_btn_back_login', 24, 24, 110, 32, '← Back',
      { variant: 'ghost', bg: style.card, textColor: style.text }, goto('login')));
    pages.push(sel);
  }

  if (kind !== 'welcome-login-home') {
    const launch = createPage('launch', 'Launch');
    const pct = Math.max(0, Math.min(100, Number(options.percent ?? 68) || 0));
    launch.widgets = [
      W('spinner', p + '_launch_spinner', 348, 84, 64, 64, '', { variant: 'ring', color: style.accent, color2: style.accent2 }),
      W('text', p + '_launch_title', 180, 168, 400, 32, title.toUpperCase(),
        { fontSize: 24, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'center' }),
      W('progress', p + '_launch_progress', 210, 232, 340, 10, '',
        { value: pct / 100, gradient: true, fill: style.accent, fill2: style.accent2, showText: true }),
      W('text', p + '_launch_status', 210, 252, 340, 16, 'Preparing your workspace — ' + pct + '%',
        { fontSize: 11, color: style.dim, align: 'center' }),
      W('button', p + '_btn_open_home', 280, 300, 200, 40, 'Open ' + title,
        { variant: 'gradient', bg: style.accent, bg2: style.accent2, bold: true }, goto('home')),
      W('button', p + '_btn_back', 24, 24, 110, 32, '← Back',
        { variant: 'ghost', bg: style.card, textColor: style.text }, goto(kind.includes('products') ? 'products' : 'login')),
    ];
    pages.push(launch);
  }

  const home = createPage('home', 'Home');
  home.widgets = [
    W('text', p + '_home_title', 130, 70, 500, 36, 'WELCOME TO ' + title.toUpperCase(),
      { fontSize: 26, bold: true, gradient: true, gradientFrom: style.accent, gradientTo: style.accent2, align: 'center' }),
    W('text', p + '_home_tag', 180, 116, 400, 18, 'You are signed in (UI demo flow).',
      { fontSize: 12, color: style.dim, align: 'center' }),
    W('button', p + '_btn_signout', 280, 190, 200, 40, 'Sign out',
      { variant: 'ghost', bg: style.card, textColor: style.text }, goto('login')),
  ];
  if (options.helpUrl) {
    const c = validateSafeUrl(options.helpUrl);
    if (c.ok) home.widgets.push(W('button', p + '_btn_help', 280, 246, 200, 36, 'Help & support',
      { variant: 'ghost', bg: style.card, textColor: style.text }, openUrl(c.url)));
  }
  pages.push(home);

  project.pages = pages;
  project.startPage = pages[0].id;
  if (options.nav !== false) wireNavBar(project);
  project.modified = Date.now();
  return project;
}
