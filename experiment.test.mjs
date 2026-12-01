import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { hash } from './component-pack.mjs';
import { exportExperiment } from './experiment-export.mjs';
import { assertProjectExport, projectInput, projectWithSavedCases } from './project-planning.mjs';
import { PILOT_BRIEF, PILOT_COMPONENT } from './forever-mcp.mjs';
import { addCsp, experimentArtifactProblems } from './artifact-policy.mjs';
import { INLINE_EDIT_CASES, inlineEditCases } from './evals/v4/inline-edit.mjs';
import { checkSolution, openSolutionBrowser, validSolutionReceipt } from './solution-check.mjs';
import { clashSpeakers, planSections, sessionProblems } from './team-session.mjs';

const date = '2026-11-30';
const pin = { ...PILOT_COMPONENT, componentId: 'fc_test', pulledAt: date + 'T12:00:00.000Z' };
const transfer = () => projectInput({ date, discovery: { items: [], status: [] }, recent: [], brief: 'Edit a label.',
  mission: 'component-transfer', componentInputs: [pin] });
const parse = path => JSON.parse(readFileSync(path, 'utf8'));
const run = args => spawnSync(process.execPath, ['run.mjs', ...args], { encoding: 'utf8',
  env: { ...process.env, API_URL: 'http://127.0.0.1:1', PROVIDER: 'openrouter', OPENROUTER_API_KEY: '', FOREVER_KEY: '',
    ARTIFACTS: '', COMPONENT_FEED_CACHE: '/must-not-read' } });

test('archived numbered Clash plans count speakers without changing the saved days', () => {
  for (const name of ['2026-11-28', '2026-11-29']) {
    const { plan } = parse(join('days', name, 'day.json'));
    assert.ok(clashSpeakers(planSections(plan).Clash).length >= 6);
    assert.doesNotMatch(sessionProblems(plan).join(' '), /Clash has 0/);
  }
  assert.deepEqual(clashSpeakers('1. **One:** Text\n2) **Two:** Text\n- **Three:** Text\n**Four:** Text'), ['One', 'Two', 'Three', 'Four']);
});

test('transfer snapshot holds when its private replay input is absent and protects an existing day', () => {
  const root = mkdtempSync(join(tmpdir(), 'daily-v4-'));
  try {
    const snapshot = join(root, 'input.json');
    writeFileSync(snapshot, JSON.stringify(transfer()));
    const out = join(root, 'runs');
    const args = ['--offline', '--date', date, '--out', out, '--snapshot', snapshot];
    const missing = run(args);
    assert.equal(missing.status, 1, missing.stderr);
    const dir = join(out, date);
    const path = join(dir, 'day.json');
    const day = parse(path);
    assert.equal(day.experiment.verdict, 'hold');
    assert.equal(day.experiment.reason, 'source_missing');
    assert.equal(day.experiment.source.sourceHash, pin.sourceHash);
    assert.deepEqual(day.artifacts, []);
    assert.ok(!existsSync(join(dir, 'forever-input.json')));
    assertProjectExport(day, dir);

    const exportDir = join(root, 'export');
    exportExperiment(dir, exportDir, 2345);
    assert.deepEqual(readdirSync(exportDir), ['experiment.json']);
    const exported = parse(join(exportDir, 'experiment.json'));
    assert.equal(exported.receiptHash, hash(day.experiment));
    assert.equal(exported.elapsedMs, 2345);
    assert.equal(exported.browserPass, false);
    assert.equal(exported.source.sourceHash, pin.sourceHash);
    assert.equal(exported.provider, day.provider);
    assert.ok(!('plan' in exported));
    assert.throws(() => exportExperiment(dir, join(root, 'invalid-time'), -1), /elapsed time/);

    const artifact = join(dir, 'sentinel.html');
    writeFileSync(artifact, 'Previous work');
    const complete = { ...day, status: 'ok' };
    const forged = join(root, 'forged');
    writeFileSync(path, JSON.stringify({ ...day, experiment: { ...day.experiment, verdict: 'ship' } }));
    assert.throws(() => exportExperiment(dir, forged, 123), /invalid experiment receipt/);
    assert.ok(!existsSync(forged));
    writeFileSync(path, JSON.stringify(complete));
    const corrupt = join(root, 'private.json');
    writeFileSync(corrupt, JSON.stringify({ schemaVersion: 1, pin, html: '<html>wrong</html>' }));
    const rejected = run([...args, '--force', '--forever-input', corrupt]);
    assert.equal(rejected.status, 1, rejected.stderr);
    assert.match(rejected.stderr, /source_mismatch/);
    assert.equal(readFileSync(artifact, 'utf8'), 'Previous work');
    assert.deepEqual(parse(path), complete);
    const held = parse(join(out, '.' + date + '.pending', 'day.json'));
    assert.equal(held.experiment.reason, 'source_mismatch');
    assert.throws(() => assertProjectExport({ ...held, experiment: { ...held.experiment, verdict: 'ship' } },
      join(out, '.' + date + '.pending')), /invalid experiment receipt/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('explicit V4 solution records a lack of opportunity, separately from build failures', () => {
  const root = mkdtempSync(join(tmpdir(), 'daily-v4-leads-'));
  try {
    const input = projectInput({ date, discovery: { items: [], status: [] }, recent: [], mission: 'solution' });
    const path = join(root, 'input.json');
    writeFileSync(path, JSON.stringify(input));
    const result = run(['--date', date, '--out', root, '--offline', '--snapshot', path]);
    assert.equal(result.status, 1, result.stderr);
    const dir = join(root, date);
    const day = parse(join(dir, 'day.json'));
    assert.equal(day.experiment.verdict, 'no_opportunity');
    assert.equal(day.experiment.inputHash, hash(input));
    assertProjectExport(day, dir);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('transfer dry runs never need a component key or write a record', () => {
  const root = mkdtempSync(join(tmpdir(), 'daily-v4-dry-'));
  try {
    const out = join(root, 'dry');
    const result = run(['--mission', 'component-transfer', '--date', date, '--out', out, '--dry-run']);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /component-transfer/);
    assert.ok(!existsSync(out));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('V4 shadow output and cache cannot alias archived days', () => {
  const root = mkdtempSync(join(tmpdir(), 'daily-v4-alias-'));
  try {
    const link = join(root, 'archive');
    symlinkSync(resolve('days'), link, 'dir');
    const args = ['--mission', 'solution', '--date', date, '--offline', '--dry-run'];
    for (const options of [
      ['--out', join(link, 'new')],
      ['--out', join(root, 'private'), '--feed-cache', join(link, 'cache.json')],
    ]) {
      const result = run([...args, ...options]);
      assert.equal(result.status, 2, result.stderr);
      assert.match(result.stderr, /separate --out directory and cache/);
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('the default brief uses prewritten checkpoints even when the planner supplies its own', () => {
  const snapshot = projectInput({ date, discovery: { items: [], status: [] }, recent: [], brief: PILOT_BRIEF,
    mission: 'component-transfer', componentInputs: [pin] });
  assert.equal(snapshot.experimentCaseSet, INLINE_EDIT_CASES);
  assert.deepEqual(projectWithSavedCases({ cases: [] }, snapshot).cases, inlineEditCases());
  assert.deepEqual(projectWithSavedCases({ cases: [] }, transfer()).cases, []);
  assert.ok(experimentArtifactProblems('<base href="https://example.test/">').length);
  assert.ok(experimentArtifactProblems('<meta content="3" http-equiv=refresh>').length);
  assert.ok(experimentArtifactProblems('<script>window.open("about:blank")</script>').length);
});

const fixture = '<!doctype html><html lang="en"><head><title>Edit</title></head><body>'
  + '<button id="solution-edit">Edit</button><label>Label <input id="solution-label" disabled></label>'
  + '<button id="solution-save" disabled>Save</button><p id="solution-error" role="status"></p>'
  + '<output id="solution-result">night-intake</output><script>'
  + 'const get = id => document.getElementById("solution-" + id);'
  + 'const field = get("label"), output = get("result"), error = get("error"), save = get("save");'
  + 'get("edit").onclick = () => { field.disabled = false; save.disabled = false; field.focus(); };'
  + 'save.onclick = () => {'
  + 'const key = field.value.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join("-");'
  + 'if (!key) { error.textContent = "Enter a letter"; return; }'
  + 'error.textContent = ""; output.textContent = key; };'
  + '</script></body></html>';

const browserTests = { skip: !process.env.CI && !process.env.CHROME && !existsSync(join('node_modules', 'playwright')) };

test('V4 Chromium validates real Tab navigation, prior state, and offline behavior', browserTests, async () => {
  const browser = await openSolutionBrowser();
  try {
    const cases = inlineEditCases();
    const html = addCsp(fixture, 2);
    const receipt = await checkSolution(browser, html, cases, 2);
    assert.ok(validSolutionReceipt(receipt, cases, hash(html), 2));
    assert.equal(receipt.quality.touchReplay, true);
    assert.equal(receipt.quality.keyboardEveryPhase, true);
    assert.ok(!validSolutionReceipt({ ...receipt, quality: { phoneFit: true, keyboardReplay: true } }, cases, hash(html), 2));
    const takesResult = fixture.replace('error.textContent = "Enter a letter";', 'output.textContent = ""; error.textContent = "Enter a letter";');
    await assert.rejects(checkSolution(browser, addCsp(takesResult, 2), cases, 2), /last good result/);
    const popup = fixture.replace('error.textContent = ""; output', 'window.open("about:blank"); error.textContent = ""; output');
    await assert.rejects(checkSolution(browser, addCsp(popup, 2), cases, 2), /unsafe action/);
  } finally { await browser.close(); }
});
