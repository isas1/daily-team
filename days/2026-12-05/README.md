# 2026-12-05: Spool Bracket

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-05: Optical technician · Kinetic sculptor · Planetarium presenter · The Apprentice" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Empty spool weights vary, so subtracting one guessed spool weight can say a print fits when a heavier spool means it runs out

**Improvement:** One Check replaces repeating the subtraction per guessed spool weight, and it flags the case where a midpoint guess says fits but the heaviest spool stops the print at a stated percent of job grams.

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Changing labels never shift the main control.

**Season:** 2026-11-09

**Decision:** You weigh a partial spool, type the job's grams, and see whether it will finish.

<img src="cover.png" alt="Designed cover for Spool Bracket" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (13 items)
- smashing: fetched (13 items)
- hacker-news: fetched (20 items)
- Problem source: Check if a partial filament spool can finish a print — https://www.reddit.com/r/3Dprinting/comments/1fjmj6e/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-05/) · [artifact-1.html](artifact-1.html), led by Optical technician. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**4 · The Apprentice:** Okay, alone now. Spool plus filament 412, empty 150 to 250, job 180, reserve 10. Check. It says Uncertain, worst case stops at 90%. My old way was 412 minus 200. That gives 212, so I'd have hit print.

**1 · Optical technician:** That's the hidden cost. At 200 g it fits. At 250 g it stops at 90%. Same spool, same scale.

**3 · Planetarium presenter:** Here's the mistake I'd make. My scale app already subtracts the spool. I'd type the net weight into the total field, and the tool would subtract the spool a second time.

**4 · The Apprentice:** I stalled right there. Which number goes in that box?

**2 · Kinetic sculptor:** Then stop it before the arithmetic runs. If the total is below the lightest empty spool, that can't be spool plus filament. Say so, keep every other field, and put the cursor back in the total.

**3 · Planetarium presenter:** And the label stays "Spool + filament g." The plus sign does the teaching.

**1 · Optical technician:** The ledger fails the brief. Their spools have unknown history, and every slicer estimate error adds up across prints.

**2 · Kinetic sculptor:** The swap planner assumes you already know what's left. That is the exact thing in doubt. Bracket first. Its stop point already tells you roughly where a swap belongs.

**4 · The Apprentice:** Cut the brand presets. Two numbers for the empty range. Nothing else.

### Decision

You weigh a partial spool, type the job's grams, and see whether it will finish.

Concept: Spool Bracket

- **Optical technician:** replaces the single empty-spool guess with a min–max range. Adds the reserve that makes Uncertain a valid answer.
- **Kinetic sculptor:** owns `craft.rule`. Every result reports a stop point:
  - worst remaining ÷ job grams, rounded down, for Uncertain and Short;
  - spare grams at worst for Fits.
- **Planetarium presenter:** sets the gram labels. Checks the bracket and need tick at 320 px. Wrote the net-weight error message.
- **The Apprentice:** ran the sample alone. Found the stall at the total field. Cut the presets.

Constraint applied: the verdict text changes between Fits, Short and Uncertain. The result slot has a fixed height and width, so the Check button never moves.

### Build notes

1. **Form and logic.** Build one page with these elements:
   - Inputs: `solution-total`, `solution-empty-min`, `solution-empty-max`, `solution-job`, `solution-reserve` (default 10).
   - Button: `solution-check`.
   - Outputs: `solution-result`, `solution-error`, `solution-copy`, `solution-bar`.

   On Check:
   - worst = total − max
   - best = total − min
   - need = job × (1 + reserve/100)
   - Fits if worst ≥ need. Show "Fits: N g spare at worst", where N = floor(worst − job).
   - Short if best < job. Show "Short: stops between A% and B%", using the floored worst and best percentages of job.
   - Otherwise Uncertain. Show "Uncertain: worst case stops at A% of job".
   - A worst value below 0 counts as 0%.

   First case: fill total 412, empty min 150, empty max 250, job 180, reserve 10, then click Check. Expected: `solution-result` reads "Uncertain: worst case stops at 90% of job".
2. **Validation.** Errors go in `solution-error` (`aria-live`) and the result is cleared:
   - total below min: say the total is below the lightest empty spool;
   - min > max;
   - job ≤ 0;
   - empty fields.

   Keep every field's value. Focus the offending field. Clear the error on the next valid Check. Store min, max and reserve in localStorage. `solution-copy` copies the result line.
3. **Gram rule (`solution-bar`).**
   - One SVG gram axis.
   - A 6 px gray bracket from worst to best remaining.
   - A 2 px ink tick at job, and a dashed tick at job + reserve.
   - Fill the bracket blue for Fits, red for Short, amber for Uncertain.
   - Keep the result slot and the Check button at fixed positions.
   - No animation.

```json
{"schemaVersion":1,"name":"Spool Bracket","audience":"3D-printing makers with partial filament spools of unknown brand or history","problem":"Empty spool weights vary, so subtracting one guessed spool weight can say a print fits when a heavier spool means it runs out","interaction":"Type spool+filament grams, empty-spool min and max, slicer job grams and reserve %, press Check","outcome":"Fits, Short or Uncertain, with spare grams at worst or the percent of job grams where the print stops, on a gram bracket; Copy copies the line","recovery":"Errors name the field (total below lightest empty spool, min over max, job not positive); values stay, focus returns to the field, next valid Check clears the error","mechanism":"Remaining is an interval: total minus max to total minus min. Fits if worst covers job plus reserve; Short if best is under job; else Uncertain. Stop point = floor(remaining/job*100). Range and reserve persist in localStorage","difference":"Usual approach: total minus one guessed spool weight, compared with slicer grams. With 412 g, 150-250 g spools, 180 g job and 10% reserve, a 200 g guess says fits; Spool Bracket shows Uncertain and a worst-case stop at 90%, which is one fewer failed print to discover mid-job","whyNow":"Reviewed Reddit brief dated 2026-12-01 describes the weighing workaround and spool weight variance; no demand data or user research beyond that brief","sourceIds":["reddit-1fjmj6e"],"evidenceStatus":"sourced","proof":{"workaround":"Subtract the estimated empty spool weight from the measured total, then compare the result with slicer grams.","gap":"Use a range of empty spool weights and a stated reserve to classify the job as fits, short, or uncertain.","improvement":"One Check replaces repeating the subtraction per guessed spool weight, and it flags the case where a midpoint guess says fits but the heaviest spool stops the print at a stated percent of job grams."},"craft":{"rule":"Kinetic sculptor, 'ask for the exact moment the motion should stop': every verdict carries a stop point. Uncertain and Short report floor(remaining/job*100) at worst (and best for Short); Fits reports spare grams at worst. The verdict becomes a place to act, such as a filament change before 90%","design":"Work surface: one gram axis with a 6px remaining bracket and 2px job and dashed reserve ticks. Phone: Total, Job, Check, result+Copy pinned, then range, reserve, bracket. Mono tabular grams, sans labels, ink on paper, blue fits, red short, amber uncertain. About 35 words. No motion","trial":{"start":"Fresh page; Spool + filament 412 g, empty spool 150 to 250 g, job 180 g, reserve 10%","action":"Fill the five fields with those values and press Check","result":"Uncertain: worst case stops at 90% of job; amber bracket 162-262 g straddles the dashed 198 g reserve tick","mistake":"Scale app already removed the spool, so the user types a net weight of 140 g as Spool + filament and presses Check","recovery":"Error says the total is below the lightest empty spool; other fields keep values; user types the true spool+filament total, presses Check, the error clears and a verdict returns"}},"alternatives":[{"name":"Spool Bracket","need":"Know if a weighed partial spool of unknown brand can finish a job","mechanism":"Remaining grams as a min-max interval against job plus reserve, with a worst-case stop percent","action":"Type spool+filament weight, empty-spool range, job grams and reserve, press Check","result":"Fits, Short or Uncertain with spare grams or the percent of job where printing stops","rejection":"Selected: directly fills the brief's gap and turns a hidden guess into a stated range with an actionable stop point"},{"name":"Spool Ledger","need":"Track remaining filament without a scale","mechanism":"Each logged print subtracts slicer grams from a spool's starting net weight","action":"Log a finished print's grams against a named spool","result":"Running remaining weight per spool","rejection":"Rejected: the brief's spools have unknown history, and slicer estimate errors add up across prints"},{"name":"Swap Plan","need":"Finish a job on a spool known to be short","mechanism":"Splits job grams across two spools and computes the gram count for a filament change","action":"Type known remaining grams and job grams","result":"Gram point at which to insert a filament change","rejection":"Rejected: assumes the remaining weight is known, which is the uncertain quantity the brief describes"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-total","value":"412"},{"action":"fill","target":"solution-empty-min","value":"150"},{"action":"fill","target":"solution-empty-max","value":"250"},{"action":"fill","target":"solution-job","value":"180"},{"action":"fill","target":"solution-reserve","value":"10"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Uncertain: worst case stops at 90% of job"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-total","value":"520"},{"action":"fill","target":"solution-empty-min","value":"150"},{"action":"fill","target":"solution-empty-max","value":"250"},{"action":"fill","target":"solution-job","value":"180"},{"action":"fill","target":"solution-reserve","value":"10"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Fits: 90 g spare at worst"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-total","value":"140"},{"action":"fill","target":"solution-empty-min","value":"150"},{"action":"fill","target":"solution-empty-max","value":"250"},{"action":"fill","target":"solution-job","value":"180"},{"action":"fill","target":"solution-reserve","value":"10"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Total is below the lightest empty spool."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-total","value":"300"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Short: stops between 27% and 83%"}}]}
```

**Guest:** The Apprentice (archetype; archetype). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-05
Season: 2026-11-09

1. Optical technician
   Method: Write the question the visitor arrives with at the top of your notes. [new]
   Stance: Pushes toward the strange.
   Temperament: Looks for the hidden cost in a simple idea.
2. Kinetic sculptor
   Method: Keep a clear path back from the most expanded state.
   Stance: Guards the feeling it leaves behind.
   Temperament: Asks for the exact moment the motion should stop.
3. Planetarium presenter [new]
   Method: Check the border and surface at the smallest size.
   Stance: Defends the material.
   Temperament: Prefers a clear label to a clever one.
4. The Apprentice (archetype; archetype) [guest] [new]
   Method: Ask to be shown once, then do it alone and note where you stall.
   Stance: Cuts until only the core is left.
   Temperament: Names what improved before asking for more.

Constraint: Changing labels never shift the main control.
Task: Request loader: a loader for a content panel that moves from pending to loaded or failed, with retry and stable layout.
```

Provider: claude. Model: claude-opus-5-5.
