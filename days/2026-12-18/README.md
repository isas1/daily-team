# 2026-12-18: True Square

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-18: Systems ecologist · Optical technician · Letter cutter · Silver heron" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A printed pattern came out larger than intended, and after the actual-size test square is still off there is no exact scale from measured and intended lengths and no single page to test before reprinting

**Improvement:** Replaces guess-and-reprint with one typed reading that returns the exact whole-percent scale from the scale used; a cm reading against an inch square gets a message instead of a wrong scale and reprint

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Every selected item has a non-color state marker.

**Season:** 2026-11-09

**Decision:** Type the scale you printed at and what the test square measured, and get the exact scale to print at next.

<img src="cover.png" alt="Designed cover for True Square" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (16 items)
- smashing: fetched (16 items)
- hacker-news: fetched (20 items)
- Problem source: Calibrate printed sewing patterns — https://www.reddit.com/r/SewingForBeginners/comments/1wn8svu/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-18/) · [artifact-1.html](artifact-1.html), led by Systems ecologist. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Optical technician:** Heron, you have not said much. You try it first.

**4 · Silver heron:** Printed at 100. Square should be 4 inches. Measured 4.125. Check. It says print at 97%. The solid outline sits just outside the dashed one.

**3 · Letter cutter:** Now the second round. She prints at 97%, measures a hair over, and types Printed at 100 because that is what the box said yesterday. The math compounds from the wrong base.

**1 · Systems ecologist:** The range check cannot catch that one. It is a small number either way.

**4 · Silver heron:** Then the field must remember. After Copy, the next visit starts with Printed at 97.

**3 · Letter cutter:** And the label says "Printed at", not "Scale". It asks what she did, not what she wants.

**1 · Systems ecologist:** Fine. And the extremes still hold. If she types a centimetre reading against an inch square, she gets a sentence, not a scale.

**2 · Optical technician:** One sentence under the field, in words. "Check" plus the reason. No color alone.

### Decision

Type the scale you printed at and what the test square measured, and get the exact scale to print at next.

Concept: True Square

**Contributions:**
- **Systems ecologist:** the 0.80–1.25 range gate and the 2.54 unit detector, plus the nested-square diagram.
- **Optical technician:** cut the screen copy to about 30 words, and wrote the print-only calibration page that leaves the frame.
- **Letter cutter:** the "Printed at" label, decimal-friendly fields, and a result line phrased as the exact dialog entry.
- **Silver heron:** the single-square simplest case, the rule that only the measured outline moves, and localStorage for the last scale used.

Every state carries a word marker (Fix, OK or Check) and a line style (dashed for intended, solid for measured). None relies on color alone.

### Build notes

1. **Form and calculation.** Build one form:
   - `solution-current` (number, Printed at %)
   - `solution-unit` (select: in, cm)
   - `solution-intended` (number)
   - `solution-measured` (number)
   - `solution-check` (button)

   Compute `round(current × intended / measured)`.
   - A result equal to current gives "OK: keep N%".
   - Any other result gives "Fix: print at N% (was C%)" in `solution-result`.
   - Ratios outside 0.80–1.25 or blank fields write a Check message to `solution-error` (`role=alert`) and empty the result.

   First case: from a fresh page, fill Printed at 100, choose in, fill 4, fill 4.125, press Check. Expect `solution-result` to read "Fix: print at 97% (was 100%)".

2. **Diagram, copy and memory.**
   - Draw an inline SVG with a dashed intended square and a solid measured square, scaled to the ratio and labeled Should and Measured.
   - `solution-copy` copies "Print at N%".
   - On Copy, save N to localStorage and prefill `solution-current` from it on load.

3. **Print page.**
   - `solution-print` calls `window.print()`.
   - An `@media print` sheet hides the form and shows a 4in × 4in square and a 10cm × 10cm square in CSS physical units, with the line "Print at 100%, Actual size".
   - Check the layout in light and dark modes and at 320px width.

```json
{"schemaVersion":1,"name":"True Square","audience":"Home sewers printing PDF patterns at home","problem":"A printed pattern came out larger than intended, and after the actual-size test square is still off there is no exact scale from measured and intended lengths and no single page to test before reprinting","interaction":"Type Printed at %, choose in or cm, type the intended and measured test square, press Check, press Copy or Print test page","outcome":"One whole-percent scale to enter in the print dialog, nested squares showing the gap, a copyable line and a one-page calibration sheet","recovery":"Out-of-range or unit-mismatched readings show a Check sentence under the fields instead of a scale; editing the reading and pressing Check replaces it with a Fix or OK line","mechanism":"New scale = round(printed at × intended / measured). Equal to current gives OK; otherwise Fix. Ratios outside 0.80–1.25 give Check, and ratios within 2% of 2.54 or 1/2.54 name a cm/in mix-up. The last copied scale persists in localStorage","difference":"Usual approach: print at actual size, measure, guess a new printer scale and reprint. True Square gives the exact scale from the scale actually used in one step, and flags unit mix-ups before a sheet is wasted","whyNow":"One reviewed Reddit brief dated 2026-11-19 describes the oversize print and the reprint workaround. It shows one report, not measured demand","sourceIds":["reddit-1wn8svu"],"evidenceStatus":"sourced","proof":{"workaround":"Print at actual size, check the test square with a ruler, then adjust printer scale and print again if needed","gap":"When the measured square is still off, nothing calculates the exact scale from measured and intended lengths, and there is no single calibration page to print first","improvement":"Replaces guess-and-reprint with one typed reading that returns the exact whole-percent scale from the scale used; a cm reading against an inch square gets a message instead of a wrong scale and reprint"},"craft":{"rule":"Systems ecologist, set every control to its extreme: ratios outside 0.80–1.25 never become a scale and switch state to Check; within 2% of 2.54 the message names the cm/in mix-up, so a 39% scale is refused","design":"Surface: dashed intended square in a solid measured square, ratio-scaled, labeled Should/Measured. Phone: Printed at, unit, Square, Measured, Check, result+Copy pinned, squares, Print test page. Mono figures, sans labels, ink on paper, red error, blue focus. ~30 words. No motion","trial":{"start":"Fresh page, sewer with a 4 in test square printed at 100%","action":"Printed at 100, unit in, Square 4, Measured 4.125, press Check","result":"Fix: print at 97% (was 100%), solid outline just outside dashed","mistake":"Measures in cm and types 10.5 with unit in","recovery":"Check sentence says 10.5 looks like cm; retyping 4.125 and pressing Check clears it and shows the 97% Fix line"}},"alternatives":[{"name":"True Square","need":"Exact print scale after a failed test square","mechanism":"Ratio from the scale used, a range gate and a unit detector","action":"Type the scale used and the measured square, press Check","result":"Whole-percent scale to print at, nested squares, Copy, test page","rejection":"Selected: one reading gives the dialog number, and a unit slip gets a message instead of a wasted reprint"},{"name":"Two Axis","need":"Printer stretches one direction more than the other","mechanism":"Separate X and Y ratios with a flag when they differ by more than 1%","action":"Type the measured width and height of the square","result":"X and Y scales plus an uneven-print flag","rejection":"Most print dialogs accept one scale, and it doubles the inputs for the common case"},{"name":"Rescale File","need":"A corrected pattern file to keep","mechanism":"Rewrites PDF page scale offline and downloads the file","action":"Load the pattern PDF and type the measured size","result":"Downloaded PDF with scale applied","rejection":"Parsing arbitrary PDFs in one offline page is fragile; the dialog scale gives the same paper result"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-current","value":"100"},{"action":"select","target":"solution-unit","value":"in"},{"action":"fill","target":"solution-intended","value":"4"},{"action":"fill","target":"solution-measured","value":"4.125"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Fix: print at 97% (was 100%)"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-current","value":"100"},{"action":"select","target":"solution-unit","value":"cm"},{"action":"fill","target":"solution-intended","value":"10"},{"action":"fill","target":"solution-measured","value":"10.03"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"OK: keep 100%"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-current","value":"100"},{"action":"select","target":"solution-unit","value":"in"},{"action":"fill","target":"solution-intended","value":"4"},{"action":"fill","target":"solution-measured","value":"10.2"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Check units: 10.2 looks like cm, not in"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-measured","value":"4.0625"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Fix: print at 98% (was 100%)"}}]}
```

**Guest:** Silver heron (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-18
Season: 2026-11-09

1. Systems ecologist [new]
   Method: Set every control to its extreme and check the result still makes sense. [new]
   Stance: Insists it must be beautiful.
   Temperament: Asks what a stranger would expect next.
2. Optical technician
   Method: Explain the project in three captions, then cut the one nobody needs. [new]
   Stance: Breaks the frame.
   Temperament: Asks the quietest member to try it first.
3. Letter cutter
   Method: Start from one surprising observation and design toward it. [new]
   Stance: Speaks for the one who finds it.
   Temperament: Builds a rough version rather than discuss it.
4. Silver heron (creature; invented) [guest]
   Method: Move only the part that helps someone see the change.
   Stance: Wants it to last.
   Temperament: Asks for the simplest case before the general one.

Constraint: Every selected item has a non-color state marker.
Task: Download button: a button for a file panel that shows preparation, completion and a repeat action in a local demo.
```

Provider: claude. Model: claude-opus-5-5.
