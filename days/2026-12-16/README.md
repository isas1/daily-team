# 2026-12-16: Clean Split

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-16: Paper engineer · Braille transcriber · Silversmith · Icarus" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** An app behaves differently by device, OS version or network; with a list of runs, the tester must work out by hand which setting lines up with the failures, and sorting hides settings that always change together

**Improvement:** One paste and one press replace sorting the run list by three columns, and two settings that split failures identically are reported as Tied with a next run instead of one being blamed by sort order

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Every drag action has a button or key alternative.

**Season:** 2026-11-09

**Decision:** Paste your test runs, press Find cause, and see which device, OS or network matches the failures.

<img src="cover.png" alt="Designed cover for Clean Split" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (17 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Debugging Mobile Applications On Real Devices — https://smashingmagazine.com/2026/12/debugging-mobile-applications-real-devices/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-16/) · [artifact-1.html](artifact-1.html), led by Paper engineer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Braille transcriber:** Keys only. Tab to Runs, paste four lines: Pixel 8, 14, wifi, pass, then three more. Ctrl+Enter.

**2 · Braille transcriber:** It reads "Cause: OS 15 (2/2 fail, others 0/2)". The OS row sits level, Device and Network lean. No mouse.

**3 · Silversmith:** Good, the level beam is clear. Now my error: someone types "failed" on line 2, because their sheet says so.

**1 · Paper engineer:** That is where I paused in the walkthrough. Spreadsheets export FAILED and Passed. Accept the familiar words.

**3 · Silversmith:** Accept them, fine. But if the tool silently drops an unknown word, one fail goes missing and the cause it prints is false.

**4 · Icarus:** So any other word stops the run. Name the line, name the allowed words, clear the old result.

**4 · Icarus:** And when two factors split the fails the same way, do not pick the first column. Print Tied, then the separating run.

**2 · Braille transcriber:** Put that next run in the Copy text too, so it reaches whoever holds the test phone.

**1 · Paper engineer:** Then the factor order stays Device, OS, Network everywhere: placeholder, beams, result.

### Decision

Paste your test runs, press Find cause, and see which device, OS or network matches the failures.

Concept: Clean Split

**Contributions**
- **Paper engineer:** fixed four-field order shown in the placeholder. Accepts pass/passed and fail/failed, case-folded.
- **Braille transcriber:** balance-row surface that makes the split count visible. Ctrl+Enter runs Find cause. Every control is a native button or textarea.
- **Silversmith:** the unknown-word check. A bad line produces a numbered error and clears the result, so no false cause stays on screen.
- **Icarus:** the Tied state and the separating run. This is `craft.rule`.

### Build notes

1. Build one HTML file with these controls:
   - textarea `solution-runs` (label Runs, placeholder `Pixel 8, 15, wifi, fail`)
   - button `solution-find` (Find cause, also Ctrl+Enter)
   - button `solution-copy`
   - beams container `solution-beams`
   - output `solution-result` (aria-live)
   - error line `solution-error`

   No drag anywhere.

2. Parsing rules:
   - Each non-empty line splits on commas into exactly four trimmed fields: device, OS, network, result.
   - Values compare case-folded and display as first typed.
   - Result accepts pass/passed or fail/failed.
   - Any other field count or word writes a numbered line error to `solution-error` and empties `solution-result`.
   - All pass or all fail yields a plain message instead of a cause.

3. Finding the cause:
   - For Device, OS and Network in that order, a value is clean when the runs with that value are exactly the failing runs.
   - One clean factor prints `Cause: {Factor} {value} ({f}/{n} fail, others 0/{m})`. Factor labels are Device, OS, Network.
   - Two or more clean factors print `Tied: {A} {a} and {B} {b}. Next run: {A} {a} with {B} {first other observed B value}`.
   - No clean factor prints `No single value splits these runs.`
   - Copy writes the result line.

   Primary check: fill `solution-runs` with these four lines, click `solution-find`, and `solution-result` shows `Cause: OS 15 (2/2 fail, others 0/2)`.

   ```
   Pixel 8, 14, wifi, pass
   Pixel 8, 15, 3g, fail
   Galaxy S23, 15, wifi, fail
   Galaxy S23, 14, 3g, pass
   ```

```json
{"schemaVersion":1,"name":"Clean Split","audience":"Mobile testers and developers who ran one flow on several real phones and got mixed pass and fail results","problem":"An app behaves differently by device, OS version or network; with a list of runs, the tester must work out by hand which setting lines up with the failures, and sorting hides settings that always change together","interaction":"Paste one line per run (device, OS, network, pass or fail), press Find cause or Ctrl+Enter, read the beams and result, press Copy","outcome":"A result line naming the one value that owns every failure with counts, or Tied with the exact next run that would separate two settings, plus three balance rows showing each factor's split","recovery":"A line with the wrong field count or an unknown result word produces a numbered error and clears the result; fixing the line and pressing Find cause again restores a result","mechanism":"Per factor, a value is clean when its runs equal the failing runs exactly; one clean factor gives Cause with counts, two or more give Tied and a proposed run pairing the tied value with another observed value of the second factor","difference":"Nearest usual approach is sorting a run sheet by each column after testing on real devices; this replaces three sorts with one press and flags settings that move together instead of blaming whichever column was sorted first","whyNow":"The saved Smashing summary of 2026-12-15 states that app behavior varies by device, OS version and network and points to real-device testing; it does not measure how often testers compare runs by hand","sourceIds":["715f345bbefd34aa42217e68"],"evidenceStatus":"sourced","craft":{"rule":"Icarus: mark the limit before anyone flies close. A factor becomes Cause only if its value splits fails cleanly and no other factor splits them the same way; otherwise state moves to Tied and the tool names the one run that would separate them","design":"Work surface: three balance rows (Device, OS, Network), fail chips left, pass chips right, 2px beam level on a clean split. Phone: Runs, Find cause, result+Copy pinned, beams. Mono values and counts, sans labels. Ink on paper, red fail, blue cause, amber tied. About 35 words. No drag, no motion","trial":{"start":"Fresh page, Runs empty, result empty, sample of four runs on Pixel 8 and Galaxy S23 across OS 14/15 and wifi/3g","action":"Type Pixel 8, 14, wifi, pass / Pixel 8, 15, 3g, fail / Galaxy S23, 15, wifi, fail / Galaxy S23, 14, 3g, pass and press Ctrl+Enter","result":"Result reads Cause: OS 15 (2/2 fail, others 0/2); the OS beam is level, Device and Network beams lean","mistake":"Line 2 result typed as broke instead of fail","recovery":"Error reads Line 2: result must be pass or fail and the result clears; changing broke to fail and pressing Find cause returns Cause: OS 15 (2/2 fail, others 0/2)"}},"alternatives":[{"name":"Clean Split","need":"Learn which device, OS or network setting lines up with failures already observed","mechanism":"Exact set match between each factor value and the failing runs, with a Tied state and a proposed separating run","action":"Paste run lines and press Find cause","result":"Cause line with counts, or Tied plus the next run to perform, and three balance rows","rejection":"Selected: it works on results the tester already has and removes the column-sort step and its tie blind spot"},{"name":"Device Matrix","need":"Plan which device, OS and network combinations to test before a release","mechanism":"Pairwise selection over entered values to cover every pair with few runs","action":"Type the devices, OS versions and networks on hand, press Plan","result":"Printable list of combinations to run","rejection":"Rejected: it plans tests before any failure, while the saved problem is a bug that already behaves differently across devices"},{"name":"Repro Card","need":"Report one failure with its device context so another person can reproduce it","mechanism":"Form fields assembled into a fixed card with device, OS, network and steps","action":"Fill device, OS, network and steps, press Make card","result":"Copyable reproduction card text","rejection":"Rejected: it records one run and never compares runs, so it cannot say which setting matters"}],"proof":{"workaround":"Test on real Android and iOS devices using the debugging best practices and tools the article describes, then compare results across devices","gap":"The device tools show failures per phone; relating failures to device, OS version or network across runs is left to manual comparison, which cannot show settings that always change together","improvement":"One paste and one press replace sorting the run list by three columns, and two settings that split failures identically are reported as Tied with a next run instead of one being blamed by sort order","signal":"A mobile app can behave differently depending on the device, OS version, or network conditions"},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-runs","value":"Pixel 8, 14, wifi, pass\nPixel 8, 15, 3g, fail\nGalaxy S23, 15, wifi, fail\nGalaxy S23, 14, 3g, pass"},{"action":"click","target":"solution-find"}],"expect":{"target":"solution-result","text":"Cause: OS 15 (2/2 fail, others 0/2)"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-runs","value":"Pixel 8, 14, wifi, pass\nPixel 8, 15, 3g, fail\nGalaxy S23, 15, 3g, fail\nGalaxy S23, 14, wifi, pass"},{"action":"click","target":"solution-find"}],"expect":{"target":"solution-result","text":"Tied: OS 15 and Network 3g. Next run: OS 15 with Network wifi"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-runs","value":"Pixel 8, 15, fail\nPixel 8, 14, wifi, pass"},{"action":"click","target":"solution-find"}],"expect":{"target":"solution-error","text":"Line 1: needs device, OS, network, result"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-runs","value":"Pixel 8, 15, wifi, fail\nPixel 8, 14, wifi, pass"},{"action":"click","target":"solution-find"}],"expect":{"target":"solution-result","text":"Cause: OS 15 (1/1 fail, others 0/1)"}}]}
```

**Guest:** Icarus (myth; Greek myth). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-16
Season: 2026-11-09

1. Paper engineer [new]
   Method: Record a short walkthrough and mark each moment of hesitation. [new]
   Stance: Breaks the frame.
   Temperament: Defends a familiar pattern when it helps.
2. Braille transcriber [new]
   Method: Turn one hidden calculation into something the visitor can see. [new]
   Stance: Speaks for the one who finds it.
   Temperament: Insists on trying it with keys only.
3. Silversmith
   Method: Build a version with one deliberate error and see if testers notice it. [new]
   Stance: Insists it must be beautiful.
   Temperament: Names what improved before asking for more.
4. Icarus (myth; Greek myth) [guest] [new]
   Method: Mark the limit clearly before anyone flies close to it.
   Stance: Wants it to last.
   Temperament: Prefers a clear label to a clever one.

Constraint: Every drag action has a button or key alternative.
Task: Loading preview: a skeleton for a project gallery that holds the card layout while sample content loads.
```

Provider: claude. Model: claude-opus-5-5.
