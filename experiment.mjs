import { hash } from './component-pack.mjs';
import { INLINE_EDIT_CASES } from './evals/v4/inline-edit.mjs';
import { PILOT_BRIEF, SOURCE_HOLDS, validForeverPin } from './forever-mcp.mjs';

export const MISSIONS = ['solution', 'component-transfer'];
const short = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 280;
const descriptor = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(value);

export function validExperimentInput(input) {
  if (input.experimentVersion !== 1 || !MISSIONS.includes(input.mission) || input.mode !== 'project'
      || input.solutionVersion !== 1 || input.qualityVersion !== 2 || !Array.isArray(input.componentInputs)) return false;
  const { componentInputs, componentHold } = input;
  const cases = input.mission === 'component-transfer' && input.task === PILOT_BRIEF ? INLINE_EDIT_CASES : undefined;
  if (input.experimentCaseSet !== cases) return false;
  return input.mission === 'solution' ? componentInputs.length === 0 && componentHold === undefined
    : input.custom === true && (componentHold === undefined
      ? componentInputs.length === 1 && validForeverPin(componentInputs[0])
      : SOURCE_HOLDS.includes(componentHold) && (componentInputs.length === 0
        || (componentInputs.length === 1 && validForeverPin(componentInputs[0]))));
}

export function experimentPlanProblems(plan, mission) {
  if (!plan || !short(plan.hypothesis) || !short(plan.baseline) || !descriptor(plan.interactionFamily)
      || !descriptor(plan.resultType) || (mission === 'component-transfer' && !short(plan.reusedControl))) {
    return ['experiment needs a hypothesis, baseline, interactionFamily, resultType and, for transfer, reusedControl'];
  }
  return [];
}

function neighbors(project, recent) {
  const tokens = value => new Set(String(value ?? '').toLowerCase().match(/[a-z0-9]{3,}/g) || []);
  const current = tokens(project.mechanism);
  return recent.filter(day => day.project).map(day => {
    const other = tokens(day.project.mechanism);
    const shared = [...current].filter(word => other.has(word)).length;
    const similarity = shared / Math.max(new Set([...current, ...other]).size, 1);
    const sameFamily = day.project.experiment?.interactionFamily === project.experiment.interactionFamily;
    return { date: day.date, similarity: Math.round(similarity * 100), sameFamily };
  }).sort((a, b) => Number(b.sameFamily) - Number(a.sameFamily) || b.similarity - a.similarity
    || b.date.localeCompare(a.date)).slice(0, 3);
}

export function experimentRecord(day, input, verdict, reason = null) {
  const artifact = day.artifacts.find(item => item.solutionCheck);
  const check = artifact?.solutionCheck;
  const plan = day.project?.experiment;
  return {
    schemaVersion: 1, mission: input.mission, verdict, reason,
    source: input.componentInputs[0] ?? null,
    inputHash: hash(input),
    models: { planner: day.model, builder: artifact?.model ?? null },
    rubricVersion: check?.quality?.touchReplay && check?.quality?.keyboardEveryPhase ? 'browser-v2.1' : 'browser-v2',
    ...(plan ? { hypothesis: plan.hypothesis, baseline: plan.baseline, interactionFamily: plan.interactionFamily,
      resultType: plan.resultType, neighbors: neighbors(day.project, input.recent), ...(input.mission === 'component-transfer' ? { reusedControl: plan.reusedControl } : {}) } : {}),
    evidence: check ? { artifactHash: check.artifactHash, casesHash: check.casesHash } : null,
    finding: check ? 'Both inputs produced the expected result and the tool recovered after invalid input.'
      : verdict === 'no_opportunity' ? 'The saved leads did not support a concrete problem.'
      : verdict === 'hold' ? 'The experiment has no passing artifact to review.'
      : 'The run did not finish with a passing artifact.',
  };
}

export function expectedExperiment(day, input) {
  if (input.componentHold) return experimentRecord(day, input, 'hold', input.componentHold);
  if (day.status === 'no opportunity') return experimentRecord(day, input, 'no_opportunity', 'no_supported_problem');
  if (day.status === 'failed') {
    if (day.error === 'No fresh problem leads or reviewed briefs available.'
        || day.error === 'No saved lead shows a concrete problem the team can solve.') {
      return experimentRecord(day, input, 'no_opportunity', 'no_supported_problem');
    }
    return experimentRecord(day, input, 'failed', day.artifacts.length ? 'build_failed' : 'plan_failed');
  }
  if (!day.artifacts.length) return experimentRecord(day, input, 'hold', 'plan_only');
  return experimentRecord(day, input, 'ship');
}
