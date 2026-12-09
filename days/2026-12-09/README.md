# 2026-12-09: Settled Deal

[Today](../../README.md) · [Archive](../../ARCHIVE.md)

<img src="team.png" alt="Team for 2026-12-09: Camera operator · Game interface designer · Air traffic controller · Stone swallow" width="100%">

**Task:** Find a documented problem and build one offline tool that completes the real task. Use a reviewed brief if live leads lack a concrete problem.

**Problem:** Windows 11 Solitaire shows ads and asks $19.99 a year to remove them, so a short game comes with an ad or a recurring fee

**Improvement:** A reviewer can load the page offline, play a full deal and see no ads, no payment prompt and no network requests; the same deal number gives the same layout on reload

**Check:** Browser passed both inputs, error feedback and recovery. Phone fit and keyboard replay passed.

**Constraint:** The component fits a narrow phone frame.

**Season:** 2026-11-09

**Decision:** You type a deal number and play Klondike by tapping cards; each card goes where it fits.

<img src="cover.png" alt="Designed cover for Settled Deal" width="100%">

[Cover art direction](cover.json) · [Cover source](cover.html)

## Feed evidence

- github-trending: fetched (18 items)
- smashing: fetched (14 items)
- hacker-news: fetched (20 items)
- Problem source: Solitaire shows ads on Windows 11, charges $19.99 a year to remove them — https://www.windowslatest.com/2026/12/09/solitaire-was-free-from-windows-3-0-to-windows-7-now-it-shows-mattress-ads-on-windows-11-and-wants-19-99-a-year-to-go-ad-free-on-one-pc-and-some-paying-players-say-ads-came-back/

[Saved planning input](planning-input.json)

## Asset

<a href="artifact-1.html"><img src="artifact-1.png" alt="Screenshot of artifact-1.html" width="100%"></a>

[Use it](https://isas1.github.io/daily-team/2026-12-09/) · [artifact-1.html](artifact-1.html), led by Camera operator. Model: claude-opus-5-5.

## The session

### Pitch

### Clash

**1 · Camera operator:** Trying it. Deal 7, Draw 3, press Stock once. Status reads Deal 7, Moves 1, Stock 21. Tab lands on the waste card, Enter plays it.

**4 · Stone swallow:** After that Enter, the board rests. One frame. Nothing moves while you look.

**3 · Air traffic controller:** Here is the slip. Mid-game, I select the deal box to check the number, type 0, press Deal. Does my game vanish?

**2 · Game interface designer:** It shouldn't. Bad input keeps the board and says why: "Deal number must be 1 to 32000." Moves and Stock stay put.

**3 · Air traffic controller:** Then autoplay. A red 3 goes up while a black 2 sits in a column. Now I can't place that 2 anywhere useful.

**4 · Stone swallow:** So the rest is stricter. A card goes up alone only if both opposite-color foundations are within one rank. That red 3 waits.

**1 · Camera operator:** And Undo takes back the move and its settle together. One press. No half frames.

**2 · Game interface designer:** Familiar layout, keep it. The strange part stays in the numbers.

### Decision

You type a deal number and play Klondike by tapping cards; each card goes where it fits.

Concept: Settled Deal

Contributions:
- **Camera operator:** the keyboard path. Every face-up card, the stock and every control is a native button or input. Tab follows columns left to right. Enter plays a card. The empty table stays quiet, with no accent color except focus.
- **Game interface designer:** numbered deals from 1 to 32000 with a seeded shuffle, so any deal can be replayed. A status line states the useful result: deal, moves and stock count. The standard Klondike layout stays.
- **Air traffic controller:** the safe-autoplay limit that protects cards the player may still need. Undo reverts a move and its settle as one step. The same deal is checked in light and dark so red and black suits read the same.
- **Stone swallow:** the resting-frame rule. After every move the board settles, then waits for input. The plain labels Deal, Draw, Stock and Undo. No timer and no score.

### Build notes

1. Create one offline HTML page with these controls:
   - `solution-deal-number`: text input, inputmode numeric.
   - `solution-draw-mode`: select with option values and labels "Draw 1" and "Draw 3". Default is "Draw 1".
   - `solution-deal`: button.
   - `solution-stock`: button.
   - `solution-undo`: button.
   - `solution-status`: output.
   - `solution-error`: output, role=alert.

   Shuffle a 52-card deck with Fisher-Yates driven by mulberry32 seeded with the deal number. Deal 28 cards to seven columns with the top card face up. Keep 24 in stock.

2. Card behavior:
   - Each face-up card is a button.
   - Activating a card moves it, with any cards below it, to the first legal place: foundation first, then tableau columns left to right.
   - Stock draws 1 or 3 cards. When the stock is empty, Stock recycles the waste.
   - Each player action adds 1 to Moves. Autoplay does not.
   - After each move, flip any exposed column top. Then autoplay to foundations until rest. A card goes up only if it is an ace, a two, or at most one rank above both opposite-color foundation tops.
   - Push the whole settled frame to an undo stack.
   - Status format: "Deal N, Moves M, Stock S". After the first case (type 7 in `solution-deal-number`, press `solution-deal`), it reads "Deal 7, Moves 0, Stock 24".

3. Deal button and layout:
   - Deal validates a whole number from 1 to 32000. Otherwise, write an error to `solution-error` and leave the board, status and storage unchanged.
   - A valid Deal clears the error and starts the game.
   - Save the game state to localStorage after every rest. Restore it on load.
   - Layout: 320px frame with 40px cards and 4px gaps. Deal row, then stock, waste and foundations, then the tableau. Status and Undo are pinned at the bottom.
   - Mono type for rank and suit, sans for labels. Red suits, blue 2px focus ring, gray card backs.
   - One 120ms settle transition, skipped under prefers-reduced-motion.

```json
{"schemaVersion":1,"name":"Settled Deal","audience":"People who want a quick game of Klondike solitaire on a phone or PC without ads or a subscription","problem":"Windows 11 Solitaire shows ads and asks $19.99 a year to remove them, so a short game comes with an ad or a recurring fee","interaction":"Type a deal number, choose Draw 1 or Draw 3, press Deal, then tap or press Enter on face-up cards and press Stock to draw; Undo reverses one settled move","outcome":"A complete offline Klondike game with no ads and no network use, a status line of deal, moves and stock, numbered deals that replay exactly, and saved progress across reloads","recovery":"An invalid deal number shows an error and leaves the current board, moves and stock untouched; Undo reverts a move and its autoplay together","mechanism":"Seeded shuffle per deal number 1 to 32000; tap moves a card to its first legal place; after each move the board settles by flipping exposed cards and autoplaying only safe cards to foundations; each rest is one undo step and is saved to localStorage","difference":"Baseline is the Windows 11 Solitaire app with ads or a $19.99 yearly removal fee. This page plays the same game with zero ads, no fee and no network, and adds replay by deal number and keys-only play","whyNow":"A Hacker News item saved 2026-12-09 reports the ads and the yearly fee. No comments or user counts are saved, and the slug's claim that ads return for paying players is unverified","sourceIds":["b50da4020daf45d1dbe05bb1"],"evidenceStatus":"sourced","proof":{"workaround":"Pay $19.99 a year to remove the ads, as stated in the saved title","gap":"The free Windows 11 game shows ads; removal is a recurring per-year charge rather than a one-time state","improvement":"A reviewer can load the page offline, play a full deal and see no ads, no payment prompt and no network requests; the same deal number gives the same layout on reload","signal":"charges $19.99 a year to remove them"},"craft":{"rule":"Stone swallow, resting frame: after every move the board settles before input returns. Aces, twos and any card at most one rank above both opposite-color foundation tops go up; others wait. Undo restores the prior rest as one step","design":"Surface: 7-column tableau, 40px cards, 4px gaps in a 320px frame. Phone: Deal row, stock, waste and 4 foundations, tableau, then status and Undo pinned. Mono rank and figures, sans labels. Ink on paper, red suits, blue 2px focus, gray backs, checked light and dark. Sparse. One 120ms settle","trial":{"start":"Fresh page, Draw mode Draw 1, Deal number empty, no saved game","action":"Type 7 in Deal number, select Draw 3, press Deal, then press Stock once","result":"Status reads Deal 7, Moves 1, Stock 21. Seven columns hold 28 cards with 7 face up. Waste top card is a focusable button","mistake":"Mid-game the player types 0 in Deal number and presses Deal, expecting a new game","recovery":"Error reads Deal number must be 1 to 32000. Board and Deal 7, Moves 1, Stock 21 stay. Typing 7 and pressing Deal restarts deal 7 at Moves 0, Stock 24 with the same 7 face-up cards"}},"alternatives":[{"name":"Settled Deal","need":"Play a full Klondike game free of ads and fees, offline, by touch or keys","mechanism":"Seeded deals, tap-to-place, safe autoplay settle after each move, one-step undo, saved state","action":"Type a deal number, press Deal, tap a face-up card","result":"Card moves to its first legal place, safe cards settle up, status shows deal, moves and stock","rejection":"Selected: completes the real task on one page with fewer steps than drag and no fee"},{"name":"Deal Sheet","need":"Play away from screens with a physical deck","mechanism":"Seeded shuffle printed as a card order and layout guide","action":"Type a deal number and press Print","result":"A printed list of 52 cards in dealing order","rejection":"Needs a deck and manual sorting of 52 cards; the page does not let the person play"},{"name":"Drag Table","need":"Familiar drag-and-drop Klondike with scoring","mechanism":"Pointer drag between piles with a timer and score","action":"Drag a card onto a column","result":"Card lands if legal; timer and score update","rejection":"Fails keys-only play, is unreliable across 7 columns at 320px, and the timer adds pressure nobody asked for"}],"cases":[{"phase":"primary","steps":[{"action":"fill","target":"solution-deal-number","value":"7"},{"action":"click","target":"solution-deal"}],"expect":{"target":"solution-status","text":"Deal 7, Moves 0, Stock 24"}},{"phase":"alternate","steps":[{"action":"fill","target":"solution-deal-number","value":"42"},{"action":"select","target":"solution-draw-mode","value":"Draw 3"},{"action":"click","target":"solution-deal"},{"action":"click","target":"solution-stock"}],"expect":{"target":"solution-status","text":"Deal 42, Moves 1, Stock 21"}},{"phase":"mistake","steps":[{"action":"fill","target":"solution-deal-number","value":"0"},{"action":"click","target":"solution-deal"}],"expect":{"target":"solution-error","text":"Deal number must be 1 to 32000."}},{"phase":"recovery","steps":[{"action":"fill","target":"solution-deal-number","value":"12"},{"action":"click","target":"solution-deal"}],"expect":{"target":"solution-status","text":"Deal 12, Moves 0, Stock 24"}}]}
```

**Guest:** Stone swallow (creature; invented). The method is drawn from public-domain history, myth, or literature, or invented. The guest speaks in character in original words, never quoting the source, and nothing here is endorsed by anyone.

## Team

```text
Team for 2026-12-09
Season: 2026-11-09

1. Camera operator
   Method: Check the quiet parts before adding another accent.
   Stance: Defends the material.
   Temperament: Insists on trying it with keys only.
2. Game interface designer
   Method: Name the useful result before naming the concept.
   Stance: Pushes toward the strange.
   Temperament: Defends a familiar pattern when it helps.
3. Air traffic controller
   Method: Compare light and dark with the same content.
   Stance: Guards the feeling it leaves behind.
   Temperament: Looks for the hidden cost in a simple idea.
4. Stone swallow (creature; invented) [guest]
   Method: Return to a steady resting frame after every move.
   Stance: Cuts until only the core is left.
   Temperament: Prefers a clear label to a clever one.

Constraint: The component fits a narrow phone frame.
Task: Log viewer: a panel for a developer tool that filters sample events by severity and opens the chosen event details.
```

Provider: claude. Model: claude-opus-5-5.
