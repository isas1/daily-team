# 2026-12-11: Flat Check

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-11: Watch restorer · Color grading specialist · Furniture designer · Satellite repair apprentice" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Run result:** browser alternate failed: solution-result did not show the expected visible result after the saved steps

**Constraint:** Icons have a consistent stroke weight.

**Season:** 2026-11-09

**Decision:** Paste a column of numbers from a paper and see whether they spread flat like random draws.

## Feed evidence

- github-trending: fetched (18 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Detecting unreported random number generation in scientific papers — https://moreisdifferent.blog/p/detecting-random-number-generator

[Saved planning input](planning-input.json)

## Asset

artifact-1.html: no asset. browser alternate failed: solution-result did not show the expected visible result after the saved steps

## The session

### Pitch

### Clash

**4 · Satellite repair apprentice:** I typed 1 to 50 and pressed Check. Flat, chi-sq 0.00. Pressed again. Same. Good, it's stable.

**1 · Watch restorer:** Now paste the table the way people copy it. Header first. "Age 34 51 29."

**2 · Color grading specialist:** Counterexample. If it drops "Age" silently, you lose a row count and nobody knows.

**1 · Watch restorer:** So it refuses. It names the word it couldn't read. No verdict until the input is clean.

**3 · Furniture designer:** That's better than the spreadsheet, which turns "Age" into a blank cell and keeps going. What about 12 values?

**1 · Watch restorer:** Too few. Show "12 of 50." Ten bins need 5 expected per bin. Below that, a verdict is a guess.

**2 · Color grading specialist:** And Flat isn't guilt. Dice-roll studies are flat by design. The verdict reads "Flat," never "fake."

**4 · Satellite repair apprentice:** Then when does the bar stop moving? Never moves. Bars draw at rest.

### Decision

Paste a column of numbers from a paper and see whether they spread flat like random draws.

Concept: Flat Check

- **Watch restorer:** the rule. No verdict below 50 values, and no verdict while any token fails to parse. The error names that token.
- **Color grading specialist:** a 1.5px stroke on the copy icon to match the 400-weight label text. Neutral wording: "Flat" and "Clustered."
- **Furniture designer:** the bins as the material. Real counts as 2px-outlined columns and a dashed expected line. No motion.
- **Satellite repair apprentice:** the stable repeat check (same input gives the same output) and the single-box layout.

### Build notes

1. **Parsing.** Split `solution-values` on whitespace, commas, semicolons and newlines, and parse each token as a number.
   - Any non-number writes "Not a number: <token>" to `solution-error` and clears `solution-result`.
   - Fewer than 50 values writes "Too few: <n> of 50 values."
2. **Calculation.** Take 10 bins over [min, max] with width (max−min)/10. Bin index is floor((x−min)/width), with max clamped to bin 9.
   - Compute χ² against n/10 per bin.
   - χ² ≤ 16.92 (df 9, p 0.05) gives "Flat, chi-sq X.XX, n N". Otherwise the verdict is "Clustered". Figures use 2 decimals.
   - First case: 1 through 50, then `solution-check`, gives "Flat, chi-sq 0.00, n 50".
3. **Drawing and copy.** Draw the bins as inline SVG columns with a dashed expected line and min/max labels.
   - `solution-copy` copies the result line plus the ten counts.
   - All icons use a 1.5px stroke.
   - Controls are a native textarea and buttons.

```json
{"schemaVersion":1,"name":"Flat Check","audience":"Peer reviewers and readers checking a data table in a scientific paper","problem":"Reported values may come from an unreported random generator, and checking whether they spread flat across their range takes spreadsheet bins and formulas","interaction":"Paste a column of values and press Check","outcome":"Ten range bins against a flat line, a chi-square figure and a Flat or Clustered verdict that can be copied","recovery":"A token that is not a number is named in an error and no verdict shows until it is removed; under 50 values shows Too few with the count","mechanism":"Values split into 10 equal bins from min to max; chi-square against n/10 per bin; at or below 16.92 is Flat, above is Clustered; verdict withheld below 50 values or on any unparsed token","difference":"Nearest usual approach is a spreadsheet histogram plus a CHISQ.TEST formula; here one paste and one press give the verdict, and short or dirty lists are refused instead of judged","whyNow":"A Hacker News item saved 2026-12-11 is titled as detecting unreported random number generation in papers; the saved summary is only Comments, so the article's own method is unknown","sourceIds":["162f43b70ec5f1e1c47ccec6"],"evidenceStatus":"sourced","craft":{"rule":"Watch restorer: rejects a claim until the state can be shown. Check stays in Too few until n reaches 50 (5 expected per bin) and in error while any token fails to parse, so no chi-square verdict is computed from thin or dirty input.","design":"Range axis with ten 2px-outlined bin columns and a dashed n/10 line. Phone: values, Check, result+Copy pinned, bins. Mono figures, sans labels, ink on paper, blue Flat, gray Clustered, red error, 1.5px icon stroke. Under 25 words. No motion.","trial":{"start":"Fresh page, empty values box, result reads Paste 50+ values","action":"Fill values with the integers 1 through 50 separated by spaces, press Check","result":"Result reads Flat, chi-sq 0.00, n 50; all ten bins sit on the dashed line at 5","mistake":"Pasting the column with its header, Age 34 51 29, as copied from a table","recovery":"Error reads Not a number: Age; delete the header, press Check; the error clears and the verdict or Too few returns"}},"alternatives":[{"name":"Flat Check","need":"See whether reported values spread flat like uniform random draws","mechanism":"Ten range bins, chi-square against a flat count, verdict withheld below 50 values","action":"Paste a column of values and press Check","result":"Bins against a dashed flat line and a Flat or Clustered verdict with chi-square","rejection":"Selected: one input, a clear verdict and a direct link to random generation"},{"name":"Last Digit","need":"Spot hand-invented numbers by their favorite final digits","mechanism":"Counts of final digits 0 to 9 against uniform, after padding to a set number of decimals","action":"Paste values and set decimal places","result":"Ten digit counts and a uniformity verdict","rejection":"Rounded honest measurements also have flat last digits, so it cannot separate generator output from real data"},{"name":"Repeat Finder","need":"Find reused runs of values across two tables","mechanism":"Scans two columns for identical sequences of three or more values","action":"Paste two columns and press Find","result":"List of repeated runs with positions","rejection":"Needs two inputs, repeats have innocent causes, and the output is a list with no verdict"}],"proof":{"workaround":"Copy the column into a spreadsheet, build a histogram, then compute a chi-square test against a flat distribution with formulas","gap":"The spreadsheet gives no verdict, reads header text as blank cells, and does not stop a judgment on too few values","improvement":"One paste and one press replace building bins and a CHISQ.TEST formula; lists under 50 values show Too few instead of a verdict; non-numbers are named","signal":"Detecting unreported random number generation in scientific papers"},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-values","value":"1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Flat, chi-sq 0.00, n 50"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-values","value":"3 8 14 22 27 31 36 40 44 47 49 50"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Too few: 12 of 50 values"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-values","value":"Age 34 51 29"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Not a number: Age"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-values","value":"1 1 1 1 1 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 10 10 10 10 10"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Clustered, chi-sq 280.00, n 50"}}]}
```

**Guest:** Satellite repair apprentice (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-11
Season: 2026-11-09

1. Watch restorer
   Method: Check which state needs a retry or a cancel action.
   Stance: Guards the feeling it leaves behind.
   Temperament: Rejects a claim until the state can be shown.
2. Color grading specialist
   Method: Match icon weight to the weight of nearby text.
   Stance: Pushes toward the strange.
   Temperament: Interrupts with a counterexample, then listens.
3. Furniture designer
   Method: Check the control with motion turned off.
   Stance: Defends the material.
   Temperament: Names what improved before asking for more.
4. Satellite repair apprentice (future; invented) [guest]
   Method: Test the same action twice before trusting it.
   Stance: Cuts until only the core is left.
   Temperament: Asks for the exact moment the motion should stop.

Constraint: Icons have a consistent stroke weight.
Task: Queue simulator: a playground for small cafe owners that changes staff count and arrival rate and shows how the line grows or clears over a busy hour.
```

Provider: claude. Model: claude-opus-5-5.
