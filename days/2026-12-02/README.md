# 2026-12-02: Shift or Scale

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-02: Puppet maker · Flight deck designer · Medical illustrator · Pocket octopus" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Subtitles are out of sync and the fix depends on whether the mismatch is constant or grows; one trial shift does not tell them which

**Improvement:** One Check on two typed anchors gives the shift value or a named fps scale factor, replacing a trial Shift Times plus rewatching a late scene to see if it held

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** The component has a clear reset or reverse action.

**Season:** 2026-11-09

**Decision:** Type when two subtitle lines show and when they're heard; the page says shift, scale, or investigate.

<img src="cover.png" alt="Designed cover for Shift or Scale" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (13 items)
- hacker-news: fetched (20 items)
- Problem source: Tell subtitle offset from timing drift — https://www.reddit.com/r/aegisub/comments/1wa2lug/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-02/) · [artifact-1.html](artifact-1.html), led by Puppet maker. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Puppet maker:** Quick try. Early line 0:01:00.000, heard 0:00:57.542. Late line 0:40:00.000, heard 0:38:21.696. Offsets minus 2.458, minus 98.304. Wedge. Slope 0.95904.

**2 · Flight deck designer:** That is 23.976 over 25. Exactly. So it isn't variable frame rate at all, it's a PAL speedup. Test that could prove me wrong: feed it 24 over 25. It has to land on 0.96 and refuse 0.95904. The two are 0.1% apart, twice the window.

**4 · Pocket octopus:** Still open. Reset and Swap. Reset back to the sample, or back to empty?

**2 · Flight deck designer:** Empty. A sample left in the fields gets copied as if it were the person's own data.

**3 · Medical illustrator:** Numbers are in, so here is mine. The person who finds this is mid-episode, scrubbing. They'll check the same line twice. Early line 0:01:00.000, late line 0:01:00.000. Zero span. Divide and you get nonsense or Infinity.

**4 · Pocket octopus:** Then Check needs its own feedback for that. A red line under the fields. Result empty. Nothing to Copy.

**3 · Medical illustrator:** And say why. "Late line must come after the early line." Show the span in minutes next to the result, so they can see that 39 minutes is a real test and 10 seconds is not.

**1 · Puppet maker:** With motion off, the bars just appear. Good. No drawn-on sweep means nothing to wait for.

**4 · Pocket octopus:** One more open point. Swap. If they typed heard into subtitle, Swap fixes it, and the ratio flips to 25 to 23.976. The label has to flip too.

**2 · Flight deck designer:** It does. The table holds both directions.

### Decision

Type when two subtitle lines show and when they're heard; the page says shift, scale, or investigate.

Concept: Shift or Scale

The objection from the clash changes the build. A zero or negative span blocks the result and shows a red reason. The span in minutes is printed beside every result, so a person can judge whether the anchors are far enough apart.

**Member contributions:**
- **Flight deck designer:** The result-first rule. Results are named in this order: Shift, then Scale with its fps pair, then Investigate. Also the 24/25 refusal test.
- **Puppet maker:** The rail with offset bars at 1.5px, matched to the timecode stroke. Also the PAL sample run.
- **Medical illustrator:** The same-line mistake, the span guard and its error text, the span readout, and the no-motion check.
- **Pocket octopus:** One action per control, with Reset emptying the fields. Swap reverses the columns, and the ratio label flips with it.

The constraint is met by Reset, which clears all fields and the result, and by Swap, which reverses the subtitle and heard columns.

### Build notes

1. **Markup.** Build one HTML file with these elements:
   - text inputs `solution-sub1`, `solution-heard1`, `solution-sub2`, `solution-heard2`
   - buttons `solution-check`, `solution-swap`, `solution-reset`, `solution-copy`
   - output `solution-result`, with `aria-live`
   - error `solution-error`

   Parse `h:mm:ss.mmm`. On a parse failure, show the reason in `solution-error` and empty `solution-result`.
2. **Logic.** Compute `off = heard − sub` for each anchor. Require `sub2 > sub1`.
   - If the offsets differ by 0.100 s or less, output `Shift all lines ±X.XXX s`, using the mean offset.
   - Otherwise compute the slope `a` and match it within 0.05% against `from/to` for the pairs {23.976, 24, 25}. Output `Scale all lines by <a, 5 dp> (<from> to <to> fps)`. Append `then shift ±X.XXX s` only when `|b| ≥ 0.0005`, where `b` is computed from the matched ratio.
   - With no match, output `Drift N.NN s per minute: check variable frame rate`.

   Print the span in minutes beside the result. Swap exchanges each subtitle/heard pair. Reset empties all fields and outputs. Copy writes the result text to the clipboard.
3. **Rail and layout.** Draw an SVG rail with two ticks and two offset bars at 1.5px stroke, with no transitions. Lay out as follows:
   - desktop: the two anchor rows side by side above the rail
   - phone: Early, Late, Check, then the result and Copy pinned at the bottom

   First test: from a fresh page, fill 0:01:00.000, 0:01:02.000, 0:40:00.000 and 0:40:02.000, then click Check. Expect `Shift all lines +2.000 s`.

```json
{"schemaVersion":1,"name":"Shift or Scale","audience":"People whose subtitles drift in another player after an Aegisub Shift Times did not fix them","problem":"Subtitles are out of sync and the fix depends on whether the mismatch is constant or grows; one trial shift does not tell them which","interaction":"Type subtitle and heard times for an early and a late line, press Check; Swap reverses columns, Reset empties, Copy copies","outcome":"One instruction line: Shift all lines by N s, Scale by a named fps factor, or drift per minute with a variable frame rate pointer, plus span in minutes","recovery":"A zero or negative span or bad timecode shows a red reason and empties the result; fix the field and press Check again","mechanism":"Offsets within 0.100 s give a mean shift; otherwise the slope is matched within 0.05% to 23.976/24/25 fps ratios to give Scale, else Investigate","difference":"Baseline is Aegisub Shift Times then rewatching a late scene; here two typed anchors give the shift, a named scale factor, or a VFR pointer before any retiming","whyNow":"Reviewed brief reddit-1wa2lug dated 2026-12-01; live feeds held no concrete problem. No demand or frequency is claimed","sourceIds":["reddit-1wa2lug"],"evidenceStatus":"sourced","proof":{"workaround":"Use Shift Times for a constant offset; check for variable frame rate and consider transcoding or retiming when drift grows","gap":"Compare two time anchors and show whether to shift or investigate drift, with no media upload","improvement":"One Check on two typed anchors gives the shift value or a named fps scale factor, replacing a trial Shift Times plus rewatching a late scene to see if it held"},"craft":{"rule":"Flight deck designer: name the useful result before the concept. Result state is chosen as Shift, then Scale with a matched fps pair within 0.05%, else Investigate; without it the tool only says drift","design":"Work surface: two anchor rows over a time rail with 1.5px offset bars, equal for shift, wedged for scale. Phone: Early, Late, Check, result+Copy pinned. Mono tabular timecodes, sans labels, ink on paper, blue shift, amber scale, red error. About 25 words. No motion","trial":{"start":"Fresh page, four empty time fields, empty result","action":"Early 0:01:00.000 heard 0:00:57.542; late 0:40:00.000 heard 0:38:21.696; press Check","result":"Offset bars wedge; result reads Scale all lines by 0.95904 (23.976 to 25 fps) with span 39.0 min","mistake":"Late line typed as the same subtitle time as the early line, 0:01:00.000, giving zero span","recovery":"Red reason appears and result empties; retype the late line at a later subtitle time and press Check; a shift or scale line returns"}},"alternatives":[{"name":"Shift or Scale","need":"Know whether to shift, scale, or investigate","mechanism":"Two anchors, 0.100 s tolerance, slope matched to fps ratio table","action":"Type two subtitle and heard time pairs, press Check","result":"One copyable instruction line with span in minutes","rejection":"Selected: answers the brief's open question and names PAL-type speed changes"},{"name":"Retimed Copy","need":"Apply a known offset to an .srt without Aegisub","mechanism":"Parse pasted .srt, add offset to every cue, keep Undo shift","action":"Paste .srt text and type an offset","result":"Downloadable shifted .srt","rejection":"Duplicates Shift Times and never diagnoses constant versus growing mismatch"},{"name":"Sync Tap","need":"Measure sync without reading exact times","mechanism":"Keypress timestamps against cue times fitted to a line","action":"Tap a key as each line is spoken","result":"Drift plot over the episode","rejection":"Tap lag of roughly 200-300 ms exceeds the 100 ms tolerance, so it reports false drift"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-sub1","value":"0:01:00.000"},{"action":"fill","target":"solution-heard1","value":"0:01:02.000"},{"action":"fill","target":"solution-sub2","value":"0:40:00.000"},{"action":"fill","target":"solution-heard2","value":"0:40:02.000"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Shift all lines +2.000 s"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-sub1","value":"0:01:00.000"},{"action":"fill","target":"solution-heard1","value":"0:00:57.542"},{"action":"fill","target":"solution-sub2","value":"0:40:00.000"},{"action":"fill","target":"solution-heard2","value":"0:38:21.696"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Scale all lines by 0.95904 (23.976 to 25 fps)"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-sub1","value":"0:01:00.000"},{"action":"fill","target":"solution-heard1","value":"0:01:02.000"},{"action":"fill","target":"solution-sub2","value":"0:01:00.000"},{"action":"fill","target":"solution-heard2","value":"0:01:02.000"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Late line must come after the early line."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-sub2","value":"0:30:00.000"},{"action":"fill","target":"solution-heard2","value":"0:30:02.050"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Shift all lines +2.025 s"}}]}
```

**Guest:** Pocket octopus (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-02
Season: 2026-11-09

1. Puppet maker
   Method: Match icon weight to the weight of nearby text.
   Stance: Insists it must be beautiful.
   Temperament: Answers a question with a quick experiment.
2. Flight deck designer
   Method: Name the useful result before naming the concept.
   Stance: Wants it to last.
   Temperament: Proposes a test that could prove them wrong.
3. Medical illustrator
   Method: Check the control with motion turned off.
   Stance: Speaks for the one who finds it.
   Temperament: Holds back until everyone has given a number.
4. Pocket octopus (creature; invented) [guest]
   Method: Give each action its own clear reach and feedback.
   Stance: Breaks the frame.
   Temperament: Tracks the unresolved point until someone answers.

Constraint: The component has a clear reset or reverse action.
Task: Pipeline panel: a status panel for a build tool that expands a failed step, shows its log and retries it in a local demo.
```

Provider: claude. Model: claude-opus-5-5.
