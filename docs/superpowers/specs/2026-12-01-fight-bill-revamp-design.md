# The Basement Circuit: Fight Bill & Pete Revamp Design

**Date:** 2026-12-01
**Repo:** `the-basement-circuit`
**Status:** Approved

---

## 1. Intent and Why

The current `CORNER WHISPER` (`#scout-corner`) mechanic asks players to read a phobia riddle about Pigeon Pete ("spooked by dill / foil / squeaks / whistles") and paste matching keywords into their 80-character contender prompt to flip a `hasExploit` boolean. That creates three problems:

1. **Keyword-stuffing kills creative freedom.** Players feel pushed to tack a prop onto their fighter line rather than inventing any contender they want.
2. **Repetitive pre-fight loop.** All 25 `CORNER_RUMOURS` and `generateCustomRumour()` (`openai/gpt-5.4-nano`) follow one prop-phobia template, so even paid AI "Bribe Informant" tips loop around the same sensory tropes.
3. **Flat opponent and thin ring agency.** Every series uses the same Pigeon Pete (`Canal Lock`, `Rooftop`, `Sunday Best`) with one binary Round 4 pause (`Push / Block / Gamble / Spring the rumour`) while the contender's 3 signature moves fire randomly. Meanwhile, UI status areas over-narrate obvious screen changes ("Read the secret flaw above!", "Now write your contender below.").

**Goal:** Replace the prop-riddle scout card with an interconnected **Fight Bill, Corner Edge, and Pete Variant** system that flows from pre-fight prep straight into interactive 3-bout combat, while keeping the 1-line contender prompt pure, preserving single-Pete-per-series portrait stability, and trimming redundant UI text bloat.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Pure 1-line contender creation:** Remove `hasExploit` / `hasCrisps` keyword matching for new series. Every contender's forged kit (stats + 3 moves) stands on its own merits.
- **Unique Fight Bill ("Tonight's Match Bill"):** Replace `CORNER WHISPER` with a cohesive pre-fight sheet pairing **Tonight's Pete** (1 distinct Pete variant locked for the 3-bout series), **Tonight's Ring Rule** (tied to the active cellar venue), and **Corner Edge** (1 tactical perk/active trick chosen by the player).
- **Variety across "Petes":** Expand beyond Pigeon Pete into a house roster of 6 distinct British cellar Pete archetypes offline, plus AI-generated custom Pete variants when connected.
- **Interactive 3-pause ring flow:** Keep the 7-round (+ Round 8 sudden death) pacing, live corners, and commentary scroll plumbing, while upgrading corner calls to **3 tactical beats** (before Rounds 2, 4, and 6) where the player reads Pete's live mood/telegraph and calls one of their **contender's own 3 signature moves** or an active **Corner Edge**.
- **Cross-bout Pete adaptation:** Track how Bout 1 and Bout 2 played out so Tonight's Pete visibly adapts his mood, priorities, and guard across the 3-bout series.
- **Text bloat cleanup:** Remove tutorial and "look above / click below" status lines across `index.html` and `src/main.js`.

### Non-Goals
- Do not turn the game into a slow 21-turn manual RPG menu per series. Round 1 opens automatically, and rounds between corner pauses remain brisk auto-resolved commentary exchanges.
- Do not introduce multiple opponents within a single 3-bout series; one selected Pete variant anchors the whole series so the 2-portrait pre-ink pipeline stays intact.
- Do not break existing `#fight=` shared tape URLs (`v1` through `v5`).

### Anti-Goals
- No hidden regex word-hunts or "correct answer" keywords in player prompts.
- No re-generating or swapping Pete's portrait mid-bout or mid-series.
- No modifying the Fight Bill, Pete variant, or Venue Rule once card inking starts.

---

## 3. Constraints & Invariant Checks

1. **Portrait & Identity Lock:** `prepareRing()` inks at most two portraits per series (contender + Tonight's Pete) before Bout 1 and retains them across all 3 bouts (`seriesFighter === currentFighter` guard). All `"Pigeon Pete"` hardcoded strings (`index.html`, `openZoom()`, `playFight()`, `getFighterAvatarUrl()`) must become dynamic from the active Pete variant.
2. **Pre-Forge Lock:** `syncDraftControls()` locks Tonight's Pete, Venue Rule, and Corner Edge as soon as the contender form submits (`draftRequest` or `currentFighter` active).
3. **Connected vs Practice Parity:** Everything must work offline with zero API calls using curated house data (`engine.js`, `offline-art.js`). Connected play (`pollinations.js`) enriches with `forgeFighter`, optional AI "Roll New Bill" (custom Pete + rule), and optional AI "Slip the Cutman" (bespoke Corner Edges tailored to the drafted contender).
4. **Tape Compatibility & Size:** `openSharedFight()` continues replaying `v1..v5` tapes via legacy `CORNER_RUMOURS` + `simulateFight`. New shares emit compact `v: 6` JSON keeping `#fight=` hashes well under the 32,000-character limit.
5. **Stack & Style:** Vanilla ES modules, HTML, CSS, UK English (`en-GB`) throughout, mobile-first down to 320px, full `prefers-reduced-motion` and keyboard accessibility.

---

## 4. Detailed Design

### 4.1 Tonight's Fight Bill (Pre-Fight Card)

Replaces `#scout-corner` (`CORNER WHISPER`) with `#fight-bill` (**TONIGHT'S FIGHT BILL**):

1. **Tonight's Pete (Locked for Series):**
   - Header shows `BILL 01 / 06` (or `✦ CUSTOM BILL` when AI-rolled) and a cycle button (`↺`) to rotate among the 6 house Petes before drafting.
   - Displays Pete's name, moniker, and **Fight Habit** (1 crisp sentence explaining his mechanical tendency, e.g. *"Hides behind a cast-iron door early, then lunges wide when impatient."*).
   - **6 House Pete Variants (`PETE_ROSTER` in `src/engine.js`):**
     - `pigeon` — **Pigeon Pete** (Fast, scrappy street-pigeon boxer; high speed, gets rattled by early feints/pressure).
     - `prawn` — **Prawn Pete** (Dockside crustacean bruiser in soaked wraps; heavy guard early, cracks open into reckless strikes below 60% HP).
     - `postbox` — **Postbox Pete** (Painted cast-iron pillar in boxing mittens; huge HP & guard, slow speed, vulnerable to tempo tricks).
     - `boiler` — **Boiler-Suit Pete** (Cellar stoker with wrench-taped gloves; heavy power hooks, tires quickly past Round 3).
     - `turnstile` — **Turnstile Pete** (Brass-geared underground bouncer; punishes predictable strikes with counters, struggles against direct braces/tricks).
     - `kettledrum` — **Kettle-Drum Pete** (Tin-hatted noise merchant; erratic speed swings and rage spikes after taking clean hits).
   - Each Pete variant defines: `id`, `name`, `title`, `silhouette` (`pigeon | prawn | postbox | boiler | turnstile | kettledrum`), `visualLook` (used in `getFighterAvatarUrl()` so flux renders *that* Pete, not always a pigeon), `habit`, `stats` (summing to 15), `moves` (3 distinct moves with `strike | feint | trick | brace`), `behaviour` (base weights and mood thresholds), and distinct SVG art overlay in `src/offline-art.js`.
   - Changing Tonight's Pete updates the opening ring stage, post-forging dossier (`showDossier`), portrait inking (`prepareRing`), portrait zoom dialog (`openZoom`), live corner nameplate, and series scorecard dynamically so `"Pigeon Pete"` never leaks onto other Pete variants.

2. **Tonight's Ring Rule (Venue Condition):**
   - Tied directly to the active venue drawn from `venues` (`boiler`, `arch`, `lock`, `print`, `bay`). Each venue has 2 distinct rotating rules (10 total offline, with `effectId` table in `src/engine.js`). When connected, "Roll New Bill (AI)" generates a fresh custom Pete (with a `silhouette` enum for its house SVG fallback) plus a custom Ring Rule whose AI-written title and copy bind to one of the 10 validated `effectId` mechanics. Examples:
     - *The Boiler Room — Steam Vent*: Speed drops an extra 1 point from Round 4; strikes deal +15% damage.
     - *The Canal Lock — Slick Planks*: Missing a `strike` leaves the attacker open (+20% damage on the next incoming hit).
     - *The Railway Arch — Echoing Vault*: `feint` moves gain +15% hit chance and steal momentum on hit.
     - *The Print Cellar — Wet Ink*: Critical hits apply *Stained* (+10% damage taken for the next round).
     - *The Loading Bay — Tight Ropes*: `brace` restores 3 HP per successful block.

3. **Corner Edge (Replaces Ask Around + Bribe Informant):**
   - Each new Fight Bill draws **3 random Edges** from an 8-edge built-in pool (`CORNER_EDGES`) so pre-fight options stay varied offline as well as online. The player picks 1 Edge on the bill before drafting (first chip selected by default).
   - **8 Built-in Corner Edges (`CORNER_EDGES`):**
     - `flask` — *Cutman's Flask* (Active, 1/series at corner break): Restore 18 HP and clear 1 point of speed fatigue.
     - `taunt` — *Bucket Rattle* (Active, 1/series at corner break): Shatter Pete's guard and force him into a reckless attack next round.
     - `wraps` — *Lead-Taped Wraps* (Passive): Strikes deal +20% damage in Rounds 1–3; -1 Speed.
     - `footwork` — *Alley Shuffle* (Passive): Feints gain +15% accuracy and reduce Pete's counter accuracy.
     - `sponge` — *Cold Sponge* (Passive): Brace cuts incoming damage by 65% (up from 45%).
     - `grit` — *Second Wind* (Passive): Below 35% HP, all moves gain +15% accuracy and +15% critical chance.
     - `rosin` — *Rosin Bucket* (Passive): First strike of each round gains +15% accuracy and avoids slick-plank slip penalties.
     - `bellringer` — *Corner Bell* (Active, 1/series at corner break): Deals an immediate interrupting stun/opener and boosts your next round's initiative by +3 speed.
   - **Connected AI Actions (pre-submit only, keeping strict forge lock):**
     - **"Roll New Bill (AI)"**: Generates an original Pete variant (name, `silhouette`, `visualLook`, stats summing to 15, habit, 3 moves, behaviour tag) + custom Ring Rule (`effectId` + custom copy) using `openai/gpt-5.4-nano`, with anti-cliché prompt rules banning prop-phobias and smell/squeak/whistle gimmicks.
     - **"Slip the Cutman (AI)"** *(enabled once contender line has text, pre-submit only)*: Replaces 2 of the 3 Edge chips on the bill with 2 bespoke AI-flavoured Corner Edges tailored to the typed contender line (keeping 1 house backup chip on the bill), mapped cleanly onto deterministic `CORNER_EDGES` effect types so simulation and `v: 6` tape replay stay 100% deterministic. Once the player submits the contender form, the entire Fight Bill and selected Edge lock for the series.

### 4.2 Contender Forging (`forgeFighter` & `makeFighter`)

- Remove `rumour?.pattern` regex matching and `hasExploit` / `hasCrisps` from new builds.
- `forgeFighter()` sends only the player's 1-line description (`line`) and produces: `name`, `look`, `strength`, `weakness`, `quirk`, `stats` (15 points), `specificity` (0–3), and **3 distinct `moves`** covering varied `kind` values (`strike`, `feint`, `trick`, `brace`) so the player always has real tactical options at corner calls.
- Ensure `makeFighter()` (offline) also gives varied move kinds (1 `strike`, 1 `feint` or `trick`, 1 `brace`) tailored loosely to fighter lean (`power`, `speed`, `guard`) rather than identical fallback moves.

### 4.3 Interactive Ring & Cross-Bout Adaptation

- **Round Cadence (7 Rounds + Round 8 Sudden Death):**
  - **Round 1:** Plays automatically on bell to establish tempo and show Pete's opening style + first telegraph.
  - **Corner Calls before Rounds 2, 4, and 6:** `callFromCorner()` opens if both fighters have HP > 0.
  - **What the Player Sees at Each Call:**
    - **Pete's Live Mood & Telegraph:** Derived from Pete's state (`Winding Up`, `Shelled Up`, `Rattled`, `Counter-Ready`, `Desperate`) + 1 short line telling you what Pete is leaning toward in the next 2 rounds (e.g. *"Postbox Pete locks his iron elbows high. A straight punch will bounce off."*).
    - **Action Buttons:** Your contender's **3 signed moves** (each tagged with its role: `STRIKE`, `FEINT`, `TRICK`, `BRACE`) plus your **Corner Edge** button if it is an active 1/series edge not yet spent.
    - **Turn Rule for Active Edges:** Clicking an active Corner Edge (`flask`, `taunt`, `bellringer`) **counts as your call for that corner break** (it replaces selecting a signed move for that pause; the edge's effect resolves immediately at the start of the round and your contender fights the round normally without an extra move override).
  - **How Your Call Matters:**
    - Your chosen call steers your fighter for the **next 2 rounds** (preferring that move/kind on the first round of the pair and applying clean rock-paper-scissors / role interaction against Pete's telegraphed plan):
      - `feint` / `trick` punishes `Shelled Up` (pierces guard and rattles Pete).
      - `brace` blunts `Winding Up` / `Desperate` (absorbs heavy blow and opens a counter window).
      - `strike` punishes `Rattled` / open stances for full damage.
      - `trick` / `brace` disrupts `Counter-Ready` (avoids bait).
    - Keeps deterministic seed reproduction for replay: each phase's random stream advances deterministically from `(seriesSeed, boutNumber, phase, playerCall)`.

- **Pete's 3-Bout Series Arc:**
  - **Bout 1:** Tonight's Pete opens in his natural base style.
  - **Bout 2:** Pete adapts based on Bout 1's actual telemetry (most-used player move kind, and who won Bout 1):
    - If you beat him with `feint`/`trick` -> Pete gains *Wary Eyes* (harder to trick early, leans toward `strike` pressure).
    - If you beat him with `strike` -> Pete gains *Iron Shell* (starts Bout 2 guarding tighter).
    - If Pete won Bout 1 -> Pete starts *Cocky* (higher early damage, lower guard accuracy if you survive to Round 4).
  - **Bout 3:** Championship / Rubber Match intensity: Pete fights *Cornered* or *All-In* (+1 effective Power or Speed swing, desperate move preference), surfaced clearly on his Challenger Dossier (`data-house-memory`).
  - Between bouts (on `"Return to Corner"`), as long as the player has **not yet spent an Active Edge** in this series, they may keep their current Corner Edge or switch freely to either of the other 2 Edges on Tonight's Bill for the rematch. Once an Active Edge is spent in a bout, the Corner Edge slot stays spent/locked for the remainder of the series.

### 4.4 Artwork & Visual Consistency

- `src/offline-art.js`: Refactor `petePortrait(variant, peteId)` so each of the 6 `PETE_ROSTER` variants renders its own unmistakable silhouette/props (e.g. pigeon crest & beak for `pigeon`, lobster-prawn antennae & shell claws for `prawn`, red-pillar box body & mail slot visor for `postbox`, boiler helmet & wrench for `boiler`, brass turnstile arms & cap for `turnstile`, brass kettledrum torso & mallets for `kettledrum`), tinted with the drawn palette.
- `src/pollinations.js`: Update `getFighterAvatarUrl()` so challenger portrait prompts use `fighter.visualLook` + `fighter.title` instead of hardcoded Pigeon Pete text.
- `index.html` & `src/main.js`: Update hero heading, away corner label, `openZoom()`, and `renderSeriesRecap()` to display Tonight's Pete name cleanly rather than `"Pigeon Pete"` everywhere.

### 4.5 Text Bloat & UI Cleanup

- Remove `is-scout-warning` gating that blocks submitting a contender before clicking the card.
- Strip redundant meta-instructions (`"Corner whispered. Now write your contender below."`, `"The informant took the bribe. Read the secret flaw above!"`, `"Your card is inked. The ring is being prepared."`, `"You can ring the bell once both corners are ready."`, `"Your fighter's on the card. Ring the bell when you're ready."`, `"Corner sponge down complete..."`, `"Return to your corner for fresh water..."`).
- Consolidate status feedback: keep `data-status` for validation errors, AI request progress/errors, and concise 1-line promoter flavour (`"New bill posted."`, `"Card inked."`, `"Tape copied."`). Remove or slim `data-fight-status` where the dossier and buttons already speak for themselves.

---

## 5. What's Left to the Builder

- Exact numeric tuning of move-role multipliers, HP/damage scaling, and venue rule percentages so 3-bout series stay brisk and competitive (roughly 45–55% win rate unassisted, rising cleanly with smart corner reads).
- Exact SVG path geometry for the 5 new Pete variants in `src/offline-art.js` matching the existing hand-inked 220x230 comic style.
- Exact CSS layout polish for the `#fight-bill` card, Corner Edge selector pills, and multi-button move calls inside `cornerBreak` down to 320px viewports.
- Exact JSON schema for `v: 6` shared tapes (encoding Pete id/custom data, venue rule id, corner edge id, and the 3 phase choices) while preserving `v1..v5` replay support.
