# 2026-12-19: Fail or Ask

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-19: Voice interface designer · Kite maker · Simulation modeller · Mars relay technician" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** AI tools reproduce inaccessible patterns, and automated testing cannot detect everything, so a clean automated count can be read as finished while human checks remain

**Improvement:** One paste of the raw snippet, with no build or page load, gives proven faults plus a counted list of manual checks, and a 0-fail result with open checks shows Not done instead of a clean pass

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** A pending action can finish without a layout jump.

**Season:** 2026-11-09

**Decision:** Paste HTML from an AI tool, press Check, and see which faults are proven and which need a person.

<img src="cover.png" alt="Designed cover for Fail or Ask" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (16 items)
- smashing: fetched (16 items)
- hacker-news: fetched (20 items)
- Problem source: The Accessibility Debt Of Vibe Coding — https://smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-19/) · [artifact-1.html](artifact-1.html), led by Voice interface designer. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**3 · Simulation modeller:** Sample. `<div onclick="save()">Save</div><input placeholder="Email">`. Two fails. Div has no keyboard access, placeholder isn't a label.

**1 · Voice interface designer:** It reads right. "Save: can't reach with Tab." I'd act on that.

**3 · Simulation modeller:** Test that could break me: `<label>Email <input></label>`. Wrapped label, no for attribute. If that fails, my label check is wrong.

**4 · Mars relay technician:** Now a clean one. An image with real alt, a div with role button and tabindex 0. Zero fail. What does the line say?

**2 · Kite maker:** Everyone's given numbers, so here's mine. I handed it to someone and kept quiet for two minutes. They saw "0 fail" and closed the tab. That's the mistake.

**4 · Mars relay technician:** Then zero fail with a queue isn't a pass. The line says `0 fail, 2 to check. Not done.`

**1 · Voice interface designer:** And the Ask rows say what to try. "Press Enter and Space on Go."

**4 · Mars relay technician:** That demo changed my mind on one thing. Alt text with words in it doesn't pass. It queues: "Does the alt match the image?"

**3 · Simulation modeller:** Fine. And plain text with no tags gives an error, never a fake clean result.

### Decision

Paste HTML from an AI tool, press Check, and see which faults are proven and which need a person.

Concept: Fail or Ask

- **Voice interface designer:** wrote the finding wording as user outcomes, for example "Can't reach with Tab" and "Press Enter and Space".
- **Kite maker:** ran the silent handoff that showed "0 fail" being read as a pass, and set the two-lane form.
- **Simulation modeller:** limited the tool to four decidable checks, required the wrapped-label pass, and required the no-tags error.
- **Mars relay technician:** set `craft.rule`. An item enters Fail only when the markup decides it. Otherwise it stays queued in Ask. Any queue makes the verdict `Not done`.

### Build notes

1. Build one offline HTML page with these controls:
   - `solution-html`: textarea.
   - `solution-check`: button.
   - `solution-result`: count line, fixed 2.5rem height.
   - `solution-error`: error line, fixed height.
   - `solution-copy`: button.
   - `solution-fail` and `solution-ask`: the two lanes.

   The Check button keeps its width while its label shows "Checking". Reserve the result and error heights so that a pending check settles with no layout jump.

2. Parse the input with DOMParser. Add a fault to Fail only when the markup decides it. Put undecidable items in Ask, such as images with non-empty alt and clickable divs with role="button" and tabindex 0. If no element parses, write an error to `solution-error` and leave the lanes unchanged.

3. Write the count line as `N fail, M to check`. Append `. Not done` when N is 0 and M is more than 0. Copy puts the count line and both lanes on the clipboard as plain text.

   First case:
   - Fill `solution-html` with `<div onclick="save()">Save</div><input placeholder="Email">`.
   - Click `solution-check`.
   - `solution-result` shows `2 fail, 0 to check`.

```json
{"schemaVersion":1,"name":"Fail or Ask","audience":"Developers and reviewers shipping HTML components produced by AI coding tools","problem":"AI tools reproduce inaccessible patterns, and automated testing cannot detect everything, so a clean automated count can be read as finished while human checks remain","interaction":"Paste the generated HTML into the textarea, press Check, read the Fail and Ask lanes, press Copy","outcome":"A count line such as 2 fail, 0 to check, a Fail lane naming what a user cannot do, and an Ask lane of questions a person must answer; 0 fail with any queue reads Not done","recovery":"Text with no HTML tags shows an error in place and leaves the lanes unchanged; pasting markup and pressing Check again clears the error and fills the result","mechanism":"DOMParser reads the snippet; four decidable checks (clickable non-control, unlabeled field, nameless button or link, missing alt or tabindex above 0) add Fail items; undecidable items such as worded alt text or role=button divs go to Ask; any Ask item turns a 0-fail verdict into Not done","difference":"Baseline is an automated scan of a built page. This takes the raw generated snippet before a build, and it keeps manual checks counted beside the faults, so a zero-fault result cannot read as a pass","whyNow":"The 2026-12-17 Smashing article says AI tools reproduce inaccessible design patterns and discusses what automated testing can and cannot detect; this is one article, not measured demand","sourceIds":["e23446e783f68106d037f930"],"evidenceStatus":"sourced","proof":{"workaround":"Automated accessibility testing of the built page, which the source names as able to detect only part of the problems","gap":"A scan result lists the faults it found but does not list the checks it could not make, so a clean result can read as done","improvement":"One paste of the raw snippet, with no build or page load, gives proven faults plus a counted list of manual checks, and a 0-fail result with open checks shows Not done instead of a clean pass","signal":"Learn why AI tools reproduce inaccessible design patterns"},"craft":{"rule":"Mars relay technician: separate queued work from started work. An item enters Fail only when markup decides it; otherwise it stays in Ask and counts. Verdict state changes: 0 fail with M>0 becomes Not done, never a pass, and worded alt text queues instead of passing","design":"Work surface: two-lane ledger under the HTML box, red Fail left, amber Ask right, proven and pending side by side. Phone: HTML, Check, pinned result+Copy, Fail, Ask. Mono markup, sans labels, ink on paper, blue focus. Under 40 words. No motion; fixed result height","trial":{"start":"Fresh page, empty textarea, result line blank, both lanes empty","action":"Paste <img src=\"a.png\" alt=\"Team at the launch\"><div role=\"button\" tabindex=\"0\" onclick=\"go()\">Go</div> and press Check","result":"Result reads 0 fail, 2 to check. Not done; Ask lane shows Does the alt match the image and Press Enter and Space on Go; Fail lane empty","mistake":"User pastes plain text, Save button here, with no tags, or reads 0 fail and stops before the Not done suffix","recovery":"Error line shows No HTML tags found and lanes keep their prior state; pasting <button aria-label=\"Close\"><svg></svg></button> and Check clears the error and shows 0 fail, 0 to check"}},"alternatives":[{"name":"Fail or Ask","need":"Know which accessibility faults generated markup proves and which checks still need a person","mechanism":"Four decidable markup checks fill Fail; undecidable items queue in Ask; a queue blocks a pass verdict","action":"Paste generated HTML and press Check","result":"Count line with Not done when only queued checks remain, plus Fail and Ask lanes in user-outcome wording","rejection":"Selected: it checks the real output with no build step and keeps the manual checks counted next to the faults"},{"name":"Key Walk","need":"See whether every clickable element is reachable by keyboard","mechanism":"Computes Tab order from tabindex and native focusable elements and marks clickable elements that receive no Tab stop","action":"Paste HTML and press Walk","result":"Ordered numbered list of Tab stops, with unreachable clickable elements shown as skipped","rejection":"Covers one pattern only, and static markup cannot see CSS reordering, so the order shown can be wrong"},{"name":"Prompt Guard","need":"Ask the AI for accessible output before it generates","mechanism":"Maps a chosen component type to a fixed list of accessibility requirements written as prompt text","action":"Choose form, modal or menu","result":"Requirement text ready to copy into the AI prompt","rejection":"Never inspects the generated markup, so it cannot show whether the AI followed the requirements"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-html","value":"<div onclick=\"save()\">Save</div><input placeholder=\"Email\">"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"2 fail, 0 to check"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-html","value":"<img src=\"a.png\" alt=\"Team at the launch\"><div role=\"button\" tabindex=\"0\" onclick=\"go()\">Go</div>"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"0 fail, 2 to check. Not done"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-html","value":"Save button here"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"No HTML tags found. Paste markup that starts with <."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-html","value":"<button aria-label=\"Close\"><svg></svg></button>"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"0 fail, 0 to check"}}]}
```

**Guest:** Mars relay technician (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-19
Season: 2026-11-09

1. Voice interface designer [new]
   Method: Give a tester a goal instead of an instruction and watch the route they take. [new]
   Stance: Defends the material.
   Temperament: Asks who would use it on their worst day.
2. Kite maker [new]
   Method: Hand the controls to someone else and stay silent for two minutes. [new]
   Stance: Pushes toward the strange.
   Temperament: Holds back until everyone has given a number.
3. Simulation modeller [new]
   Method: Use the last pass to remove visual and code clutter.
   Stance: Cuts until only the core is left.
   Temperament: Proposes a test that could prove them wrong.
4. Mars relay technician (future; invented) [guest]
   Method: Separate queued work from work that has actually started.
   Stance: Guards the feeling it leaves behind.
   Temperament: Changes their mind after a useful demonstration.

Constraint: A pending action can finish without a layout jump.
Task: Undo edit: an undo control for a canvas editor that restores the previous change and shows what came back.
```

Provider: claude. Model: claude-opus-5-5.
