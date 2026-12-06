# 2026-12-06: Claim Thread

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-06: Captioning editor · Cognitive psychologist · Paper engineer · Thread lizard" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Run result:** browser mistake failed: solution-error did not show the expected visible result after the saved steps

**Constraint:** Use one accent only for state or action.

**Season:** 2026-11-09

**Decision:** Paste your broken note links and your current note names.

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (12 items)
- hacker-news: fetched (20 items)
- Problem source: Review broken links after a note rename — https://www.reddit.com/r/ObsidianMD/comments/1t4kb2v/

[Saved planning input](planning-input.json)

## Asset

artifact-1.html: no asset. browser mistake failed: solution-error did not show the expected visible result after the saved steps

## The session

### Pitch

### Clash

**3 · Paper engineer:** "Quietest first. Thread lizard, before you press Match: Budget and Budget Q3 on the left, only 2026 Budget Q3 on the right. What happens?"

**4 · Thread lizard:** "Both threads land on 2026 Budget Q3. Two fixes. Done."

**3 · Paper engineer:** "Pressed it. Fix 1, Held 3, Unmatched 0. Budget and Budget Q3 both hold, because they claim the same note. You predicted two fixes, so a plain match would have sent Budget there too."

**4 · Thread lizard:** "Then I was wrong, and the screen showed me why. The two threads meet at one amber note. Keep that convergence drawn. Keep the picks after a reload, too. Nobody does a hundred of these in one sitting."

**2 · Cognitive psychologist:** "Mistake. I copied names straight from Obsidian's unresolved list and got `[[Budget|money]]` and `[[Budget#Q3]]`. Brackets, alias, heading. A literal match finds nothing. Second hesitation: I pressed Match with Notes still empty."

**1 · Captioning editor:** "So strip the brackets, the alias after the bar and the heading after the hash before matching, and show the bare name. Empty Notes gets one line that names the field. Someone on their worst day does not read a paragraph."

**2 · Cognitive psychologist:** "And it has to look calm. One-pixel ink threads, mono names. One color, and only where a person must decide."

**1 · Captioning editor:** "Rename Replay needs a log this user never kept. Link Census finds a list they already have. Claim Thread starts from what they have and ends with pairs they can apply."

### Decision

Paste your broken note links and your current note names. The page proposes safe new names to copy.

Concept: Claim Thread

Claim Thread wins. The usual approach is to look up each broken name by hand, or to accept any fuzzy match. Claim Thread proposes a name only when exactly one note fits. Plain fuzzy matching would repoint Budget to 2026 Budget Q3 in the sample. The one-to-one claim rule prevents that.

Matching rules:

1. **Key:** lowercase the name. Drop the folder path and `.md`. Turn `-`, `_` and `.` into spaces. Collapse runs of spaces.
2. **Tier A:** the link's key equals a note's key.
3. **Tier B:** every word in the link's key appears in the note's key.
4. **Candidates:** a link takes its candidates from the first tier that has any.
5. **Claim rule:** if two or more links propose the same note, all of those links are held.
6. **Picks:** picking a candidate on a held row claims that note. A link whose only candidate was that note becomes unmatched, with the reason "taken".

Comparison with past projects:

- Held Merge (2026-11-25) used amber held pairs.
- Copy Gap (2026-11-28) used normalized title keys.

Claim Thread differs in three ways:

- **Form:** a two-list claim map with converging threads, where Held Merge used a merge ledger.
- **Rule:** the one-to-one claim rule is new.
- **Output:** link repair pairs, where Held Merge produced a merged CSV.

Contributions:

- **Captioning editor:** the claim rule. Removing the rule shows the Budget mistake.
- **Cognitive psychologist:** stripping of brackets, aliases and headings, the one-line empty-field error, and the 1px thread styling.
- **Paper engineer:** the predict-first sample, and keyboard-operable candidate buttons so the person who finds a held row can settle it.
- **Thread lizard:** the visible thread from each old name to its note, converging lines for claim conflicts, and localStorage persistence of inputs and picks.

### Build notes

1. **Page and matching.** Build one offline HTML page with these IDs:

   | ID | Element |
   |---|---|
   | `solution-links` | textarea |
   | `solution-notes` | textarea |
   | `solution-match` | button |
   | `solution-summary` | output, formatted exactly `Fix N, Held N, Unmatched N` |
   | `solution-error` | error line |
   | `solution-ledger` | list of rows |
   | `solution-copy` | button |

   Implement:
   - the key function, Tier A and Tier B
   - the claim rule
   - stripping of `[[`, `]]`, `|alias` and `#heading`
   - deduplication of links by key
2. **Rendering and copy.**
   - On wide screens, render the two columns with an SVG thread layer. On phones, render ledger rows instead.
   - Give each held row candidate buttons. A pick re-runs the claims.
   - `solution-copy` copies only fix rows, one `old → new` per line.
   - Persist inputs and picks in localStorage.
   - Match with Notes empty fills `solution-error`. A valid Match clears it.
3. **Check.** Verify against the first case.
   - Fill `solution-links` with `Weekly Review`, `Budget`, `Budget Q3` and `reading_list`, one per line.
   - Fill `solution-notes` with `2026 Weekly Review`, `2026 Budget Q3`, `Reading List` and `Weekly Review Template`, one per line.
   - Click `solution-match`.
   - `solution-summary` must read `Fix 1, Held 3, Unmatched 0`.

```json
{"schemaVersion":1,"name":"Claim Thread","audience":"Obsidian users who renamed many notes and now have unresolved links","problem":"After renaming about 100 notes, unresolved links remain despite automatic link updates, and the only workarounds are undoing, restoring a backup, or hand find-and-replace","interaction":"Paste unresolved link names and current note names, press Match, pick a candidate on held rows, press Copy fixes","outcome":"A summary line and ledger of fix, held and unmatched rows; Copy fixes puts only unambiguous old → new pairs on the clipboard","recovery":"Brackets, aliases and headings are stripped before matching; empty Notes shows a one-line error that clears on the next valid Match; picks and inputs persist in localStorage","mechanism":"Names are keyed (lowercase, no path or .md, -_. as spaces); Tier A is equal keys, Tier B is all link words inside the note key; first tier with candidates wins; a note claimed by two links holds both until a person picks","difference":"The usual approach is hand lookup per link or accepting any fuzzy match. Claim Thread proposes only unique matches and holds shared targets, so Budget is not repointed to 2026 Budget Q3 alongside Budget Q3","whyNow":"One reviewed Reddit brief from 2026-12-01 reports the problem after a 100-note rename; it does not show how common it is","sourceIds":["reddit-1t4kb2v"],"evidenceStatus":"sourced","proof":{"workaround":"Undo the renames, restore a backup, or find and replace old links by hand","gap":"No step compares pasted unresolved links with the current note inventory and proposes only unambiguous replacements while leaving ambiguous links for review","improvement":"In the sample, plain word matching proposes 3 fixes including the wrong Budget to 2026 Budget Q3; Claim Thread proposes 1 and holds 3, so that wrong replacement never reaches the copied pairs"},"craft":{"rule":"Captioning editor's extra rule: one link per note. Two links proposing one note both move from fix to held and leave Copy; a pick makes rivals with no other candidate unmatched (taken). Without it, Budget and Budget Q3 both map to 2026 Budget Q3.","design":"Work surface: old links left, current notes right, 1px ink threads between; a note claimed twice gets amber threads. Phone: Links, Notes, Match, summary+Copy pinned, then old→new rows. Mono names, sans labels, ink on paper, amber for held and error only. Sparse. No motion","trial":{"start":"Fresh page. Links: Weekly Review, Budget, Budget Q3, reading_list. Notes: 2026 Weekly Review, 2026 Budget Q3, Reading List, Weekly Review Template","action":"Press Match. On the Budget Q3 row press 2026 Budget Q3. Press Copy fixes","result":"First Fix 1, Held 3, Unmatched 0, two threads meeting at 2026 Budget Q3. After the pick: Fix 2, Held 1, Unmatched 1; Budget reads taken. Copy gives reading_list → Reading List and Budget Q3 → 2026 Budget Q3","mistake":"Links pasted as [[Budget|money]] and [[Budget#Q3]], or Match pressed with Notes empty","recovery":"Brackets, alias and heading are stripped so the row reads Budget. Empty Notes shows one amber line naming the field; paste notes, press Match, the line clears and the ledger returns"}},"alternatives":[{"name":"Claim Thread","need":"Repair many unresolved links after a batch rename without a rename log","mechanism":"Keyed two-tier matching with a one-to-one claim rule that holds shared targets","action":"Paste unresolved link names and current note names, press Match","result":"Summary of fix, held and unmatched rows; candidate buttons on held rows; Copy fixes copies only safe old → new pairs","rejection":"Selected: starts from the two lists the user already has and ends with pairs ready to apply"},{"name":"Rename Replay","need":"Rewrite links inside a note when the rename map is known","mechanism":"Apply pasted old -> new pairs to every [[link]] in pasted note text","action":"Paste a rename log and one note's text, press Rewrite","result":"The note text with its links rewritten, ready to copy back","rejection":"Rejected: the reported user has no rename log, and pasting 100 notes one at a time is slow"},{"name":"Link Census","need":"Find which links are broken before fixing anything","mechanism":"Extract every [[link]] from pasted note text and check it against the inventory","action":"Paste exported note text and the note list, press Count","result":"A list of unresolved names with how often each appears","rejection":"Rejected: Obsidian already lists unresolved links; this proposes no replacements"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-links","value":"Weekly Review\nBudget\nBudget Q3\nreading_list"},{"action":"fill","target":"solution-notes","value":"2026 Weekly Review\n2026 Budget Q3\nReading List\nWeekly Review Template"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"Fix 1, Held 3, Unmatched 0"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-links","value":"Daily Log\nRecipes\nTrip Plan"},{"action":"fill","target":"solution-notes","value":"daily-log\nCooking\nTrip Plan Japan"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"Fix 2, Held 0, Unmatched 1"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-links","value":"Trip Plan"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-error","text":"Paste current note names first."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-notes","value":"Trip Plan Japan"},{"action":"click","target":"solution-match"}],"expect":{"target":"solution-summary","text":"Fix 1, Held 0, Unmatched 0"}}]}
```

**Guest:** Thread lizard (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-06
Season: 2026-11-09

1. Captioning editor [new]
   Method: Play the project as a game with one extra rule, then remove the rule. [new]
   Stance: Breaks the frame.
   Temperament: Asks who would use it on their worst day.
2. Cognitive psychologist [new]
   Method: Record a short walkthrough and mark each moment of hesitation. [new]
   Stance: Insists it must be beautiful.
   Temperament: Answers a question with a quick experiment.
3. Paper engineer [new]
   Method: Ask a visitor to predict the outcome before showing it, then compare the two. [new]
   Stance: Speaks for the one who finds it.
   Temperament: Asks the quietest member to try it first.
4. Thread lizard (creature; invented) [guest]
   Method: Keep a visible connection between trigger and result.
   Stance: Wants it to last.
   Temperament: Changes their mind after a useful demonstration.

Constraint: Use one accent only for state or action.
Task: Destructive action: a delete button for a project card that asks for confirmation and offers undo after removal.
```

Provider: claude. Model: claude-opus-5-5.
