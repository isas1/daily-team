# 2027-01-01: Whole Hunk

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2027-01-01: Cognitive psychologist · Optical technician · Captioning editor · Cloud city inspector" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** A raw git diff carries removed and unchanged context lines too, so a key deleted in a change can leave the machine while the current files no longer show it

**Improvement:** A key on a removed line is listed after one paste and one Check, where a current-file scan reports zero and finding it needs a manual search of git history

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** Every field keeps its label visible.

**Season:** 2026-11-09

**Decision:** Paste a git diff, and it lists every key inside it that you should replace, deleted lines included.

<img src="cover.png" alt="Designed cover for Whole Hunk" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (14 items)
- smashing: fetched (15 items)
- hacker-news: fetched (20 items)
- Problem source: Codex Desktop sends raw Git diffs to analytics with analytics disabled — https://github.com/openai/codex/issues/71902

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2027-01-01/) · [artifact-1.html](artifact-1.html), led by Cognitive psychologist. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**2 · Optical technician:** Sample. `config.py`, the line `-AWS_KEY = "AKIAIOSFODNN7EXAMPLE"`, then `+AWS_KEY = os.environ["AWS_KEY"]`. I predicted zero. It says Rotate 1.

**4 · Cloud city inspector:** Good. That's the edge. Added-lines-only would say zero, and the person would keep a live key.

**3 · Captioning editor:** Stranger's next move: they paste the file itself, not the diff. No `@@`, no plus or minus. Then what?

**1 · Cognitive psychologist:** Then it must refuse, not report zero. Zero would read as safe.

**3 · Captioning editor:** So the error names the fix: "No diff hunks. Paste git diff output." The stranger knows what to paste next.

**4 · Cloud city inspector:** One more edge. They'll paste the rotate list into a ticket. If it holds the full key, we leak it a second time.

**2 · Optical technician:** Quick test. First four characters plus an ellipsis, and the key is still recognizable. `AKIA…` plus the file name is enough to find it.

**1 · Cognitive psychologist:** Then the masked list is the copy. The full value is never in the DOM after Check.

### Decision

Paste a git diff, and it lists every key inside it that you should replace, deleted lines included.

Concept: Whole Hunk

**Contributions:**
- **Cloud city inspector:** the rule that every hunk line counts as sent, plus masking in the copy.
- **Optical technician:** the removed-key trial and the predict-then-compare sample.
- **Captioning editor:** the file-instead-of-diff mistake and an error text that names the fix.
- **Cognitive psychologist:** the framed-hunk surface and the zero and context-only extreme checks.

### Build notes

1. **Markup.** Build one HTML file with these controls:
   - label "Diff" and textarea `solution-diff`
   - button `solution-check`, labeled Check
   - output `solution-result`, `aria-live="polite"`, fixed height
   - button `solution-copy`, labeled Copy
   - error `solution-error`, `role="alert"`
   - surface `solution-frames`

   Ctrl+Enter in the textarea runs Check.
2. **Check logic.**
   - Split the diff on `diff --git` and take each file name from `+++ b/`.
   - Keep the lines after each `@@` header. Classify each line by its first character: `-` removed, `+` added, space context.
   - If no `@@` is found, show the error in `solution-error`, clear `solution-result` and clear the frames.
   - Match patterns in this order:
     1. AWS key `AKIA[0-9A-Z]{16}`
     2. GitHub token `ghp_[A-Za-z0-9]{36}`
     3. private key `-----BEGIN .*PRIVATE KEY-----`
     4. Slack `xox[abprs]-\S+`
     5. a case-insensitive generic rule `(password|secret|token|api[_-]?key)\s*[:=]\s*["']?([^\s"']{8,})`, labeled Password or Token
   - Skip a generic hit whose value already matched a specific pattern.
   - Dedupe by value. Each entry reads "Kind in file, side line". Join entries with "; " after "Rotate N: ".
   - With no hits, the result reads "Rotate 0: no secret shapes found".
   - A successful Check clears `solution-error`.
3. **Surface, copy and first case.**
   - Draw each hunk as a 1px ink frame.
   - Draw each line as a 3px bar: gray for context, ink for removed, blue for added.
   - Mark each secret line with a 2px red tick and a mono masked label: the first four characters plus an ellipsis.
   - Copy writes the masked list only. The full value is never kept in the DOM.
   - First case: fill `solution-diff` with the config.py diff from the trial, then click `solution-check`. `solution-result` must read exactly "Rotate 1: AWS key in config.py, removed line".

```json
{"schemaVersion":1,"name":"Whole Hunk","audience":"Developers who used Codex Desktop with analytics off and whose raw git diffs may have been sent","problem":"A raw git diff carries removed and unchanged context lines too, so a key deleted in a change can leave the machine while the current files no longer show it","interaction":"Paste git diff output into Diff, press Check or Ctrl+Enter, read the framed hunks and result, press Copy for the masked rotate list","outcome":"A Rotate N line naming each credential-shaped string once with its kind, file and side (removed, context, added), plus red ticks in the hunk frames and a masked copyable list","recovery":"Text without @@ hunks shows 'No diff hunks. Paste git diff output.' and clears the result; pasting a real diff and pressing Check clears the error and shows the rotate list","mechanism":"Diff split by file and @@ hunks; every hunk line classified by first character; ordered patterns (AWS, GitHub, private key, Slack, generic) matched on all sides; hits deduped by value; values masked to four characters before display","difference":"Baseline is running a secret scanner such as gitleaks on the current files; a key removed in the diff is gone from those files and is missed, while Whole Hunk lists it from the pasted diff in one Check","whyNow":"A Hacker News item on 2027-01-01 links a GitHub issue titled that Codex Desktop sends raw Git diffs with analytics disabled; only the title is saved, so scope, versions and frequency are unknown","sourceIds":["845a16820c0914c79e58a3fa"],"evidenceStatus":"sourced","proof":{"workaround":"No workaround is named in the saved material; the nearest usual approach is scanning the current working tree with a secret scanner such as gitleaks","gap":"The current files no longer contain keys that sat on removed lines of the diff, so a scan of those files cannot list them as sent","improvement":"A key on a removed line is listed after one paste and one Check, where a current-file scan reports zero and finding it needs a manual search of git history","signal":"Codex Desktop sends raw Git diffs to analytics with analytics disabled"},"craft":{"rule":"Cloud city inspector, check the weakest edge: every hunk line, including removed and context edges, counts as sent. A key on a minus line moves from ignored to Rotate, so a diff that deletes a key yields Rotate 1, not 0","design":"Work surface: framed hunks, 3px line bars, gray context, ink removed, blue added, 2px red tick and mono masked label per secret. Phone: Diff, Check, pinned result+Copy, error, frames. Mono values, sans labels, ink on paper, red error, blue focus. Under 35 words. No motion","trial":{"start":"Fresh page, empty Diff; sample config.py diff where the AWS key AKIAIOSFODNN7EXAMPLE is removed and replaced by os.environ","action":"Paste diff --git a/config.py b/config.py, --- a/config.py, +++ b/config.py, @@ -1,3 +1,3 @@, ' import os', -AWS_KEY = \"AKIAIOSFODNN7EXAMPLE\", +AWS_KEY = os.environ[\"AWS_KEY\"], press Check","result":"Result reads 'Rotate 1: AWS key in config.py, removed line'; the config.py frame shows a red tick on the removed bar labeled AKIA…","mistake":"Pasting the file itself, AWS_KEY = \"AKIAIOSFODNN7EXAMPLE\", with no @@ header or +/- lines, then pressing Check","recovery":"Error reads 'No diff hunks. Paste git diff output.' and the result stays empty; paste a real diff, press Check, and the error clears and the rotate list returns"}},"alternatives":[{"name":"Whole Hunk","need":"Know which credentials a possibly sent raw diff contained, including ones deleted in the change","mechanism":"Classify every hunk line by side, match ordered credential patterns on all sides, dedupe and mask","action":"Paste git diff output and press Check","result":"Rotate N list with kind, file and side per key, red ticks in framed hunks, masked Copy","rejection":"Selected: it answers the next step (what to replace) offline, and the removed-line rule gives a result a current-file scan cannot"},{"name":"Redact Before","need":"Share a diff without exposing credentials","mechanism":"Replace matched credential strings in the diff with placeholders","action":"Paste a diff and press Redact","result":"A redacted diff ready to copy","rejection":"Rejected: the report says the app sends diffs itself, so redacting a pasted copy does not stop the reported sending"},{"name":"Payload Proof","need":"Confirm that diff content appeared in outgoing analytics","mechanism":"Search a captured request log for diff headers and hunk markers","action":"Paste a captured network log and press Find","result":"List of requests that contain diff bodies","rejection":"Rejected: needs capture tooling, and the saved material gives no payload format to match against"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-diff","value":"diff --git a/config.py b/config.py\n--- a/config.py\n+++ b/config.py\n@@ -1,3 +1,3 @@\n import os\n-AWS_KEY = \"AKIAIOSFODNN7EXAMPLE\"\n+AWS_KEY = os.environ[\"AWS_KEY\"]"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Rotate 1: AWS key in config.py, removed line"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-diff","value":"diff --git a/deploy.sh b/deploy.sh\n--- a/deploy.sh\n+++ b/deploy.sh\n@@ -4,2 +4,3 @@\n export GH_TOKEN=ghp_abcdefghijklmnopqrstuvwxyz0123456789\n+echo done"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Rotate 1: GitHub token in deploy.sh, context line"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-diff","value":"AWS_KEY = \"AKIAIOSFODNN7EXAMPLE\""},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-error","text":"No diff hunks. Paste git diff output."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-diff","value":"diff --git a/app.env b/app.env\n--- a/app.env\n+++ b/app.env\n@@ -1,1 +1,2 @@\n DEBUG=false\n+password = hunter2hunter2"},{"action":"click","target":"solution-check"}],"expect":{"target":"solution-result","text":"Rotate 1: Password in app.env, added line"}}]}
```

**Guest:** Cloud city inspector (future; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2027-01-01
Season: 2026-11-09

1. Cognitive psychologist [new]
   Method: Set every control to its extreme and check the result still makes sense. [new]
   Stance: Insists it must be beautiful.
   Temperament: Builds a rough version rather than discuss it.
2. Optical technician
   Method: Ask a visitor to predict the outcome before showing it, then compare the two. [new]
   Stance: Breaks the frame.
   Temperament: Answers a question with a quick experiment.
3. Captioning editor [new]
   Method: Explain the project in three captions, then cut the one nobody needs. [new]
   Stance: Wants it to last.
   Temperament: Asks what a stranger would expect next.
4. Cloud city inspector (future; invented) [guest]
   Method: Check the weakest edge before adding another layer.
   Stance: Speaks for the one who finds it.
   Temperament: Restates the goal whenever the talk drifts.

Constraint: Every field keeps its label visible.
Task: Unread count: a badge for an inbox that updates when messages arrive or someone marks them read.
```

Provider: claude. Model: claude-opus-5-5.
