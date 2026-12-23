# 2026-12-23: Owned Card

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-23: Watch restorer · Furniture designer · Cabinet maker · Orbital mechanic" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** An AI recommendation can ship without the evidence, assumptions, impact, controls and rationale a person needs to decide and own the next step

**Improvement:** One Check marks five rows and names the first open one; a filler-only Evidence slot reads vague and the result gives its next step

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** A failed action always offers a useful next step.

**Season:** 2026-11-09

**Decision:** You write a recommendation and its five supporting answers, press Check, and see which answer is missing.

<img src="cover.png" alt="Designed cover for Owned Card" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (16 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Designing AI Recommendations Users Can Own — https://smashingmagazine.com/2026/12/designing-ai-recommendations-users-can-own/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-23/) · [artifact-1.html](artifact-1.html), led by Watch restorer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**3 · Cabinet maker:** Trying it. Recommendation "Move standup to 10:00". Evidence "Based on your data". Everything else filled. A plain checklist calls that five of five.

**2 · Furniture designer:** And that's the mistake people make. They type the phrase the product already shows and tick the box. Strip "based on your data", and Evidence is empty.

**1 · Watch restorer:** Then the row reads *vague*. It shouldn't read *missing*, because the person did type something. Different word, different fix.

**2 · Furniture designer:** Wait. "Uses your history" passes the filler list. So Evidence also needs a digit. A count, a day total, a price.

**4 · Orbital mechanic:** Good, that's checkable. Now the failed Check has to hand them the next move. "Next: give Evidence a number or count." It should never stop at "Not owned."

**3 · Cabinet maker:** One next step only. Evidence before Assumption before Impact. Same order as the article's five questions.

**1 · Watch restorer:** Control gets the same treatment. "Settings" alone isn't a control. It needs a verb: undo, change, choose, keep, dismiss, turn off.

**4 · Orbital mechanic:** If the recommendation line is blank, Check says "Type the recommendation first." and keeps their five answers in place.

### Decision

You write a recommendation and its five supporting answers, press Check, and see which answer is missing.

Concept: Owned Card

- **Watch restorer:** word status per row (answered, vague, missing) and a label column sized to fit "Recommendation".
- **Furniture designer:** the filler-strip rule, plus the digit test for Evidence. Together they produce the *vague* state.
- **Cabinet maker:** the footing form, with a break in the 2px rule under each open slot, and the single ordered next step.
- **Orbital mechanic:** the error that keeps the fields filled, the wording of each next step, and Copy as a markdown card.

### Build notes

1. Build one form with these IDs: solution-rec, solution-evidence, solution-assumption, solution-impact, solution-control, solution-rationale, solution-check, solution-copy, solution-result, solution-error.
   - Inputs start empty and are not persisted.
   - Ctrl+Enter triggers Check.
2. Grade each slot:
   - Lowercase it, then remove these filler phrases: based on your data, based on your usage, for you, personalized, we think, our ai, recommended.
   - A slot is answered when at least 2 words remain.
   - Evidence also needs a digit.
   - Control also needs one of these verbs: undo, change, edit, choose, keep, dismiss, skip, adjust, turn off, opt out.
   - A slot that has text but fails is vague. An empty slot is missing.
   - The result reads "Owned: 5 of 5 answered." or "Not owned: k of 5. Next: …". The next step comes from the first open slot in E, A, I, C, R order:
     - Evidence: "give Evidence a number or count."
     - Assumption: "state the Assumption."
     - Impact: "name the Impact."
     - Control: "add a way to change or undo."
     - Rationale: "say why this, not another."
   - A blank recommendation shows "Type the recommendation first." in solution-error and leaves the result and fields unchanged.
3. Layout:
   - The recommendation sits over a 2px ink rule.
   - The five footing rows sit beneath it in a 14ch label column with mono answers.
   - Each open row breaks the rule above it and shows its status word.
   - Copy writes a markdown card with the title and five labeled lines, and appends "(open)" to failed lines.
   - First case for the builder: fill rec "Switch to annual plan", evidence "You used it 22 of 30 days", assumption "Your usage stays the same", impact "Saves $36 a year", control "Change or undo in Billing", rationale "Monthly costs more at your usage", click Check. solution-result shows "Owned: 5 of 5 answered."

```json
{"schemaVersion":1,"name":"Owned Card","audience":"UX practitioners and product writers designing an AI recommendation screen","problem":"An AI recommendation can ship without the evidence, assumptions, impact, controls and rationale a person needs to decide and own the next step","interaction":"Type the recommendation and its five answers, press Check or Ctrl+Enter, read the row marks and next step, press Copy","outcome":"Each row reads answered, vague or missing; one line gives Owned or Not owned with k of 5 and the single next fix; Copy gives a markdown card","recovery":"A blank recommendation shows Type the recommendation first. and keeps all five answers; fixing a vague row and pressing Check again updates the count","mechanism":"Filler phrases are stripped before grading; Evidence needs a digit and Control a change verb; open slots break the rule under the recommendation; the first open slot in E,A,I,C,R order sets the next step","difference":"Nearest approach is applying the article's five-question diagnostic by hand; Owned Card marks all five in one Check and flags filler evidence such as based on your data as vague instead of passing it","whyNow":"Smashing Magazine published the five-question diagnostic on 2026-12-22; this shows a documented design method, not measured demand","sourceIds":["72346c7a9f9d24de762f68c3"],"evidenceStatus":"sourced","proof":{"workaround":"Apply the article's five-question diagnostic by hand: evidence, assumptions, impacts, controls, rationales","gap":"A hand pass leaves no per-question record and can count filler such as based on your data as evidence","improvement":"One Check marks five rows and names the first open one; a filler-only Evidence slot reads vague and the result gives its next step","signal":"AI recommendations work best when the interface gives people what they need to make informed decisions"},"craft":{"rule":"Furniture designer, check the quiet parts: filler phrases are stripped before a slot counts, Evidence also needs a digit and Control a verb like undo or choose. A filled slot can still grade vague, lowering k and setting the next step","design":"Work surface: recommendation over a 2px ink rule on five footing rows, rule broken under open slots, status words per row. Phone: Recommendation, five fields, Check, result+Copy pinned. Mono answers, sans labels, ink on paper, amber vague, red missing, blue focus. About 30 words. No motion","trial":{"start":"Fresh page, all fields empty","action":"Recommendation Move standup to 10:00, Evidence Based on your data, Assumption Most of the team starts at 9:30, Impact Two people lose a focus hour, Control Keep 9:00 or choose another time, Rationale Fewer late joins, press Check","result":"Evidence row reads vague, rule breaks above it; result reads Not owned: 4 of 5 with the Evidence next step","mistake":"Person treats the typed phrase based on your data as evidence, or presses Check with the recommendation blank","recovery":"Replace Evidence with a count such as 6 late joins in 10 standups and press Check; the row reads answered and the result returns to Owned: 5 of 5 answered."}},"alternatives":[{"name":"Owned Card","need":"Check one recommendation against all five questions before it ships","mechanism":"Filler strip, digit and verb tests grade five slots; first open slot gives the next step; Copy exports a card","action":"Type the recommendation and five answers, press Check","result":"Five rows marked answered, vague or missing, a k of 5 verdict with one next fix, and a copyable card","rejection":"Selected: it catches filler evidence a hand checklist passes and always returns a next step"},{"name":"Gap Tally","need":"Find which question is most often unanswered across many recommendation screens","mechanism":"Lines like Checkout: E C are parsed; missing letters are counted per question and sorted","action":"Paste one line per screen with the letters it answers, press Tally","result":"A ranked count of missing questions and the screens missing each","rejection":"The person has already judged each question; the tool only counts, so filler still passes"},{"name":"Copy Scan","need":"Audit already-shipped recommendation copy without rewriting it into fields","mechanism":"Cue words such as because, assumes, you can, if map sentences to questions and highlight them","action":"Paste the screen copy as one block, press Scan","result":"Sentences highlighted by question with unmatched questions listed","rejection":"Cue words give false matches; it cannot tell a real answer from a phrase that sounds like one"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-rec","value":"Switch to annual plan"},{"action":"fill","target":"solution-evidence","value":"You used it 22 of 30 days"},{"action":"fill","target":"solution-assumption","value":"Your usage stays the same"},{"action":"fill","target":"solution-impact","value":"Saves $36 a year"},{"action":"fill","target":"solution-control","value":"Change or undo in Billing"},{"action":"fill","target":"solution-rationale","value":"Monthly costs more at your usage"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Owned: 5 of 5 answered."}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-rec","value":"Move standup to 10:00"},{"action":"fill","target":"solution-evidence","value":"Based on your data"},{"action":"fill","target":"solution-assumption","value":"Most of the team starts at 9:30"},{"action":"fill","target":"solution-impact","value":"Two people lose a focus hour"},{"action":"fill","target":"solution-control","value":"Keep 9:00 or choose another time"},{"action":"fill","target":"solution-rationale","value":"Fewer late joins"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Not owned: 4 of 5. Next: give Evidence a number or count."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-evidence","value":"12 visits"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"Type the recommendation first."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-rec","value":"Try the 8:15 train"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Not owned: 1 of 5. Next: state the Assumption."}}]}
```

**Guest:** Orbital mechanic (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-23
Season: 2026-11-09

1. Watch restorer
   Method: Make the active state clear without relying on color.
   Stance: Cuts until only the core is left.
   Temperament: Tests the longest label in the room.
2. Furniture designer
   Method: Check the quiet parts before adding another accent.
   Stance: Defends the material.
   Temperament: Interrupts with a counterexample, then listens.
3. Cabinet maker
   Method: Keep the moving part inside a steady layout.
   Stance: Pushes toward the strange.
   Temperament: Keeps asking which action matters most.
4. Orbital mechanic (future; invented) [guest]
   Method: Keep controls clear while the whole frame moves.
   Stance: Guards the feeling it leaves behind.
   Temperament: Names what improved before asking for more.

Constraint: A failed action always offers a useful next step.
Task: Content tags: a tag input for a publishing tool that adds, edits, and removes labels from a draft.
```

Provider: claude. Model: claude-opus-5-5.
