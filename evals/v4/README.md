# Daily Team V4 shadow evaluation

## Regression

Run the normal Node test suite with Chromium. The Inline Edit Field fixture
freezes one real task before the model call. It checks two inputs, error text,
retained output, recovery, phone fit, keyboard access and no network.

## Paired pilot

Freeze twelve offline briefs and three trial IDs per brief. For each pair
use the same provider, model, input samples, and cost cap. Collect V3 and V4
browser outcomes, stage, receipt hashes, wall time and provider cost. Before
generation, choose the trial ID that two reviewers will see. Include failed
trials as losses. Report ties, reviewer disagreements and counts.

Randomize which side shows V4. Use these four dimensions on a 0 to 3 scale.
Use 0 for missing or broken, 1 for partial, 2 for good, and 3 for strong.
Record an observation for each score.

- Usefulness. Complete the intended task and check the returned result.
- Clarity and access. Find the first action and use keyboard and phone.
- Visual craft. Check type, alignment and hierarchy in phone and desktop views.
- Interaction distinction. Name the behavior that changes versus the baseline.

Tag each result with its interaction family and result type. Compare the user
action and resulting state against prior work. Count distinct pairs and useful
changes. A new visual style alone earns no interaction distinction. A model
critic may offer a second opinion after human review data exists.

## Entry gates

Require at least eleven passing artifacts in fourteen shadow attempts, at least
eight blind V4 preferences across twelve briefs, at least eight useful distinct
changes, zero unsafe exports and zero archive changes. Cap median V4 model cost
at 1.25 times V3 and p95 wall time at 1.5 times V3. Run a hosted source pull,
then review all gates before enabling any scheduled canary.

## Score a pilot offline

Run both commands from the repository root. Keep the plan and assignment with
the pilot operator until the reviews close.

```sh
node evals/v4/pilot.mjs assign plan.json > assignment.json
node evals/v4/pilot.mjs score plan.json evidence.json
```

Record the assignment's `planHash` before the first run. Give reviewers the
assigned left and right artifacts and the task only. The scorer uses the seed
to assign six V4 artifacts to each side. It reads JSON locally and exits with
0 for ready, 1 for failed or pending gates, and 2 for invalid evidence.

| Plan field | Value |
| --- | --- |
| `schemaVersion` | `1` |
| `seed` | A 64-character lowercase hex random value |
| `provider`, `model` | Provider (`claude` or `openrouter`) and common model ID |
| `costCapMicros` | Positive per-run cap in millionths of a US dollar |
| `briefs` | 12 rows, each with `id`, SHA-256 `inputHash` of the frozen brief and samples, three `trialIds`, and the selected `reviewTrial` |
| `shadowIds` | IDs for 14 separate shadow attempts |

Use lowercase letters, digits and hyphens for IDs. The evidence file has
`schemaVersion: 1`, the recorded `planHash`, and these four fields.

| Evidence field | Rows and fields |
| --- | --- |
| `pairs` | One row per trial with `briefId`, `trialId`, `inputHash`, `v3` and `v4` run objects. A passing V4 adds row-level `interactionFamily` and `resultType` tags. |
| `reviews` | One row per chosen trial with two passing artifacts. Use `briefId`, `trialId`, `receipts` with `left` and `right` receipt hashes, and two `ballots`. |
| `shadow` | One row per shadow ID with `id`, `browserPass`, `receiptHash`, `unsafeExport` and `archiveChanged`. |
| `hostedPull` | `null` pending a live pull, then its `receiptHash` and verified Forever `source` pin. |

Each run records `provider`, `model`, `browserPass`, `stage`, `receiptHash`,
`elapsedMs`, `costMicros`, `unsafeExport` and `archiveChanged`. Use a SHA-256
of the attempt's evidence for `receiptHash`, including on a failed run. Stages
are `source`, `plan`, `build`, `browser` and `complete`. Use `complete`
only after a browser pass. Record elapsed time and provider cost from failed
runs as well. Use `null` for unknown cost. Model costs, safety flags and live
source evidence need operator verification. The tool checks their format and
scores the supplied evidence.

Each ballot has a pseudonymous `reviewerId`, a `preference` of `left`,
`right` or `tie`, and `left` and `right` score objects. Each score object has
`usefulness`, `clarity`, `craft` and `distinction`, each with an integer
`score` and an `observation`. Record the changed action and its result in the
distinction observation. Both reviewers must prefer V4 for a blind win.
Build failures, ties and disagreements earn no blind win. For useful
distinction, both reviewers must give V4 at least 2 for usefulness and
distinction, and rate V4's distinction higher than V3's. Repeated interaction
family and result type tags count once toward the useful distinction gate.
Use the same tags for equivalent interactions and results across briefs.

Start with empty evidence lists and add rows as runs settle. Report the median
cost and nearest-rank p95 time across all 36 attempts per version, including
failed runs. Missing costs keep cost gates pending.
