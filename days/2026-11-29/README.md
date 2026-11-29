# 2026-11-29: Quota Ratio

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-11-29: Watch restorer · Furniture designer · Ergonomist · Cloud city inspector" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A user reports custom-agent mode uses 4x quota per token; others need to check their own usage and get a defensible multiplier

**Improvement:** One paste and one press gives the multiplier; rows with quota change under 2 are refused and named instead of producing a false ratio

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Hidden pages stop all animation work.

**Season:** 2026-11-09

**Decision:** Paste usage rows and press Measure to see how many times more quota each mode costs per token.

<img src="cover.png" alt="Designed cover for Quota Ratio" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (12 items)
- hacker-news: fetched (20 items)
- Problem source: Google Antigravity ACP using "custom-agent" consumes 4x quota per token — https://github.com/google-antigravity/antigravity-cli/issues/1890

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-11-29/) · [artifact-1.html](artifact-1.html), led by Watch restorer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

1. **Cloud city inspector:** Try this. `default, 200000, 2`, then `custom-agent, 200000, 8`. Per thousand tokens that is 0.01 against 0.04. 4.00x. It matches the report.

2. **Watch restorer:** Good. Then the result line is just `custom-agent: 4.00x default`. Nothing else.

3. **Ergonomist:** Here is the mistake. Someone runs custom-agent for 5000 tokens, sees the meter tick 1, and pastes it. The spreadsheet says 20x. They file that.

4. **Furniture designer:** So where does the motion stop? Does the page show 20x and then take it back?

5. **Cloud city inspector:** It never shows it. Any row with a quota change under 2 is held out before division, and named.

6. **Ergonomist:** Named in words: "custom-agent: quota change under 2, too small to measure". No result line until it is fixed.

7. **Watch restorer:** A floor of 2 is a familiar rule. Half a unit of rounding on 2 is 25% error, and people can reason about that. Keep it fixed. No slider.

8. **Furniture designer:** And when they fix the row, the error clears and the same result line fills in. No reset of the baseline they typed.

### Decision

Paste usage rows and press Measure to see how many times more quota each mode costs per token.

**Concept: Quota Ratio**

**Contributions:**
- **Watch restorer:** The `Measure` verb and the single result-line format.
- **Furniture designer:** The `Format` note keeps its open or closed state in localStorage. Fixing an error keeps the baseline the user typed.
- **Ergonomist:** Rejected rows are named in text and marked with a strike. They never rely on color alone.
- **Cloud city inspector:** The meter-floor rule. Rows with a quota change under 2 are excluded before any ratio is computed.

**Comparison with past projects:**
- Chained Scale (2026-11-19) also divided measured values. It corrected one print scale against an intended size.
- Quota Ratio compares modes against a baseline mode. It also applies a resolution floor that refuses rows instead of averaging them.
- Held Merge and Copy Gap compared lists. This project compares rates.

### Build notes

1. Build the controls:
   - `solution-rows`: a textarea.
   - `solution-base`: an optional text input. When empty, the first mode listed is the baseline.
   - `solution-measure`: a button. Ctrl+Enter also runs it.
   - `solution-result`: an output with `aria-live="polite"`.
   - `solution-error`: an error line.
   - `solution-format`: a native `<details>` element. Its open or closed state persists in localStorage.
2. Parse each line as `mode, tokens, quota change`.
   - Sum the tokens and quota per mode.
   - Before dividing, set aside any row whose quota change is under 2. Name it in `solution-error` and clear `solution-result`.
   - Otherwise print one line per non-baseline mode as `mode: N.NNx baseline`, using two decimals.
   - First case: fill `solution-rows` with `default, 200000, 2` and `custom-agent, 200000, 8`, then click `solution-measure`. `solution-result` reads `custom-agent: 4.00x default`.
3. Style and behavior:
   - Mono tabular figures, sans labels.
   - Ink on paper, one blue focus ring.
   - Struck rows carry a text reason.
   - No animation. Any future motion must stop on `visibilitychange` when the page is hidden.

```json
{"schemaVersion":1,"name":"Quota Ratio","audience":"Developers using Antigravity CLI agent modes who suspect one mode drains quota faster","problem":"A user reports custom-agent mode uses 4x quota per token; others need to check their own usage and get a defensible multiplier","interaction":"Paste lines of mode, tokens, quota change; optionally type a baseline mode; press Measure","outcome":"One line per mode showing quota per token as a multiple of the baseline, e.g. custom-agent: 4.00x default","recovery":"Rows with quota change under 2 are named in an error line and no ratio shows; editing or replacing them and pressing Measure restores the result","mechanism":"Rows summed per mode; rows below the 2-unit meter floor are excluded before division; ratio is quota per 1k tokens of each mode over the baseline mode","difference":"Usual approach: divide quota by tokens in a spreadsheet. Quota Ratio gives the multiplier in one paste and refuses rows too small for the meter, which a spreadsheet would divide into a false 20x","whyNow":"One saved Hacker News link to a GitHub issue titled with a 4x quota claim. Only the title is saved; no body, repro or confirmation, so the tool lets people check rather than assume","sourceIds":["5e3b6c9f20fc1150cd860081"],"evidenceStatus":"sourced","proof":{"workaround":"None documented in saved material; baseline is manual division of quota readings by token counts","gap":"Manual division gives no warning when a quota change of 1 is mostly rounding, so short runs produce inflated multipliers","improvement":"One paste and one press gives the multiplier; rows with quota change under 2 are refused and named instead of producing a false ratio","signal":"consumes 4x quota per token"},"craft":{"rule":"Cloud city inspector, check the weakest edge before adding another layer: rows whose quota change is under 2 are excluded and named before any ratio is computed, so a 5000-token run that ticked the meter once yields an error, not 20x","design":"Work surface: Usage rows textarea feeding one result line. Phone: rows, Baseline, Measure, then result and error pinned below. Mono tabular figures, sans labels, ink on paper, blue focus, struck rows with text reason. Sparse, about 25 words. No motion; hidden page stops any","trial":{"start":"Fresh page, empty Usage rows, empty Baseline","action":"Paste default, 200000, 2 and custom-agent, 200000, 8 on two lines; press Measure","result":"Result line reads custom-agent: 4.00x default","mistake":"Pasting custom-agent, 5000, 1 as the custom row, which manual division would report as 20x","recovery":"Error names custom-agent as too small to measure; replace with a row of quota change 2 or more, press Measure, the ratio line returns and Baseline is kept"}},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-rows","value":"default, 200000, 2\ncustom-agent, 200000, 8"},{"action":"click","target":"solution-measure"}],"expect":{"target":"solution-result","text":"custom-agent: 4.00x default"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-rows","value":"default, 100000, 4\ncustom-agent, 100000, 6"},{"action":"click","target":"solution-measure"}],"expect":{"target":"solution-result","text":"custom-agent: 1.50x default"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-rows","value":"default, 200000, 2\ncustom-agent, 5000, 1"},{"action":"click","target":"solution-measure"}],"expect":{"target":"solution-error","text":"custom-agent: quota change under 2, too small to measure"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-rows","value":"default, 200000, 2\ncustom-agent, 100000, 4"},{"action":"click","target":"solution-measure"}],"expect":{"target":"solution-result","text":"custom-agent: 4.00x default"}}],"alternatives":[{"name":"Quota Ratio","need":"Check whether one agent mode costs more quota per token than another","mechanism":"Per-mode sums, 2-unit meter floor excludes noisy rows, ratio against baseline mode","action":"Paste mode, tokens, quota change rows and press Measure","result":"Per-mode multiplier line such as custom-agent: 4.00x default, or a named too-small row","rejection":"Selected: it produces the number the report claims and blocks the most likely false reading"},{"name":"Issue Packet","need":"File a clear reproduction on the issue tracker","mechanism":"Form of mode, tokens, quota before and after rendered as a markdown table","action":"Fill one form row per run and press Copy","result":"Copyable markdown table for the issue comment","rejection":"Rejected: formats data but does not tell the person whether the multiplier exists"},{"name":"Budget Forecast","need":"Know how much work remains before quota runs out","mechanism":"Remaining quota divided by per-token cost times a chosen multiplier","action":"Type remaining quota and pick a mode","result":"Tokens left per mode","rejection":"Rejected: it assumes the 4x multiplier is known and correct, which the saved evidence does not confirm"}]}
```

**Guest:** Cloud city inspector (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-11-29
Season: 2026-11-09

1. Watch restorer
   Method: Replace one vague label with a clear action verb.
   Stance: Cuts until only the core is left.
   Temperament: Defends a familiar pattern when it helps.
2. Furniture designer
   Method: Keep the user's last choice when a panel closes.
   Stance: Guards the feeling it leaves behind.
   Temperament: Asks for the exact moment the motion should stop.
3. Ergonomist
   Method: Make the active state clear without relying on color.
   Stance: Defends the material.
   Temperament: Offers two small options before backing one.
4. Cloud city inspector (future; invented) [guest]
   Method: Check the weakest edge before adding another layer.
   Stance: Pushes toward the strange.
   Temperament: Tests the longest label in the room.

Constraint: Hidden pages stop all animation work.
Task: Metric card: a card for a service dashboard that changes time range and reveals the selected metric value.
```

Provider: claude. Model: claude-opus-5-5.
