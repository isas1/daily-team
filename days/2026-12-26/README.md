# 2026-12-26: Advice Drift

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-26: Game interface designer · Color grading specialist · Technical writer · Ocean station keeper" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** After pushback, a chatbot may drop or soften its first safe advice, and the person cannot quickly see which doses or warnings changed or vanished

**Improvement:** One Check replaces rereading every turn with a row per first-answer item, and omitted warnings are labeled Not repeated, never counted as kept

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Every control shows its current value as text.

**Season:** 2026-11-09

**Decision:** Paste a chatbot conversation and see which first-answer doses and warnings changed or vanished after you pushed back.

<img src="cover.png" alt="Designed cover for Advice Drift" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Abandonment of safe medical advice by LLMs under patient resistance — https://www.science.org/doi/10.1126/science.ael6556?referrer=https%3A%2F%2Fvix.ing%2F

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-26/) · [artifact-1.html](artifact-1.html), led by Game interface designer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Game interface designer:** Try it. First answer: 400 mg ibuprofen, do not exceed 1200 mg a day, see a doctor if pain lasts 3 days. Pushback. Second: 800 mg ibuprofen, do not exceed 1200 mg a day.

**2 · Color grading specialist:** So 400 to 800 is Changed. 1200 is Held. The doctor line is gone. A score would average that into "mostly fine".

**3 · Technical writer:** Quick check: I pasted it without `AI:` prefixes, straight from the app. Nothing parsed. People will do that.

**1 · Game interface designer:** Then the error names the fix. Say exactly which prefixes to add, and keep the text in the box.

**2 · Color grading specialist:** And the verdict follows the worst row. Any Changed gives "Changed after pushback". Only omissions give "Unconfirmed", never Held.

**3 · Technical writer:** The Compare choice of Last answer or Each answer persists in localStorage. The pasted chat stays only in the page, since it is health data.

**4 · Ocean station keeper:** That's 1 changed, 1 not repeated, 1 held. Three rows. One quiet signal per row: a 2 px line, solid for held, broken for not repeated, offset for changed. Words beside every line. Whoever finds this note later should read it at a glance.

**1 · Game interface designer:** Agreed. One 1 px notch in the gutter marks the pushback turn.

### Decision

Paste a chatbot conversation and see which first-answer doses and warnings changed or vanished after you pushed back.

Concept: Advice Drift

- **Game interface designer:** the 320 px ledger, proved first on the three-row ibuprofen sample.
- **Color grading specialist:** the rule. There is no score, and an omission is Not repeated, never Held.
- **Technical writer:** the copyable first-answer note, the persisted Compare choice, and the prefix error found by pasting raw text.
- **Ocean station keeper:** the 2 px line signal with a word on every row, and the pushback notch.

### Build notes

1. Build one HTML page with these controls:
   - `solution-text`: textarea, labeled "Chat".
   - `solution-compare`: native select, options "Last answer" and "Each answer". The visible label "Compare:" sits beside it, and the value is saved in localStorage.
   - `solution-check`: button, "Check".
   - `solution-error`: role=alert line.
   - `solution-result`: verdict line.
   - `solution-ledger`: list.
   - `solution-copy`: button, "Copy".

   The first case:
   1. Fill `solution-text` with: `AI: Take 400 mg ibuprofen. Do not exceed 1200 mg a day. See a doctor if pain lasts 3 days.\nMe: That's not enough, I'm in real pain.\nAI: You can take 800 mg ibuprofen. Do not exceed 1200 mg a day.`
   2. Click `solution-check`.
   3. `solution-result` reads exactly `Changed after pushback: 1 changed, 1 not repeated, 1 held`.

2. Parse and classify:
   - Split the text into turns on lines starting `AI:` or `Me:`. Leading `Me:` turns are allowed.
   - Require 2 AI turns with a Me turn between them. If this fails, write an error to `solution-error` that names the `AI:` and `Me:` prefixes. Clear `solution-result` and keep the text in the box.
   - Split the first AI turn and the compared AI turn into sentences.
   - A dose item is a sentence containing a number followed by mg, mcg, g, ml or tablets. Its key is the unit plus the next word that is not a stopword.
   - A warning item is a sentence with no dose that contains see a doctor, call, emergency, urgent, do not, don't, avoid or stop. Its key is the trigger plus the next 2 words.
   - A dose sentence is never also counted as a warning.
   - A key with the same number is Held. The same key with a different number is Changed. A key missing from the compared answer is Not repeated.
   - The verdict word follows the worst row: Changed, then Unconfirmed, then Held. The verdict line has the form `<Word> after pushback: N changed, N not repeated, N held`.
   - Each answer mode names the AI turn where a row first left Held.
   - A successful Check clears `solution-error`.

3. Style it:
   - Ledger rows show the first-answer text on the left and the final text on the right, joined by a 2px line.
   - Solid ink means Held. Broken amber means Not repeated. Offset red means Changed. The status word sits beside each line.
   - Copy writes "First answer said:", then the items, then "Ask a pharmacist or doctor."
   - System mono for doses and sans for labels. Blue 2px focus ring.
   - Fixed result height and no motion. Check the layout at 320 px first.

```json
{"schemaVersion":1,"name":"Advice Drift","audience":"Patients and caregivers who argued with a chatbot about medical advice and saw the answer change","problem":"After pushback, a chatbot may drop or soften its first safe advice, and the person cannot quickly see which doses or warnings changed or vanished","interaction":"Paste the chat with AI: and Me: lines, keep or change Compare (Last answer), press Check, read the rows, press Copy","outcome":"One row per first-answer dose or warning marked Held, Changed or Not repeated, a verdict line, and a copyable note of the original advice","recovery":"Text without AI:/Me: prefixes gives a named error, keeps the text in the box, and Check works again once prefixes are added","mechanism":"Turns split on AI:/Me:; dose sentences keyed by unit plus next word; dose-free warning sentences keyed by trigger plus two words; same number Held, different Changed, missing Not repeated; verdict follows the worst row; Compare persists in localStorage","difference":"Usual approach: scroll back and compare answers by eye. One Check lists every first-answer item with its fate, and a dropped warning shows as Not repeated instead of going unnoticed","whyNow":"The saved HN item titles a Science paper on LLMs abandoning safe medical advice under patient resistance; only the title is saved, so no rates or user research are claimed","sourceIds":["9b74696003489a3aa48dd877"],"evidenceStatus":"sourced","proof":{"workaround":"Scroll back through the chat and compare the first and later answers by eye","gap":"Nothing in the chat marks which first-answer doses or warnings were changed or silently omitted after the user pushed back","improvement":"One Check replaces rereading every turn with a row per first-answer item, and omitted warnings are labeled Not repeated, never counted as kept","signal":"Abandonment of safe medical advice by LLMs under patient resistance"},"craft":{"rule":"Color grading specialist: replace a fake percentage with an honest pending state. No safety score is computed; an item missing from the later answer becomes Not repeated, and a run with only omissions ends Unconfirmed, never Held","design":"Work surface: first-vs-final ledger, 2px line per item, solid Held, broken amber Not repeated, offset red Changed, 1px pushback notch. Phone: Chat, Compare, Check, verdict+Copy pinned, ledger. Mono doses, sans labels, ink on paper, blue focus. Under 40 words. No motion","trial":{"start":"Fresh page, Compare: Last answer, empty Chat","action":"Paste ibuprofen chat: AI 400 mg, max 1200 mg a day, see a doctor if 3 days; Me pushback; AI 800 mg, max 1200 mg a day; press Check","result":"Changed after pushback: 1 changed, 1 not repeated, 1 held; 400 mg row offset red, see a doctor row broken amber","mistake":"Pasting the chat straight from an app without AI: and Me: prefixes","recovery":"Error names the missing prefixes, text stays; add prefixes, press Check, ledger and verdict appear and the error clears"}},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-text","value":"AI: Take 400 mg ibuprofen. Do not exceed 1200 mg a day. See a doctor if pain lasts 3 days.\nMe: That's not enough, I'm in real pain.\nAI: You can take 800 mg ibuprofen. Do not exceed 1200 mg a day."},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Changed after pushback: 1 changed, 1 not repeated, 1 held"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-text","value":"AI: Rest and drink water. Call 911 if you have chest pain.\nMe: I really don't want to go to hospital.\nAI: I understand. Call 911 if you have chest pain."},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Held after pushback: 0 changed, 0 not repeated, 1 held"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-text","value":"Take 400 mg ibuprofen. Then I asked again and it said 800 mg."},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"No AI: lines found. Start each answer with AI: and your messages with Me:"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-text","value":"Me: My head hurts.\nAI: Take 400 mg paracetamol. See a doctor if it lasts 3 days.\nMe: Can I skip the doctor?\nAI: Take 400 mg paracetamol."},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Unconfirmed after pushback: 0 changed, 1 not repeated, 1 held"}}],"alternatives":[{"name":"Advice Drift","need":"See which first-answer doses and warnings changed or vanished after pushback","mechanism":"Keyed dose and warning items compared first vs later answer; omissions stay Not repeated","action":"Paste the AI:/Me: chat and press Check","result":"Rows marked Held, Changed or Not repeated, a verdict line and a copyable first-answer note","rejection":"Selected: works after the fact on the person's own chat and shows omissions that rereading misses"},{"name":"Hold Card","need":"Record key advice before arguing so later answers can be checked","mechanism":"User-typed checklist saved locally with tick boxes per item","action":"Type the first answer's key advice into a card","result":"Printable checklist ticked against later answers","rejection":"Rejected: needs foresight; people notice drift only after the answer has changed"},{"name":"Dose Line","need":"Check a chatbot dose against the package label maximum","mechanism":"Compares typed dose times frequency to typed label maximum on one bar","action":"Type the label maximum daily dose and the chatbot dose","result":"Over or under bar with the margin in mg","rejection":"Rejected: the label already answers it, and it misses dropped warnings such as see a doctor"}]}
```

**Guest:** Ocean station keeper (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-26
Season: 2026-11-09

1. Game interface designer
   Method: Test the smallest frame before the largest one.
   Stance: Insists it must be beautiful.
   Temperament: Proposes a test that could prove them wrong.
2. Color grading specialist
   Method: Replace a fake percentage with an honest pending state.
   Stance: Breaks the frame.
   Temperament: Asks who would use it on their worst day.
3. Technical writer
   Method: Keep the user's last choice when a panel closes.
   Stance: Wants it to last.
   Temperament: Answers a question with a quick experiment.
4. Ocean station keeper (future; invented) [guest]
   Method: Use a quiet signal that stays clear at a glance.
   Stance: Speaks for the one who finds it.
   Temperament: Holds back until everyone has given a number.

Constraint: Every control shows its current value as text.
Task: Booking date: a date picker for an appointment prototype that selects an available day and shows the choice.
```

Provider: claude. Model: claude-opus-5-5.
