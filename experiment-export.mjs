import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { hash } from './component-pack.mjs';
import { assertProjectExport } from './project-planning.mjs';

export function exportExperiment(dir, out, elapsedMs) {
  if (!Number.isSafeInteger(elapsedMs) || elapsedMs < 0) throw new Error('invalid experiment elapsed time');
  const day = JSON.parse(readFileSync(join(dir, 'day.json'), 'utf8'));
  if (!day.projectMode || !day.experiment) throw new Error('no experiment result to export');
  assertProjectExport(day, dir);

  const { date, provider, experiment } = day;
  const { mission, verdict, reason, source, inputHash, evidence, finding, rubricVersion,
    interactionFamily, resultType, neighbors, models, hypothesis, baseline, reusedControl } = experiment;
  const browserPass = verdict === 'ship';
  const record = {
    schemaVersion: 1, date, mission, verdict, reason, source, inputHash, evidence, finding, rubricVersion,
    interactionFamily, resultType, neighbors, models, hypothesis, baseline, reusedControl,
    provider, elapsedMs, browserPass, receiptHash: hash(experiment),
  };
  mkdirSync(out);
  if (browserPass) copyFileSync(join(dir, 'artifact-1.html'), join(out, 'artifact-1.html'));
  writeFileSync(join(out, 'experiment.json'), JSON.stringify(record, null, 2) + '\n');
}

if (import.meta.main) {
  const [dir, out, elapsedMs] = process.argv.slice(2);
  if (!dir || !out || !/^\d+$/.test(elapsedMs ?? '')) {
    console.error('Usage: node experiment-export.mjs RUN_DIR EXPORT_DIR ELAPSED_MS');
    process.exitCode = 2;
  } else {
    exportExperiment(dir, out, Number(elapsedMs));
  }
}
