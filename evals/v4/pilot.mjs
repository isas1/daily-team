import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { hash } from '../../component-pack.mjs';
import { validForeverPin } from '../../forever-mcp.mjs';

const BRIEFS = 12;
const TRIALS = 3;
const SHADOW = 14;
const DIMENSIONS = ['usefulness', 'clarity', 'craft', 'distinction'];
const id = value => typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(value);
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const line = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 280;
const count = value => Number.isSafeInteger(value) && value >= 0;
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const flags = value => typeof value?.unsafeExport === 'boolean' && typeof value?.archiveChanged === 'boolean';

function requirePilot(condition, message) {
  if (!condition) throw new Error(message);
}

function indexRows(rows, keyOf, allowed, label) {
  requirePilot(Array.isArray(rows) && rows.length <= allowed.size, 'Invalid ' + label + ' list');
  const result = new Map();
  for (const row of rows) {
    const key = record(row) ? keyOf(row) : null;
    requirePilot(allowed.has(key) && !result.has(key), 'Unknown or duplicate ' + label);
    result.set(key, row);
  }
  return result;
}

function uniqueIds(values, length) {
  return Array.isArray(values) && values.length === length && values.every(id) && new Set(values).size === length;
}

export function assignPilot(plan) {
  requirePilot(plan?.schemaVersion === 1 && digest(plan.seed) && ['claude', 'openrouter'].includes(plan.provider)
    && line(plan.model) && count(plan.costCapMicros) && plan.costCapMicros > 0, 'Invalid pilot settings');
  requirePilot(uniqueIds(plan.shadowIds, SHADOW) && Array.isArray(plan.briefs) && plan.briefs.length === BRIEFS
    && uniqueIds(plan.briefs.map(brief => brief?.id), BRIEFS), 'Need twelve unique briefs and fourteen shadow IDs');
  for (const brief of plan.briefs) {
    requirePilot(digest(brief.inputHash) && uniqueIds(brief.trialIds, TRIALS) && brief.trialIds.includes(brief.reviewTrial),
      'Invalid frozen inputs or selected trial for ' + brief.id);
  }
  const order = plan.briefs.map(brief => [hash([plan.seed, brief.id]), brief]).sort(([a], [b]) => a.localeCompare(b));
  const assignments = Object.fromEntries(order.map(([, brief], index) => [brief.id,
    { trialId: brief.reviewTrial, v4Side: index < BRIEFS / 2 ? 'left' : 'right' }]));
  return { planHash: hash(plan), assignments };
}

function checkRun(run, plan) {
  requirePilot(flags(run) && run.provider === plan.provider && run.model === plan.model
    && typeof run.browserPass === 'boolean' && digest(run.receiptHash)
    && ['source', 'plan', 'build', 'browser', 'complete'].includes(run.stage)
    && run.browserPass === (run.stage === 'complete')
    && count(run.elapsedMs) && run.elapsedMs > 0 && (run.costMicros === null || count(run.costMicros)),
  'Invalid or unmatched run evidence');
}

function checkBallot(ballot) {
  requirePilot(id(ballot?.reviewerId) && ['left', 'right', 'tie'].includes(ballot.preference), 'Invalid blind ballot');
  for (const side of ['left', 'right']) for (const dimension of DIMENSIONS) {
    const score = ballot[side]?.[dimension];
    requirePilot(Number.isInteger(score?.score) && score.score >= 0 && score.score <= 3 && line(score.observation),
      'Each blind score needs an observation and a score from 0 to 3');
  }
}

function reviewPilot(briefs, assignments, pairs, reviews) {
  const summary = { settled: 0, v4Preferred: 0, v3Preferred: 0, ties: 0, disagreements: 0,
    v4Failed: 0, v3Failed: 0, usefulDistinct: 0, occupiedCells: 0 };
  const cells = new Set();
  const usefulCells = new Set();
  for (const brief of briefs) {
    const trial = pairs.get(brief.id + '/' + brief.reviewTrial);
    const review = reviews.get(brief.id);
    requirePilot(!review || (trial?.v3.browserPass && trial.v4.browserPass), 'Blind review needs two passing artifacts');
    if (!trial) continue;
    if (!trial.v4.browserPass) { summary.v4Failed++; summary.settled++; continue; }
    if (!trial.v3.browserPass) { summary.v3Failed++; summary.settled++; continue; }
    if (!review) continue;
    requirePilot(Array.isArray(review.ballots) && review.ballots.length === 2, 'Need two blind ballots');
    review.ballots.forEach(checkBallot);
    const [first, second] = review.ballots;
    requirePilot(first.reviewerId !== second.reviewerId, 'Need two different reviewers');
    const { v4Side } = assignments[brief.id];
    const v3Side = v4Side === 'left' ? 'right' : 'left';
    requirePilot(review.trialId === brief.reviewTrial
      && review.receipts?.[v4Side] === trial.v4.receiptHash && review.receipts?.[v3Side] === trial.v3.receiptHash,
    'Blind review does not match the assigned trial receipts');
    summary.settled++;
    if (first.preference !== second.preference) summary.disagreements++;
    else if (first.preference === 'tie') summary.ties++;
    else if (first.preference === v4Side) summary.v4Preferred++;
    else summary.v3Preferred++;
    const cell = trial.interactionFamily + '/' + trial.resultType;
    cells.add(cell);
    if (review.ballots.every(ballot => ballot[v4Side].usefulness.score >= 2
      && ballot[v4Side].distinction.score >= 2 && ballot[v4Side].distinction.score > ballot[v3Side].distinction.score)) {
      usefulCells.add(cell);
    }
  }
  summary.usefulDistinct = usefulCells.size;
  summary.occupiedCells = cells.size;
  return summary;
}

function timing(pairs, field, quantile) {
  return Object.fromEntries(['v3', 'v4'].map(version => {
    const values = [...pairs.values()].map(pair => pair[version][field]).sort((a, b) => a - b);
    if (!values.length || values.includes(null)) return [version, null];
    const middle = Math.floor(values.length / 2);
    return [version, quantile === 0.5 ? (values[middle] + values[Math.ceil(values.length / 2) - 1]) / 2
      : values[Math.ceil(values.length * quantile) - 1]];
  }));
}

export function scorePilot(plan, evidence) {
  const { planHash, assignments } = assignPilot(plan);
  requirePilot(evidence?.schemaVersion === 1 && evidence.planHash === planHash, 'Evidence does not match the frozen pilot plan');
  const trialInputs = new Map(plan.briefs.flatMap(brief => brief.trialIds.map(trialId => [brief.id + '/' + trialId, brief.inputHash])));
  const pairs = indexRows(evidence.pairs, row => row.briefId + '/' + row.trialId, new Set(trialInputs.keys()), 'trial pair');
  for (const [key, pair] of pairs) {
    requirePilot(pair.inputHash === trialInputs.get(key), 'Trial input does not match its frozen brief');
    checkRun(pair.v3, plan);
    checkRun(pair.v4, plan);
    requirePilot(!pair.v4.browserPass || (id(pair.interactionFamily) && id(pair.resultType)), 'Passing V4 run needs interaction and result tags');
  }
  const reviews = indexRows(evidence.reviews, row => row.briefId, new Set(Object.keys(assignments)), 'blind review');
  const shadow = indexRows(evidence.shadow, row => row.id, new Set(plan.shadowIds), 'shadow attempt');
  for (const row of shadow.values()) {
    requirePilot(flags(row) && typeof row.browserPass === 'boolean' && digest(row.receiptHash), 'Invalid shadow evidence');
  }
  const review = reviewPilot(plan.briefs, assignments, pairs, reviews);
  const runs = [...pairs.values()].flatMap(pair => [pair.v3, pair.v4]);
  const allRuns = [...runs, ...shadow.values()];
  const trialComplete = pairs.size === trialInputs.size;
  const shadowComplete = shadow.size === SHADOW;
  const reviewComplete = review.settled === BRIEFS;
  const shadowPassed = [...shadow.values()].filter(row => row.browserPass).length;
  const unsafe = allRuns.filter(row => row.unsafeExport).length;
  const changed = allRuns.filter(row => row.archiveChanged).length;
  const overCap = runs.filter(row => row.costMicros !== null && row.costMicros > plan.costCapMicros).length;
  const costs = timing(pairs, 'costMicros', 0.5);
  const elapsed = timing(pairs, 'elapsedMs', 0.95);
  if (evidence.hostedPull !== null) {
    requirePilot(digest(evidence.hostedPull?.receiptHash) && validForeverPin(evidence.hostedPull?.source),
      'Invalid hosted source pull evidence');
  }
  const gate = (complete, pass) => complete ? (pass ? 'pass' : 'fail') : 'pending';
  const gates = {
    shadow: gate(shadowComplete, shadowPassed >= 11),
    preference: gate(reviewComplete, review.v4Preferred >= 8),
    usefulDistinct: gate(reviewComplete, review.usefulDistinct >= 8),
    unsafeExports: gate(trialComplete && shadowComplete || unsafe > 0, unsafe === 0),
    archiveChanges: gate(trialComplete && shadowComplete || changed > 0, changed === 0),
    medianCost: gate(trialComplete && costs.v3 !== null && costs.v4 !== null, costs.v4 <= costs.v3 * 1.25),
    costCap: gate(trialComplete && runs.every(row => row.costMicros !== null) || overCap > 0, overCap === 0),
    p95Time: gate(trialComplete, elapsed.v4 <= elapsed.v3 * 1.5),
    hostedPull: gate(evidence.hostedPull !== null, true),
  };
  return {
    planHash, ready: Object.values(gates).every(status => status === 'pass'), gates,
    shadow: { recorded: shadow.size, passed: shadowPassed },
    paired: { recorded: pairs.size, expected: trialInputs.size, review },
    metrics: { medianCostMicros: costs, p95ElapsedMs: elapsed, unsafeExports: unsafe, archiveChanges: changed, overCap },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const [command, planFile, evidenceFile] = args;
  try {
    requirePilot((command === 'assign' && args.length === 2) || (command === 'score' && args.length === 3),
      'Usage: node evals/v4/pilot.mjs assign PLAN.json | score PLAN.json EVIDENCE.json');
    const load = path => JSON.parse(readFileSync(path, 'utf8'));
    const output = command === 'assign' ? assignPilot(load(planFile)) : scorePilot(load(planFile), load(evidenceFile));
    console.log(JSON.stringify(output, null, 2));
    if (command === 'score' && !output.ready) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
