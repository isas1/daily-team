# 2026-12-29: Two Pass

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-29: Kite maker · Science demonstrator · Escape room designer · One-handed maker" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Automated and manual accessibility testing each miss issues; combining them finds more, but the two finding lists must be cross-checked line by line to see the full set and what each missed

**Improvement:** Two pastes and one Merge press replace the line-by-line cross-check; each issue's lane shows which pass found it, and the count line states what each pass alone missed

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** A loading state preserves the final content size.

**Season:** 2026-11-09

**Decision:** Paste your automated and manual findings, press Merge, and see which issues each pass missed.

<img src="cover.png" alt="Designed cover for Two Pass" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (18 items)
- smashing: fetched (16 items)
- hacker-news: fetched (20 items)
- Problem source: Manual Vs. Automated Accessibility Testing: Where Each One Failed Me — https://smashingmagazine.com/2026/12/manual-vs-automated-accessibility-testing/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-29/) · [artifact-1.html](artifact-1.html), led by Kite maker. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Science demonstrator:** Sample. Automated has `1.1.1 img.logo` and `1.4.3 .btn`. Manual has `1.4.3 .btn` and `2.1.1 .menu`. Three issues, one in Both.

**3 · Escape room designer:** Counterexample. My manual notes say `WCAG 1.4.3 .BTN`. It is the same issue, and your merge counts four.

**2 · Science demonstrator:** Then "manual missed" is wrong by one, and so is the report.

**1 · Kite maker:** Normalize the key. Pull the `x.y.z` criterion from anywhere in the line and lowercase the element. That rule is the whole product.

**3 · Escape room designer:** And a line with no criterion at all, like `img.logo missing alt`?

**4 · One-handed maker:** Stop there. Show the error under the boxes, keep the last result, and wait for the fix. When does the motion stop?

**1 · Kite maker:** It never starts. There is no motion. The bars are drawn once.

**2 · Science demonstrator:** Hidden cost: a different element name, `button` against `.btn`, still splits. The lanes show the two apart, so the tester can see it and fix it.

### Decision

Paste your automated and manual findings, press Merge, and see which issues each pass missed.

Concept: Two Pass

- **Kite maker:** the three-lane ledger, where each issue's bar spans its lane or lanes. Cut the screen to two boxes and Merge.
- **Science demonstrator:** the three-run count rule (auto alone, manual alone, joined) that produces the result line, and the case-mismatch sample.
- **Escape room designer:** a separate issue map keyed by criterion plus element, rendered to both the ledger and the copied report. Supplied the `WCAG 1.4.3 .BTN` counterexample.
- **One-handed maker:** Merge and Copy within one reach, a pinned result row, fixed-height result and error slots, and no motion.

Two Pass uses the same source as Fail or Ask (2026-12-19), but the input and mechanism differ. Fail or Ask parsed HTML into Fail and Ask lanes. Two Pass takes two finding lists and reports which issues each pass found.

### Build notes

1. Build one offline HTML page with `textarea#solution-auto`, `textarea#solution-manual`, `button#solution-merge`, `button#solution-copy`, `p#solution-result` and `p#solution-error`. The result slot has a fixed one-line height, and placeholder text reserves its size. The error slot has a fixed height and stays empty until an error.
2. Parse each non-blank line:
   - Take the first `\d+\.\d+\.\d+` match as the criterion.
   - Take the remaining text as the element. Remove `WCAG`/`SC` prefixes, then trim and lowercase it.
   - Key = criterion + element.
   - A line with no criterion writes `<Automated|Manual> line N needs a criterion like 1.1.1` to the error slot and leaves the result unchanged.
   - Build a Map of key to {auto, manual}. Render it in three lanes with 2px bars: blue spanning the center for Both, gray for a single pass. Sort rows by criterion numerically.
3. Write the result as `{n} issues · {both} both · auto missed {manualOnly} · manual missed {autoOnly}`. Copy writes one line per issue, such as `Both: 1.4.3 .btn`, grouped as Both, Manual only, Auto only. Primary case:
   - Fill `solution-auto` with `1.1.1 img.logo` and `1.4.3 .btn` on two lines.
   - Fill `solution-manual` with `1.4.3 .btn` and `2.1.1 .menu`.
   - Click `solution-merge`.
   - Expect `solution-result` to read `3 issues · 1 both · auto missed 1 · manual missed 1`.

```json
{"schemaVersion":1,"name":"Two Pass","audience":"Testers who run an automated accessibility scan and a manual keyboard and screen reader pass on the same page","problem":"Automated and manual accessibility testing each miss issues; combining them finds more, but the two finding lists must be cross-checked line by line to see the full set and what each missed","interaction":"Paste automated findings and manual findings, one criterion and element per line, press Merge, read the lanes, press Copy","outcome":"A three-lane ledger (Auto only, Both, Manual only), a count line naming what each pass alone missed, and a copyable combined report","recovery":"A line without a criterion shows an error naming the box and line number; the last result stays until the line is fixed and Merge is pressed again","mechanism":"Criterion x.y.z extracted from anywhere in the line, element lowercased with WCAG/SC prefixes removed; key = criterion+element; the map counts auto alone, manual alone and joined","difference":"Nearest usual approach: reading both lists and ticking matches by hand. Two Pass replaces the per-line cross-check with one paste per list and one press, and folds case and prefix variants into one key so they are not double counted","whyNow":"Smashing Magazine published on 2026-12-29 a firsthand piece on where manual and automated testing each failed the author and why combining them helps. Only the summary is saved; there is no usage data","sourceIds":["1f3ea8443e24b1cec7d353eb"],"evidenceStatus":"sourced","proof":{"workaround":"Combine manual and automated accessibility testing, as the saved summary describes","gap":"The saved summary gives no way to merge the two finding lists; done by hand, each line of one list is checked against every line of the other","improvement":"Two pastes and one Merge press replace the line-by-line cross-check; each issue's lane shows which pass found it, and the count line states what each pass alone missed","signal":"why combining the two helps uncover more accessibility issues"},"craft":{"rule":"Science demonstrator's three runs: the same issue map is counted as auto alone, manual alone and joined. The result line is built from these three runs, so a longer list can still show the larger 'missed' count","design":"Work surface: three-lane ledger, Auto only|Both|Manual only, 2px bars, blue for Both, gray single. Phone: Automated, Manual, Merge+Copy, pinned result, ledger stacked. Mono criteria, sans labels, ink on paper, red error, blue focus. ~25 words. No motion, fixed result height","trial":{"start":"Fresh page, both boxes empty, result slot blank at its final height","action":"Automated: '1.1.1 img.logo' and '1.4.3 .btn'. Manual: 'WCAG 1.4.3 .BTN' and '2.1.1 .menu'. Press Merge","result":"3 issues · 1 both · auto missed 1 · manual missed 1; 1.4.3 .btn sits in Both, 1.1.1 in Auto only, 2.1.1 in Manual only","mistake":"Tester types 'img.logo missing alt' on Automated line 1 with no criterion","recovery":"Error reads 'Automated line 1 needs a criterion like 1.1.1'; the last result stays; after editing to '1.1.1 img.logo' and pressing Merge, the lanes and count return"}},"alternatives":[{"name":"Two Pass","need":"See the combined set of issues and what each test pass missed","mechanism":"Normalized criterion+element keys merge two finding lists into three lanes and three counts","action":"Paste automated and manual findings, press Merge","result":"Three-lane ledger, a missed-by-each count line and a copyable report","rejection":"Selected: it counts the article's claim on the tester's own findings and removes a by-hand cross-check"},{"name":"Three Stops","need":"Check text contrast over a varying background","mechanism":"Contrast ratio computed at the start, middle and end of a background gradient; the worst stop sets the verdict","action":"Type text color and two background colors, press Check","result":"Three ratios with pass or fail at 4.5:1 and the worst stop marked","rejection":"Rejected: the saved summary names no gradient or contrast failure, so the problem would be invented"},{"name":"Hand List","need":"Know which manual checks to run on a component","mechanism":"Choosing a component type produces a manual test checklist with ticks saved in localStorage","action":"Choose a component type, tick checks as tested","result":"A persistent checklist with a remaining count","rejection":"Rejected: the checklist steps would be invented, and it repeats Fail or Ask's Ask lane"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-auto","value":"1.1.1 img.logo\n1.4.3 .btn"},{"action":"fill","target":"solution-manual","value":"1.4.3 .btn\n2.1.1 .menu"},{"action":"click","target":"solution-merge"}],"expect":{"target":"solution-result","text":"3 issues · 1 both · auto missed 1 · manual missed 1"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-auto","value":"1.4.3 .btn"},{"action":"fill","target":"solution-manual","value":"2.1.1 .menu\n2.4.7 a.skip\nSC 1.4.3 .BTN"},{"action":"click","target":"solution-merge"}],"expect":{"target":"solution-result","text":"3 issues · 1 both · auto missed 2 · manual missed 0"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-auto","value":"img.logo missing alt"},{"action":"fill","target":"solution-manual","value":"2.1.1 .menu"},{"action":"click","target":"solution-merge"}],"expect":{"target":"solution-error","text":"Automated line 1 needs a criterion like 1.1.1"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-auto","value":"1.1.1 img.logo"},{"action":"click","target":"solution-merge"}],"expect":{"target":"solution-result","text":"2 issues · 0 both · auto missed 1 · manual missed 1"}}]}
```

**Guest:** One-handed maker (archetype; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-29
Season: 2026-11-09

1. Kite maker [new]
   Method: Turn one hidden calculation into something the visitor can see. [new]
   Stance: Cuts until only the core is left.
   Temperament: Defends a familiar pattern when it helps.
2. Science demonstrator [new]
   Method: Run the same scenario three times with different starting values. [new]
   Stance: Defends the material.
   Temperament: Looks for the hidden cost in a simple idea.
3. Escape room designer [new]
   Method: Separate the sample state from the rendered view.
   Stance: Pushes toward the strange.
   Temperament: Interrupts with a counterexample, then listens.
4. One-handed maker (archetype; invented) [guest]
   Method: Place related actions within one easy reach.
   Stance: Guards the feeling it leaves behind.
   Temperament: Asks for the exact moment the motion should stop.

Constraint: A loading state preserves the final content size.
Task: Board order: a reorder list for a planning board that moves tasks and makes their new order clear.
```

Provider: claude. Model: claude-opus-5-5.
