# The Basement Circuit: Fight Bill & Pete Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the prop-riddle Corner Whisper mechanic with an interconnected Fight Bill (6+ Pete variants, 10 Venue Ring Rules, 8+ Corner Edges), an interactive 3-pause tactical ring loop, cross-bout Pete adaptation, and bloat-free UI copy.

**Architecture:** `src/engine.js` owns deterministic Fight Bill assembly, the 6-Pete roster, Ring Rules, Corner Edges, 3-beat tactical combat (`simulateBillFight`), and cross-bout adaptation (`deriveAdaptation`), while keeping legacy `CORNER_RUMOURS` and `simulateFight` intact for `v1..v5` tapes. `src/offline-art.js` renders distinct SVG silhouettes per Pete archetype, `src/pollinations.js` supplies non-prop fighter forging plus AI bill/edge generators clamped to deterministic engine schemas, and `src/main.js` + `index.html` + `styles.css` wire the Fight Bill UI, dynamic Pete identity, 3-pause corner calls, between-bout edge swaps, and `v6` tape sharing.

**Tech Stack:** Vanilla ES Modules, HTML5, CSS3, Node.js v22 `node --test` (`node:assert/strict`) for engine/art/AI-parser/tape verification, Pollinations API (`openai/gpt-5.4-nano`, `flux.1.1-pro`).

**Spec:** [docs/superpowers/specs/2026-12-01-fight-bill-revamp-design.md](file:///C:/Users/LenVenTree-TUF/FisRepo/the-basement-circuit/docs/superpowers/specs/2026-12-01-fight-bill-revamp-design.md)

## Global Constraints

- Pure 1-line contender prompt: never require or scan for secret prop keywords on new series.
- Single Pete per series: one selected Pete variant (plus one locked contender portrait and one locked Pete portrait) persists across all 3 bouts without regenerating portraits mid-bout or mid-series.
- Pre-forge lock: Tonight's Pete, Ring Rule, and Corner Edge lock when the contender form submits; "Slip the Cutman (AI)" and "Roll New Bill (AI)" are pre-submit only.
- Active Edge turn rule: clicking an active 1/series Corner Edge (`flask`, `taunt`, `bellringer`) at a corner break counts as that pause's call (replaces picking a signed move for that pause).
- Between-bout Edge rule: players may swap among Tonight's 3 Edges between bouts only if no Active Edge has been spent yet in the series.
- Backward compatibility: `v1..v5` `#fight=` shared tapes must continue replaying; new shares emit compact `v: 6` tapes under 32,000 characters.
- UK English (`en-GB`), mobile-first down to 320px, full `prefers-reduced-motion` and keyboard accessibility, no frameworks or external build dependencies.

## Review Focus

- **Phase PRNG isolation:** Changing a corner call at Round 2, 4, or 6 must never alter rounds already printed earlier in that bout; pinned by deterministic prefix-equality tests in Task 2.
- **Legacy `v1..v5` tape replay:** Removing prop exploits from new runs must not break existing shared `v1`–`v5` tape links; pinned by legacy tape replay tests in Task 5.
- **Malformatted AI bill/edge outputs:** `parseCustomBill` and `parseCustomEdges` must clamp stats to 15 (each 1..8), validate `effectId`/`silhouette`/`baseId` against allowed enums, and reject garbage JSON cleanly; pinned in Task 3.
- **Post-spent Edge & forge locking:** Once an Active Edge is spent in Bout 1, switching into another Active Edge in Bout 2 must be blocked, and no bill/edge edits may occur while inking or mid-series; pinned in Task 2 & Task 4.
- **Hardcoded "Pigeon Pete" leakage:** Selecting `prawn`, `postbox`, `boiler`, `turnstile`, `kettledrum`, or an AI Pete must propagate its name, look, silhouette, zoom label, and scorecard winner cleanly across all views; pinned in Task 3 & Task 4.

---

### Task 1: Pete Roster, Ring Rules, Corner Edges, & Pure Fighter Kit (`src/engine.js`)

**Files:**
- Modify: `src/engine.js:405-647,937`
- Create: `tests/engine-bill.test.mjs`

**Interfaces:**
- Produces in `src/engine.js`:
  - `PETE_ROSTER`: array of 6 Pete objects `{ id, name, title, silhouette, visualLook, habit, stats, moves, behaviour }`
  - `RING_RULES`: array of 10 rule objects `{ id, venueId, effectId, title, description }`
  - `CORNER_EDGES`: array of 8 edge objects `{ id, name, kind: "active" | "passive", summary }`
  - `buildFightBill(venueId, peteIndexOrCustom, seed)`: returns `{ seed, venueId, pete, rule, edges }` (3 drawn edges from `CORNER_EDGES`)
  - `makeChallengerFromBill(bill, boutIndex = 0, adaptation = null)`: returns challenger object with `name`, `title`, `silhouette`, `visualLook`, `habit`, `look`, `strength`, `weakness`, `quirk`, `stats`, `maxHp`, `hp`, `moves`
  - `makeFighter(line, rumour = null)`: pure contender builder with no `rumour.pattern` dependency when `rumour === null` (still supports legacy `rumour` if passed by `v1..v5` tape restore)

- [ ] **Step 1: Write failing tests in `tests/engine-bill.test.mjs`**

Test:
1. `PETE_ROSTER` has 6 distinct variants with unique `id`s, valid `silhouette`s, and `stats` summing to 15 (`1..8`).
2. `RING_RULES` covers all 5 venues (`boiler`, `arch`, `lock`, `print`, `bay`) with 2 rules each and unique `effectId`s.
3. `buildFightBill("lock", 1, 12345)` selects `prawn` (`Prawn Pete`), picks a `lock` rule, and draws 3 distinct edges from `CORNER_EDGES`.
4. `makeFighter("a polite badger in a tweed waistcoat")` returns `hasExploit === false` and 3 moves covering at least 2 distinct `kind` values (`strike`, `feint` or `trick`, `brace`), never checking `CORNER_RUMOURS`.
5. `makeChallengerFromBill(bill, 0)` returns `"Prawn Pete"` (not `"Pigeon Pete"`), matching stats/HP/moves.

- [ ] **Step 2: Run `node --test tests/engine-bill.test.mjs` to verify failure**

Expected: FAIL (`PETE_ROSTER` / `buildFightBill` not exported).

- [ ] **Step 3: Implement `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES`, `buildFightBill`, `makeChallengerFromBill`, and update `makeFighter` in `src/engine.js`**

Keep `CORNER_RUMOURS`, `makeChallenger`, and `restoreFighter` working identically when a legacy `rumour` is supplied. Export the new constants and functions cleanly.

- [ ] **Step 4: Run `node --test tests/engine-bill.test.mjs` to verify pass**

Expected: PASS (5/5).

- [ ] **Step 5: Commit**

```powershell
git add src/engine.js tests/engine-bill.test.mjs
git commit -m "feat(engine): add pete roster, venue rules, and corner edges"
```

---

### Task 2: Interactive 3-Beat Combat Engine & Cross-Bout Adaptation (`src/engine.js`)

**Files:**
- Modify: `src/engine.js:648-885,937`
- Create: `tests/engine-combat.test.mjs`

**Interfaces:**
- Consumes: `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES`, `buildFightBill`, `makeChallengerFromBill`, `makeFighter`
- Produces in `src/engine.js`:
  - `getPeteCornerRead(pete, round, state, adaptation)`: returns `{ mood, tell, expectedKind }` (`mood` one of `"Winding Up"`, `"Shelled Up"`, `"Rattled"`, `"Counter-Ready"`, `"Desperate"`)
  - `deriveAdaptation(prevBout, prevAdaptation = null)`: returns `{ boutIndex, tag, summary, statDelta, preferredKind, waryOf }`
  - `simulateBillFight(fighterProfile, bill, options)`: where `options = { boutIndex = 0, edgeId, edgeSpent = false, phaseCalls = {}, adaptation = null }`. Returns `{ fighter, challenger, winner, won, rounds, verdict, log, reads, edgeSpentOut, dominantKind }`

- [ ] **Step 1: Write failing tests in `tests/engine-combat.test.mjs`**

Test:
1. **Phase PRNG isolation (Review Focus #1):** Run `simulateBillFight(fighter, bill, { boutIndex: 0, edgeId: "wraps", phaseCalls: { 2: "move-0" } })` vs `{ boutIndex: 0, edgeId: "wraps", phaseCalls: { 2: "move-0", 4: "move-2", 6: "move-1" } }`. Assert all Round 1–3 log entries (`text`, `damage`, `homeHp`, `awayHp`) are strictly identical.
2. **Active Edge counts as turn (Spec 4.3):** With `edgeId: "flask"` and `phaseCalls: { 4: "edge" }`, assert `edgeSpentOut === true`, a flask recovery event appears at Round 4 raising `homeHp` (capped at `maxHp`), and the contender does not override Round 4 with a specific signed move call; also assert calling `"edge"` again at Round 6 when `edgeSpent: true` is ignored.
3. **Venue rule & Passive Edge math:** Verify `tight_ropes` heals on `brace`, `sponge` reduces incoming damage more than unequipped `brace`, and `steam_vent` increases late-round fatigue.
4. **Cross-bout adaptation:** Feed a Bout 1 win dominated by `feint` into `deriveAdaptation`, then check Bout 2 challenger carries `"Wary Eyes"` / shifts behaviour, and Bout 3 sets Championship intensity.

- [ ] **Step 2: Run `node --test tests/engine-combat.test.mjs` to verify failure**

Expected: FAIL (`simulateBillFight` not defined).

- [ ] **Step 3: Implement `getPeteCornerRead`, `deriveAdaptation`, and `simulateBillFight` in `src/engine.js`**

Use per-round deterministic sub-seeds `hash(`${bill.seed}|${boutIndex}|r${round}|${phaseCallKey}`)` so rounds 1..k-1 never depend on calls made at round k or later. Handle all 10 `effectId` venue rules and all 8 `CORNER_EDGES` base mechanics cleanly via lookup helpers (no duplicated combat loops).

- [ ] **Step 4: Run `node --test tests/engine-combat.test.mjs` to verify pass**

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/engine.js tests/engine-combat.test.mjs
git commit -m "feat(engine): add 3-pause bill combat and pete adaptation"
```

---

### Task 3: Pete Silhouettes & Non-Prop AI Parsers (`src/offline-art.js`, `src/pollinations.js`)

**Files:**
- Modify: `src/offline-art.js:63-103`
- Modify: `src/pollinations.js:110-305`
- Create: `tests/art-and-ai.test.mjs`

**Interfaces:**
- Consumes: `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES` from `src/engine.js`
- Produces:
  - `petePortrait(variant, silhouetteOrKit)` in `src/offline-art.js`: renders distinct SVG shapes for `"pigeon"`, `"prawn"`, `"postbox"`, `"boiler"`, `"turnstile"`, `"kettledrum"` (while keeping `"canal"`, `"roof"`, `"sunday"` compatibility for legacy `v1..v5` tapes)
  - `parseCustomBill(rawJson, venueId, seed)` and `generateCustomBill(token, venue)` in `src/pollinations.js`
  - `parseCustomEdges(rawJson)` and `generateCustomEdges(token, line, bill)` in `src/pollinations.js`
  - Updated `forgeFighter(line, token)` (no `rumour` / `hasExploit` prop prompt) and `getFighterAvatarUrl(fighter, isChallenger, model, seriesSeed)` (uses `fighter.visualLook` + `fighter.title`)

- [ ] **Step 1: Write failing tests in `tests/art-and-ai.test.mjs`**

Test:
1. `petePortrait(petes[0], s)` returns distinct `<svg ... data-silhouette="...">` markup for all 6 silhouettes (`pigeon`, `prawn`, `postbox`, `boiler`, `turnstile`, `kettledrum`) AND still supports legacy `"canal"` kit.
2. `parseCustomBill` clamps arbitrary stats (e.g. `power: 99, speed: -2, guard: 0`) to sum to `15` with each `1..8`, coerces unknown `effectId` / `silhouette` to valid defaults (`"pigeon"` and a rule from `venueId`), and throws on invalid JSON.
3. `parseCustomEdges` validates 2 custom edges mapped to valid `CORNER_EDGES` `baseId`s, falling back safely if an invalid `baseId` is returned.
4. `getFighterAvatarUrl({ name: "Postbox Pete", title: "Iron Pillar", visualLook: "A dented red British pillar box wearing boxing gloves" }, true, "flux", "123")` does NOT contain `"pigeon"` or `"beak"` and includes the Pete's `visualLook`.

- [ ] **Step 2: Run `node --test tests/art-and-ai.test.mjs` to verify failure**

Expected: FAIL.

- [ ] **Step 3: Implement distinct Pete SVG silhouettes in `src/offline-art.js` and update `src/pollinations.js`**

Add clean, bold-inked SVG assemblies for `prawn`, `postbox`, `boiler`, `turnstile`, and `kettledrum` matching the 220x230 comic style of `offline-art.js`. Extract pure `parseCustomBill` and `parseCustomEdges` helpers in `src/pollinations.js` (avoiding browser globals inside the pure parser functions so Node tests import them directly), remove prop-phobia prompts from `forgeFighter`, and parameterise `getFighterAvatarUrl`.

- [ ] **Step 4: Run `node --test tests/art-and-ai.test.mjs` to verify pass**

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/offline-art.js src/pollinations.js tests/art-and-ai.test.mjs
git commit -m "feat(art,ai): add pete svg variants and custom bill/edge parsers"
```

---

### Task 4: Compact `v: 6` Tape Codec (`src/tape.js` + `tests/tape.test.mjs`)

**Files:**
- Create: `src/tape.js`
- Create: `tests/tape.test.mjs`

**Interfaces:**
- Consumes: `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES`, `CORNER_RUMOURS`, `restoreFighter` from `src/engine.js`
- Produces in `src/tape.js`:
  - `encodeBillTape({ line, fighter, bill, edgeId, edgeSpent, boutIndex, phaseCalls, adaptation, artworkIds })` -> compact JSON string (`v: 6`, under 32,000 chars even with custom AI Pete & AI Edges)
  - `decodeTape(rawJson, fallbackArtwork)` -> `{ version: 1..6, ... }` or `null` if invalid, supporting both `v: 6` Fight Bill tapes and legacy `v1..v5` `CORNER_RUMOURS` tapes

- [ ] **Step 1: Write failing tests in `tests/tape.test.mjs`**

Test:
1. **Legacy `v1` and `v5` replay (Review Focus #2):** Verify `decodeTape` reconstructs a `v: 1` `horns` tape and a `v: 5` `ai-whisper-1` tape accurately.
2. **`v: 6` round-trip:** Encode a `v: 6` Fight Bill bout with a custom AI Pete, custom Corner Edge, `phaseCalls: { 2: "move-0", 4: "edge", 6: "move-1" }`, decode it, and confirm all fields match and serialized length < 4,000 chars.
3. **Malformed rejection:** Reject `v: 6` tapes missing valid stats, invalid `effectId`, invalid `phaseCalls`, or over-length fields.

- [ ] **Step 2: Run `node --test tests/tape.test.mjs` to verify failure**

Expected: FAIL (`src/tape.js` does not exist).

- [ ] **Step 3: Implement `src/tape.js`**

Keep validation strict (matching existing `validTapeFighter` / `validTapeStat` bounds) while cleanly supporting both `v: 6` and `v1..v5` payloads.

- [ ] **Step 4: Run `node --test tests/tape.test.mjs` to verify pass**

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/tape.js tests/tape.test.mjs
git commit -m "feat(tape): add v6 fight bill tape codec with v1-v5 support"
```

---

### Task 5: Fight Bill UI, Dynamic Pete Wiring, 3-Pause Corner Flow & Bloat Cleanup (`index.html`, `styles.css`, `src/main.js`)

**Files:**
- Modify: `index.html:1-285,297-310`
- Modify: `styles.css:170-210,700-970,1870-1925,2740-2840,3085-3110`
- Modify: `src/main.js:1-1410`

**Interfaces:**
- Consumes: `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES`, `buildFightBill`, `makeChallengerFromBill`, `makeFighter`, `deriveAdaptation`, `simulateBillFight`, `CORNER_RUMOURS`, `simulateFight` (`src/engine.js`); `petePortrait`, `unknownPortrait`, `venueScenery` (`src/offline-art.js`); `forgeFighter`, `generateCustomBill`, `generateCustomEdges`, `loadFighterAvatar` (`src/pollinations.js`); `encodeBillTape`, `decodeTape` (`src/tape.js`).

- [ ] **Step 1: Update `index.html`**

1. Replace `#scout-corner` with `#fight-bill` (`TONIGHT'S FIGHT BILL`): displays Tonight's Pete (`data-bill-pete-name`, `data-bill-pete-habit`), Ring Rule (`data-bill-rule-title`, `data-bill-rule-desc`), 3 selectable Corner Edge chips (`data-bill-edges`), cycle button (`↺` `data-action="cycle-bill"`), and AI buttons (`Roll New Bill` `data-action="roll-bill"` and `Slip the Cutman` `data-action="cutman-edges"`).
2. Remove hardcoded `"Pigeon Pete"` in `#page-title` (`Challenge the Basement Petes`) and away corner label (`data-stage-away-name`).
3. Update `data-corner-break` to display Pete's mood badge (`data-corner-mood`), tactical read (`data-corner-read`), and dynamic move/edge buttons (`data-call="move-0"`, `move-1`, `move-2`, `edge`).
4. Add between-bout Edge switcher container inside `dossier-actions` / `fight-panel` (`data-between-edges` hidden in Bout 1, shown on Return to Corner when `!edgeSpent`).
5. Update `how-dialog` steps to match Fight Bill, pure 1-liner, 3 corner pauses, and Edge switching.
6. Trim status bloat (`data-status` starts clean/minimal; remove redundant instructional subtext) and update `<link rel="modulepreload">` + `?v=circuit...` tags (`src/tape.js?v=circuit1`, bumped `engine`/`pollinations`/`offline-art`/`main`/`styles`).

- [ ] **Step 2: Update `styles.css`**

Style `.fight-bill`, `.bill-grid` (Pete block + Ring Rule block), `.edge-chips` / `.edge-chip[aria-pressed="true"]`, `.bill-actions`, `.corner-mood`, move role tags in `.tactic-options`, and `.between-edges` switcher cleanly down to 320px viewports with high contrast and reduced-motion compliance.

- [ ] **Step 3: Wire `src/main.js`**

1. Replace `CORNER_RUMOURS` drafting with `activeBill = buildFightBill(artwork.venue.id, peteIdx, seed)` and `selectedEdgeId`.
2. Wire `cycle-bill`, `roll-bill` (`generateCustomBill`), and `cutman-edges` (`generateCustomEdges` pre-submit, enabled when `lineInput.value.trim().length >= 3`).
3. Remove `is-scout-warning` gating on form submit; keep strict `validateContenderLine`.
4. Lock Fight Bill, Pete, Ring Rule, and Corner Edge on submit (`syncDraftControls()`).
5. Propagate active Pete's `name`, `title`, `habit`, `silhouette` (`petePortrait(artwork.pete, challenger.silhouette)`), and `visualLook` across `renderOpeningArtwork()`, `showDossier()`, `prepareRing()` (single-ink lock), `openZoom()`, `liveCorners`, and `renderSeriesRecap()`.
6. Upgrade `playFight()` to pause at Rounds 2, 4, and 6 (`simulateBillFight` for new fights; preserve `simulateFight` for `v1..v5` shared tapes), update `cornerBreak` with Pete's mood + contender's 3 signed moves + unspent Active Edge, track `edgeSpent` and `adaptation` (`deriveAdaptation`) across Bouts 1–3, and allow unspent Edge swapping on `return-corner`.
7. Remove tutorial status text bloat (`"Read the secret flaw above!"`, `"Now write your contender below."`, etc.) across `main.js`.

- [ ] **Step 4: Run all tests & inspect live app in browser**

Run: `node --test tests/*.test.mjs` -> Expected: all unit tests PASS.
Start local HTTP server (`python -m http.server`) and verify console has 0 errors, offline practice flow (bill cycling, edge selection, 3-bout series with 3 pauses per bout, adaptation, between-bout edge swap, `v: 6` tape share/replay) works cleanly at desktop & 320px width.

- [ ] **Step 5: Commit**

```powershell
git add index.html styles.css src/main.js
git commit -m "feat(ui): wire fight bill, 3-pause corner calls, and pete variants"
```

---

## Self-Review Check

1. **Spec coverage:** Every requirement from `2026-12-01-fight-bill-revamp-design.md` maps directly: 6 Petes + AI Petes (Tasks 1, 3, 5), 10 Venue Ring Rules + AI rules (Tasks 1, 2, 3, 5), 8 Corner Edges + Cutman AI (Tasks 1, 2, 3, 5), pure 1-liner without prop regex (Task 1, 3, 5), 3-pause corner loop + active-edge-counts-as-turn (Task 2, 5), cross-bout adaptation + unspent edge swap (Task 2, 5), distinct Pete SVGs & dynamic prompts/labels (Task 3, 5), `v6` tape + `v1..v5` compat (Task 4, 5), text bloat cleanup (Task 5).
2. **Type & name consistency:** `PETE_ROSTER`, `RING_RULES`, `CORNER_EDGES`, `buildFightBill`, `makeChallengerFromBill`, `getPeteCornerRead`, `deriveAdaptation`, `simulateBillFight`, `petePortrait(variant, silhouetteOrKit)`, `parseCustomBill`, `parseCustomEdges`, `encodeBillTape`, `decodeTape` match identically across all 5 tasks.
3. **Review Focus coverage:** All 5 failure modes have explicit tests in Tasks 2, 3, 4, 5.
