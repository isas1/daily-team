# 2026-12-07: Link Ladder

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-07: Weather forecaster · Hydrologist · Silversmith · Hypatia" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** After renaming about 100 notes with automatic link updates on, some links stay unresolved, and the only known fixes are undoing renames, restoring a backup or find-and-replace one link at a time

**Improvement:** One Match lists every pasted link with its result; ambiguous links are marked check with a note count, where find-and-replace would need one search per link and a manual choice

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** No information relies only on color.

**Season:** 2026-11-09

**Decision:** Paste your broken links and your note list; each link gets one safe fix or stays flagged.

<img src="cover.png" alt="Designed cover for Link Ladder" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (14 items)
- smashing: fetched (12 items)
- hacker-news: fetched (20 items)
- Problem source: Review broken links after a note rename — https://www.reddit.com/r/ObsidianMD/comments/1t4kb2v/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-07/) · [artifact-1.html](artifact-1.html), led by Weather forecaster. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Weather forecaster:** Goal again. A person renamed about 100 notes. Some links still don't resolve. They want fixes they can trust, and nothing guessed.

**2 · Hydrologist:** Replay needs the old file list. The report says the fallback was restoring a backup. Someone without a backup has no before-list. Patcher means 100 pastes. Neither one finishes the job.

**3 · Silversmith:** Rough ladder, running. Links: `[[weekly review]]`, `[[Budget]]`, `[[Meeting Notes]]`, `[[Roadmap]]`. Notes include `Areas/Weekly Review.md` and `Areas/weekly-review-template.md`. `weekly review` stops at the case step, one match, fix.

**3 · Silversmith:** Now I remove the stop and let it fall through to the within step. `weekly review` hits two notes and becomes ambiguous. Same input, worse answer. Stopping early is what keeps it safe.

**4 · Hypatia:** So the stop is the rule. `Meeting Notes` matches exactly in two folders, so it is held even though the name is perfect. The row has to say "2 notes", or nobody will believe it.

**2 · Hydrologist:** I gave a tester a goal and no instructions. She pasted her note paths into the Links box. `Projects/Budget 2025.md` with no brackets. What happens to that.

**3 · Silversmith:** My rough version treated it as a link named "Budget 2025" and proposed a fix to itself.

**2 · Hydrologist:** Then it's wrong without saying so. Reject any Links line with no `[[...]]` and name the line number.

**1 · Weather forecaster:** And keep what she typed. The error clears when she fixes the box and presses Match. Nothing she pasted is lost.

**4 · Hypatia:** Agreed. Ladder wins.

### Decision

Paste your broken links and your note list; each link gets one safe fix or stays flagged.

Concept: Link Ladder

The source is reviewed brief reddit-1t4kb2v. A user renamed about 100 notes in Obsidian and still had unresolved links, even with automatic updates turned on. Each unresolved link climbs four rungs: exact, case, fold, within. It stops at the first rung with any match. One match gives a fix. Two or more give check. None gives none. Copy fixes writes only the fix rows as `[[old]] -> [[new]]` lines. Headings and aliases are kept.

- Hypatia: the stopping ladder. A rung column shows the step that matched for every row.
- Silversmith: the within rung, plus the one-change trial that showed why the ladder has to stop.
- Hydrologist: the no-brackets error, which names the line and keeps the input.
- Weather forecaster: parsed state kept apart from the rendered ledger. Copy reads the state, not the DOM. The summary restates the goal in counts.

Past comparison: Held Merge and Copy Gap compared two lists and produced one ledger. Link Ladder adds an ordered axis. Each row shows how far it had to climb, and the stop on that axis decides the result.

### Build notes

1. Controls: `solution-links` (textarea, one `[[link]]` per line, headings and aliases allowed), `solution-notes` (textarea, one path per line), `solution-match` (button), `solution-summary`, `solution-error`, `solution-ledger`, `solution-copy` (button). Parsing: strip folders and `.md` from notes. From links, strip the folder, `#heading` and `|alias`, and keep the suffix for output. Fold means lowercase with every non-alphanumeric character removed. Within means the folded note name contains the folded link.
2. Ladder: for each link, test rungs in order and stop at the first rung with one or more matches. Render the ledger as rows of link, rung word, and result word (`fix`, `check · N notes`, `none`). The summary reads `F fix · C check · N none`. A Links line with no `[[...]]` sets `solution-error` to a line-numbered message and leaves both textareas untouched. Pressing Match again clears the error.
3. First case to pass: fill `solution-links` with `[[weekly review]]`, `[[Budget]]`, `[[Meeting Notes]]`, `[[Roadmap]]`. Fill `solution-notes` with `Projects/Budget 2025.md`, `Areas/Weekly Review.md`, `Daily/Meeting Notes.md`, `Archive/Meeting Notes.md`, `Areas/weekly-review-template.md`. Click `solution-match`. `solution-summary` shows `2 fix · 1 check · 1 none`. Status uses words as well as color: blue fix, amber check, gray none, red error.

```json
{"schemaVersion":1,"name":"Link Ladder","audience":"Obsidian users who renamed many notes and still see unresolved links","problem":"After renaming about 100 notes with automatic link updates on, some links stay unresolved, and the only known fixes are undoing renames, restoring a backup or find-and-replace one link at a time","interaction":"Paste unresolved links and the current note list, press Match, review rows, press Copy fixes","outcome":"Every link is listed as fix with its one target, check with a note count, or none; Copy fixes gives old -> new lines for the safe ones only","recovery":"A Links line without [[...]] shows a line-numbered error, keeps both inputs, and clears on the next Match after correction","mechanism":"Four-rung ladder (exact, case, fold, within) that stops at the first rung with any match; one match proposes, two or more hold as check, none reports none; the rung is shown per row","difference":"Find-and-replace needs one search per link and a manual target choice, and cannot tell which of two same-named notes is meant; the ladder lists all links in one pass and never replaces an ambiguous one","whyNow":"One reviewed Reddit brief dated 2026-12-01 describes the failure and workaround; this is a single report, not measured demand","sourceIds":["reddit-1t4kb2v"],"evidenceStatus":"sourced","proof":{"workaround":"Undo the renames, restore a backup, or find and replace old links","gap":"No step compares the unresolved links with the current note inventory and separates unambiguous replacements from ambiguous ones","improvement":"One Match lists every pasted link with its result; ambiguous links are marked check with a note count, where find-and-replace would need one search per link and a manual choice"},"craft":{"rule":"Hypatia: show the working and cut to the core. The match stops at the first rung with any hit and shows that rung, so a looser rung cannot turn a clean case match into an ambiguous within match","design":"Work surface: ledger, four rung columns left to right; each row stops at its rung, result in words. Phone: Links, Notes, Match, summary+Copy pinned, ledger. Mono links, sans labels, ink on paper, blue fix, amber check, gray none, red error. Under 30 words. No motion","trial":{"start":"Fresh page. Notes: Budget 2025, Weekly Review, two Meeting Notes in different folders, weekly-review-template","action":"Links [[weekly review]], [[Budget]], [[Meeting Notes]], [[Roadmap]]; press Match","result":"weekly review fixed at case, Budget fixed at within, Meeting Notes check with 2 notes at exact, Roadmap none; summary 2 fix, 1 check, 1 none","mistake":"Pasting note paths with no [[ ]] into the Links box","recovery":"Line-numbered error appears and inputs stay; replace the line with a bracketed link, press Match, and the summary and ledger return"}},"alternatives":[{"name":"Link Ladder","need":"Repair unresolved links using only the current note list","mechanism":"Ordered match rungs that stop at the first hit, with ambiguous results held","action":"Paste unresolved links and the note list, press Match","result":"Per-link fix, check with count, or none, plus copyable old -> new lines","rejection":"Selected: works without a backup and never auto-picks between two notes"},{"name":"Rename Replay","need":"See the full rename map from before and after listings","mechanism":"Diff two file inventories to infer which old name became which new name","action":"Paste the pre-rename and post-rename file lists, press Diff","result":"A table of inferred renames with unmatched files on each side","rejection":"Needs a pre-rename list the user may not have, and maps files, not the broken links"},{"name":"Note Patcher","need":"Fix links inside one note's text","mechanism":"Rewrite [[links]] inline against the note list and output the corrected markdown","action":"Paste one note's markdown and the note list, press Patch","result":"The same note text with links rewritten, ready to paste back","rejection":"About 100 renamed notes means many pastes, and inline edits hide which links were guesses"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-links","value":"[[weekly review]]\n[[Budget]]\n[[Meeting Notes]]\n[[Roadmap]]"},{"action":"fill","target":"solution-notes","value":"Projects/Budget 2025.md\nAreas/Weekly Review.md\nDaily/Meeting Notes.md\nArchive/Meeting Notes.md\nAreas/weekly-review-template.md"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"2 fix · 1 check · 1 none"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-links","value":"[[Budget]]"},{"action":"fill","target":"solution-notes","value":"Projects/Budget 2025.md\nProjects/Budget 2026.md"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"0 fix · 1 check · 0 none"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-links","value":"Projects/Budget 2025.md"},{"action":"fill","target":"solution-notes","value":"Projects/Budget 2025.md"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-error","text":"Line 1 has no [[link]]. Paste links like [[Old name]]."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-links","value":"[[budget 2025]]"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"1 fix · 0 check · 0 none"}}]}
```

**Guest:** Hypatia (historical; died 415). The method is drawn from public-domain history, myth, or literature, or invented. The guest never speaks as the figure, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-07
Season: 2026-11-09

1. Weather forecaster [new]
   Method: Separate the sample state from the rendered view.
   Stance: Guards the feeling it leaves behind.
   Temperament: Restates the goal whenever the talk drifts.
2. Hydrologist [new]
   Method: Give a tester a goal instead of an instruction and watch the route they take. [new]
   Stance: Defends the material.
   Temperament: Tracks the unresolved point until someone answers.
3. Silversmith
   Method: Change one input at a time and write down everything that moved. [new]
   Stance: Pushes toward the strange.
   Temperament: Builds a rough version rather than discuss it.
4. Hypatia (historical; died 415) [guest] [new]
   Method: Show the working so others can check each step.
   Stance: Cuts until only the core is left.
   Temperament: Asks for the simplest case before the general one.

Constraint: No information relies only on color.
Task: Split action: a split button for a publishing tool that offers save, schedule and draft choices with clear state feedback.
```

Provider: claude. Model: claude-opus-5-5.
