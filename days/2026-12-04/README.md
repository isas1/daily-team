# 2026-12-04: Tape Map

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-04: Precision machinist · Escape room designer · Kite maker · Velvet beetle" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** In a large tiled pattern it is slow to choose which pages to print for the chosen pieces and to find which printed tiles join

**Improvement:** The page range for the print dialog and the full join list are produced from typed input instead of read off the layout by hand; joins across a row wrap are excluded and counted as separate patches

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** A completed action can be tried again.

**Season:** 2026-11-09

**Decision:** Type your pattern's grid and piece pages, press Plan, and get what to print and which edges to tape.

<img src="cover.png" alt="Designed cover for Tape Map" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (14 items)
- smashing: fetched (13 items)
- hacker-news: fetched (20 items)
- Problem source: Plan a print run for a tiled sewing pattern — https://www.reddit.com/r/sewing/comments/1ctnio0/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-04/) · [artifact-1.html](artifact-1.html), led by Precision machinist. Model: claude-opus-5-5.

## The session

### Pitch

**Three directions for the same problem**\
- **Tape Map.** A sewer uses it before printing, with the pattern's page list open. They type the grid's column count, the total page count, and one line of pages per piece, then press Plan. They get a print range they can copy, a map of the needed tiles, and an ordered checklist of joins that they tick off as they tape.\
- **Neighbor Lookup.** A sewer uses it at the table while holding one loose printed page. They type that page number. They see the page numbers above, below, left and right. It handles one page per lookup and saves no paper.\
- **Size Cull.** A sewer uses it while comparing the layout image to a size. They click tiles on a blank grid to trace a piece. They get a printable map sheet. It redraws a layout the pattern already lists as pages, and a 76-tile grid takes more clicks than typing two ranges.\
**Kite maker:** One thing surprised me. Page 4 and page 5 sit next to each other in the list and are nowhere near each other on the table. In a four-column grid, page 4 ends the row and page 5 starts the next one. Design toward that.\
**Precision machinist:** Which action matters most? Taping. Printing happens once. Taping is forty small decisions on the floor. Give the person holding the tape the next join, in order.\
**Escape room designer:** Show only the rows that hold needed tiles. Unused tiles get a faint outline and no number. Remove the rest on the last pass.\
**Velvet beetle:** A ticked join should stay ticked tomorrow. Use the page-range format the printer dialog already accepts. People know it.

### Clash

**3 · Kite maker:** Try it. Five columns, sixty pages, Yoke 3-7. Plan.

**1 · Precision machinist:** Five pages, three joins, two patches. Two patches for one yoke?

**3 · Kite maker:** Page 5 ends row one. Page 6 starts row two. They don't touch. That's the point. Either the column count is wrong or it's two pieces, and you find out before you cut tape.

**2 · Escape room designer:** Now the trap. Someone copies a sleeve list from another size view: 58-61. The count says sixty. What happens?

**4 · Velvet beetle:** If that wipes my ticked joins, I tape twice. Keep the ticks.

**1 · Precision machinist:** Then the error names the first bad page, page 61. The last good plan stays on screen. Nothing else moves.

**2 · Escape room designer:** Longest label: "Bodice front lining view B cut 2 on fold". It can't push the map sideways.

**4 · Velvet beetle:** A ticked join sinks one pixel. Untick it if the tape lifts and it is open again.

### Decision

Type your pattern's grid and piece pages, press Plan, and get what to print and which edges to tape.

Concept: Tape Map

- **Kite maker:** The rule. Joins come from grid position and never from page order. A row wrap therefore splits a range into separate patches, and the summary counts them.
- **Precision machinist:** Tape order. Row joins go first, left to right and top to bottom. Strip joins go next, top to bottom. The only motion is a 120ms time-based tick fill, so it runs at the same speed at any frame rate.
- **Escape room designer:** The map shows only rows that hold needed tiles. Labels are ignored in the math and truncated in the display. A wrap appears as a row end with no tape bar.
- **Velvet beetle:** Checks sink with a 1px inset. Inputs and ticks persist in localStorage. Ticks survive a re-Plan and an error. Unticking reopens a join. The print string uses printer-dialog syntax, `9-11,13-15`.

**Design.** The work surface is the tile map: 28px squares with a 4px gap, one row per pattern row. Needed tiles are filled in ink with a mono page number. Unused tiles have a dashed 1px gray outline. A 2px blue tape bar sits between needed neighbors and turns solid ink when its join is ticked. Phone order is Columns and Pages on one line, then Pieces, Plan, the summary with Copy pinned, the map, and the tape list. Mono tabular figures carry numbers. Sans carries labels. Ink on paper, blue for tape and focus, red for errors. Under 40 words at first load.

Past projects such as Held Merge and Copy Gap compared two lists in a ledger, and Chained Scale was one equation line. This project uses a 2D adjacency map, because the key relationship is which tiles touch.

### Build notes

1. Build native controls with these IDs: `solution-columns`, `solution-pages`, `solution-pieces` (textarea), `solution-plan`, `solution-summary`, `solution-error`, `solution-copy`, `solution-map`, `solution-tape`.
   - Parse each piece line by skipping the text before the first digit, then reading comma-separated numbers and ranges (hyphen or en dash).
   - Validate the inputs. Columns must be 1–40. Pages must be 1–999. A page past the total reports the first bad page, as "Page N is past page T." A backward range reports an error. Empty pieces report "Add piece pages."
   - On any error, write it to `solution-error` and leave the last good plan and ticks in place.
2. Compute the grid from row = floor((p−1)/cols) and col = (p−1) mod cols.
   - A right join exists only when col < cols−1 and p+1 is needed. A below join exists when p+cols is needed.
   - Find patches with union-find over those joins.
   - The summary follows this exact format: `Print 9-11,13-15. 6 of 76 pages, 7 joins, 1 patch.` Use singular or plural forms as the counts require. Compact ranges are comma-joined with no spaces.
   - Render map rows that contain needed tiles. Render the tape list as `a → b` row joins first, then `a ↓ b` strip joins, each as a checkbox with ID `solution-join-a-b`.
3. Prefill and plan on load with Columns 4, Pages 76, Pieces `Front 9-11, 13-15`. The summary must read `Print 9-11,13-15. 6 of 76 pages, 7 joins, 1 patch.`
   - Copy writes the print string to the clipboard and shows "Copied".
   - Ctrl+Enter in Pieces runs Plan.
   - Persist inputs and ticks in localStorage. Keep a tick across re-Plans while its join still exists.
   - Hide the map's bars from assistive tech. The checklist carries the meaning.

```json
{"schemaVersion":1,"name":"Tape Map","audience":"Home sewers assembling tiled PDF patterns at home-printer size","problem":"In a large tiled pattern it is slow to choose which pages to print for the chosen pieces and to find which printed tiles join","interaction":"Type grid columns, total pages and one line of pages per piece, press Plan, copy the print range, tick joins while taping","outcome":"A copyable printer page range, a count of pages, joins and separate patches, a map of needed tiles, and an ordered checklist of joins","recovery":"Out-of-range or backward pages show an error naming the first bad page; the last good plan and ticked joins stay until the input is fixed and Plan is pressed again","mechanism":"Joins come from grid row and column, never page order; right joins stop at row ends, below joins use p+columns; union-find counts patches; ticks persist in localStorage and survive re-Plan","difference":"Baseline: print only needed pages and line up marks by hand. Tape Map lists the exact range to print and every join to tape, and flags consecutive pages that wrap rows so they are not taped together","whyNow":"One reviewed brief dated 2026-12-01 describes a 76-page tiled pattern and time lost choosing and aligning pages; it shows one person's report, not measured demand","sourceIds":["reddit-1ctnio0"],"evidenceStatus":"sourced","proof":{"workaround":"Print only pages needed for the chosen version, then line up the marks by hand, or use a print shop","gap":"No step turns a page grid and chosen piece ranges into an ordered print and tape checklist that skips unused tiles","improvement":"The page range for the print dialog and the full join list are produced from typed input instead of read off the layout by hand; joins across a row wrap are excluded and counted as separate patches"},"craft":{"rule":"Kite maker: start from the surprising observation that consecutive page numbers at a row end do not touch. Joins are computed from grid position, so a range that wraps a row produces no join and raises the patch count","design":"Work surface: tile map, 28px tiles, 4px gap, blue 2px tape bars between needed neighbors. Phone: Columns+Pages, Pieces, Plan, summary+Copy pinned, map, tape list. Mono figures, sans labels, ink on paper, red error. Under 40 words. One 120ms tick fill","trial":{"start":"Fresh page; Columns 5, Pages 60","action":"Fill Pieces with Yoke 3-7 and press Plan","result":"Summary reads Print 3-7. 5 of 60 pages, 3 joins, 2 patches. Map shows a break after page 5; list shows 3 → 4, 4 → 5, 6 → 7","mistake":"Replace Pieces with Sleeve 58-61 copied from another size view and press Plan","recovery":"Error reads Page 61 is past page 60. Fix to Sleeve 57-60, press Plan; summary reads Print 57-60. 4 of 60 pages, 3 joins, 1 patch. Earlier ticks for joins that still exist remain checked"}},"alternatives":[{"name":"Tape Map","need":"Decide what to print and in which order to tape tiles before starting","mechanism":"Grid-position joins, patch count, compact print range, persistent tick list","action":"Type columns, page total and piece page lines, then press Plan","result":"Copyable print range, summary of pages, joins and patches, tile map, and an ordered tape checklist","rejection":"Selected: one input pass yields both the print step and the full taping order, and exposes row wraps the hand method misses"},{"name":"Neighbor Lookup","need":"Find which pages surround the loose page in hand","mechanism":"Grid math returns the four neighboring page numbers for one page","action":"Type a single page number","result":"Up, down, left and right page numbers for that page","rejection":"Works one page at a time, saves no printing, and gives no order or record of finished joins"},{"name":"Size Cull","need":"Trace a chosen size on the layout to pick pages","mechanism":"Clickable blank grid marks tiles and prints a map sheet","action":"Click tiles on a blank grid to outline a piece","result":"A printable sheet showing marked tiles","rejection":"Redraws what the pattern already lists as page ranges; tracing on a large grid takes more clicks and invites misclicks"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-columns","value":"4"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Front 9-11, 13-15"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-summary","text":"Print 9-11,13-15. 6 of 76 pages, 7 joins, 1 patch."}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-columns","value":"4"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Back 3-6"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-summary","text":"Print 3-6. 4 of 76 pages, 2 joins, 2 patches."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-columns","value":"4"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Sleeve 75-78"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-error","text":"Page 77 is past page 76."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-pieces","value":"Sleeve 73-76"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-summary","text":"Print 73-76. 4 of 76 pages, 3 joins, 1 patch."}}]}
```

**Guest:** Velvet beetle (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-04
Season: 2026-11-09

1. Precision machinist
   Method: Keep the animation speed stable across frame rates.
   Stance: Speaks for the one who finds it.
   Temperament: Keeps asking which action matters most.
2. Escape room designer [new]
   Method: Use the last pass to remove visual and code clutter.
   Stance: Breaks the frame.
   Temperament: Tests the longest label in the room.
3. Kite maker [new]
   Method: Start from one surprising observation and design toward it. [new]
   Stance: Insists it must be beautiful.
   Temperament: Insists on trying it with keys only.
4. Velvet beetle (creature; invented) [guest]
   Method: Use quiet depth to make the pressed state feel clear.
   Stance: Wants it to last.
   Temperament: Defends a familiar pattern when it helps.

Constraint: A completed action can be tried again.
Task: Latency chart: a chart card for a service dashboard that selects a time range and reveals latency at a chosen point.
```

Provider: claude. Model: claude-opus-5-5.
