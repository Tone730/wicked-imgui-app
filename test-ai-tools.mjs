// Behavioural tests for the local AI tool layer (offline, no provider involved).
// Run with: node test-ai-tools.mjs
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const base = new URL('./app/src/shared/', import.meta.url).href;
const tools = await import(base + 'aiTools.js');
const model = await import(base + 'model.js');
const menus = await import(base + 'menus.js');
const uikit = await import(base + 'uikit.js');
const premade = await import(base + 'premade.js');
const templatesMod = await import(base + 'templates.js');

const require = createRequire(import.meta.url);
void require;

let passed = 0;
const failures = [];
function ok(name, fn) {
  try {
    const result = fn();
    if (result === false) throw new Error('assertion returned false');
    passed++;
  } catch (error) {
    failures.push('FAIL ' + name + ' — ' + (error && error.message));
  }
}

function projectWith(widgets, extra = {}) {
  const project = model.createProject({ name: 'Tool test', ...extra });
  project.pages = [{ id: 'main', name: 'Main', widgets }];
  project.startPage = 'main';
  return project;
}

// ---- 1. catalog ------------------------------------------------------------
ok('catalog exposes twenty-four local tools', () => assert.deepEqual(tools.AI_TOOLS.map((t) => t.name), [
  'doctor', 'validate', 'bulkEdit', 'applyKit', 'addWidget', 'page', 'theme', 'action', 'code',
  'menu', 'widget', 'usage', 'snippet', 'loaderStyle', 'capabilities', 'loginFlow', 'redirect',
  'trainerPreset', 'licensing', 'plugins', 'assistant', 'buttons', 'vfx', 'batch',
]));
ok('catalog exposes doctor.fix workflow', () => assert.equal(tools.AI_TOOL_WORKFLOWS[0].name, 'doctor.fix'));
ok('prompt lists every tool', () => {
  const text = tools.toolCatalogText();
  for (const name of [...tools.AI_TOOLS.map((t) => t.name), 'doctor.fix']) assert.ok(text.includes(name), 'missing ' + name);
  assert.ok(text.includes('offline'), 'must state offline');
});

// ---- 2. doctor -------------------------------------------------------------
ok('doctor reports duplicate ids', () => {
  const p = projectWith([
    model.createWidget('button', 'btn_same', 10, 10),
    model.createWidget('button', 'btn_same', 10, 60),
  ]);
  const r = tools.runAiTool(p, { tool: 'doctor' });
  assert.equal(r.ok, true);
  assert.ok(r.findings.some((f) => /duplicate/i.test(f.message)));
  assert.equal(r.counts.error >= 1, true);
});
ok('doctor severity filter works', () => {
  const p = projectWith([model.createWidget('button', 'btn_a', -20, 10)]);
  const all = tools.runAiTool(p, { tool: 'doctor' });
  const errors = tools.runAiTool(p, { tool: 'doctor', args: { severity: 'error' } });
  assert.ok(all.findings.length > 0);
  assert.ok(errors.findings.every((f) => f.severity === 'error'));
});
ok('doctor is read-only', () => {
  const p = projectWith([model.createWidget('button', 'btn_a', 10, 10)]);
  const before = JSON.stringify(p);
  tools.runAiTool(p, { tool: 'doctor' });
  assert.equal(JSON.stringify(p), before);
});

// ---- 3. validate -----------------------------------------------------------
ok('validate accepts a clean project', () => {
  const r = tools.runAiTool(projectWith([model.createWidget('button', 'btn_a', 10, 10)]), { tool: 'validate' });
  assert.equal(r.ok, true);
  assert.equal(r.findings.length, 0);
});
ok('validate rejects bad ids and missing start page', () => {
  const p = projectWith([model.createWidget('button', '1bad', 10, 10)]);
  p.startPage = 'missing';
  const r = tools.runAiTool(p, { tool: 'validate' });
  assert.ok(r.findings.some((f) => /invalid id/i.test(f.message)));
  assert.ok(r.findings.some((f) => /start page/i.test(f.message)));
});
ok('validate handles no project', () => {
  const r = tools.runAiTool(null, { tool: 'validate' });
  assert.equal(r.ok, true);
  assert.equal(r.findings[0].severity, 'error');
});

// ---- 4. bulkEdit -----------------------------------------------------------
ok('bulkEdit align left', () => {
  const p = projectWith([
    model.createWidget('button', 'a', 40, 10),
    model.createWidget('button', 'b', 120, 50),
  ]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'align', value: 'left' } });
  assert.deepEqual(r.project.pages[0].widgets.map((w) => w.x), [40, 40]);
});
ok('bulkEdit distribute horizontally', () => {
  const p = projectWith([
    model.createWidget('button', 'a', 0, 10),
    model.createWidget('button', 'b', 40, 10),
    model.createWidget('button', 'c', 80, 10),
  ]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'distribute', value: 'horizontal' } });
  assert.equal(r.ok, true);
  assert.ok(r.stats.changed > 0);
});
ok('bulkEdit offset selected widget', () => {
  const p = projectWith([model.createWidget('button', 'a', 10, 10), model.createWidget('button', 'b', 90, 10)]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'offset', dx: 16, dy: -8, selector: { id: 'b' } } });
  assert.deepEqual([r.project.pages[0].widgets[1].x, r.project.pages[0].widgets[1].y], [106, 2]);
  assert.equal(r.project.pages[0].widgets[0].x, 10);
});
ok('bulkEdit rename all matching text', () => {
  const p = projectWith([
    model.createWidget('button', 'a', 10, 10, { text: 'Play now' }),
    model.createWidget('text', 'b', 10, 50, { text: 'Play again' }),
    model.createWidget('text', 'c', 10, 90, { text: 'Keep' }),
  ]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'rename', from: 'Play', to: 'Launch' } });
  assert.deepEqual(r.project.pages[0].widgets.map((w) => w.text), ['Launch now', 'Launch again', 'Keep']);
});
ok('bulkEdit lock and hide', () => {
  const p = projectWith([model.createWidget('button', 'a', 10, 10)]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'lock', value: true } });
  assert.equal(r.project.pages[0].widgets[0].locked, true);
  const h = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'hide', value: true } });
  assert.equal(h.project.pages[0].widgets[0].hidden, true);
});
ok('bulkEdit set only whitelisted keys', () => {
  const p = projectWith([model.createWidget('button', 'a', 10, 10)]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'set', patch: { w: 300, evil: 'no' } } });
  assert.equal(r.project.pages[0].widgets[0].w, 300);
  assert.equal('evil' in r.project.pages[0].widgets[0], false);
});
ok('bulkEdit fixGeometry repairs off-canvas widgets', () => {
  const p = projectWith([model.createWidget('button', 'a', -20, -10)]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'fixGeometry' } });
  assert.ok(r.project.pages[0].widgets[0].x >= 0);
  assert.ok(r.project.pages[0].widgets[0].y >= 0);
});
ok('bulkEdit preserves raw and custom code', () => {
  const code = '// @widget\nImGui::Text("hi");\n// @endwidget';
  const raw = { id: 'raw_a', type: 'raw', x: 10, y: 10, w: 120, h: 40, code };
  const custom = model.createWidget('custom', 'cst_a', 10, 50, { code: 'return 1;' });
  const p = projectWith([raw, custom]);
  const r = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'offset', dx: 8, dy: 8 } });
  assert.equal(r.project.pages[0].widgets[0].code, code);
  assert.equal(r.project.pages[0].widgets[1].code, 'return 1;');
});
ok('bulkEdit rejects unknown op without throwing', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'bulkEdit', args: { op: 'delete_everything' } });
  assert.equal(r.ok, false);
  assert.equal(r.error, 'unknown_op');
});

// ---- 5. applyKit -----------------------------------------------------------
ok('applyKit builds a UI kit', () => {
  const id = uikit.UI_KIT_IDS[0];
  const r = tools.runAiTool(projectWith([]), { tool: 'applyKit', args: { kind: 'kit', id } });
  assert.equal(r.ok, true);
  assert.ok(r.project.pages.length > 0);
  assert.equal(r.project.kit, id);
});
ok('applyKit builds a premade', () => {
  const id = premade.premadeInfo()[0].id;
  const r = tools.runAiTool(projectWith([]), { tool: 'applyKit', args: { kind: 'premade', id } });
  assert.equal(r.ok, true);
  assert.ok(r.project.pages.length > 0);
});
ok('applyKit builds a window template', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'applyKit', args: { kind: 'template', id: 'login' } });
  assert.equal(r.ok, true);
  assert.ok(r.project.pages.length > 0);
});
ok('applyKit reports unknown ids', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'applyKit', args: { kind: 'kit', id: 'nope-not-real' } });
  assert.equal(r.ok, false);
});

// ---- 6. doctor.fix loop ----------------------------------------------------
ok('doctor.fix runs three steps and verifies', () => {
  const p = projectWith([model.createWidget('button', 'btn_a', -20, 10)]);
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.equal(r.ok, true);
  assert.deepEqual(r.steps.map((s) => s.tool), ['doctor', 'bulkEdit', 'doctor']);
  assert.equal(r.steps[2].counts.error, 0);
  assert.ok(r.project);
});

ok('doctor.fix repairs duplicate page and widget IDs without mutating input', () => {
  const p = projectWith([
    model.createWidget('button', 'dup', 10, 10),
    model.createWidget('button', 'dup', 10, 50),
  ]);
  p.pages.push({ id: 'main', name: 'Second', widgets: [] });
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.equal(r.ok, true);
  assert.ok(r.steps.some((s) => s.label === 'duplicate'));
  assert.equal(r.project.pages[0].widgets[1].id, 'dup_2');
  assert.equal(r.project.pages[1].id, 'main_2');
  assert.equal(p.pages[0].widgets[1].id, 'dup');
  assert.equal(r.findings.some((f) => /duplicate/i.test(f.message)), false);
});
ok('doctor.fix rebalances @widget and @page markers', () => {
  const p = projectWith([{ ...model.createWidget('button', 'code'),
    type: 'raw', code: '// @widget code\nint x=1;\n// @widget extra\nint y=2;\n// @endwidget\n// @endpage' }]);
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.ok(r.steps.some((s) => s.label === 'markers'));
  assert.ok(r.diff.count > 0);
  assert.equal(r.findings.some((f) => /unbalanced @/i.test(f.message)), false);
});
ok('doctor.fix repairs a stale start page', () => {
  const p = projectWith([model.createWidget('button', 'btn_a', 10, 10)]);
  p.startPage = 'deleted';
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.ok(r.steps.some((s) => s.label === 'startPage'));
  assert.equal(r.project.startPage, 'main');
  assert.equal(r.findings.some((f) => /start page/i.test(f.message)), false);
});
ok('doctor.fix removes broken actions and clears dangling references', () => {
  const p = projectWith([model.createWidget('button', 'act', 10, 10, {
    actions: [
      { type: 'goto', page: 'missing' },
      { type: 'nonsense' },
      { type: 'set', target: 'gone', value: '1' },
    ],
    visibleIf: 'gone',
    parent: 'gone',
  })]);
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.ok(r.steps.some((s) => s.label === 'actions'));
  const actions = r.project.pages[0].widgets[0].actions;
  assert.equal(actions.length, 1);
  assert.equal(actions[0].page, '');
  assert.equal(r.project.pages[0].widgets[0].visibleIf, '');
  assert.equal(r.project.pages[0].widgets[0].parent, '');
});
ok('doctor.fix raises low-contrast foregrounds and verifies', () => {
  const p = projectWith([model.createWidget('button', 'btn_a', 10, 10)]);
  p.style.text = '#000000';
  p.window.bg = '#000000';
  p.style.buttonText = '#000000';
  p.style.button = '#000000';
  const r = tools.runAiTool(p, { tool: 'doctor.fix' });
  assert.ok(r.steps.some((s) => s.label === 'contrast'));
  assert.equal(r.findings.some((f) => /low contrast/i.test(f.message)), false);
  assert.ok(['#FFFFFF', '#0B0F17'].includes(r.project.style.text));
});

// ---- 7. routing ------------------------------------------------------------
const routes = [
  ['audit and fix my menu', 'doctor.fix'],
  ['fix all the clipped widgets', 'doctor.fix'],
  ['run project doctor', 'doctor'],
  ['audit my menu', 'doctor'],
  ['validate the project schema', 'validate'],
  ['align all widgets left', 'bulkEdit'],
  ['distribute widgets horizontally', 'bulkEdit'],
  ['move all widgets down by 24', 'bulkEdit'],
  ['lock all widgets', 'bulkEdit'],
  ['rename all "Play" to "Launch" across every page', 'bulkEdit'],
  ['apply the givenchy gold kit', 'applyKit'],
  ['add a slider named Volume', 'addWidget'],
  ['add an icon button', 'addWidget'],
  ['add a settings page', 'page'],
  ['rename page main to Home', 'page'],
  ['apply the cyber-soda theme', 'theme'],
  ['add a toast action to the OK button saying Saved', 'action'],
  ['show me the custom code', 'code'],
];
for (const [phrase, expected] of routes) {
  ok('route: ' + phrase, () => {
    const call = tools.detectToolRequest(phrase, projectWith([]));
    assert.ok(call, 'no tool detected');
    assert.equal(call.tool, expected);
  });
}
for (const phrase of ['what is a toast action?', 'how does the login flow work?', 'explain this widget', 'show me the code for goto actions']) {
  ok('do not hijack: ' + phrase, () => assert.equal(tools.detectToolRequest(phrase, projectWith([])), null));
}
ok('page route seeds widgets from the phrase', () => {
  const call = tools.detectToolRequest('make a Settings tab with 3 toggles', projectWith([]));
  assert.equal(call.tool, 'page');
  assert.equal(call.args.op, 'add');
  assert.equal(call.args.name, 'Settings');
  assert.deepEqual(call.args.widgets, [{ type: 'toggle' }, { type: 'toggle' }, { type: 'toggle' }]);
});
ok('longest widget id wins for compound names', () => {
  assert.equal(tools.detectToolRequest('add an icon button', projectWith([])).args.type, 'iconbutton');
});
ok('page route parses "page for <name>" and title aliases', () => {
  const call = tools.detectToolRequest('add a page for settings with a title and a back button', projectWith([]));
  assert.equal(call.tool, 'page');
  assert.equal(call.args.name, 'settings');
  assert.ok(call.args.widgets.some((w) => w.type === 'text'));
  assert.ok(call.args.widgets.some((w) => w.type === 'button'));
});
ok('theme route reads a colour word', () => {
  const call = tools.detectToolRequest('make it purple with rounded buttons', projectWith([]));
  assert.equal(call.tool, 'theme');
  assert.equal(call.args.color.accent, '#8B5CF6');
  assert.equal(call.args.rounding, 16);
});

// ---- 8. remote tool-call parsing ------------------------------------------
ok('parseToolCall extracts a tool object', () => {
  const parsed = tools.parseToolCall('Sure.\n```json\n{"tool":"doctor","args":{"severity":"error"}}\n```');
  assert.equal(parsed.tool, 'doctor');
  assert.equal(parsed.args.severity, 'error');
});
ok('parseToolCall ignores ordinary JSON and prose', () => {
  assert.equal(tools.parseToolCall('{"summary":"done","pages":[]}'), null);
  assert.equal(tools.parseToolCall('I cannot help with that.'), null);
});
ok('parseToolCall rejects unknown tools', () => {
  assert.equal(tools.parseToolCall('{"tool":"format_disk","args":{}}'), null);
});

// ---- 8b. offline design tools ----------------------------------------------
function widgetProject() {
  return projectWith([model.createWidget('button', 'btn_ok', 40, 80, { text: 'OK' })]);
}

ok('addWidget creates a valid widget with a safe id', () => {
  const p = widgetProject();
  const r = tools.runAiTool(p, { tool: 'addWidget', args: { type: 'slider', text: 'Volume', x: 40, y: 200 } });
  assert.equal(r.ok, true);
  const w = r.project.pages[0].widgets.at(-1);
  assert.equal(w.type, 'slider');
  assert.match(w.id, /^sld_/);
  assert.equal(w.text, 'Volume');
  assert.equal(w.x, 40);
  assert.equal(w.y, 200);
  assert.equal(p.pages[0].widgets.length, 1, 'input project must not be mutated');
});
ok('addWidget auto-places multiple widgets without overlap', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'addWidget', args: { type: 'toggle', count: 3, layout: 'column' } });
  assert.equal(r.ok, true);
  assert.equal(r.stats.added, 3);
  const ws = r.project.pages[0].widgets.slice(-3);
  assert.ok(ws[1].y > ws[0].y && ws[2].y > ws[1].y, 'column layout should stack vertically');
});
ok('addWidget rejects unknown widget types', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'addWidget', args: { type: 'nope' } });
  assert.equal(r.ok, false);
  assert.equal(r.error, 'unknown_widget');
});
ok('addWidget keeps only valid prop keys', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'addWidget', args: { type: 'button', props: { rounding: 20, evil: 'drop' } } });
  const w = r.project.pages[0].widgets.at(-1);
  assert.equal(w.props.rounding, 20);
  assert.equal('evil' in w.props, false);
});
ok('page add seeds widgets in one call', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'page', args: { op: 'add', name: 'Settings', widgets: [{ type: 'toggle', text: 'Music' }] } });
  assert.equal(r.ok, true);
  const page = r.project.pages.at(-1);
  assert.equal(page.name, 'Settings');
  assert.equal(page.widgets.length, 1);
  assert.equal(page.widgets[0].text, 'Music');
});
ok('page rename and select update the project', () => {
  const renamed = tools.runAiTool(widgetProject(), { tool: 'page', args: { op: 'rename', page: 'main', to: 'Home' } });
  assert.equal(renamed.project.pages[0].name, 'Home');
  const selected = tools.runAiTool(widgetProject(), { tool: 'page', args: { op: 'select', page: 'main' } });
  assert.equal(selected.project.startPage, 'main');
});
ok('page refuses to remove the last page', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'page', args: { op: 'remove', page: 'main' } });
  assert.equal(r.ok, false);
  assert.equal(r.error, 'last_page');
});
ok('theme applies presets, colours, effects and typography', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'theme', args: {
    preset: 'cyber-soda', color: { accent: '#ff00aa' }, effect: 'stars', font: 'inter', fontSize: 18, rounding: 14,
  } });
  assert.equal(r.ok, true);
  assert.equal(r.project.style.preset, 'cyber-soda');
  assert.equal(r.project.style.accent, '#ff00aa');
  assert.equal(r.project.background.effect, 'stars');
  assert.equal(r.project.style.font, 'inter');
  assert.equal(r.project.style.fontSize, 18);
  assert.equal(r.project.style.rounding, 14);
});
ok('theme rejects unknown presets and effects', () => {
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'theme', args: { preset: 'nope' } }).error, 'unknown_preset');
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'theme', args: { effect: 'nope' } }).error, 'unknown_effect');
});
ok('theme reports an empty request', () => {
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'theme', args: {} }).error, 'empty');
});
ok('action add/update/remove work on a widget', () => {
  const added = tools.runAiTool(widgetProject(), { tool: 'action', args: { widget: 'OK', type: 'toast', fields: { text: 'Saved' } } });
  assert.equal(added.ok, true);
  assert.equal(added.project.pages[0].widgets[0].actions[0].type, 'toast');
  assert.equal(added.project.pages[0].widgets[0].actions[0].text, 'Saved');
  const updated = tools.runAiTool(added.project, { tool: 'action', args: { op: 'update', widget: 'OK', index: 0, fields: { text: 'Done' } } });
  assert.equal(updated.project.pages[0].widgets[0].actions[0].text, 'Done');
  const removed = tools.runAiTool(updated.project, { tool: 'action', args: { op: 'remove', widget: 'OK', index: 0 } });
  assert.equal(removed.project.pages[0].widgets[0].actions.length, 0);
});
ok('action fields are whitelisted on add and update', () => {
  const added = tools.runAiTool(widgetProject(), { tool: 'action', args: {
    widget: 'OK', type: 'toast', fields: { text: 'Hi', evil: 'drop', nested: { a: 1 } },
  } });
  const action = added.project.pages[0].widgets[0].actions[0];
  assert.equal(action.text, 'Hi');
  assert.equal('evil' in action, false);
  assert.equal('nested' in action, false);
  const updated = tools.runAiTool(added.project, { tool: 'action', args: {
    op: 'update', widget: 'OK', index: 0, fields: { text: 'Bye', evil: 'drop' },
  } });
  const changed = updated.project.pages[0].widgets[0].actions[0];
  assert.equal(changed.text, 'Bye');
  assert.equal('evil' in changed, false);
});
ok('action rejects unknown types and missing widgets', () => {
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'action', args: { widget: 'OK', type: 'nope' } }).error, 'unknown_action');
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'action', args: { widget: 'Missing', type: 'toast' } }).error, 'no_widget');
});
ok('code create strips fences and builds a custom widget', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'code', args: { op: 'create', type: 'custom', code: '```cpp\nImGui::Text("hi");\n```' } });
  assert.equal(r.ok, true);
  const w = r.project.pages[0].widgets.at(-1);
  assert.equal(w.type, 'custom');
  assert.equal(w.code, 'ImGui::Text("hi");');
});
ok('code create supports raw widgets', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'code', args: { op: 'create', type: 'raw', code: 'ImGui::Separator();' } });
  assert.equal(r.stats.type, 'raw');
  assert.equal(r.project.pages[0].widgets.at(-1).code, 'ImGui::Separator();');
});
ok('code write preserves load-bearing markers', () => {
  const created = tools.runAiTool(widgetProject(), { tool: 'code', args: { op: 'create', type: 'custom', code: '// @widget\nImGui::Text("a");\n// @endwidget' } });
  const id = created.stats.widgetId;
  const written = tools.runAiTool(created.project, { tool: 'code', args: { op: 'write', widget: id, code: 'ImGui::Text("b");' } });
  assert.equal(written.project.pages[0].widgets.at(-1).code, '// @widget\nImGui::Text("b");\n// @endwidget');
});
ok('code read is read-only and reports blocks', () => {
  const created = tools.runAiTool(widgetProject(), { tool: 'code', args: { op: 'create', type: 'raw', code: 'ImGui::Text("hi");' } });
  const read = tools.runAiTool(created.project, { tool: 'code', args: { op: 'read' } });
  assert.equal(read.ok, true);
  assert.equal(read.stats.count, 1);
  assert.equal(read.project, undefined, 'read must not return a project');
});
ok('code clear empties the code slot', () => {
  const created = tools.runAiTool(widgetProject(), { tool: 'code', args: { op: 'create', type: 'raw', code: 'ImGui::Text("hi");' } });
  const cleared = tools.runAiTool(created.project, { tool: 'code', args: { op: 'clear', widget: created.stats.widgetId } });
  assert.equal(cleared.project.pages[0].widgets.at(-1).code, '');
});
ok('every design tool is reachable through runAiTool', () => {
  for (const tool of ['addWidget', 'page', 'theme', 'action', 'code']) {
    const r = tools.runAiTool(widgetProject(), { tool, args: {} });
    assert.equal(typeof r.ok, 'boolean', tool + ' did not return a structured result');
    assert.equal(typeof r.summary, 'string', tool + ' did not return a summary');
  }
});

// ---- 9. project diff + dry run ---------------------------------------------
ok('diffProjects is empty for identical projects', () => {
  assert.equal(tools.diffProjects(widgetProject(), widgetProject()).count, 0);
});
ok('diffProjects detects a new page and its seeded widgets', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'page', args: { op: 'add', name: 'Settings', widgets: [{ type: 'toggle' }] } });
  assert.equal(r.diff.pages.added.length, 1);
  assert.equal(r.diff.pages.added[0].name, 'Settings');
  assert.ok(r.diff.widgets.added.some((w) => w.type === 'toggle'));
});
ok('diffProjects detects added widgets with page and type', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'addWidget', args: { type: 'slider', name: 'Volume' } });
  assert.equal(r.diff.widgets.added.length, 1);
  assert.equal(r.diff.widgets.added[0].type, 'slider');
  assert.equal(r.diff.widgets.added[0].pageId, 'main');
});
ok('diffProjects reports changed widget fields', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'bulkEdit', args: { op: 'set', patch: { x: 120 } } });
  assert.ok(r.diff.widgets.changed.length >= 1);
  assert.ok(r.diff.widgets.changed.some((w) => w.fields.includes('x')));
});
ok('diffProjects reports style/theme settings', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'theme', args: { preset: 'cyber-soda' } });
  assert.ok(r.diff.settings.changed.some((s) => s.key === 'style.preset'));
});
ok('diffProjects never mutates its inputs', () => {
  const before = widgetProject();
  const after = tools.runAiTool(before, { tool: 'addWidget', args: { type: 'button' } }).project;
  const snapshot = JSON.stringify(before);
  tools.diffProjects(before, after);
  tools.formatToolDiff(tools.diffProjects(before, after));
  assert.equal(JSON.stringify(before), snapshot);
});
ok('formatToolDiff produces readable add/change/remove lines', () => {
  const r = tools.runAiTool(widgetProject(), { tool: 'addWidget', args: { type: 'button' } });
  const lines = tools.formatToolDiff(r.diff);
  assert.ok(lines.length >= 1);
  assert.equal(lines[0].kind, 'add');
  assert.ok(lines[0].text.startsWith('+ button'));
  assert.equal(tools.formatToolDiff(tools.diffProjects(widgetProject(), widgetProject())).length, 0);
});
ok('read-only tools do not attach a diff or project', () => {
  for (const tool of ['doctor', 'validate', 'code']) {
    const r = tools.runAiTool(widgetProject(), tool === 'code' ? { tool, args: { op: 'read' } } : { tool });
    assert.equal(r.diff, undefined, tool + ' should not have a diff');
    assert.equal(r.project, undefined, tool + ' should not have a project');
  }
});
ok('AI_TOOLS_VERSION is bumped for the diff layer', () => {
  assert.ok(tools.AI_TOOLS_VERSION >= 3);
});

// ---- 10. widget + usage tools ----------------------------------------------
ok('widget tool duplicates, moves, resizes and removes', () => {
  const base = () => projectWith([model.createWidget('button', 'OK', 10, 10, { w: 80, h: 30 })]);
  const dup = tools.runAiTool(base(), { tool: 'widget', args: { op: 'duplicate', widget: 'OK' } });
  assert.equal(dup.ok, true);
  assert.equal(dup.project.pages[0].widgets.length, 2);
  assert.equal(dup.project.pages[0].widgets[1].x, 34);
  const move = tools.runAiTool(base(), { tool: 'widget', args: { op: 'move', widget: 'OK', x: 40, y: 90 } });
  assert.deepEqual([move.project.pages[0].widgets[0].x, move.project.pages[0].widgets[0].y], [40, 90]);
  const resize = tools.runAiTool(base(), { tool: 'widget', args: { op: 'resize', widget: 'OK', w: 120, h: 40 } });
  assert.deepEqual([resize.project.pages[0].widgets[0].w, resize.project.pages[0].widgets[0].h], [120, 40]);
  const removed = tools.runAiTool(base(), { tool: 'widget', args: { op: 'remove', widget: 'OK' } });
  assert.equal(removed.project.pages[0].widgets.length, 0);
  assert.ok(dup.diff.count > 0 && removed.diff.count > 0);
});
ok('widget tool rejects bad ops and missing widgets', () => {
  assert.equal(tools.runAiTool(projectWith([]), { tool: 'widget', args: { op: 'nope', widget: 'x' } }).error, 'unknown_op');
  assert.equal(tools.runAiTool(projectWith([]), { tool: 'widget', args: { op: 'move', widget: 'x' } }).error, 'no_widget');
});
ok('usage tool explains C++/C#/Rust value reads and is read-only', () => {
  const p = projectWith([model.createWidget('slider', 'Volume', 10, 10)]);
  const before = JSON.stringify(p);
  const r = tools.runAiTool(p, { tool: 'usage' });
  assert.equal(r.ok, true);
  assert.equal(r.snippets.length, 1);
  assert.equal(r.snippets[0].cpp, 'kv::GetFloat("Volume")');
  assert.equal(r.snippets[0].csharp, 'Kavro.GetFloat("Volume")');
  assert.equal(r.snippets[0].rust, 'k.get_float("Volume")');
  assert.equal(r.diff, undefined);
  assert.equal(JSON.stringify(p), before);
});
ok('widget edit slash shortcuts route correctly', () => {
  assert.deepEqual(tools.parseSlashCommand('/edit move Volume x=40'), { tool: 'widget', args: { op: 'move', widget: 'Volume', x: 40 } });
  assert.deepEqual(tools.parseSlashCommand('/duplicate OK'), { tool: 'widget', args: { op: 'duplicate', widget: 'OK' } });
  assert.deepEqual(tools.parseSlashCommand('/usage Volume'), { tool: 'usage', args: { widget: 'Volume' } });
});

ok('usage covers export targets plus four AI-only languages', () => {
  const p = projectWith([model.createWidget('slider', 'Volume', 10, 10)]);
  const r = tools.runAiTool(p, { tool: 'usage' });
  assert.deepEqual(r.languages, ['cpp', 'csharp', 'rust', 'javascript', 'typescript', 'python', 'go']);
  assert.equal(r.snippets[0].javascript, 'wicked.getFloat("Volume")');
  assert.equal(r.snippets[0].python, 'wicked.get_float("Volume")');
  assert.equal(r.snippets[0].go, 'wicked.GetFloat("Volume")');
  assert.ok(r.text.includes('export targets remain C++/C#/Rust'));
  assert.equal(tools.runAiTool(p, { tool: 'usage', args: { language: 'python' } }).snippets[0].python, 'wicked.get_float("Volume")');
  assert.equal(tools.runAiTool(p, { tool: 'usage', args: { language: 'bogus' } }).error, 'unknown_language');
});
ok('snippet tool generates valid examples per language and is read-only', () => {
  const p = projectWith([model.createWidget('checkbox', 'GodMode', 10, 10)]);
  const before = JSON.stringify(p);
  const read = tools.runAiTool(p, { tool: 'snippet', args: { widget: 'GodMode', language: 'cpp' } });
  const react = tools.runAiTool(p, { tool: 'snippet', args: { op: 'react', widget: 'GodMode', language: 'python' } });
  const set = tools.runAiTool(p, { tool: 'snippet', args: { op: 'set', language: 'rust', target: 'Status', value: 'On' } });
  assert.equal(read.code, 'auto value = kv::GetBool("GodMode");');
  assert.ok(react.code.startsWith('if wicked.get_bool("GodMode"):'));
  assert.equal(set.code, 'k.set("Status", "On");');
  assert.equal(read.diff, undefined);
  assert.equal(JSON.stringify(p), before);
  assert.equal(tools.runAiTool(p, { tool: 'snippet', args: { language: 'nope' } }).error, 'unknown_language');
  assert.equal(tools.runAiTool(p, { tool: 'snippet', args: { op: 'nope' } }).error, 'unknown_op');
});

ok('menu tool applies the NUI/glass preset without mutating input', () => {
  const p = projectWith([]);
  const before = JSON.stringify(p);
  const r = tools.runAiTool(p, { tool: 'menu', args: { type: 'nui', name: 'Plug', title: 'Plug' } });
  assert.equal(r.ok, true);
  assert.equal(r.stats.type, 'nui');
  assert.equal(r.stats.style, 'webglass');
  assert.equal(r.stats.pages, 3);
  assert.ok(r.stats.widgets >= 20);
  assert.ok(r.diff);
  assert.equal(JSON.stringify(p), before);
  const types = r.project.pages[0].widgets.map((w) => w.type);
  for (const type of ['image', 'switch', 'slider', 'combo', 'divider', 'button', 'statusbar']) {
    assert.ok(types.includes(type), 'missing ' + type);
  }
  assert.equal(r.project.pages[0].widgets.find((w) => w.type === 'switch').props.onColor, '#3CFF00');
  assert.equal(r.project.pages[0].widgets.find((w) => w.type === 'slider').props.accent, '#FFFFFF');
  assert.equal(r.project.menu.style, 'webglass');
});
ok('menu tool rejects unknown presets', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'menu', args: { type: 'nope' } });
  assert.equal(r.ok, false);
  assert.equal(r.error, 'unknown_type');
});
ok('interface wording routes to the menu tool', () => {
  for (const phrase of ['make a glass NUI menu', 'build a DUI overlay', 'create an IMGUI trainer menu', 'give me a UI',
    'make a Sosa-style web GUI', 'design a NexusVibes glass overlay', 'build a web menu']) {
    const call = tools.detectToolRequest(phrase, projectWith([]));
    assert.equal(call.tool, 'menu', phrase);
  }
  for (const phrase of ['make a Sosa-style web GUI', 'design a NexusVibes glass overlay', 'build a web menu']) {
    assert.equal(tools.detectToolRequest(phrase, projectWith([])).args.type, 'nui', phrase);
  }
  assert.equal(tools.detectToolRequest('add a slider', projectWith([])).tool, 'addWidget');
});

// ---- 11. slash commands + multi-tool plans ---------------------------------
ok('slash commands map to local tools', () => {
  assert.deepEqual(tools.parseSlashCommand('/doctor'), { tool: 'doctor', args: {} });
  assert.deepEqual(tools.parseSlashCommand('/fix'), { tool: 'doctor.fix', args: {} });
  assert.deepEqual(tools.parseSlashCommand('/bulk align left'), { tool: 'bulkEdit', args: { op: 'align', value: 'left' } });
  assert.deepEqual(tools.parseSlashCommand('/widget slider Volume'), { tool: 'addWidget', args: { type: 'slider', text: 'Volume' } });
  assert.deepEqual(tools.parseSlashCommand('/menu nui Plug'), { tool: 'menu', args: { type: 'nui', title: 'Plug' } });
  assert.deepEqual(tools.parseSlashCommand('/action OK toast text=Saved'), { tool: 'action', args: { widget: 'OK', type: 'toast', fields: { text: 'Saved' } } });
  assert.equal(tools.parseSlashCommand('/not-a-command'), null);
  assert.equal(tools.parseSlashCommand('doctor'), null);
});
ok('detectToolRequest routes slash commands', () => {
  assert.deepEqual(tools.detectToolRequest('/theme cyber-soda', widgetProject()), { tool: 'theme', args: { preset: 'cyber-soda' } });
});
ok('semicolon-separated slash commands build a batch plan', () => {
  const call = tools.detectToolRequest('/doctor; /theme cyber-soda', widgetProject());
  assert.equal(call.tool, 'batch');
  assert.deepEqual(call.args.calls.map((c) => c.tool), ['doctor', 'theme']);
});
ok('compound add request becomes a reviewable multi-tool plan', () => {
  const call = tools.detectToolRequest('add a slider and a toast button', widgetProject());
  assert.equal(call.tool, 'batch');
  assert.deepEqual(call.args.calls.map((c) => c.tool), ['addWidget', 'addWidget', 'action']);
  const result = tools.runAiTool(widgetProject(), call);
  assert.equal(result.ok, true);
  assert.equal(result.steps.length, 3);
  assert.equal(result.project.pages[0].widgets.at(-1).actions[0].type, 'toast');
  assert.ok(result.diff.count >= 2);
});
ok('"then" connector chains an add with a theme', () => {
  const call = tools.detectToolRequest('add a slider then make it purple', widgetProject());
  assert.equal(call.tool, 'batch');
  assert.deepEqual(call.args.calls.map((c) => c.tool), ['addWidget', 'theme']);
});
ok('batch threads one project and fails cleanly on a bad step', () => {
  const bad = tools.runAiTool(widgetProject(), { tool: 'batch', args: { calls: [
    { tool: 'addWidget', args: { type: 'button' } },
    { tool: 'nope', args: {} },
  ] } });
  assert.equal(bad.ok, false);
  assert.equal(bad.error, 'unknown_step');
  assert.equal(bad.steps.length, 1);
  assert.equal(tools.runAiTool(widgetProject(), { tool: 'batch', args: { calls: [] } }).error, 'empty_plan');
});

// ---- 11b. loader styles (visual loading screens only) ----------------------
ok('loaderStyle lists thirty-two styles read-only', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'loaderStyle', args: { op: 'list' } });
  assert.equal(r.ok, true);
  assert.equal(r.styles.length, 44);
  assert.equal(r.project, undefined);
  assert.ok(r.summary.includes('Aurora Orbit'));
});
ok('loaderStyle applies a reviewable loader project', () => {
  const before = projectWith([]);
  const r = tools.runAiTool(before, { tool: 'loaderStyle', args: { style: 'terminal-boot', title: 'Wickz', percent: 42 } });
  assert.equal(r.ok, true);
  assert.equal(r.project.type, 'loader');
  assert.equal(r.project.window.title, 'Wickz');
  assert.ok(r.project.pages[0].widgets.length >= 6);
  assert.ok(r.diff.count >= 1);
  assert.equal(before.pages[0].widgets.length, 0);
});
ok('loaderStyle natural language + slash + surprise route', () => {
  assert.deepEqual(tools.detectToolRequest('list loader styles', projectWith([])),
    { tool: 'loaderStyle', args: { op: 'list' } });
  assert.equal(tools.detectToolRequest('make an aurora orbit loader', projectWith([])).args.style, 'aurora-orbit');
  assert.equal(tools.detectToolRequest('surprise loader style', projectWith([])).args.op, 'surprise');
  assert.deepEqual(tools.parseSlashCommand('/loader mono-ring percent=42'),
    { tool: 'loaderStyle', args: { style: 'mono-ring', percent: 42 } });
  const surprise = tools.runAiTool(projectWith([]), { tool: 'loaderStyle', args: { op: 'surprise' } });
  assert.equal(surprise.ok, true);
});
ok('loaderStyle rejects unknown styles with the catalog', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'loaderStyle', args: { style: 'nope' } });
  assert.equal(r.ok, false);
  assert.equal(r.error, 'unknown_style');
  assert.ok(r.summary.includes('aurora-orbit'));
});

ok('loaderStyle palette/addPage/export/import/custom options', () => {
  const before = projectWith([]);
  const pal = tools.runAiTool(before, { tool: 'loaderStyle', args: { op: 'palette', style: 'neon-tunnel' } });
  assert.equal(pal.ok, true);
  assert.equal(pal.project.pages[0].widgets.length, 0);
  const added = tools.runAiTool(before, { tool: 'loaderStyle', args: { op: 'addPage', style: 'lava-flow', title: 'Wickz' } });
  assert.equal(added.ok, true);
  assert.equal(added.project.pages.length, before.pages.length + 1);
  const exp = tools.runAiTool(before, { tool: 'loaderStyle', args: { op: 'export', style: 'royal-gold', accent: '#FFD700' } });
  assert.equal(exp.ok, true);
  assert.ok(exp.json.includes('wicked-loader-style'));
  const imp = tools.runAiTool(before, { tool: 'loaderStyle', args: { op: 'import', json: exp.json } });
  assert.equal(imp.ok, true);
  assert.equal(imp.project.type, 'loader');
  const custom = tools.runAiTool(before, { tool: 'loaderStyle', args: { style: 'ice-crystal', tagline: 'Stay frosty', showActions: false, accent: '#00FFFF' } });
  assert.equal(custom.ok, true);
  assert.ok(!custom.project.pages[0].widgets.some((w) => /cancel|retry/i.test(w.text || '')));
  assert.equal(tools.detectToolRequest('apply aurora orbit palette', before).args.op, 'palette');
  assert.equal(tools.detectToolRequest('add terminal boot loader as a new page', before).args.op, 'addPage');
});
ok('capabilities report/exportCheck/share/import/drawing', () => {
  const p = projectWith([]);
  const rep = tools.runAiTool(p, { tool: 'capabilities', args: { op: 'report' } });
  assert.equal(rep.ok, true);
  assert.equal(rep.report.languages.length, 3);
  assert.equal(rep.report.backends.length, 5);
  assert.ok(rep.report.widgetCount >= 24 && rep.report.backgroundCount >= 13);
  assert.ok(rep.summary.includes('F6') && rep.summary.includes('F5'));
  const chk = tools.runAiTool(p, { tool: 'capabilities', args: { op: 'exportCheck' } });
  assert.equal(chk.ok, true);
  assert.equal(chk.readiness.uiOnly, true);
  const share = tools.runAiTool(p, { tool: 'capabilities', args: { op: 'share' } });
  assert.equal(share.ok, true);
  const back = tools.runAiTool(p, { tool: 'capabilities', args: { op: 'importBundle', json: share.json } });
  assert.equal(back.ok, true);
  const draw = tools.runAiTool(p, { tool: 'capabilities', args: { op: 'drawing', description: 'slider: Volume\nbutton: Start' } });
  assert.equal(draw.ok, true);
  assert.equal(draw.stats.controls, 2);
  assert.deepEqual(tools.parseSlashCommand('/caps'), { tool: 'capabilities', args: { op: 'report' } });
  assert.equal(tools.detectToolRequest('what can wicked do', p).tool, 'capabilities');
});

// ---- 11c. v2.13: login flows, redirects, trainer, licensing, plugins, assistant
ok('loginFlow lists sixteen styles + flows, apply is UI-only', () => {
  const before = projectWith([]);
  const list = tools.runAiTool(before, { tool: 'loginFlow', args: { op: 'list' } });
  assert.equal(list.styles.length, 16);
  assert.ok(list.flows.includes('login-products-launch'));
  const r = tools.runAiTool(before, { tool: 'loginFlow', args: { style: 'login-neon', title: 'Wickz' } });
  assert.equal(r.ok, true);
  const widgets = r.project.pages[0].widgets;
  assert.ok(widgets.some((w) => w.type === 'password'));
  assert.ok(!widgets.some((w) => (w.actions || []).some((a) => a.type === 'login' || a.type === 'keyLogin')),
    'login template must not embed credential-checking actions');
  assert.equal(before.pages[0].widgets.length, 0);
});
ok('loginFlow flow builds login→products→launch→home with clean redirects', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'loginFlow',
    args: { op: 'flow', style: 'login-aurora', products: ['Starter', 'Pro'], helpUrl: 'https://example.com/help' } });
  assert.equal(r.ok, true);
  assert.deepEqual(r.project.pages.map((p) => p.id), ['login', 'products', 'launch', 'home']);
  assert.equal(r.project.startPage, 'login');
  const audit = tools.runAiTool(r.project, { tool: 'redirect', args: { op: 'audit' } });
  assert.equal(audit.ok, true, audit.summary);
  assert.equal(tools.detectToolRequest('make a login flow with products', projectWith([])).tool, 'loginFlow');
  assert.equal(tools.parseSlashCommand('/login flow').args.style, 'flow');
});
ok('redirect add validates pages and https URLs', () => {
  const flow = tools.runAiTool(projectWith([]), { tool: 'loginFlow', args: { op: 'flow' } }).project;
  const good = tools.runAiTool(flow, { tool: 'redirect', args: { op: 'add', label: 'Docs', page: 'home', url: 'https://example.com/docs' } });
  assert.equal(good.ok, true);
  const badUrl = tools.runAiTool(flow, { tool: 'redirect', args: { op: 'add', label: 'X', url: 'javascript:alert(1)' } });
  assert.equal(badUrl.ok, false);
  const badPage = tools.runAiTool(flow, { tool: 'redirect', args: { op: 'add', label: 'X', to: 'nope' } });
  assert.equal(badPage.ok, false);
  const nav = tools.runAiTool(projectWith([]), { tool: 'redirect', args: { op: 'nav' } });
  assert.equal(nav.ok, false);
});
ok('trainerPreset is single-player UI only', () => {
  const list = tools.runAiTool(projectWith([]), { tool: 'trainerPreset', args: { op: 'list' } });
  assert.equal(list.presets.length, 12);
  assert.ok(list.presets.every((p) => p.singlePlayerOnly));
  const r = tools.runAiTool(projectWith([]), { tool: 'trainerPreset', args: { preset: 'trainer-story', title: 'Wickz' } });
  assert.equal(r.ok, true);
  assert.deepEqual(r.project.pages.map((p) => p.id), ['trainer', 'hotkeys', 'profiles']);
  const text = JSON.stringify(r.project);
  assert.ok(text.includes('Single-player UI only'));
  assert.ok(!/inject|memory edit|anti-cheat bypass/i.test(text.replace('No online use', '')));
  assert.equal(tools.detectToolRequest('make a story mode trainer', projectWith([])).tool, 'trainerPreset');
  assert.equal(tools.detectToolRequest('create an IMGUI trainer menu', projectWith([])).tool, 'menu');
});
ok('licensing flow masks keys/HWID and keeps secrets out', () => {
  const r = tools.runAiTool(projectWith([]), { tool: 'licensing', args: { op: 'flow', title: 'Wickz', supportUrl: 'https://example.com/support' } });
  assert.equal(r.ok, true);
  assert.deepEqual(r.project.pages.map((p) => p.id), ['redeem', 'status', 'device', 'admin']);
  assert.ok(JSON.stringify(r.project).includes('WICK-••••-••••-7300'));
  const env = tools.runAiTool(projectWith([]), { tool: 'licensing', args: { op: 'env' } });
  assert.ok(env.text.includes('LICENSE_SELLER_KEY='));
  assert.ok(!/LICENSE_SELLER_KEY=\S/.test(env.text));
  const check = tools.runAiTool(projectWith([]), { tool: 'licensing', args: { op: 'checkKey', key: 'WICK-1234-5678-7300' } });
  assert.equal(check.ok, true);
  assert.equal(check.masked, 'WICK-••••-••••-7300');
  assert.equal(tools.detectToolRequest('add redeem key pages', projectWith([])).tool, 'licensing');
});
ok('plugins are declarative, disabled by default, keyless APIs build URLs', () => {
  const manifest = { kind: 'wicked-plugin', id: 'wicked-themes', name: 'Wicked Themes', version: '1.0.0',
    permissions: ['themes'], contributes: { themes: [{ id: 'wicked-neon', accent: '#00E0B8' }] } };
  const installed = tools.runAiTool(projectWith([]), { tool: 'plugins', args: { op: 'install', manifest } });
  assert.equal(installed.ok, true);
  assert.equal(installed.project.plugins[0].enabled, false);
  const listed = tools.runAiTool(installed.project, { tool: 'plugins', args: { op: 'list' } });
  assert.equal(listed.contributions.themes.length, 0, 'disabled plugin contributes nothing');
  const enabled = tools.runAiTool(installed.project, { tool: 'plugins', args: { op: 'enable', id: 'wicked-themes' } });
  const listed2 = tools.runAiTool(enabled.project, { tool: 'plugins', args: { op: 'list' } });
  assert.equal(listed2.contributions.themes.length, 1);
  const evil = tools.runAiTool(projectWith([]), { tool: 'plugins',
    args: { op: 'install', manifest: { ...manifest, id: 'evil-one', script: 'alert(1)' } } });
  assert.equal(evil.ok, false);
  const apis = tools.runAiTool(projectWith([]), { tool: 'plugins', args: { op: 'apis' } });
  assert.equal(apis.apis.length, 4);
  assert.ok(apis.apis.every((a) => a.keyless));
  const url = tools.runAiTool(projectWith([]), { tool: 'plugins', args: { op: 'url', api: 'dicebear', seed: 'john' } });
  assert.ok(url.url.startsWith('https://api.dicebear.com/'));
});
ok('assistant talks, plans, creates, edits, explains, build-checks end to end', () => {
  const before = projectWith([]);
  const talk = tools.runAiTool(before, { tool: 'assistant', args: { op: 'talk', message: 'make a login flow' } });
  assert.equal(talk.ok, true);
  assert.equal(talk.offline, true);
  assert.ok(talk.context.history.length >= 2);
  const plan = tools.runAiTool(before, { tool: 'assistant', args: { op: 'plan', description: 'login flow with products', context: talk.context } });
  assert.ok(plan.steps.length >= 4);
  const created = tools.runAiTool(before, { tool: 'assistant', args: { op: 'create', description: 'a login flow with product selection', title: 'Wickz' } });
  assert.equal(created.ok, true);
  assert.deepEqual(created.project.pages.map((p) => p.id), ['login', 'products', 'launch', 'home']);
  const edited = tools.runAiTool(created.project, { tool: 'assistant', args: { op: 'edit', instruction: 'add a save button' } });
  assert.equal(edited.ok, true);
  assert.ok(edited.diff.count >= 1);
  const explained = tools.runAiTool(edited.project, { tool: 'assistant', args: { op: 'explain' } });
  assert.ok(explained.summary.includes('login'));
  const check = tools.runAiTool(edited.project, { tool: 'assistant', args: { op: 'buildCheck' } });
  assert.equal(check.ok, true, check.summary);
  const unclear = tools.runAiTool(before, { tool: 'assistant', args: { op: 'create', description: 'something vague and unspecified' } });
  assert.equal(unclear.ok, false, 'no silent fallback');
  const unclearEdit = tools.runAiTool(before, { tool: 'assistant', args: { op: 'edit', instruction: 'do the thing please' } });
  assert.equal(unclearEdit.ok, false);
});
ok('bulkEdit snap/tidy/overlaps builder tools', () => {
  const p = projectWith([
    model.createWidget('button', 'btn_a', 13, 11, { w: 101, h: 41 }),
    model.createWidget('button', 'btn_b', 20, 20, { w: 100, h: 40 }),
  ]);
  const overlaps = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'overlaps' } });
  assert.equal(overlaps.stats.overlaps, 1);
  const tidied = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'tidy' } });
  assert.equal(tidied.ok, true);
  const after = tools.runAiTool(tidied.project, { tool: 'bulkEdit', args: { op: 'overlaps' } });
  assert.equal(after.stats.overlaps, 0);
  const snapped = tools.runAiTool(p, { tool: 'bulkEdit', args: { op: 'snap' } });
  assert.equal(snapped.project.pages[0].widgets[0].x % 8, 0);
});
ok('loaderStyle new layouts + footer/version options', () => {
  for (const style of ['violet-split', 'emerald-sidebar', 'solar-hero', 'compact-pill']) {
    const r = tools.runAiTool(projectWith([]), { tool: 'loaderStyle',
      args: { style, title: 'Wickz', versionText: 'v2.13.0', footerText: 'Wicked' } });
    assert.equal(r.ok, true, style);
    const ws = r.project.pages[0].widgets;
    assert.ok(ws.every((w) => w.x >= 0 && w.y >= 0 && w.x + w.w <= 760 && w.y + w.h <= 480), style + ' in bounds');
    assert.ok(ws.some((w) => w.text === 'v2.13.0'), style + ' version label');
  }
});

// ---- 11d. v2.14: button lab + more templates -------------------------------
ok('buttons list/apply/pack/audit/fix/export/import', () => {
  const list = tools.runAiTool(projectWith([]), { tool: 'buttons', args: { op: 'list' } });
  assert.equal(list.styles.length, 24); assert.equal(list.packs.length, 10);
  const packed = tools.runAiTool(projectWith([]), { tool: 'buttons', args: { op: 'pack', pack: 'social' } });
  assert.equal(packed.ok, true); assert.equal(packed.stats.added.length, 4);
  const styled = tools.runAiTool(packed.project, { tool: 'buttons', args: { op: 'apply', style: 'aurora' } });
  assert.equal(styled.ok, true); assert.ok(styled.stats.changed >= 4);
  const audit = tools.runAiTool(styled.project, { tool: 'buttons', args: { op: 'audit' } });
  assert.ok(audit.total >= 4);
  const tiny = projectWith([model.createWidget('button', 'btn_tiny', 10, 10, { w: 30, h: 16, text: 'Go' })]);
  const tinyAudit = tools.runAiTool(tiny, { tool: 'buttons', args: { op: 'audit' } });
  assert.ok(tinyAudit.findings.some((f) => f.kind === 'tiny-target'));
  assert.ok(tinyAudit.findings.some((f) => f.kind === 'no-action'));
  const fixed = tools.runAiTool(tiny, { tool: 'buttons', args: { op: 'fix' } });
  assert.equal(fixed.project.pages[0].widgets[0].h, 32);
  assert.equal(fixed.project.pages[0].widgets[0].tooltip, 'Go');
  const exp = tools.runAiTool(tiny, { tool: 'buttons', args: { op: 'export', style: 'btn-neon' } });
  assert.ok(exp.json.includes('wickedButtonStyle'));
  const imp = tools.runAiTool(packed.project, { tool: 'buttons', args: { op: 'import', json: exp.json } });
  assert.equal(imp.ok, true);
  assert.equal(tools.runAiTool(tiny, { tool: 'buttons', args: { op: 'apply', style: 'nope' } }).ok, false);
});
ok('buttons slash + natural language routes', () => {
  assert.deepEqual(tools.parseSlashCommand('/buttons audit').args, { op: 'audit' });
  assert.equal(tools.parseSlashCommand('/buttons pack-social').args.pack, 'pack-social');
  assert.equal(tools.detectToolRequest('add social buttons', projectWith([])).tool, 'buttons');
  assert.equal(tools.detectToolRequest('audit my buttons', projectWith([])).args.op, 'audit');
  assert.equal(tools.detectToolRequest('apply neon outline button style', projectWith([])).args.style, 'btn-neon');
});
ok('v2.14 templates build in bounds', () => {
  const templates = templatesMod;
  assert.equal(templates.TEMPLATES.loader.length, 185);
  for (const id of ['violet-orbit-pro','login-violet-orbit','trainer-racing','trainer-city']) {
    const p = templates.buildFromTemplate({ name: 'Wickz', type: 'loader', template: id });
    const ws = p.pages.flatMap((pg) => pg.widgets);
    assert.ok(ws.every((w) => w.x >= 0 && w.y >= 0 && w.x + w.w <= p.window.width && w.y + w.h <= p.window.height), id);
    assert.equal(new Set(ws.map((w) => w.id)).size, ws.length, id + ' unique ids');
  }
});

// ---- 11e. v2.15: animations/VFX/themes/widgets lab -----------------------
ok('vfx list/apply/anim/themePack/widgetPack/audit/fix/export/import', () => {
  const list = tools.runAiTool(projectWith([]), { tool: 'vfx', args: { op: 'list' } });
  assert.equal(list.vfx.length, 20); assert.equal(list.animations.length, 12);
  assert.equal(list.themePacks.length, 12); assert.equal(list.widgetPacks.length, 8);
  const themed = tools.runAiTool(projectWith([]), { tool: 'vfx', args: { op: 'themePack', preset: 'dracula storm' } });
  assert.equal(themed.ok, true); assert.equal(themed.project.background.effect, 'lightning');
  assert.equal(themed.project.style.preset, 'dracula');
  const packed = tools.runAiTool(themed.project, { tool: 'vfx', args: { op: 'widgetPack', preset: 'stats row' } });
  assert.equal(packed.stats.added.length, 3);
  const anim = tools.runAiTool(packed.project, { tool: 'vfx', args: { op: 'anim', preset: 'cascade' } });
  assert.ok(anim.project.pages[0].widgets.every((w) => w.anim.type === 'slideUp'));
  const calm = tools.runAiTool(anim.project, { tool: 'vfx', args: { op: 'vfx', preset: 'reduced-motion' } });
  assert.equal(calm.project.background.effect, 'none'); assert.equal(calm.project.window.animations, false);
  const heavy = projectWith([model.createWidget('button', 'btn_slow', 10, 10, { text: 'Go' })]);
  heavy.background = { ...heavy.background, count: 300, speed: 9, opacity: 1 };
  heavy.pages[0].widgets[0].anim = { type: 'bogus', delay: 9, duration: 9 };
  const audit = tools.runAiTool(heavy, { tool: 'vfx', args: { op: 'audit' } });
  assert.ok(audit.findings.some((f) => f.kind === 'heavy-effect'));
  assert.ok(audit.findings.some((f) => f.kind === 'long-delay'));
  const fixed = tools.runAiTool(heavy, { tool: 'vfx', args: { op: 'fix' } });
  assert.equal(fixed.project.background.count, 120);
  assert.equal(fixed.project.pages[0].widgets[0].anim.type, 'fade');
  const exp = tools.runAiTool(heavy, { tool: 'vfx', args: { op: 'export', preset: 'vfx-matrix' } });
  assert.ok(exp.json.includes('wickedVfxPreset'));
  const imp = tools.runAiTool(projectWith([]), { tool: 'vfx', args: { op: 'import', json: exp.json } });
  assert.equal(imp.project.background.effect, 'matrix');
  assert.equal(tools.runAiTool(heavy, { tool: 'vfx', args: { op: 'vfx', preset: 'nope' } }).ok, false);
});
ok('vfx slash + natural language routes', () => {
  assert.deepEqual(tools.parseSlashCommand('/vfx audit').args, { op: 'audit' });
  assert.equal(tools.parseSlashCommand('/themepack theme-dracula-storm').args.preset, 'theme-dracula-storm');
  assert.equal(tools.detectToolRequest('apply matrix rain vfx', projectWith([])).tool, 'vfx');
  assert.equal(tools.detectToolRequest('reduced motion please', projectWith([])).args.preset, 'vfx-reduced-motion');
  assert.equal(tools.detectToolRequest('audit my animations', projectWith([])).args.op, 'audit');
});

// ---- 12. dispatcher safety -------------------------------------------------
ok('runAiTool never throws on bad calls', () => {
  for (const call of [null, {}, { tool: 123 }, { tool: 'doctor', args: null }, { tool: 'nope' }]) {
    const r = tools.runAiTool(projectWith([]), call);
    assert.equal(typeof r.ok, 'boolean');
    assert.equal(typeof r.summary, 'string');
  }
});

if (failures.length) {
  console.error(failures.join('\n'));
  console.error(`ai-tools: ${passed} passed, ${failures.length} failed`);
  process.exit(1);
}
console.log(`ai-tools: ${passed} checks passed`);
console.log('ai-tools: all green');
