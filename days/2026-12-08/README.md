# 2026-12-08: Crossing Check

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-08: Instrument tuner · Braille transcriber · Puzzle setter · Captain Nemo" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A doc example can use a prop name or value its own props list does not allow, and an agent copying the example copies the contradiction

**Improvement:** One Check press marks every attribute and counts fixes, replacing a by-eye comparison of each attribute against each table row

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Long labels wrap without hiding the action.

**Season:** 2026-11-09

**Decision:** Paste a component's props and its examples, press Check, and see which example attributes break the props.

<img src="cover.png" alt="Designed cover for Crossing Check" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (13 items)
- hacker-news: fetched (20 items)
- Problem source: How To Make Your Design System Documentation AI-Ready — https://smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-08/) · [artifact-1.html](artifact-1.html), led by Instrument tuner. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Braille transcriber:** I ran it three times. First, three attributes with one bad size: 2 of 3 cross. Second, all valid: 2 of 2. Third, a renamed prop, `tone`: 0 of 1. The counts moved the way I predicted. If the third had read 1 of 1, I would scrap the name check.

**1 · Instrument tuner:** A stranger will paste straight from the TypeScript file. That gives `size?: "sm" | "md";` with a question mark and a semicolon.

**3 · Puzzle setter:** Then the parser reads `size?` as the name, and every `size` attribute turns red. The tool would be confidently wrong.

**1 · Instrument tuner:** Strip a trailing `?`, a trailing `;`, and `| undefined` before reading the line. Ignore lines that are only `{` or `}`, and ignore lines that start with `interface`.

**2 · Braille transcriber:** And if a line still has no colon, say which line. "Props line 3 has no name: type." Do not go silent.

**3 · Puzzle setter:** Like a clue printed without a number. The setter fixes the clue. The grid keeps its answers.

**4 · Captain Nemo:** Everyone has given a number now: three runs, one parse fix, one line reference. My number is zero. Zero attributes should change state when the props are re-pasted with the same content. Store the props list. Recheck on load only when both boxes are filled.

**1 · Instrument tuner:** Long values such as `"primary-inverse-on-dark"` will wrap. The Check button must stay visible on its own row.

### Decision

Paste a component's props and its examples, press Check, and see which example attributes break the props.

Concept: Crossing Check

- **Puzzle setter:** The crossing rule. Each attribute shows the number of the props row it matched.
- **Captain Nemo:** The props list persists in localStorage. Re-pasting the same props leaves every mark unchanged.
- **Instrument tuner:** The TypeScript-tolerant parser, plus the decision that the code leads on desktop and the count leads on phone.
- **Braille transcriber:** The three-run test set, and marks that carry words as well as color.

### Build notes

1. **Parser.** Treat each props line as `name: type`. Strip `?`, `;` and `| undefined`. Skip brace lines and `interface` lines. A type made only of quoted literals joined by `|` becomes an allowed set. `boolean` accepts a bare attribute, `{true}` or `{false}`. `number` accepts `{digits}`. `string` accepts any quoted value. A line without a colon puts "Props line N has no name: type." in `solution-error`. Empty props puts a message there as well.
2. **Check.** Pressing `solution-check` finds attributes inside `<Tag ...>` in `solution-examples` and marks each one as crosses, unknown name, or value not allowed. It renders the marked code with row numbers into `solution-marks`. It writes "X of Y attributes cross. Z to fix." to `solution-result`. `solution-copy` copies one line per flagged attribute.
3. **First case.** On a fresh page, fill `solution-props` with three lines: `variant: "primary" | "secondary"`, `size: "sm" | "md"`, `disabled: boolean`. Fill `solution-examples` with `<Button variant="primary" size="lg">Save</Button>` and `<Button disabled>Cancel</Button>` on separate lines. Click `solution-check`. `solution-result` reads `2 of 3 attributes cross. 1 to fix.` Wrap long values with `overflow-wrap:anywhere`, and keep `solution-check` on its own row so it is never covered.

```json
{"schemaVersion":1,"name":"Crossing Check","audience":"Design system maintainers publishing component pages that coding agents read","problem":"A doc example can use a prop name or value its own props list does not allow, and an agent copying the example copies the contradiction","interaction":"Paste the props list and the examples, press Check, read the marks, press Copy report","outcome":"Each example attribute is marked in place with its crossing props row or a red unknown or amber not-allowed flag, plus a count line and a copyable fix list","recovery":"Unparseable or empty props show a line-numbered error; fix the line and press Check again, and marks and count are rebuilt","mechanism":"Props lines parse to allowed sets: literal unions, boolean, number, string; TypeScript ? ; and | undefined are stripped. Each attribute must match a name and a value to cross. Props persist in localStorage","difference":"Usual approach: comparing each example attribute to the table by eye. One Check press flags every attribute that is not in the table, with the row it should match","whyNow":"The saved summary reports about 1,000 agent runs showing where agents fall over on docs and that page changes help. It does not name specific failures; this tool checks one assumed case only","sourceIds":["3c7201042042c42ba09f51e2"],"evidenceStatus":"sourced","proof":{"workaround":"Change the documentation page by hand, as the saved summary describes","gap":"Saved material offers no way to check a page's examples against its own props list before agents read it","improvement":"One Check press marks every attribute and counts fixes, replacing a by-eye comparison of each attribute against each table row","signal":"where they fall over, and what you can change on the page"},"craft":{"rule":"Puzzle setter, crossword crossing: an attribute passes only where the across answer (example name and value) agrees with the down clue (props row). This changes the per-attribute state from present to crosses, unknown or not allowed, and shows the row number","design":"Surface: props rows as numbered down clues left, marked code right, 2px underlines with row numbers. Phone: Props, Examples, Check, count+Copy pinned, marks. Mono code, sans labels, ink on paper, blue cross, red unknown, amber value, words under flags. Under 40 words. No motion","trial":{"start":"Button props: variant primary|secondary, size sm|md, disabled boolean. Examples: variant=primary size=lg Save; disabled Cancel","action":"Press Check","result":"Count reads 2 of 3 attributes cross. 1 to fix. size=\"lg\" has an amber underline and the note not in \"sm\" | \"md\"; variant shows row 1 and disabled shows row 3","mistake":"User pastes the examples into the Props box as well, so props line 1 has no name: type","recovery":"Error reads Props line 1 has no name: type. User re-pastes the props list and presses Check; marks and count return as in the trial result"}},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-props","value":"variant: \"primary\" | \"secondary\"\nsize: \"sm\" | \"md\"\ndisabled: boolean"},{"action":"fill","target":"solution-examples","value":"<Button variant=\"primary\" size=\"lg\">Save</Button>\n<Button disabled>Cancel</Button>"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"2 of 3 attributes cross. 1 to fix."}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-props","value":"variant?: \"primary\" | \"secondary\";\nsize?: \"sm\" | \"md\";"},{"action":"fill","target":"solution-examples","value":"<Button variant=\"secondary\" size=\"sm\">Back</Button>"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"2 of 2 attributes cross. 0 to fix."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-props","value":""},{"action":"fill","target":"solution-examples","value":"<Button tone=\"primary\">Save</Button>"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Add at least one prop line, like size: \"sm\" | \"md\"."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-props","value":"variant: \"primary\" | \"secondary\""},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"0 of 1 attributes cross. 1 to fix."}}],"alternatives":[{"name":"Crossing Check","need":"Find example attributes that contradict the page's own props list","mechanism":"Parse props into allowed sets, match each example attribute by name and value, mark in place with row numbers","action":"Paste props and examples, press Check","result":"Marked code with blue, red and amber underlines, a count line and a copyable fix list","rejection":"Selected: it finds existing contradictions in one press and shows each one where it sits in the code"},{"name":"Value Spread","need":"Cover every allowed prop value with an example","mechanism":"Generate one example line per literal value in the props list","action":"Paste the props list, press Generate","result":"A block of generated example lines to copy into the page","rejection":"Adds examples but never detects the wrong ones already published"},{"name":"Page Order Lint","need":"Catch page structure an agent may misread","mechanism":"Scan markdown for images without alt text and tables placed after code blocks","action":"Paste the whole markdown page, press Lint","result":"A list of structure warnings with line numbers","rejection":"Its ordering rules are assumptions that the saved summary does not support"}]}
```

**Guest:** Captain Nemo (literary; Jules Verne, died 1905). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-08
Season: 2026-11-09

1. Instrument tuner
   Method: Make two versions with different hierarchy and compare them.
   Stance: Speaks for the one who finds it.
   Temperament: Asks what a stranger would expect next.
2. Braille transcriber [new]
   Method: Run the same scenario three times with different starting values. [new]
   Stance: Insists it must be beautiful.
   Temperament: Proposes a test that could prove them wrong.
3. Puzzle setter [new]
   Method: Turn one hidden calculation into something the visitor can see. [new]
   Stance: Breaks the frame.
   Temperament: Compares every idea to one from another field.
4. Captain Nemo (literary; Jules Verne, died 1905) [guest] [new]
   Method: Build the instrument that lets you see where others cannot.
   Stance: Wants it to last.
   Temperament: Holds back until everyone has given a number.

Constraint: Long labels wrap without hiding the action.
Task: Heat loss explorer: a tool for renters planning for winter that toggles curtains, draughts and thermostat settings and shows the estimated heat lost from one room.
```

Provider: claude. Model: claude-opus-5-5.
