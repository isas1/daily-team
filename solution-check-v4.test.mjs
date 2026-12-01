import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { addCsp } from './artifact-policy.mjs';
import { inlineEditCases } from './evals/v4/inline-edit.mjs';
import { checkSolution, openSolutionBrowser } from './solution-check.mjs';

const browserTests = { skip: !process.env.CI && !process.env.CHROME && !existsSync('node_modules/playwright') };
const fixture = `<!doctype html><html lang="en"><head><title>Edit</title></head><body>
<button id="solution-edit">Edit</button>
<label>Label <input id="solution-label" disabled></label>
<button id="solution-save" disabled>Save</button>
<p id="solution-error" role="status"></p><output id="solution-result">night-intake</output>
<script>
const get = id => document.getElementById('solution-' + id);
const field = get('label'), output = get('result'), error = get('error'), save = get('save');
let typed = false;
field.onkeydown = event => { if (event.key.length === 1) typed = true; };
get('edit').onclick = () => { field.disabled = false; save.disabled = false; field.focus(); };
save.onclick = event => {
  const key = field.value.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join('-');
  if (!key) { error.textContent = 'Enter a letter'; return; }
  error.textContent = '';
  output.textContent = key;
};
</script></body></html>`;

test('V4 performs text keystrokes and tests recovery with keyboard only', browserTests, async () => {
  const cases = inlineEditCases();
  const browser = await openSolutionBrowser();
  try {
    const needsTyping = fixture.replace('save.onclick = event => {',
      'save.onclick = event => { if (event.detail === 0 && !typed) return;');
    await checkSolution(browser, addCsp(needsTyping, 2), cases, 2);

    const pointerRecovery = fixture.replace('save.onclick = event => {',
      'save.onclick = event => { if (event.detail === 0 && error.textContent) return;');
    await checkSolution(browser, addCsp(pointerRecovery, 1), cases, 1);
    await assert.rejects(checkSolution(browser, addCsp(pointerRecovery, 2), cases, 2), /keyboard recovery failed/);
  } finally { await browser.close(); }
});

test('V4 phone checks exercise touch and styles for coarse pointers', browserTests, async () => {
  const cases = inlineEditCases();
  const browser = await openSolutionBrowser();
  try {
    const touchBroken = fixture.replace('save.onclick = event => {',
      'save.onclick = event => { if (event.pointerType === "touch") return;');
    await checkSolution(browser, addCsp(touchBroken, 1), cases, 1);
    await assert.rejects(checkSolution(browser, addCsp(touchBroken, 2), cases, 2), /browser primary failed/);

    const wide = fixture.replace('</head>', '<style>@media (pointer: coarse) { body { min-width: 700px; } }</style></head>');
    await checkSolution(browser, addCsp(wide, 1), cases, 1);
    await assert.rejects(checkSolution(browser, addCsp(wide, 2), cases, 2), /overflows the phone width before input/);
  } finally { await browser.close(); }
});
