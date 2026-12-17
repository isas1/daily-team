# 2026-12-17: Patch Line

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-17: Seismologist · Puzzle setter · Hydrologist · Asteroid workshop tutor" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** PgBouncer 1.26.2 fixes 10 CVEs; an operator must find which of their hosts run an earlier version and pass that list on for patching

**Improvement:** One paste and one Check give the named hosts below 1.26.2 and a Copy; the 1.9.0 text-sort mistake and a 1.26 threshold passing 1.26.1 are both prevented

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** An empty state offers one clear action.

**Season:** 2026-11-09

**Decision:** Paste each host with its PgBouncer version, press Check, and get the hosts below 1.26.2 to copy.

<img src="cover.png" alt="Designed cover for Patch Line" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (15 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: PgBouncer 1.26.2 fixes 10 CVEs, including login with the password 'MD5' — https://www.pgbouncer.org/changelog.html

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-17/) · [artifact-1.html](artifact-1.html), led by Seismologist. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

1. **Puzzle setter:** Sample. `db1 1.26.1`, `db2 1.26.2`, `db3 1.9.0`. Fixed in 1.26.2. Press Check.

2. **Hydrologist:** Show me the state.

3. **Puzzle setter:** db3 then db1 above the line, db2 below it. Result reads "2 of 3 below 1.26.2: db3, db1". A text sort would have put db3 last and called it current.

4. **Hydrologist:** Counterexample to your counterexample. Someone types "1.26" in Fixed in. Missing patch counts as zero, so 1.26.1 lands on the safe side. Wrong, and silent.

5. **Seismologist:** Which matters more, accepting short input or refusing it?

6. **Puzzle setter:** Refuse it at the border. Fixed in needs three numbers. Host versions can be short; the threshold cannot.

7. **Asteroid workshop tutor:** Then the error names the fix: "Fixed in needs three numbers, like 1.26.2". Nine words, with the answer in it.

8. **Seismologist:** And a host line with no version stops the check too. No guess for that host.

9. **Hydrologist:** Fine. Error replaces the result, the line stays empty, the hosts stay typed. Correct the field, press Check, the line comes back.

### Decision

Paste each host with its PgBouncer version, press Check, and get the hosts below 1.26.2 to copy.

Concept: Patch Line

- **Seismologist:** Sets the one action and its payload: Check produces the below-threshold host list, and Copy copies exactly that list.
- **Puzzle setter:** Supplies `craft.rule`, the border check. Numeric part-by-part comparison, equality counts as fixed, and the threshold must have three parts.
- **Hydrologist:** Supplies the spatial form, hosts sorted by numeric version with one 2px line at the fixed version. Also raised the short-threshold objection that became the validation.
- **Asteroid workshop tutor:** Cut the labels to "Hosts", "Fixed in", "Check" and "Copy". Wrote the empty-state line and the error wording.

### Build notes

1. One HTML file with no network calls. Controls: `solution-hosts` (textarea, label "Hosts"), `solution-fixed` (text input, label "Fixed in", default `1.26.2`), `solution-check` (button), `solution-result` (output line, `aria-live="polite"`), `solution-copy` (button), and `solution-line` (sorted list). Empty state: `solution-result` reads "Paste one host and version per line." Ctrl+Enter in the textarea runs Check. Persist both inputs in localStorage.
2. Parsing: first token is the host. Version is the first `\d+(\.\d+)*` run after it, so `1.24.1-1.pgdg120+1` reads as 1.24.1. Missing host parts count as 0. Fixed in must match `^\d+\.\d+\.\d+$`. A line with no version errors as "Line N: no version for HOST". Compare part by part as integers. Equal to Fixed in counts as fixed. Sort ascending numerically, with ties keeping input order.
3. Output: "K of N below FIXED: host, host" in ascending version order, or "0 of N below FIXED". Render `solution-line` as mono rows with a 2px rule labeled with the fixed version between the last below row and the first fixed row. On error, clear the list and write the error in red in `solution-result`. Copy copies the below hosts one per line. First case: fill `solution-hosts` with `db1 1.26.1`, `db2 1.26.2`, `db3 1.9.0` on three lines, click `solution-check`, and expect `solution-result` to read "2 of 3 below 1.26.2: db3, db1". No motion.

```json
{"schemaVersion":1,"name":"Patch Line","audience":"Operators who run PgBouncer on several hosts","problem":"PgBouncer 1.26.2 fixes 10 CVEs; an operator must find which of their hosts run an earlier version and pass that list on for patching","interaction":"Paste one host and version per line, keep or edit Fixed in (1.26.2), press Check, press Copy","outcome":"A count and ordered list of hosts below the fixed version, a sorted list split by one line at that version, and a copyable host list","recovery":"Invalid Fixed in or a line with no version shows a red error in the result line; inputs stay; correcting and pressing Check restores the list","mechanism":"Versions compared as integer parts left to right; package suffixes ignored after x.y.z; equal counts as fixed; threshold must have three parts; rows sorted numerically with a rule at the threshold","difference":"Nearest usual approach is reading versions by eye or sort -V; Patch Line splits at the threshold, names the hosts below it and copies them, and refuses a two-part threshold that would pass 1.26.1","whyNow":"A Hacker News item dated 2026-12-17 reports PgBouncer 1.26.2 fixing 10 CVEs. The saved text gives no affected range, so the tool treats every version below the entered fixed version as needing upgrade.","sourceIds":["2a1788c4296b0e2193212890"],"evidenceStatus":"sourced","craft":{"rule":"Puzzle setter's border check: compare at the smallest unit, part by part as integers. Equal to threshold counts as fixed and a two-part threshold is refused. This moves 1.9.0 below the line, though it text-sorts above 1.26.2.","design":"Work surface: hosts sorted by numeric version, one 2px labeled rule at Fixed in. Phone: Hosts, Fixed in+Check, result+Copy pinned, then the line list. Mono hosts and versions, sans labels. Ink on paper, red error, blue focus. Under 25 words. No motion","trial":{"start":"Fresh page, Fixed in 1.26.2, Hosts empty, result reads Paste one host and version per line.","action":"Hosts: db1 1.26.1, db2 1.26.2, db3 1.9.0 on three lines; press Check","result":"Result reads 2 of 3 below 1.26.2: db3, db1. List shows db3 1.9.0 and db1 1.26.1 above the 1.26.2 rule and db2 below it","mistake":"Fixed in edited to 1.26, which would place 1.26.1 on the fixed side","recovery":"Check shows Fixed in needs three numbers, like 1.26.2 and clears the list. Typing 1.26.2 and pressing Check restores the split with hosts unchanged."}},"alternatives":[{"name":"Patch Line","need":"Know which hosts run PgBouncer below 1.26.2","mechanism":"Numeric part comparison against a three-part threshold, sorted list split by one rule","action":"Paste host and version lines, press Check","result":"Count and names of hosts below 1.26.2, copyable list","rejection":"Selected: the saved title states the fixed version, and the task needs only the operator's own host list"},{"name":"Config Scan","need":"Find pgbouncer.ini settings exposed to the MD5 login issue","mechanism":"Parse ini lines and flag auth settings","action":"Paste pgbouncer.ini, press Scan","result":"Flagged settings per file","rejection":"Rejected: saved material does not say which settings the CVE depends on, so flags would be invented"},{"name":"Rollout Ticks","need":"Track which hosts have been upgraded during a patch window","mechanism":"Host list with persistent ticks and a remaining count","action":"Type hosts, tick each one after upgrading","result":"Remaining host count saved across reloads","rejection":"Rejected: it assumes the below-threshold list is already known; finding that list is the first step"}],"proof":{"workaround":"Read each host's version and compare it to 1.26.2 by eye, or sort the versions with sort -V","gap":"Plain text sort places 1.9.0 above 1.26.2; sort -V orders versions but does not mark the threshold or produce the list of hosts below it","improvement":"One paste and one Check give the named hosts below 1.26.2 and a Copy; the 1.9.0 text-sort mistake and a 1.26 threshold passing 1.26.1 are both prevented","signal":"PgBouncer 1.26.2 fixes 10 CVEs, including login with the password 'MD5'"},"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-hosts","value":"db1 1.26.1\ndb2 1.26.2\ndb3 1.9.0"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"2 of 3 below 1.26.2: db3, db1"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-hosts","value":"pg-a 1.24.1-1.pgdg120+1\npg-b 1.26.2"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"1 of 2 below 1.26.2: pg-a"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-hosts","value":"db1 1.26.1\ndb2 1.26.3"},{"action":"fill","target":"solution-fixed","value":"1.26"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Fixed in needs three numbers, like 1.26.2"}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-fixed","value":"1.26.2"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"1 of 2 below 1.26.2: db1"}}]}
```

**Guest:** Asteroid workshop tutor (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-17
Season: 2026-11-09

1. Seismologist [new]
   Method: Keep a list of every guessed number and replace one guess per pass. [new]
   Stance: Defends the material.
   Temperament: Keeps asking which action matters most.
2. Puzzle setter [new]
   Method: Check the border and surface at the smallest size.
   Stance: Guards the feeling it leaves behind.
   Temperament: Interrupts with a counterexample, then listens.
3. Hydrologist [new]
   Method: Change one input at a time and write down everything that moved. [new]
   Stance: Pushes toward the strange.
   Temperament: Rejects a claim until the state can be shown.
4. Asteroid workshop tutor (future; invented) [guest]
   Method: Teach the action through its first useful result.
   Stance: Cuts until only the core is left.
   Temperament: Tests the longest label in the room.

Constraint: An empty state offers one clear action.
Task: First project: an empty state for a workspace that explains the next action and lets someone create a first project.
```

Provider: claude. Model: claude-opus-5-5.
