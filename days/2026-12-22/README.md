# 2026-12-22: Cousin Line

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-22: Air traffic controller · Architectural model maker · Medical illustrator · Lunar archivist" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A report says AI safeguards block researching your own family tree; the person still needs to know how two relatives are related

**Improvement:** Counting both sides and locating the ancestor drop from manual steps to one Relate press; incomplete parent records give Check instead of a full-cousin claim

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Reduced motion keeps every state usable.

**Season:** 2026-11-09

**Decision:** Type each person's parents, pick two people, and the page names how they are related.

<img src="cover.png" alt="Designed cover for Cousin Line" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (16 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Anthropic and Opus 5.6 safeguards block researching your own family tree — https://news.ycombinator.com/item?id=51000903

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-22/) · [artifact-1.html](artifact-1.html), led by Air traffic controller. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Air traffic controller:** Show me the rest frame first. Two columns, A on the left, B on the right, both rising to one apex. The picture should say "two up, two up" before anyone reads a word.

**3 · Medical illustrator:** Then both sides get the identical mark. Same 2px stroke, same step chip, same label position. If one side looks different, people will read it as a different kind of link.

**2 · Architectural model maker:** Let me try the sample. Ada's parents are Cy and Dee. Ben's are Eli and Fay. Cy's parents are Gus and Hal. Eli's are Gus and Ivy. Relate. "Half first cousins via Gus." That reads right.

**4 · Lunar archivist:** Now take out Hal and Ivy. Write "Cy: Gus" and "Eli: Gus." Same apex, same counts. What does it say?

**2 · Architectural model maker:** Under a plain count, it says "First cousins." That's wrong, or at least unproven.

**4 · Lunar archivist:** That's the mistake a real researcher makes. The notes are incomplete, so the page has to say Check until the second parents are on record. Name the missing slots so they know what to look up.

**3 · Medical illustrator:** And when the full answer is two ancestors, a couple, both apex labels sit side by side in the same weight. "Via Gus and Hal."

**2 · Architectural model maker:** Where does motion stop? I'd say it never starts. Results swap in place, at a fixed height.

**1 · Air traffic controller:** Agreed. The still frame is the whole explanation, and reduced motion loses nothing.

### Decision

Type each person's parents, pick two people, and the page names how they are related.

Concept: Cousin Line

Contributions:
- **Lunar archivist:** the rule that Half needs proof. Half is claimed only when both branch children have a different second parent recorded. Otherwise the result is Check, with the missing parent slots named. The archivist also chose localStorage persistence for the text and the two picks.
- **Medical illustrator:** one counting walk and one stroke style applied to both selected people. Couples show as paired apex labels of equal weight.
- **Air traffic controller:** the static inverted-V frame that explains the result without motion.
- **Architectural model maker:** the trial on the sample, 2px strokes, tabular step chips and a fixed result height so nothing shifts.

### Build notes

1. **Parsing and controls**
   - Parse `solution-people` one line at a time as "Name: Parent, Parent", allowing one or two parents.
   - Fill the `solution-a` and `solution-b` selects from every name in lines that parse.
   - On a bad line, have `solution-relate` write "Line n needs a colon: Name: Parent, Parent" into `solution-error`.
   - Other controls: `solution-result`, `solution-steps` and `solution-copy`.
   - Save the text and both picks to localStorage.

2. **Relationship rule**
   - Walk breadth-first up from A and from B.
   - Shared ancestors with the smallest sum of steps form set S.
   - Let a and b be the step counts from A and from B. Name the result from min(a,b):
     - 0: direct line (parent, grandparent, great-grandparent).
     - 1: siblings, or aunt or uncle.
     - 2 or more: cousins of degree min−1, removed |a−b| times.
   - If S has two or more people, the relationship is full.
   - If S has one person, compare the other parent of each branch child:
     - Both recorded and different: Half.
     - Either one missing: Check, naming the missing slot.
   - Primary case:
     - Fill `solution-people` with these four lines:
       - Ada: Cy, Dee
       - Ben: Eli, Fay
       - Cy: Gus, Hal
       - Eli: Gus, Ivy
     - Select Ada and Ben, then press Relate.
     - `solution-result` reads "Half first cousins via Gus".

3. **Layout**
   - Draw an inline SVG inverted V. A's chain rises on the left and B's on the right, both with 2px ink strokes, ending in apex label(s).
   - `solution-steps` reads "Ada 2 up · Ben 2 up".
   - Use no transitions. The result block has a fixed height, and Copy writes the result and the steps.

```json
{"schemaVersion":1,"name":"Cousin Line","audience":"Family researchers holding their own notes on who is whose parent","problem":"A report says AI safeguards block researching your own family tree; the person still needs to know how two relatives are related","interaction":"Type one line per person as Name: Parent, Parent, pick Person A and Person B, press Relate, press Copy","outcome":"Relationship name, shared ancestor(s), steps up on each side, and Check when the half/full status is not yet recorded","recovery":"Bad lines are named by number in an error; adding missing second parents turns Check into a Half or full result","mechanism":"Breadth-first walk up from both people; shared ancestors with the smallest step sum form the apex; min and difference of steps give degree and removal; one apex is Half only when both branch children have different recorded second parents","difference":"A cousin chart needs the user to find the ancestor and count both sides first and does not separate half relations; here the counts, the ancestor and the half/full check come from the parent lines","whyNow":"One saved HN title reports safeguards blocking own family tree research; comments were not saved, so scale and existing workarounds are unknown","sourceIds":["e7c82686d6d94cf03bf6fc8b"],"evidenceStatus":"sourced","proof":{"workaround":"Known baseline: count generations by hand from notes and read a printed cousin chart; the saved material names no workaround","gap":"The chart starts from counts the user must already have and has no half-relation cell","improvement":"Counting both sides and locating the ancestor drop from manual steps to one Relate press; incomplete parent records give Check instead of a full-cousin claim","signal":"safeguards block researching your own family tree"},"craft":{"rule":"Lunar archivist, rejects a claim until the state can be shown: with a single shared ancestor, Half is claimed only if both branch children have different recorded second parents; a missing parent sets Check and names the empty slot","design":"Work surface: inline SVG inverted V, A left and B right rising to apex labels, 2px ink strokes, tabular step chips. Phone: People, A, B, Relate, result+Copy pinned, then the V. Mono names, sans labels, ink on paper, amber Check, red error, blue focus. About 32 words. No motion","trial":{"start":"Sample: Ada: Cy, Dee / Ben: Eli, Fay / Cy: Gus / Eli: Gus; A Ada, B Ben","action":"Press Relate","result":"Check: one shared ancestor, Gus; second parent of Cy and Eli not recorded; steps Ada 2 up, Ben 2 up","mistake":"Reading the Check result as first cousins and copying it into a tree","recovery":"Edit lines to Cy: Gus, Hal and Eli: Gus, Ivy, press Relate; result becomes Half first cousins via Gus, picks stay Ada and Ben"}},"alternatives":[{"name":"Cousin Line","need":"Name how two people are related from parent notes","mechanism":"Walk up both sides, meet at the nearest shared ancestors, count steps, verify half or full from recorded parents","action":"Type parent lines, pick two people, press Relate","result":"Relationship name, shared ancestor(s), steps per side, Copy","rejection":"Selected: it replaces both manual counting and chart lookup and refuses an unproven half/full claim"},{"name":"Chart Reader","need":"Name a relation from known generation counts","mechanism":"Table lookup of degree and removal from two integers","action":"Type generations for A and for B","result":"A name such as Second cousins twice removed","rejection":"Only speeds the last step of the cousin chart; finding the ancestor and counting stay manual"},{"name":"Ancestor Sheet","need":"A printable numbered list of one person's ancestors","mechanism":"Ahnentafel numbering from parent lines with gaps marked","action":"Paste parent lines and choose one person","result":"Numbered ancestor list with missing slots, ready to print","rejection":"Does not answer how two people are related, which the report was attempting"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-people","value":"Ada: Cy, Dee\nBen: Eli, Fay\nCy: Gus, Hal\nEli: Gus, Ivy"},{"action":"select","target":"solution-a","value":"Ada"},{"action":"select","target":"solution-b","value":"Ben"},{"action":"click","target":"solution-relate"}],"expect":{"target":"solution-result","text":"Half first cousins via Gus"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-people","value":"Ada: Cy, Dee\nCy: Gus, Hal\nEli: Gus, Hal\nBen: Eli, Fay\nKim: Ben"},{"action":"select","target":"solution-a","value":"Ada"},{"action":"select","target":"solution-b","value":"Kim"},{"action":"click","target":"solution-relate"}],"expect":{"target":"solution-result","text":"First cousins once removed via Gus and Hal"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-people","value":"Ada: Cy, Dee\nCy Gus, Hal\nEli: Gus, Hal\nBen: Eli, Fay"},{"action":"select","target":"solution-a","value":"Ada"},{"action":"select","target":"solution-b","value":"Ben"},{"action":"click","target":"solution-relate"}],"expect":{"target":"solution-error","text":"Line 2 needs a colon: Name: Parent, Parent"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-people","value":"Ada: Cy, Dee\nCy: Gus, Hal\nEli: Gus, Hal\nBen: Eli, Fay"},{"action":"select","target":"solution-a","value":"Ada"},{"action":"select","target":"solution-b","value":"Ben"},{"action":"click","target":"solution-relate"}],"expect":{"target":"solution-result","text":"First cousins via Gus and Hal"}}]}
```

**Guest:** Lunar archivist (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-22
Season: 2026-11-09

1. Air traffic controller
   Method: Make a still frame that explains the same action as the animation.
   Stance: Breaks the frame.
   Temperament: Wants to see the resting frame first.
2. Architectural model maker
   Method: Match icon weight to the weight of nearby text.
   Stance: Insists it must be beautiful.
   Temperament: Asks for the exact moment the motion should stop.
3. Medical illustrator
   Method: Use the same visual rule for every selected item.
   Stance: Wants it to last.
   Temperament: Defends a familiar pattern when it helps.
4. Lunar archivist (future; invented) [guest]
   Method: Make every saved choice easy to find and reverse.
   Stance: Speaks for the one who finds it.
   Temperament: Rejects a claim until the state can be shown.

Constraint: Reduced motion keeps every state usable.
Task: Upload progress: a progress ring for a media tool that shows how much of a file has uploaded and when it finishes.
```

Provider: claude. Model: claude-opus-5-5.
