import{h}from'../dom.js';import{icon}from'../icons.js';import{modal,toast}from'../ui.js';import{t}from'../i18n.js';import{api}from'../api.js';import{importAnalysisToProject, widgetSpec}from'../../../shared/screenshotVision/index.js';

/** Open a modal that lets the user pick a screenshot/mockup image,
 *  run offline CV analysis, and import the detected widgets into the project. */
export async function openScreenshotImporter(project, onProjectReady) {
  const input = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/bmp,image/gif', style: 'display:none' });
  document.body.appendChild(input);

  let selectedFile = null;
  let previewUrl = null;
  let analysis = null;

  const pickBtn = h('button.btn.sm', { onclick: () => input.click() }, icon('image', 0xe), t('screenshot.pick', 'Pick screenshot…'));
  const analyzeBtn = h('button.btn.sm.primary', { disabled: true, onclick: async () => {
    if (!selectedFile) return;
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = t('screenshot.analyzing', 'Analyzing…');
    try {
      const res = await api.screenshot.analyze({ path: selectedFile.path || selectedFile });
      if (!res.ok) { toast({ type: 'error', message: res.error || 'Analysis failed' }); return; }
      analysis = res.analysis;
      renderAnalysis();
      importBtn.disabled = false;
    } catch (e) {
      toast({ type: 'error', message: String(e.message || e) });
    } finally {
      analyzeBtn.disabled = false;
      analyzeBtn.textContent = t('screenshot.analyze', 'Analyze');
    }
  } }, t('screenshot.analyze', 'Analyze'));
  const importBtn = h('button.btn.sm', { disabled: true, onclick: () => {
    if (!analysis) return;
    try {
      const name = selectedFile?.name?.replace(/\.[^/.]+$/, '') || 'From Screenshot';
      const project = importAnalysisToProject(analysis, name);
      onProjectReady(project);
      toast({ type: 'success', message: t('screenshot.imported', 'Imported {n} widgets', { n: project.pages[0].widgets.length }) });
      onProjectReady(newProject);
      toast({ type: 'success', message: t('screenshot.imported', 'Imported {n} widgets', { n: newProject.pages[0].widgets.length }) });
    } catch (e) {
      toast({ type: 'error', message: String(e.message || e) });
    }
  } }, t('screenshot.import', 'Import to Project'));

  const preview = h('div.screenshot-preview', { style: { border: '1px solid #333', borderRadius: 6, overflow: 'hidden', maxWidth: 600, maxHeight: 400, margin: '8px 0' } });
  const analysisList = h('div.screenshot-analysis', { style: { fontSize: 12, color: '#888', marginTop: 8 } });

  input.onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    selectedFile = file;
    previewUrl = URL.createObjectURL(file);
    preview.innerHTML = '';
    const img = h('img', { src: previewUrl, style: { maxWidth: '100%', maxHeight: '100%', display: 'block' } });
    preview.appendChild(img);
    analyzeBtn.disabled = false;
    importBtn.disabled = true;
    analysis = null;
    analysisList.textContent = t('screenshot.ready', 'Ready to analyze');
  };

  function renderAnalysis() {
    if (!analysis) return;
    const widgets = analysis.widgets || [];
    analysisList.innerHTML = '';
    analysisList.appendChild(h('div.screenshot-analysis-title', t('screenshot.detected', 'Detected {n} widget(s)', { n: widgets.length })));
    for (const w of widgets.slice(0, 12)) {
      analysisList.appendChild(h('div.screenshot-analysis-row',
        w.type + ' @ ' + w.x + ',' + w.y + ' ' + w.w + 'x' + w.h + ' (' + Math.round(w.confidence * 100) + '%)'
      ));
    }
    if (widgets.length > 12) {
      analysisList.appendChild(h('div.screenshot-analysis-more', '+ ' + (widgets.length - 12) + ' more'));
    }
    importBtn.disabled = false;
  }

  const body = h('div.screenshot-importer', [
    h('div.screenshot-pick', [pickBtn, analyzeBtn]),
    preview,
    analysisList,
    importBtn,
  ]);

  const dlg = modal({
    title: t('screenshot.title', 'Import from Screenshot'),
    subtitle: t('screenshot.subtitle', 'Offline CV analysis turns a screenshot/mockup into editable Wicked widgets. No network, no key.'),
    width: 420,
    className: 'screenshot-importer-modal',
    body,
    footer: [
      h('button.btn.ghost', { onclick: () => dlg.close() }, t('common.cancel', 'Cancel')),
    ],
  });
  return dlg;
}
