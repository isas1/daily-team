# 2026-12-28: Ballot Spread

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-28: Planetarium presenter · Voice interface designer · Silversmith · Detail collector" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Big marathons are hard to get into, and a runner entering several ballots cannot see the combined chance of a place or the risk of being offered two races too close to run both

**Improvement:** One Plan press replaces separate arithmetic for any-place, two-or-more and each close pair; a bare percent is caught before it enters a total

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Error text stays beside the relevant action.

**Season:** 2026-11-09

**Decision:** List the marathon ballots you plan to enter and see your chance of a place and of clashing races.

<img src="cover.png" alt="Designed cover for Ballot Spread" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (17 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Why you can't get into big marathons anymore — https://cannyrun.com/evidence/why-you-cant-get-into-big-marathons/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-28/) · [artifact-1.html](artifact-1.html), led by Planetarium presenter. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**4 · Detail collector:** Trying it. Berlin 1/5 on 26 Sep, Chicago 1/4 on 10 Oct, London 1/20 on 25 Apr. Gap 8. Plan.

**3 · Silversmith:** Any place 43%. Two or more 7%. Clash: Berlin + Chicago 5%. The bracket sits under the two stems, and I can see why it's there.

**1 · Planetarium presenter:** That's the surprise. Adding Chicago took her from 24% to 43%, and it also bought a 1-in-20 chance of two acceptances she can't both run.

**2 · Voice interface designer:** Now the mistake. Someone pastes "Tokyo, 10%" from a forum thread. Or they swap it to 10/1.

**3 · Silversmith:** Then the plan stops. The error goes right beside Plan and names the line. No partial total that looks finished.

**2 · Voice interface designer:** And the message shows the format: "Line 1: enter places/applicants, like 1/10." They fix that one line and press Plan again. Gap stays where they left it.

**4 · Detail collector:** Keys only. Tab from Copy into the rail and arrow through the stems. Each stem says its name, its odds and its date.

**1 · Planetarium presenter:** Keep the label plain. "Clash", not "conflict risk index".

### Decision

List the marathon ballots you plan to enter and see your chance of a place and of clashing races.

Concept: Ballot Spread

- **Planetarium presenter:** the frame-breaking rule. The result never stops at "any place". It adds the chance of two or more places and the chance for each pair of races closer than Gap weeks.
- **Voice interface designer:** a line format that lasts (`Name, places/applicants, YYYY-MM-DD`). Race names wrap at 12ch on the rail, tested with "Rock 'n' Roll San Diego". No motion, so nothing depends on frame rate.
- **Silversmith:** counts-only input. A percent, a missing slash or places above applicants block Plan. A last pass removes every rail label except name and odds.
- **Detail collector:** focusable stems that reveal one race's line without leaving the season view. A full keyboard path runs Races, Gap, Plan, Copy, rail.

The usual approach is reading each race's ballot figures one at a time. Ballot Spread combines them in one press and flags close dates. Each race's chance is places/applicants. "Any place" is 1 − Π(1 − p). "Two or more" comes from a count distribution over the races. A pair clashes when the two dates are less than Gap × 7 days apart. Its clash chance is pᵢ × pⱼ.

### Build notes

1. Build one HTML page with these controls:
   - `solution-races`: a textarea for the race lines.
   - `solution-gap`: a number input, default 8.
   - `solution-plan`: a button. `solution-error` is an inline span directly beside it.
   - `solution-result`: an `aria-live` output with `solution-copy` beside it.
   - `solution-rail`: an inline SVG.

   Parse the lines and sort them by date. Reject percent values, a missing slash, places of 0, places above applicants and bad dates. Show a reject as "Line N: enter places/applicants, like 1/10" and clear the result.
2. Compute the three figures and round each percent with `Math.round`. Render the result as `Any place X%. Two or more Y%. Clash: A + B Z%.` List clash pairs in date order, separated by "; ". Write `No clash.` when no pair is within Gap. Checkpoint: Berlin 1/5 2027-09-26, Chicago 1/4 2027-10-10 and London 1/20 2027-04-25 with Gap 8 must give `Any place 43%. Two or more 7%. Clash: Berlin + Chicago 5%.`
3. Draw the rail as a Jan–Dec mono date axis. Each race is a 2px ink stem whose height is its chance, labeled with name and odds. Each clash pair gets an amber 2px bracket under the axis with its percent. Each stem is a focusable `<g tabindex="0">` with an `aria-label` of its line, and arrow keys move between stems. Save the last Races and Gap in localStorage. Copy puts the result text on the clipboard.

```json
{"schemaVersion":1,"name":"Ballot Spread","audience":"Runners entering several oversubscribed marathon ballots for one season","problem":"Big marathons are hard to get into, and a runner entering several ballots cannot see the combined chance of a place or the risk of being offered two races too close to run both","interaction":"Paste one line per race as Name, places/applicants, date, keep or change Gap weeks, press Plan, read the rail and result, press Copy","outcome":"One line gives any-place %, two-or-more %, and each close pair with its clash %; a season rail shows stems by date with amber brackets under clashing pairs","recovery":"A percent, missing slash or places above applicants blocks Plan; an error beside Plan names the line; fixing that line and pressing Plan again restores the result with Gap unchanged","mechanism":"Chance per race is places/applicants; any = 1 minus the product of misses; two-or-more from a count distribution; pairs under Gap×7 days get clash = product of their chances; lines without counts block the plan","difference":"Usual route is reading each race's ballot figures one at a time; Ballot Spread combines all ballots in one press and flags date pairs that per-race reading never shows","whyNow":"A Hacker News post on 2026-12-28 is titled about not getting into big marathons; only the title and a Comments summary are saved, so no figures or workarounds from it are claimed","sourceIds":["3ad717ccec9ab5b2643095e3"],"evidenceStatus":"sourced","proof":{"workaround":"Saved material names only the problem; the known route is reading each race's ballot numbers separately and judging them one by one","gap":"No single view combines several ballots or flags two races closer than a recovery gap that could both draw","improvement":"One Plan press replaces separate arithmetic for any-place, two-or-more and each close pair; a bare percent is caught before it enters a total","signal":"Why you can't get into big marathons anymore"},"craft":{"rule":"Planetarium presenter, break the frame: the result never stops at any-place; it adds two-or-more and a clash % for every pair under Gap weeks, so adding a ballot can raise both entry odds and a visible conflict","design":"Work surface: season rail, Jan-Dec mono date axis, 2px ink stems sized by chance, amber 2px clash brackets below. Phone: Races, Gap+Plan with error beside, result+Copy pinned, rail. Mono figures, sans labels, ink on paper, blue focus, red error. Under 40 words. No motion","trial":{"start":"Fresh page, Races empty, Gap 8","action":"Races: Berlin, 1/5, 2027-09-26 / Chicago, 1/4, 2027-10-10 / London, 1/20, 2027-04-25; press Plan","result":"Any place 43%. Two or more 7%. Clash: Berlin + Chicago 5%. Amber bracket joins Berlin and Chicago stems","mistake":"Pasting a forum figure: Tokyo, 10%, 2027-03-07, then Plan","recovery":"Error beside Plan names line 1; change it to Tokyo, 1/10, 2027-03-07 and press Plan; result returns, Gap stays 8"}},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-races","value":"Berlin, 1/5, 2027-09-26\nChicago, 1/4, 2027-10-10\nLondon, 1/20, 2027-04-25"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Any place 43%. Two or more 7%. Clash: Berlin + Chicago 5%."}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-races","value":"Tokyo, 1/10, 2027-03-07\nSydney, 1/2, 2027-08-29"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Any place 55%. Two or more 5%. No clash."}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-races","value":"Tokyo, 10%, 2027-03-07"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-error","text":"Line 1: enter places/applicants, like 1/10"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-races","value":"Tokyo, 1/10, 2027-03-07"},{"action":"click","target":"solution-plan"}],"expect":{"target":"solution-result","text":"Any place 10%. Two or more 0%. No clash."}}],"alternatives":[{"name":"Ballot Spread","need":"See combined odds of a place across several ballots and which pairs could both draw too close together","mechanism":"Product of misses for any place, count distribution for two or more, pair products for dates under Gap weeks","action":"Paste race lines with places/applicants and dates, press Plan","result":"Any-place %, two-or-more %, clash pairs with %, and a season rail with brackets","rejection":"Selected: one press replaces per-race arithmetic and shows a conflict the usual route hides"},{"name":"Qualify Gap","need":"Know how far a recent finish time is from a race's time standard instead of entering a ballot","mechanism":"Subtracts the typed standard from the typed finish time and reports minutes and seconds to cut","action":"Type a finish time and the standard for one race, press Compare","result":"Margin to the standard in minutes and seconds","rejection":"Rejected: one subtraction, standards vary by race and age, and the saved source names no qualifying route"},{"name":"Wait Ladder","need":"Know which year repeated ballots for one race are likely to succeed","mechanism":"Cumulative chance over years from a typed yearly chance, capped by a typed guaranteed-entry year if the race offers one","action":"Type yearly places/applicants and an optional guarantee year, press Project","result":"Year-by-year cumulative chance and the year it passes 50%","rejection":"Rejected: single race only, and guarantee schemes are race-specific details the saved material does not give"}]}
```

**Guest:** Detail collector (archetype; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-28
Season: 2026-11-09

1. Planetarium presenter [new]
   Method: Hand the controls to someone else and stay silent for two minutes. [new]
   Stance: Breaks the frame.
   Temperament: Prefers a clear label to a clever one.
2. Voice interface designer [new]
   Method: Keep the animation speed stable across frame rates.
   Stance: Wants it to last.
   Temperament: Tests the longest label in the room.
3. Silversmith
   Method: Use the last pass to remove visual and code clutter.
   Stance: Insists it must be beautiful.
   Temperament: Rejects a claim until the state can be shown.
4. Detail collector (archetype; invented) [guest]
   Method: Reveal a useful detail without losing the overview.
   Stance: Speaks for the one who finds it.
   Temperament: Insists on trying it with keys only.

Constraint: Error text stays beside the relevant action.
Task: Launch countdown: a countdown for a product launch page that shows time remaining and changes state when the launch arrives.
```

Provider: claude. Model: claude-opus-5-5.
