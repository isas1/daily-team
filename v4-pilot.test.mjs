import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { hash } from './component-pack.mjs';
import { PILOT_COMPONENT } from './forever-mcp.mjs';
import { assignPilot, scorePilot } from './evals/v4/pilot.mjs';

const list = (length, create) => Array.from({ length }, (_, index) => create(index));
const plan = {
  schemaVersion: 1, seed: hash('pilot fixture'), provider: 'claude', model: 'one-model', costCapMicros: 300,
  briefs: list(12, index => ({ id: 'brief-' + index, inputHash: hash('input-' + index),
    trialIds: ['a', 'b', 'c'], reviewTrial: 'b' })),
  shadowIds: list(14, index => 'shadow-' + index),
};
const flags = { unsafeExport: false, archiveChanged: false };
const { planHash, assignments } = assignPilot(plan);

function run(version, key) {
  return { ...flags, browserPass: true, stage: 'complete', receiptHash: hash([version, key]),
    provider: plan.provider, model: plan.model, costMicros: version === 'v4' ? 125 : 100,
    elapsedMs: version === 'v4' ? 1500 : 1000 };
}

function ballot(reviewerId, preferred) {
  const criteria = score => Object.fromEntries(['usefulness', 'clarity', 'craft', 'distinction']
    .map(dimension => [dimension, { score, observation: 'Completed the pinned task and checked the result' }]));
  return { reviewerId, preference: preferred,
    left: criteria(preferred === 'left' ? 3 : 1), right: criteria(preferred === 'right' ? 3 : 1) };
}

function fixture() {
  const pairs = plan.briefs.flatMap(({ id: briefId, inputHash, trialIds }) => trialIds.map(trialId => ({
    briefId, trialId, inputHash, v3: run('v3', [briefId, trialId]), v4: run('v4', [briefId, trialId]),
    interactionFamily: 'edit', resultType: 'result-' + briefId,
  })));
  const reviews = plan.briefs.map(({ id: briefId, reviewTrial: trialId }) => {
    const { v4Side } = assignments[briefId];
    const v3Side = v4Side === 'left' ? 'right' : 'left';
    const { v3, v4 } = pairs.find(pair => pair.briefId === briefId && pair.trialId === trialId);
    return { briefId, trialId, receipts: { [v4Side]: v4.receiptHash, [v3Side]: v3.receiptHash },
      ballots: [ballot('reviewer-a', v4Side), ballot('reviewer-b', v4Side)] };
  });
  const shadow = plan.shadowIds.map((id, index) => ({ id, ...flags, browserPass: index < 11, receiptHash: hash(id) }));
  return { schemaVersion: 1, planHash, pairs, reviews, shadow, hostedPull: { receiptHash: hash('hosted-receipt'),
    source: { ...PILOT_COMPONENT, componentId: 'approved-component', pulledAt: '2026-12-01T10:00:00.000Z' } } };
}

test('pilot assigns a balanced order and passes at exact cost, time and shadow limits', () => {
  assert.deepEqual(assignPilot(plan), assignPilot(structuredClone(plan)));
  assert.equal(Object.values(assignments).filter(row => row.v4Side === 'left').length, 6);
  assert.ok(Object.values(assignments).every(({ trialId }) => trialId === 'b'));
  const summary = scorePilot(plan, fixture());
  assert.equal(summary.ready, true);
  assert.deepEqual(summary.shadow, { recorded: 14, passed: 11 });
  assert.equal(summary.paired.review.v4Preferred, 12);
  assert.equal(summary.paired.review.usefulDistinct, 12);
  assert.equal(summary.paired.review.occupiedCells, 12);
  assert.deepEqual(summary.metrics.medianCostMicros, { v3: 100, v4: 125 });
  assert.deepEqual(summary.metrics.p95ElapsedMs, { v3: 1000, v4: 1500 });
});

test('pilot counts failed builds, ties and split ballots without adding blind wins', () => {
  const evidence = fixture();
  for (const [index, version] of [[0, 'v4'], [1, 'v3']]) {
    const trial = evidence.pairs[index * 3 + 1][version];
    Object.assign(trial, { browserPass: false, stage: 'build', elapsedMs: 2000, costMicros: 180 });
  }
  evidence.reviews.splice(0, 2);
  evidence.reviews[0].ballots.forEach(score => { score.preference = 'tie'; });
  evidence.reviews[1].ballots[0].preference = 'tie';
  evidence.reviews[2].ballots.forEach(score => { score.preference = 'tie'; });
  const { gates, paired } = scorePilot(plan, evidence);
  assert.equal(gates.preference, 'fail');
  assert.equal(paired.review.v4Preferred, 7);
  assert.equal(paired.review.v4Failed, 1);
  assert.equal(paired.review.v3Failed, 1);
  assert.equal(paired.review.ties, 2);
  assert.equal(paired.review.disagreements, 1);
});

test('pilot keeps missing evidence pending and flags observed safety failures immediately', () => {
  const evidence = { schemaVersion: 1, planHash, pairs: [], reviews: [], shadow: [], hostedPull: null };
  assert.ok(Object.values(scorePilot(plan, evidence).gates).every(status => status === 'pending'));
  evidence.shadow.push({ ...fixture().shadow[0], unsafeExport: true, archiveChanged: true });
  const { gates, ready } = scorePilot(plan, evidence);
  assert.equal(ready, false);
  assert.equal(gates.unsafeExports, 'fail');
  assert.equal(gates.archiveChanges, 'fail');
  assert.equal(gates.shadow, 'pending');

  const missingCost = fixture();
  missingCost.pairs[0].v4.costMicros = null;
  assert.equal(scorePilot(plan, missingCost).gates.medianCost, 'pending');
  assert.equal(scorePilot(plan, missingCost).gates.costCap, 'pending');
});

test('pilot includes unsuccessful runs in tail latency and enforces the per-run cost cap', () => {
  const evidence = fixture();
  for (const row of evidence.pairs.filter(row => row.trialId === 'a').slice(0, 3)) {
    Object.assign(row.v4, { browserPass: false, stage: 'browser', elapsedMs: 1600, costMicros: 301 });
  }
  const { gates, metrics } = scorePilot(plan, evidence);
  assert.equal(gates.p95Time, 'fail');
  assert.equal(gates.costCap, 'fail');
  assert.equal(gates.medianCost, 'pass');
  assert.equal(metrics.p95ElapsedMs.v4, 1600);
  assert.equal(metrics.overCap, 3);
});

test('pilot rejects duplicate trials, input/model drift, unpaired ballots and bogus pins', () => {
  const cases = [
    [evidence => { evidence.pairs[0] = evidence.pairs[1]; }, /duplicate trial pair/],
    [evidence => { evidence.pairs[0].inputHash = hash('drift'); }, /frozen brief/],
    [evidence => { evidence.pairs[0].v4.model = 'fallback'; }, /unmatched run/],
    [evidence => { evidence.reviews[0].trialId = 'c'; }, /assigned trial receipts/],
    [evidence => { evidence.reviews[0].receipts.left = hash('wrong artifact'); }, /assigned trial receipts/],
    [evidence => { evidence.reviews[0].ballots[0].left.craft.observation = ''; }, /needs an observation/],
    [evidence => { evidence.hostedPull.source.sourceHash = hash('wrong code'); }, /hosted source pull/],
  ];
  for (const [change, message] of cases) {
    const evidence = fixture();
    change(evidence);
    assert.throws(() => scorePilot(plan, evidence), message);
  }
  assert.throws(() => scorePilot({ ...plan, seed: hash('new seed') }, fixture()), /frozen pilot plan/);
});

test('pilot counts repeat interaction and result tags only once toward useful distinction', () => {
  const evidence = fixture();
  for (const pair of evidence.pairs) pair.resultType = 'key';
  const summary = scorePilot(plan, evidence);
  assert.equal(summary.paired.review.usefulDistinct, 1);
  assert.equal(summary.gates.usefulDistinct, 'fail');
  assert.equal(summary.gates.preference, 'pass');
});

test('pilot CLI distinguishes ready, pending and invalid evidence', () => {
  const dir = mkdtempSync(join(tmpdir(), 'daily-pilot-'));
  try {
    const planFile = join(dir, 'plan.json');
    const evidenceFile = join(dir, 'evidence.json');
    const cli = (...args) => spawnSync(process.execPath, ['evals/v4/pilot.mjs', ...args], { encoding: 'utf8' });
    writeFileSync(planFile, JSON.stringify(plan));
    const assigned = cli('assign', planFile);
    assert.equal(assigned.status, 0, assigned.stderr);
    assert.deepEqual(JSON.parse(assigned.stdout), { planHash, assignments });
    const evidence = fixture();
    writeFileSync(evidenceFile, JSON.stringify(evidence));
    assert.equal(cli('score', planFile, evidenceFile).status, 0);
    evidence.hostedPull = null;
    writeFileSync(evidenceFile, JSON.stringify(evidence));
    const pending = cli('score', planFile, evidenceFile);
    assert.equal(pending.status, 1, pending.stderr);
    assert.equal(JSON.parse(pending.stdout).gates.hostedPull, 'pending');
    writeFileSync(evidenceFile, '{}');
    assert.equal(cli('score', planFile, evidenceFile).status, 2);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
