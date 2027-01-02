# 2027-01-02: Tile Cut

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2027-01-02: Foley artist · Puppet maker · Wayfinding designer · Paper fox" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A multi-piece tiled pattern spans many pages; choosing which pages to print for the chosen pieces and finding which tiles adjoin both cost time and paper

**Improvement:** For an 8-column grid, typing 3-12 in a print dialog prints 10 pages; Tile Cut outputs 3-4,11-12 (4 pages) and lists 4 joins, removing 6 unused sheets and the manual neighbor lookup

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Keyboard focus follows the visible reading order.

**Season:** 2026-11-09

**Decision:** Type your pattern's page grid and piece ranges, press Plan, and get the pages to print and the edges to tape.

<img src="cover.png" alt="Designed cover for Tile Cut" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (13 items)
- smashing: fetched (16 items)
- hacker-news: fetched (20 items)
- Problem source: Plan a print run for a tiled sewing pattern — https://www.reddit.com/r/sewing/comments/1ctnio0/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2027-01-02/) · [artifact-1.html](artifact-1.html), led by Foley artist. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

1. **Foley artist:** I'm trying it. Columns 8, Pages 76, `Bodice: 3-12`. Result: Print 3-4,11-12. 4 of 76 pages. 4 joins. Where does the motion stop? It shouldn't start. The number appears and stays.

2. **Puppet maker:** Four pages instead of ten. That's the whole point. Drop the tape checklist.

3. **Paper fox:** No. Four loose pages still have to go together. Which edge goes to which? The joins are the second action, and they stay.

4. **Wayfinding designer:** The print string is right, and it's short enough to paste. That works. Now the mistake. Someone types 7 columns when the PDF has 8. Every page after the first row shifts by one. The tool prints a plausible wrong list and nothing turns red.

5. **Puppet maker:** Then the map has to prove the grid. Label the first page number at the start of every row. If row 2 on the map starts at 8 and the PDF's map shows 9, the person sees the error before printing.

6. **Foley artist:** And a page past the total has to fail out loud. `Bodice: 3-80` with 76 pages is a red line that names the piece. No silent clamp.

7. **Paper fox:** Two pieces that share a page print it once. Say so in the count.

8. **Wayfinding designer:** The count already does that. Pages are a set. Tab order goes Columns, Pages, Pieces, Plan, Copy, then the tape boxes, the same order as the screen. The map is drawn only and takes no focus.

### Decision

Type your pattern's page grid and piece ranges, press Plan, and get the pages to print and the edges to tape.

Concept: Tile Cut

- **Foley artist:** found the weakest state of the print range box, where a linear range such as `3-12` prints the wrong pages. Set the fixed result with no motion.
- **Puppet maker:** the rectangle rule. Each range becomes its corner pages on the grid, and the pieces join as a set. Added row-start labels on the map so a wrong column count shows up.
- **Wayfinding designer:** the tile map as the work surface. Result above the map. Light and dark checked with the same 76-page sample. Focus order matches reading order.
- **Paper fox:** kept the tape checklist as the second action, with one native checkbox per join. Shared pages print once.

### Build notes

1. Build one offline HTML page with these controls in this DOM order: `solution-columns` (number), `solution-pages` (number), `solution-pieces` (textarea, one `Name: a-b` per line), `solution-plan` (button), `solution-result` (output), `solution-copy` (button), `solution-error` (live region), `solution-checklist` (list of checkboxes), `solution-map` (aria-hidden grid). On Plan, map each page p to row `ceil(p/cols)` and column `((p-1) mod cols)+1`. Each range takes the min and max row and column of its two corners. The union of all ranges is sorted and compressed into ranges for the print string. Any page below 1 or above Pages writes `<Name>: page <n> is past <Pages> pages.` to `solution-error` and clears the result.
2. Joins are printed pairs (p, p+1) in the same row, then (p, p+cols), listed row by row as `p to q`, each with a checkbox. The result reads `Print <ranges>. <n> of <Pages> pages. <j> joins.` Copy puts only the print string on the clipboard. Inputs and checkbox states persist in localStorage, keyed by the print string.
3. The map is a CSS grid of 28px cells. Printed cells have an ink fill and a mono page number. Skipped cells have a 1px gray outline. Each join is a 2px blue tick on the shared edge, solid once its box is checked. Each row starts with a mono first-page label. First case: fresh page, fill `solution-columns` with 8, `solution-pages` with 76, `solution-pieces` with `Bodice: 3-12`, click `solution-plan`. `solution-result` shows `Print 3-4,11-12. 4 of 76 pages. 4 joins.` No motion. Check in light and dark.

```json
{"schemaVersion":1,"name":"Tile Cut","audience":"Home sewers printing a tiled PDF pattern on letter or A4 sheets","problem":"A multi-piece tiled pattern spans many pages; choosing which pages to print for the chosen pieces and finding which tiles adjoin both cost time and paper","interaction":"Type grid columns and total pages, paste one piece per line as Name: first-last corner page, press Plan, press Copy, tick tape joins","outcome":"A print-dialog page string for only the needed tiles, a count of pages used out of the total, and an ordered checklist of edges to tape","recovery":"A page outside 1 to the total names the piece in a red error and clears the result; row-start labels on the map expose a wrong column count","mechanism":"Each range is read as a rectangle between its two corner pages on the grid; pieces union into a set, compress into ranges, and adjacent printed pairs become right and down joins; state and ticks persist in localStorage","difference":"Usual approach: read the page map, type ranges into the print dialog, line up marks by hand. Typing 3-12 there prints 10 pages; Tile Cut prints the 4 the rectangle covers and lists the 4 joins","whyNow":"Reviewed written brief dated 2026-12-01 describes 76 taped pages and the time spent selecting and matching tiles; it is one report, not measured demand","sourceIds":["reddit-1ctnio0"],"evidenceStatus":"sourced","proof":{"workaround":"Print only the pages needed for the chosen version, then line up the marks by hand, or have a print shop help","gap":"Turn a pasted page grid and chosen piece ranges into an ordered print and tape checklist that skips unused tiles","improvement":"For an 8-column grid, typing 3-12 in a print dialog prints 10 pages; Tile Cut outputs 3-4,11-12 (4 pages) and lists 4 joins, removing 6 unused sheets and the manual neighbor lookup"},"craft":{"rule":"Puppet maker, cut until only the core is left: a range stops being a linear run and becomes the rectangle between its corners, so the page set shrinks to covered tiles and shared pages count once","design":"Work surface: tile map grid, ink filled printed cells, gray outlined skipped, 2px blue join ticks, row-start labels. Phone: Columns, Pages, Pieces, Plan, pinned result+Copy, error, checklist, map. Mono numbers, sans labels, red error. About 33 words. No motion","trial":{"start":"Fresh page, Columns 8, Pages 76, Pieces empty","action":"Fill Pieces with Bodice: 3-12 and press Plan","result":"Print 3-4,11-12. 4 of 76 pages. 4 joins. Checklist lists 3 to 4, 3 to 11, 4 to 12, 11 to 12; map fills four cells","mistake":"Pieces changed to Bodice: 3-80 with 76 pages, a corner past the last page","recovery":"Red error names Bodice and page 80; editing the range to a page within 76 and pressing Plan clears the error and restores a print string"}},"alternatives":[{"name":"Tile Cut","need":"Print only the tiles chosen pieces cover and know which edges to tape","mechanism":"Corner pages define rectangles on the grid; union, compress to ranges, derive right and down joins","action":"Type columns, pages and piece ranges, press Plan","result":"Print string, page count and tape checklist over a tile map","rejection":"Selected: it covers both costs in the brief, and the rectangle rule changes the printed page set"},{"name":"Edge Finder","need":"While taping, find the neighbors of a loose printed page","mechanism":"Given columns, one page number returns its up, down, left and right neighbors","action":"Type a page number during taping","result":"Four neighbor numbers around the typed page","rejection":"Rejected: it helps only after printing and leaves page selection and wasted sheets unsolved"},{"name":"Shop or Home","need":"Decide between home tiling and a print-shop large sheet","mechanism":"Compare tile count against a sheet-size threshold and list the pieces for a copyshop file","action":"Choose pieces and a sheet size","result":"A recommendation of home pages or one large sheet","rejection":"Rejected: needs prices and sizes the saved brief does not supply, so any threshold would be invented"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-columns","value":"8"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Bodice: 3-12"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Print 3-4,11-12. 4 of 76 pages. 4 joins."}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-columns","value":"8"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Sleeve: 1-2\nCuff: 2-10"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Print 1-2,10. 3 of 76 pages. 2 joins."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-columns","value":"8"},{"action":"fill","target":"solution-pages","value":"76"},{"action":"fill","target":"solution-pieces","value":"Bodice: 3-80"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-error","text":"Bodice: page 80 is past 76 pages."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-pieces","value":"Bodice: 3-20"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Print 3-4,11-12,19-20. 6 of 76 pages. 7 joins."}}]}
```

**Guest:** Paper fox (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2027-01-02
Season: 2026-11-09

1. Foley artist
   Method: Find one familiar pattern and improve its weakest state.
   Stance: Pushes toward the strange.
   Temperament: Asks for the exact moment the motion should stop.
2. Puppet maker
   Method: Check the control with motion turned off.
   Stance: Cuts until only the core is left.
   Temperament: Defends a familiar pattern when it helps.
3. Wayfinding designer
   Method: Compare light and dark with the same content.
   Stance: Defends the material.
   Temperament: Names what improved before asking for more.
4. Paper fox (creature; invented) [guest]
   Method: Fold away detail while keeping the main action visible.
   Stance: Guards the feeling it leaves behind.
   Temperament: Keeps asking which action matters most.

Constraint: Keyboard focus follows the visible reading order.
Task: Log viewer: a panel for a developer tool that filters sample events by severity and opens the chosen event details.
```

Provider: claude. Model: claude-opus-5-5.
