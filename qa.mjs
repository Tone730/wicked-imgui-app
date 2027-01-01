// qa.mjs — run every local QA gate in one command, fully offline.
//
//   node qa.mjs
//
// Runs: functional regression (which now also verifies all 118 kit-board PNG
// baselines), static validation, updater tests, server tests, and generated-export
// compile checks. The standalone visual gate remains for a clear separate signal
// and for --update baseline regeneration.
import { spawnSync } from 'child_process';
import { dirname, join } from 'path';
import { existsSync } from 'fs';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const steps = [
  ['functional regression', 'node', ['regression.mjs']],
  ['AI intent contract', 'node', ['test-ai-contract.js']],
  ['AI local tools', 'node', ['test-ai-tools.mjs']],
  ['HTML import', 'node', ['test-htmlimport.mjs']],
  ['static validation', process.platform === 'win32' ? 'python' : 'python3', ['validate.py']],
  ['updater runtime', 'node', ['test-updater.js']],
  ['export compile', 'node', ['compile-exports.mjs']],
  ['visual regression', 'node', ['visual-regression.mjs']],
];
const serverTest = [join(root, '..', 'wicked-imgui-site', 'server', 'test.js'),
  join(root, '..', 'wicked-imgui', 'server', 'test.js')].find((candidate) => existsSync(candidate));
if (serverTest) steps.splice(6, 0, ['server API', 'node', [serverTest]]);
else console.log('server API: SKIP (site repo is not a sibling checkout)');
let failed = 0;
for (const [label, cmd, args] of steps) {
  console.log('\n==> ' + label);
  const r = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) {
    console.log('FAILED: ' + label);
    failed++;
  }
}
console.log('\nqa: ' + steps.length + ' gates, ' + failed + ' failed');
process.exitCode = failed ? 1 : 0;
