# 2026-12-25: Full Strand

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-25: Dance choreographer · Cartographic designer · Technical illustrator · Copper snail" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** An AI edit pass silently removed full protein sequences from mutation fine-tuning data, and nothing flagged which rows were cut or emptied

**Improvement:** One Check press gives one status per row and a count line, versus reading one diff hunk per row; a row cut to a short prefix is named cut n/N instead of looking like an ordinary difference

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Borders and shadows share one visual weight.

**Season:** 2026-11-09

**Decision:** Paste a wild-type protein and the mutant rows, press Check, and see which rows lost or changed residues.

<img src="cover.png" alt="Designed cover for Full Strand" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Opus had silently removed full protein sequences from our mutation SFT data — https://twitter.com/wufang40615703/status/2136311263143874671

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-25/) · [artifact-1.html](artifact-1.html), led by Dance choreographer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**3 · Technical illustrator:** Snail, you've said the least. Try it first.

**4 · Copper snail:** Wild type `MKTAYIAKQR`. Rows `K2E METAYIAKQR`, `A4V MKTV`, and `Y5F` with nothing after it. Check. The count line says three rows: one full, one cut, one missing. The second strip stops at 4 of 10.

**1 · Dance choreographer:** That `MKTV` row would pass a "not empty" filter. That's the dancer who leaves at count four and still bows.

**2 · Cartographic designer:** Here's the mistake I'd make. My numbering starts from a signal peptide, or I type the wrong residue in the label. The label says position 2 was A. The tool compares against an A that was never there and calls every row changed.

**3 · Technical illustrator:** Then check the label before the sequence. If the wild type has a different residue at that position, stop with an error that names the line and the residue actually found. Don't draw any strips.

**4 · Copper snail:** And keep the wild type when they fix the line. The person changing one row should not have to paste the reference again.

**1 · Dance choreographer:** Strange is fine as long as it's honest. Draw the strip as a trail and leave the gap open where the sequence ends.

**2 · Cartographic designer:** The goal is a yes or no on training with this file. Copy gives the count line and the bad rows, and nothing else.

### Decision

Paste a wild-type protein and the mutant rows, press Check, and see which rows lost or changed residues.

Concept: Full Strand

**Contributions:**
- **Cartographic designer:** the held-label rule. The label alone defines the expected sequence. The label residue is checked against the wild type first.
- **Dance choreographer:** the replay verb. The tool rebuilds the expected sequence, then reports where the row stops or diverges.
- **Technical illustrator:** the cut-down layout. There are two inputs, one button and one status word per strip, all thumb-operable with no hover.
- **Copper snail:** the trail form. A cut row draws an open bar that stops at its last residue. The wild type persists in localStorage across corrections.

**craft.rule:** The Cartographic designer's "keep the label still while the icon changes." Each row's label is fixed. The expected sequence is the wild type with only that position swapped. Rows are then classified as follows:
- **full:** the row equals the expected sequence.
- **cut:** the row is a shorter prefix of it.
- **missing:** the row has no sequence.
- **changed:** the row first diverges at some other position.

A label whose residue does not match the wild type is an error, and no strips are drawn.

**craft.design:**
- **Work surface:** a stack of strips, one per row. Every strip has the same width, scaled to the wild-type length. The label sits fixed at the left in mono. A 2px tick marks the mutation position. The fill runs to the last matching residue. A cut strip is left open after the fill, and a missing strip is an empty outline.
- **Phone order:** Wild type, Rows, Check, then the pinned count line with Copy, then the strips.
- **Type:** mono for sequences, labels and counts; sans for field labels.
- **Color:** ink on paper. Blue means full, red means cut or missing, amber means changed. Blue is also the focus color.
- **Borders and shadows:** they share one weight, a 1px ink line at 40%. The only shadow is that same 1px line, offset.
- **Density and motion:** about 25 visible words. No motion.

### Build notes

1. **Markup.** Build one HTML file with these controls:
   - `solution-wild`: input for the wild type, saved to localStorage on Check.
   - `solution-rows`: textarea, one row per line in the form `label sequence`.
   - `solution-check`: button.
   - `solution-result`: count line, placed above the strip list.
   - `solution-error`: error message.
   - `solution-copy`: copies the count line plus the non-full rows.

   Ctrl+Enter in the textarea also runs Check.
2. **Parsing and classification.**
   - Parse each label with `^([A-Z])(\d+)([A-Z])$`, using 1-based positions. Strip whitespace and uppercase the sequence.
   - Validate every label before classifying any row: the wild-type residue at the labeled position must equal the "from" residue. On the first failure, write `Line n: position p is X, not Y.` to `solution-error` and draw no strips.
   - Build the expected sequence by swapping in the "to" residue. Classify each row as full, cut (a shorter exact prefix), missing (no sequence), or changed at the first differing position. A longer sequence counts as changed at length plus 1.
3. **Rendering.** Draw the strips with fixed-width CSS bars scaled to the wild-type length. Each bar gets a 2px tick at the mutation position and a status word such as `cut 4/10`.

   Write the count line in the order full, cut, missing, changed. Omit zero counts and use "row" when the total is 1. The first test is wild type `MKTAYIAKQR` with rows `K2E METAYIAKQR`, `A4V MKTV` and `Y5F`. Check must show `3 rows: 1 full, 1 cut, 1 missing`.

```json
{"schemaVersion":1,"name":"Full Strand","audience":"Researchers and data engineers preparing protein mutation training sets after an automated or AI edit pass","problem":"An AI edit pass silently removed full protein sequences from mutation fine-tuning data, and nothing flagged which rows were cut or emptied","interaction":"Paste the wild-type sequence and one mutant row per line as label and sequence, press Check, read the strips, press Copy","outcome":"A count line of full, cut, missing and changed rows, plus one strip per row showing where each sequence stops or diverges from wild type with only the labeled swap","recovery":"A label whose residue disagrees with the wild type stops with a line-numbered error; the wild type persists, so the user edits that row and presses Check again","mechanism":"Each label is validated against the wild type, then expands into an expected sequence with one substitution; rows are classified by exact match, shorter prefix, absence or first divergence","difference":"A text diff against the original shows every mutant row as different and needs the original file; Full Strand needs only the wild type and names each cut row with its residue count in one press","whyNow":"One saved Hacker News title reports a model silently removing full protein sequences from mutation SFT data; that is a single report with no measured prevalence","sourceIds":["1de0b9dfff513ac73812ffba"],"evidenceStatus":"sourced","proof":{"workaround":"Diff the processed file against the original by hand or with a text diff tool; the saved item gives no further workaround","gap":"In mutation data every row differs from wild type by design, so a diff cannot separate the intended swap from truncation or removal, and it needs the original file","improvement":"One Check press gives one status per row and a count line, versus reading one diff hunk per row; a row cut to a short prefix is named cut n/N instead of looking like an ordinary difference","signal":"Opus had silently removed full protein sequences from our mutation SFT data"},"craft":{"rule":"Cartographic designer, keep the label still while the icon changes: the label alone defines the expected sequence (wild type with one swap), so any other difference is cut, missing or changed; a label residue not in the wild type is an error before comparison","design":"Work surface: equal-width strips scaled to wild-type length, fixed mono label left, 2px mutation tick, fill to last match, open trail on cut. Phone: Wild type, Rows, Check, count+Copy pinned, strips. Mono/sans, ink on paper, blue/red/amber, 1px border=shadow, ~25 words, no motion","trial":{"start":"Fresh page; wild type MKTAYIAKQR (10 residues); rows empty","action":"Rows K2E METAYIAKQR, A4V MKTV, Y5F on three lines; press Check","result":"Count line 3 rows: 1 full, 1 cut, 1 missing; second strip stops at 4 of 10 with cut 4/10; third strip is an empty outline","mistake":"Row A2E METAYIAKQR, where the label names A but wild type position 2 is K","recovery":"Error Line 1: position 2 is K, not A. appears and no strips draw; user changes the row to K2E METAYIAKQR with wild type kept, presses Check, sees 1 row: 1 full"}},"alternatives":[{"name":"Full Strand","need":"Find mutation rows whose sequences were cut, emptied or altered by an edit pass","mechanism":"Replay each label onto the wild type and classify the row by exact match, prefix, absence or first divergence","action":"Paste wild type and label-sequence rows, press Check","result":"Count line plus one strip per row showing full, cut n/N, missing or changed at p","rejection":"Selected: needs only the wild type, separates the intended swap from damage, and shows where each row stops"},{"name":"Length Census","need":"Spot abnormally short sequences across a large file before upload","mechanism":"Histogram of sequence lengths with a user-set minimum length","action":"Paste records and type a minimum length","result":"Length histogram and a list of rows under the floor","rejection":"Misses same-length residue changes and depends on a guessed floor that cannot tell a cut row from a short protein"},{"name":"Twin Diff","need":"See exactly what an edit pass changed between two file versions","mechanism":"Pair rows across original and processed files and diff each pair","action":"Paste the original file and the processed file","result":"Per-row character diff between versions","rejection":"Requires the original file, which may be lost, and repeats the Held Match pairing ledger from 12-24"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-wild","value":"MKTAYIAKQR"},{"action":"fill","target":"solution-rows","value":"K2E METAYIAKQR\nA4V MKTV\nY5F"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"3 rows: 1 full, 1 cut, 1 missing"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-wild","value":"MKTAYIAKQR"},{"action":"fill","target":"solution-rows","value":"T3S MKSAYIAKQR\nI6L MKTAYLAKQW"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"2 rows: 1 full, 1 changed"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-wild","value":"MKTAYIAKQR"},{"action":"fill","target":"solution-rows","value":"A2E METAYIAKQR"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Line 1: position 2 is K, not A."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-rows","value":"K2E METAYIAKQR"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"1 row: 1 full"}}]}
```

**Guest:** Copper snail (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-25
Season: 2026-11-09

1. Dance choreographer
   Method: Replace one vague label with a clear action verb.
   Stance: Pushes toward the strange.
   Temperament: Compares every idea to one from another field.
2. Cartographic designer
   Method: Keep the label still while the icon changes.
   Stance: Defends the material.
   Temperament: Restates the goal whenever the talk drifts.
3. Technical illustrator
   Method: Test the action with one thumb and no hover.
   Stance: Cuts until only the core is left.
   Temperament: Asks the quietest member to try it first.
4. Copper snail (creature; invented) [guest]
   Method: Keep the path clear even when the action takes time.
   Stance: Guards the feeling it leaves behind.
   Temperament: Asks what a stranger would expect next.

Constraint: Borders and shadows share one visual weight.
Task: Brand color: a color picker for a site builder that changes the accent color in a live preview.
```

Provider: claude. Model: claude-opus-5-5.
