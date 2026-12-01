import { hash } from './component-pack.mjs';
import { ARTIFACT_SANDBOX, EXPERIMENT_SANDBOX } from './artifact-policy.mjs';

const PHASES = ['primary', 'alternate', 'mistake', 'recovery'];
const TARGET = /^solution-[a-z][a-z0-9-]{0,39}$/;
const ACTIONS = ['fill', 'click', 'select', 'check', 'uncheck'];

export function solutionCaseProblems(cases) {
  if (!Array.isArray(cases) || cases.length !== PHASES.length) return ['provide four browser checkpoints: primary, alternate, mistake, recovery'];
  if (!cases.every((entry, i) => entry?.phase === PHASES[i] && Array.isArray(entry.steps) && entry.steps.length >= 1 && entry.steps.length <= 10
    && entry.steps.every(step => step && typeof step.target === 'string' && TARGET.test(step.target) && ACTIONS.includes(step.action)
      && (['fill', 'select'].includes(step.action) ? typeof step.value === 'string' && step.value.length <= 500 : step.value === undefined))
    && (entry.preserve === undefined || (entry.phase === 'mistake' && entry.preserve === true))
    && typeof entry.expect?.target === 'string' && TARGET.test(entry.expect.target)
    && typeof entry.expect.text === 'string' && entry.expect.text.trim() && entry.expect.text.length <= 200)) {
    return ['browser checkpoints need ordered phases, 1–10 supported steps and one visible exact text expectation with solution-* IDs'];
  }
  const [primary, alternate, mistake, recovery] = cases;
  if (mistake.preserve && (mistake.expect.target === primary.expect.target || recovery.expect.target !== primary.expect.target)) {
    return ['retained output needs a separate error target and recovery in the primary output'];
  }
  if (primary.expect.target !== alternate.expect.target || primary.expect.text.trim() === alternate.expect.text.trim()
    || mistake.expect.text.trim() === recovery.expect.text.trim()
    || JSON.stringify(primary.steps) === JSON.stringify(alternate.steps)) {
    return ['use a different input and result in the same output for the alternate case; error and recovery must show different results'];
  }
  return [];
}

export function solutionBuildSpec(cases) {
  const controls = new Map();
  for (const entry of cases) for (const { action, target } of entry.steps) controls.set(`${action}:${target}`, { action, target });
  return { primary: cases[0], controls: [...controls.values()], outputs: [...new Set(cases.map(c => c.expect.target))] };
}

export function validSolutionReceipt(receipt, cases, artifactHash, qualityVersion) {
  return Boolean(receipt) && Array.isArray(cases) && receipt.artifactHash === artifactHash && receipt.casesHash === hash(cases) && Array.isArray(receipt.passed) && receipt.passed.length === PHASES.length
    && PHASES.every((phase, i) => receipt.passed[i] === phase)
    && (![1, 2].includes(qualityVersion) || (receipt.quality?.phoneFit === true && receipt.quality?.keyboardReplay === true))
    && (qualityVersion !== 2 || (receipt.quality.offline === true && receipt.quality.naturalTab === true));
}

export async function openSolutionBrowser() {
  const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
  return chromium.launch({ headless: true, timeout: 30_000, chromiumSandbox: !process.env.CI,
    ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
}

const clean = text => (text || '').replace(/\s+/g, ' ').trim();

async function tabTo(control, page, target) {
  for (let i = 0; i <= 40; i++) {
    if (await control.evaluate(el => el === el.ownerDocument.activeElement, undefined, { timeout: 500 })) return;
    await page.keyboard.press('Tab');
  }
  throw new Error(target + ' cannot take keyboard focus');
}

async function enterText(control, page, value) {
  const acceptsText = await control.evaluate(el => el.isContentEditable || el.matches(
    'textarea, input:not([type]), input:is([type="text"], [type="search"], [type="tel"], [type="url"], [type="email"], [type="password"], [type="number"])'));
  // Segmented native controls have no portable keystroke sequence for their ISO values.
  if (!acceptsText) return control.fill(value);
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Backspace');
  const lines = value.split(/\r\n|\n|\r/);
  for (const [index, line] of lines.entries()) {
    if (index) await page.keyboard.press('Enter');
    if (line) await page.keyboard.type(line);
  }
}

async function checkCheckpoint(frame, entry, { keyboard, naturalTab, touch, page }) {
  try {
    // The builder never sees the planner's error wording, so a mistake passes on any new visible message.
    const loose = entry.phase === 'mistake';
    const before = loose ? clean(await frame.locator(`#${entry.expect.target}`).evaluate(el => el.textContent).catch(() => '')) : '';
    for (const { action, target, value } of entry.steps) {
      const control = frame.locator(`#${target}`);
      if (keyboard) {
        if (naturalTab) await tabTo(control, page, target);
        else await control.focus();
        if (!(await control.evaluate(el => el.tabIndex >= 0 && el === el.ownerDocument.activeElement))) {
          throw new Error(`${target} cannot take keyboard focus`);
        }
      }
      if (action === 'fill' && naturalTab) await enterText(control, page, value);
      else if (action === 'fill') await control.fill(value);
      else if (action === 'select') await control.selectOption(value);
      else if (keyboard) {
        if (action !== 'click') {
          if (await control.isChecked() !== (action === 'check')) await control.press('Space');
          if (await control.isChecked() !== (action === 'check')) throw new Error(`${target} did not change with Space`);
        } else {
          const key = await control.evaluate(el => el.matches('input[type="checkbox"], input[type="radio"]') ? 'Space' : 'Enter');
          await control.press(key);
        }
      } else if (touch) {
        if (action === 'click') await control.tap();
        else {
          if (await control.isChecked() !== (action === 'check')) await control.tap();
          if (await control.isChecked() !== (action === 'check')) throw new Error(`${target} did not change on tap`);
        }
      } else await control[action]();
    }
    if (loose) {
      const shown = frame.locator(`#${entry.expect.target}`).filter({ hasText: /\S/ });
      await shown.waitFor({ state: 'visible' });
      const text = clean(await shown.innerText());
      if (!text || text === before) throw new Error('unexpected output');
      return;
    }
    const expected = clean(entry.expect.text);
    const literal = expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const result = frame.locator(`#${entry.expect.target}`)
      .filter({ hasText: new RegExp(`^\\s*${literal.replaceAll(' ', '\\s+')}\\s*$`) });
    await result.waitFor({ state: 'visible' });
    if (clean(await result.innerText()) !== expected) throw new Error('unexpected output');
  } catch (error) {
    const reason = error.message.match(/^solution-[\w-]+ (?:cannot take keyboard focus|did not change with Space|did not change on tap)$/)?.[0];
    throw new Error(`browser ${keyboard ? 'keyboard ' : ''}${entry.phase} failed: ${reason || `${entry.expect.target} did not show the expected visible result after the saved steps`}`);
  }
}

async function checkJourney(context, wrapper, entries, { phoneFit, keyboard, naturalTab, touch, output }) {
  const page = await context.newPage();
  const failures = [];
  if (naturalTab !== undefined) page.on('console', message => {
    if (/violates the following Content Security Policy|blocked opening|blocked a frame/i.test(message.text())) {
      failures.push('browser blocked an unsafe action');
    }
  });
  page.setDefaultTimeout(2200);
  page.on('pageerror', () => failures.push('uncaught JavaScript error'));
  if (keyboard) await page.setViewportSize({ width: 1024, height: 768 });
  await page.setContent(wrapper);
  const frame = page.frameLocator('iframe');
  const fits = () => frame.locator('html').evaluate(root => root.scrollWidth <= root.clientWidth + 1);
  if (phoneFit && !await fits()) throw new Error(`browser ${entries[0].phase} failed: page overflows the phone width before input`);
  for (const entry of entries) {
    const retained = entry.preserve ? frame.locator('#' + output) : null;
    const before = retained ? clean(await retained.innerText()) : null;
    if (retained && (!before || !await retained.isVisible())) throw new Error('mistake case has no initial result to retain');
    await checkCheckpoint(frame, entry, { keyboard, naturalTab, touch, page });
    if (retained && (!await retained.isVisible() || clean(await retained.innerText()) !== before)) {
      throw new Error('browser mistake changed the last good result');
    }
    if (naturalTab !== undefined && entry.phase === 'recovery') {
      const error = frame.locator('#' + entries[0].expect.target);
      if (entries[0].preserve && await error.isVisible() && clean(await error.innerText())) {
        throw new Error('browser recovery left the error visible');
      }
    }
    if (phoneFit && !await fits()) throw new Error(`browser ${entry.phase} failed: page overflows the phone width after input`);
    if (failures.length) throw new Error(`browser ${entry.phase}: ${failures[0]}`);
  }
}

export async function checkSolution(browser, html, cases, qualityVersion) {
  const strict = qualityVersion === 2;
  const contexts = [];
  let attemptedRequest = false;
  const newContext = async options => {
    const context = await browser.newContext({ ...options, reducedMotion: 'reduce', serviceWorkers: 'block' });
    contexts.push(context);
    await context.route('**/*', route => {
      attemptedRequest = true;
      return route.abort();
    });
    if (strict) {
      context.on('page', page => page.on('popup', popup => { attemptedRequest = true; void popup.close(); }));
      await context.routeWebSocket('**/*', socket => { attemptedRequest = true; void socket.close(); });
    }
    return context;
  };
  try {
    const phone = await newContext({ viewport: { width: 390, height: 844 }, ...(strict ? { isMobile: true, hasTouch: true } : {}) });
    const desktop = strict ? await newContext({ viewport: { width: 1024, height: 768 } }) : phone;
    const srcdoc = html.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const viewport = strict ? '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">' : '';
    const wrapper = `${viewport}<style>body{margin:0}iframe{border:0;width:100%;height:100vh}</style><iframe sandbox="${strict ? EXPERIMENT_SANDBOX : ARTIFACT_SANDBOX}" title="Try it" srcdoc="${srcdoc}"></iframe>`;
    const [primary, alternate, mistake, recovery] = cases;
    const phoneFit = qualityVersion === 1 || strict;
    const journeys = [[primary], [alternate], [mistake, recovery]];
    const checks = journeys.map(entries => checkJourney(phone, wrapper, entries, {
      phoneFit, keyboard: false, naturalTab: strict ? false : undefined, touch: strict, output: primary.expect.target,
    }));
    if (phoneFit) for (const entries of strict ? journeys : [[alternate]]) {
      checks.push(checkJourney(desktop, wrapper, entries, { keyboard: true, naturalTab: strict || undefined, output: primary.expect.target }));
    }
    const results = await Promise.allSettled(checks);
    const failure = results.find(result => result.status === 'rejected');
    if (failure) throw failure.reason;
    if (attemptedRequest) throw new Error('browser attempted an external request');
    return { artifactHash: hash(html), casesHash: hash(cases), passed: [...PHASES],
      ...(phoneFit ? { quality: { phoneFit: true, keyboardReplay: true, ...(strict ? { offline: true, naturalTab: true, touchReplay: true, keyboardEveryPhase: true } : {}) } } : {}) };
  } finally {
    await Promise.all(contexts.map(context => context.close()));
  }
}
