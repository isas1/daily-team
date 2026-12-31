# 2026-12-31: Sync Fan

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-31: Lens grinder · Simulation modeller · Kinetic sculptor · Pocket octopus" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Subtitles look out of sync in another player, and the fix depends on whether the mismatch stays constant or grows; trying a shift and rewatching is how people find out

**Improvement:** Replaces apply-shift-then-rewatch with one Check on two typed anchor pairs; output gives the signed Shift Times value in ms or names the frame-rate pair, so a 25 vs 23.976 mismatch is not chased as variable frame rate

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Every simulation can pause, advance one step and reset.

**Season:** 2026-11-09

**Decision:** Type when two subtitle lines appear and when they are spoken.

<img src="cover.png" alt="Designed cover for Sync Fan" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (14 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Tell subtitle offset from timing drift — https://www.reddit.com/r/aegisub/comments/1wa2lug/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-31/) · [artifact-1.html](artifact-1.html), led by Lens grinder. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Simulation modeller:** Trying it. Early anchor: subtitle 0:01:00.000, heard 0:01:02.500. Late anchor: subtitle 1:30:00.000, heard 1:30:02.500. Both gaps are +2.5 s, the connectors are parallel, and the line reads "Shift forward 2500 ms."

**3 · Kinetic sculptor:** Now pick the two anchors thirty seconds apart. A 4% drift over thirty seconds is about 1.2 s, which looks like an offset. Even a 0.1% drift shows only 30 ms, under one frame. The tool says Shift and it is wrong for the rest of the film.

**2 · Simulation modeller:** So that case cannot stay silent. Under ten minutes apart, the result still computes but adds an amber "Check: anchors under 10 min apart." The fan also stays visibly narrow, so the person can see why.

**1 · Lens grinder:** Keep the ratio snap in the same state. If the heard span over the subtitle span lands within 0.05% of a frame-rate pair, the verdict is Rate mismatch with the pair named. It is not Drift. A 4% fan is almost never variable frame rate.

**4 · Pocket octopus:** It works like a tuner. The needle names the note it is near rather than only saying "off." But 24 to 23.976 and 30 to 29.97 share the same 1.001 ratio. Which name wins?

**1 · Lens grinder:** The selected frame rate breaks the tie. Prefer the pair whose target equals the chosen rate. I would have shown both, but your tuner example convinced me one name is clearer.

**3 · Kinetic sculptor:** Test that could prove me wrong: swap Subtitle and Heard in both anchors. The ratio inverts, so the named pair must invert too, and the shift sign must flip. If either stays the same, the math is wrong.

**2 · Simulation modeller:** And a typo such as a letter O in a time field must stop Check. It should name the field, keep the other three values, and clear when the field is fixed.

### Decision

Type when two subtitle lines appear and when they are spoken. The page then says the shift amount or the drift cause.

Concept: Sync Fan

- **Lens grinder:** the ratio snap to frame-rate pairs, with the chosen rate breaking ties. This is the rule that turns "drift" into a named fix.
- **Simulation modeller:** two rails with anchor connectors that run parallel or fan out, plus the Play, Pause, Step and Reset playhead that reads the gap at any minute.
- **Kinetic sculptor:** the one-frame tolerance, the four-field cut and the swap test as an acceptance check.
- **Pocket octopus:** one reach and one feedback per control. Errors name their field, Copy confirms, and Step reports the gap at the new time.

Past comparison: Ballot Spread used one date rail with stems, and Two Pass used three lanes. Sync Fan uses two parallel rails, and the angle of the connectors between them carries the answer. It is also the first plan with a steppable playhead simulation.

### Build notes

1. Build one HTML file with `solution-sub1`, `solution-heard1`, `solution-sub2`, `solution-heard2` (text inputs that accept h:mm:ss.mmm, mm:ss or seconds, with `.` or `,` decimals), `solution-fps` (options 23.976, 24, 25, 29.97, 30), `solution-check`, `solution-result`, `solution-error`, `solution-copy`, `solution-strip` (SVG), `solution-play`, `solution-step` and `solution-reset`.
   - Persist the inputs in localStorage.
   - Primary case: sub1 0:01:00.000, heard1 0:01:02.500, sub2 1:30:00.000, heard2 1:30:02.500, fps 23.976, then Check. The result reads exactly "Shift forward 2500 ms".
2. Compute in Check:
   - Set offN = heardN − subN and tolerance = 1000/fps ms.
   - If |off2 − off1| ≤ tolerance, output "Shift forward|backward N ms" from the rounded mean, or "In sync" at 0.
   - Otherwise set r = (heard2 − heard1)/(sub2 − sub1). Test ordered pairs a/b from the rate list within 0.05%. Prefer b equal to fps. On a match, output "Rate mismatch: a to b fps".
   - On no match, output "Drift: check variable frame rate" with ms per hour.
   - If sub2 − sub1 < 600 s, append an amber "Check: anchors under 10 min apart."
   - On an unreadable field or an anchor 2 that is not later than anchor 1, write the reason to `solution-error`, clear the result and keep all inputs.
3. Draw the strip after each Check. Use a Subtitle rail and a Heard rail scaled to max(sub2, heard2), with 2px ink connectors at both anchors.
   - Play animates a playhead across the rails. Play toggles to Pause.
   - Step advances 10 minutes.
   - Reset returns the playhead to 0:00.
   - A mono readout shows the predicted gap at the playhead from the linear fit.
   - Honor prefers-reduced-motion by making Play step once per second.
   - Copy writes the result line to the clipboard and shows "Copied" for 1.5 s.

```json
{"schemaVersion":1,"name":"Sync Fan","audience":"People fixing subtitle timing in Aegisub after the file plays out of sync in another player","problem":"Subtitles look out of sync in another player, and the fix depends on whether the mismatch stays constant or grows; trying a shift and rewatching is how people find out","interaction":"Type the subtitle time and the heard time for one early and one late line, choose the video frame rate, press Check, read the verdict and fan, step the playhead, press Copy","outcome":"One line: Shift forward or backward N ms for Shift Times, Rate mismatch naming the frame-rate pair, or Drift with ms per hour and a pointer to variable frame rate; rails show parallel or fanning connectors","recovery":"Unreadable or out-of-order fields show a named error in place of the result while keeping all four values; fixing the field and pressing Check restores the verdict and fan","mechanism":"Offsets at two anchors compared within one frame at the chosen rate; outside tolerance the span ratio snaps to known frame-rate pairs with the chosen rate breaking ties; a playhead simulation with pause, step and reset reads the predicted gap at any minute; inputs persist in localStorage","difference":"Usual route: apply Shift Times, rewatch near the end, and if it slips, suspect variable frame rate. Sync Fan decides shift versus drift from two typed anchor pairs before any edit and gives the signed ms value or the named rate pair, with no media upload","whyNow":"The reviewed r/aegisub brief describes this exact fork between Shift Times and drift handling; live feed items on 2026-12-31 contain no concrete subtitle or other task problem, so the reviewed brief is used","sourceIds":["reddit-1wa2lug"],"evidenceStatus":"sourced","proof":{"workaround":"Use Shift Times for a constant offset; check for variable frame rate and consider transcoding or retiming when drift grows","gap":"Compare two time anchors and show whether to shift or investigate drift, with no media upload","improvement":"Replaces apply-shift-then-rewatch with one Check on two typed anchor pairs; output gives the signed Shift Times value in ms or names the frame-rate pair, so a 25 vs 23.976 mismatch is not chased as variable frame rate"},"craft":{"rule":"Lens grinder: ratio snap. When offsets differ by more than one frame, the heard span over the subtitle span is matched within 0.05% to frame-rate pairs; a match changes the verdict state from Drift to Rate mismatch with the pair named, ties broken by the chosen rate","design":"Work surface: Subtitle over Heard rails, 2px ink connectors, parallel for shift, fanning for drift, playhead and gap readout. Phone: times, rate, Check, pinned result+Copy, rails, Play/Step/Reset. Mono times, sans labels, ink on paper, blue shift, amber check, red error. ~30 words. Playhead only","trial":{"start":"Fresh page, rate 25, early anchor subtitle 0:10:00.000 heard 0:09:35.424, late anchor subtitle 1:00:00.000 heard 0:57:32.544","action":"Press Check, then press Step three times","result":"Result reads Rate mismatch: 23.976 to 25 fps; connectors fan inward; after three steps the playhead sits at 0:30:00 with the gap readout near -73.7 s","mistake":"Swapping the columns so subtitle times are typed in the Heard fields, which would read as 25 to 23.976 and suggest the wrong retime direction","recovery":"Retype each pair in its own column and press Check; the verdict returns to 23.976 to 25 fps, the fan redraws, and the playhead resets to 0:00"}},"alternatives":[{"name":"Sync Fan","need":"Decide between Shift Times and drift handling before editing","mechanism":"Two-anchor offset comparison within one frame, ratio snap to frame-rate pairs, steppable playhead over two rails","action":"Type two subtitle times and two heard times, choose the rate, press Check","result":"Signed ms shift for Shift Times, a named rate mismatch, or drift per hour, shown as parallel or fanning connectors","rejection":"Selected: it answers the brief's exact fork with four typed values and no file or media"},{"name":"Cue Retimer","need":"Rewrite a whole subtitle file once the fix is known","mechanism":"Parse a pasted SRT, apply an offset or linear scale to every cue, and offer the corrected file for download","action":"Paste the SRT text and enter an offset or a scale factor","result":"A corrected SRT download with a before and after table of cues","rejection":"Rejected: Aegisub already applies shifts, and the brief's gap is diagnosis; rewriting before deciding risks applying the wrong fix"},{"name":"Drift Ladder","need":"Map uneven drift across a whole film","mechanism":"Fit a line to five or more anchor pairs and flag residual jumps as possible variable frame rate segments","action":"Log many anchor pairs while scrubbing through the film","result":"A residual chart marking the minutes where timing jumps","rejection":"Rejected: needs many scrubbed points for the rare case; two anchors decide the common shift and rate cases"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-sub1","value":"0:01:00.000"},{"action":"fill","target":"solution-heard1","value":"0:01:02.500"},{"action":"fill","target":"solution-sub2","value":"1:30:00.000"},{"action":"fill","target":"solution-heard2","value":"1:30:02.500"},{"action":"select","target":"solution-fps","value":"23.976"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Shift forward 2500 ms"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-sub1","value":"0:10:00.000"},{"action":"fill","target":"solution-heard1","value":"0:09:35.424"},{"action":"fill","target":"solution-sub2","value":"1:00:00.000"},{"action":"fill","target":"solution-heard2","value":"0:57:32.544"},{"action":"select","target":"solution-fps","value":"25"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Rate mismatch: 23.976 to 25 fps"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-sub1","value":"0:05:00.000"},{"action":"fill","target":"solution-heard1","value":"0:04:58.800"},{"action":"fill","target":"solution-sub2","value":"0:50:0O.000"},{"action":"fill","target":"solution-heard2","value":"0:49:58.800"},{"action":"select","target":"solution-fps","value":"23.976"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Anchor 2 subtitle time is unreadable"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-sub2","value":"0:50:00.000"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Shift backward 1200 ms"}}]}
```

**Guest:** Pocket octopus (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-31
Season: 2026-11-09

1. Lens grinder
   Method: Start from one surprising observation and design toward it. [new]
   Stance: Pushes toward the strange.
   Temperament: Changes their mind after a useful demonstration.
2. Simulation modeller [new]
   Method: Describe the screen aloud to someone who cannot see it, then fix what was hard to say. [new]
   Stance: Defends the material.
   Temperament: Tracks the unresolved point until someone answers.
3. Kinetic sculptor
   Method: Check the border and surface at the smallest size.
   Stance: Cuts until only the core is left.
   Temperament: Proposes a test that could prove them wrong.
4. Pocket octopus (creature; invented) [guest]
   Method: Give each action its own clear reach and feedback.
   Stance: Guards the feeling it leaves behind.
   Temperament: Compares every idea to one from another field.

Constraint: Every simulation can pause, advance one step and reset.
Task: Save button: an action button for an editor that shows pending work, confirms success and offers retry after a sample failure.
```

Provider: claude. Model: claude-opus-5-5.
