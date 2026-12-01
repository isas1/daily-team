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
