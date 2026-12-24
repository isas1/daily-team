# 2026-12-24: Held Match

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-24: Exhibit light technician · Control room operator · Wayfinding designer · Screen reader user" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Near-duplicate and same-name rows must be reviewed before merging, and the known route needs a macro or Power Query plus manual review

**Improvement:** No macro or query to build or maintain; ID-name conflicts appear as worded queue rows instead of silent first matches; the merged file cannot be downloaded while any held row is undecided

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Use realistic short sample content.

**Season:** 2026-11-09

**Decision:** Paste your master list and new rows, press Compare, decide each held match, then download the merged list.

<img src="cover.png" alt="Designed cover for Held Match" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Review possible duplicates before merging two lists — https://www.reddit.com/r/excel/comments/1xxlhji/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-24/) · [artifact-1.html](artifact-1.html), led by Exhibit light technician. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Exhibit light technician:** Running the sample. Master has 1042 Maria Lopez, 2210 John Park, 3301 Ana Silva. Import has 1187 Maria Lopez, 2210 Jon Park, 4410 Lee Chen. Compare. Lee Chen is New. The other two go to Ask.

**2 · Control room operator:** Jon Park has the same ID as John Park. That's a typo. Merge it and move on. Holding it is noise.

**1 · Exhibit light technician:** Breaking your frame: a reused ID looks exactly like a typo. The tool can't know which one it is. One click to say Keep master name isn't noise.

**Screen reader user (guest):** And Maria Lopez, 1187. What happens to her if nobody touches the select?

**3 · Wayfinding designer:** Built it rough. Undecided rows show "Decide". Download stays disabled and the result reads "Ask 2 open". Nothing is written until the count hits zero.

**2 · Control room operator:** Here's the mistake I'd make. I see two Maria Lopez rows, pick Merge, download, and 1187 is gone. She's a different customer.

**Screen reader user (guest):** Then Merge has to say which ID survives. Not "Merge". "Merge: keep 1042." I want to hear the loss before I choose it.

**2 · Control room operator:** Fine. With that label I'd catch it. And the master text stays saved in localStorage, so next month's import compares against this month's result. That's what makes it last.

**1 · Exhibit light technician:** Checked amber Ask on paper and on dark. The reason words carry the state in both, so the color is only a second cue.

### Decision

Paste your master list and new rows, press Compare, decide each held match, then download the merged list.

Concept: Held Match

- **Exhibit light technician:** the three-row sample as the starting state, the light and dark check of amber Ask, and the challenge that a matching ID can still hide a different person.
- **Control room operator:** XLOOKUP's silent first hit as the baseline to beat, the Merge mistake from the clash, and master persistence in localStorage for recurring imports.
- **Wayfinding designer:** the rough pairing ledger with solid and broken 2px joins and the reason word in the gap. There is no motion, so the joins read the same with motion turned off.
- **Screen reader user (guest):** `craft.rule`. Every row ends in a spoken state, Download is blocked until no Ask rows are open, and Merge options name the surviving ID.

**Rule (Screen reader user):** each import row must reach a state that one phrase can name. If ID and name agree, the row is Same. If neither key is in the master, the row is New. If the keys disagree, or there is only a name match or a near-name match, the row is Ask with a worded reason. Ask is an open state, so Download stays disabled while the open count is above 0. Without the rule, rows would auto-merge on ID and nothing would block the output. The surprising result is that 2210 Jon Park is held even though its ID matches. The user can explain this as a possible typo or a reused ID, and resolves it with one select.

### Build notes

1. Parse each line of `solution-master` and `solution-import` as `ID,Name`. Normalize names: lowercase, strip punctuation, collapse spaces, trim. Any line without both fields stops the compare and writes `Line N needs an ID and a name: <line>` to `solution-error`. Classify each import row in this order:
   - Same: ID in master, normalized name equal.
   - Ask "same ID, new name": ID in master, name differs. Options: Keep master name, Use import name.
   - Ask "same name, new ID": ID not in master, name equals a master name. Options: Keep both, Merge: keep <masterID>.
   - Ask "near name, new ID": ID not in master, edit distance of 2 or less to a master name. Same options as the previous case.
   - New: everything else.
2. Render `solution-result`:
   - While A > 0: `Same S, New N, Ask A open`.
   - When A = 0: `Same S, New N, Ask 0. R rows ready.`
   - A is the count of undecided Ask rows. R = master rows + New rows + Keep both rows.

   Render the Ask rows as ledger rows in import order. Each row has the master side, a broken join with the reason word, the import side, and a native select `solution-decide-K`. The select options are `""` (Decide), `keep`, and either `merge` or `import`. Every change to a select recomputes A and R. A successful compare clears `solution-error`.
3. Enable `solution-download` (Download CSV) only when A = 0. It writes `master-merged.csv` with an `ID,Name` header, master rows first, then New and kept rows. It also saves the merged text to localStorage as the next master. Prefill the sample from the Clash. Use mono for IDs and names, sans for labels, ink on paper, amber Ask with the reason word, red error and blue 2px focus. Use no motion. On a phone, pin the result and Download after Compare.

```json
{"schemaVersion":1,"name":"Held Match","audience":"A spreadsheet beginner who merges recurring imports of hundreds of rows into one master list","problem":"Near-duplicate and same-name rows must be reviewed before merging, and the known route needs a macro or Power Query plus manual review","interaction":"Paste master and import rows as ID,Name, press Compare, choose a decision for each held row, press Download CSV","outcome":"Counts for Same, New and open Ask rows, a worded review queue, and a merged CSV available only once every held row is decided","recovery":"A line missing ID or name stops the compare with the line number and text; fixing the line and pressing Compare again restores counts; a wrong decision can be changed before download","mechanism":"Rows are paired by ID and normalized name; agreement gives Same, absence gives New, any disagreement or near name gives Ask with a reason; open Ask rows block Download; Merge options name the surviving ID; merged master persists in localStorage","difference":"The usual XLOOKUP or Power Query merge matches one key and returns the first hit silently; Held Match needs no macro or query setup, queues every ID-name disagreement with a reason, and blocks the output until each one is decided","whyNow":"The reviewed brief from 2026-11-19 documents the workaround and the gap; the 2026-12-24 live feeds hold no concrete problem with a workaround; this shows no demand size","sourceIds":["reddit-1xxlhji"],"evidenceStatus":"sourced","proof":{"workaround":"Maintain a workbook macro or set up Power Query, then review potential matches before writing them to the master list","gap":"A reusable offline review step with pasted rows, a queue for near matches and a downloadable merged result, keeping IDs and same-name records distinct until the user decides","improvement":"No macro or query to build or maintain; ID-name conflicts appear as worded queue rows instead of silent first matches; the merged file cannot be downloaded while any held row is undecided"},"craft":{"rule":"Screen reader user: each row must reach a state one phrase can name. Same and New are final; any ID-name disagreement or near name is Ask with a reason. Ask is open, so Download stays disabled while the open count is above 0, and Merge options name the surviving ID.","design":"Work surface: pairing ledger, master left, import right, solid 2px join for Same, broken join with reason word for Ask. Phone: Master, Import, Compare, result+Download pinned, queue. Mono IDs, sans labels, ink on paper, amber Ask, red error, blue focus. Under 40 words. No motion","trial":{"start":"Fresh page. Master: 1042,Maria Lopez / 2210,John Park / 3301,Ana Silva. Import: 1187,Maria Lopez / 2210,Jon Park / 4410,Lee Chen","action":"Press Compare","result":"Result reads Same 0, New 1, Ask 2 open. Queue: 1187 Maria Lopez, same name, new ID; 2210 Jon Park, same ID, new name. Download disabled","mistake":"User sets the Maria Lopez row to Merge: keep 1042, believing it a duplicate, which would drop customer 1187","recovery":"Before download, change that select to Keep both and set Jon Park to Keep master name; result reads Same 0, New 1, Ask 0. 5 rows ready. and Download enables"}},"alternatives":[{"name":"Held Match","need":"Merge new rows into a master list without silently joining different people or splitting the same one","mechanism":"Two-key pairing with named states; disagreements queued with reasons; download gated on zero open Ask rows","action":"Paste master and import rows, press Compare, decide each held row","result":"Same, New and Ask counts, a worded review queue, then a merged CSV download","rejection":"Selected: it completes the full task offline and replaces the silent first-hit lookup with a decided queue"},{"name":"Key Column","need":"Make Excel lookups stop failing on spacing, case and punctuation","mechanism":"Normalizes each pasted name into a key string for a helper column","action":"Paste a column of names, press Make keys, copy the key column back into Excel","result":"A pasteable column of normalized keys","rejection":"Rejected: the user still builds lookups and reviews by hand, and same-name records with different IDs still merge silently"},{"name":"Dupe Marks","need":"Find likely duplicates inside one existing list","mechanism":"Groups rows within one list by normalized name and edit distance","action":"Paste one list, press Mark","result":"Duplicate groups highlighted within the single list","rejection":"Rejected: it does not compare against a master or produce a merged result for recurring imports"}],"cases":[{"phase":"primary","steps":[{"action":"click","target":"solution-compare"}],"expect":{"target":"solution-result","text":"Same 0, New 1, Ask 2 open"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-import","value":"1042,Maria Lopez\n3301,Ana  Silva.\n5120,Ravi Shah"},{"action":"click","target":"solution-compare"}],"expect":{"target":"solution-result","text":"Same 2, New 1, Ask 0. 4 rows ready."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-import","value":"Maria Lopez\n4410,Lee Chen"},{"action":"click","target":"solution-compare"}],"expect":{"target":"solution-error","text":"Line 1 needs an ID and a name: Maria Lopez"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-import","value":"1187,Maria Lopez\n4410,Lee Chen"},{"action":"click","target":"solution-compare"},{"action":"select","target":"solution-decide-1","value":"keep"}],"expect":{"target":"solution-result","text":"Same 0, New 1, Ask 0. 5 rows ready."}}]}
```

**Guest:** Screen reader user (archetype; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-24
Season: 2026-11-09

1. Exhibit light technician
   Method: Compare light and dark with the same content.
   Stance: Breaks the frame.
   Temperament: Asks for the simplest case before the general one.
2. Control room operator
   Method: Find one familiar pattern and improve its weakest state.
   Stance: Wants it to last.
   Temperament: Changes their mind after a useful demonstration.
3. Wayfinding designer
   Method: Check the control with motion turned off.
   Stance: Insists it must be beautiful.
   Temperament: Builds a rough version rather than discuss it.
4. Screen reader user (archetype; invented) [guest]
   Method: Name each state and result without relying on its shape.
   Stance: Speaks for the one who finds it.
   Temperament: Tracks the unresolved point until someone answers.

Constraint: Use realistic short sample content.
Task: Password reveal: a password field for a signup prototype that switches between hidden and visible text without losing input.
```

Provider: claude. Model: claude-opus-5-5.
