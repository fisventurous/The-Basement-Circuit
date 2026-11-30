# The Basement Circuit

A retro text-driven fight simulator and tactical card battler set in an underground boxing ring.

Each refresh pairs one of five illustrated Unknowns with one of five looks for Pigeon Pete, in one of five cellar venues. Practice keeps the chosen art throughout the series. Shared tapes carry the chosen venue and illustrations.

![The Basement Circuit - Main Event Arena](the-basement-circuit-ss-main.webp)

## How It Works

Every fight night pits your custom contender against the house veteran, Pigeon Pete, across a 3-bout series.

1. **Scout the Corner Whisper**: Inspect Pete's active tell, vice, or habit before inking your card, or bribe the cellar informant for an unscripted AI leak.
2. **Ink Your Contender**: Describe your fighter in a single punchy line (up to 80 characters). The matchmaker translates your concept into attributes (Power, Speed, Guard), a bespoke stamina pool, and signature moves.
3. **Fight the 3-Bout Card**: The exchanges play automatically while both corners show their portraits, HP, power, guard, current speed and fatigue. Read back through the commentary at any time. Each bout runs up to seven rounds, with a sudden-death tie-break when needed.
4. **Read Pete’s corner.** Each series shuffles Canal Lock, Rooftop and Sunday Best Pete. Before round four, read his tell and call Push, Block or Gamble. A prepared distraction gets one attempt per series. Use it in round four, opt into a riskier chance in round six, or save it for another bout. The final scorecard records all three results and the bout that clinched the belt.
5. **Inspect the portraits.** Connected play inks your contender and Pete in his opening kit, then keeps both portraits for all three bouts. Click either portrait for a closer look. Practice and shared tapes use the house sketches.

![The Matchmaker's Programme](the-basement-circuit-ss.webp)

## Powered by Pollinations

- **Fighter Generation**: `openai/gpt-5.4-nano` extracts structured stats, combat moves, and flaw exploits from natural-language descriptions via `https://gen.pollinations.ai/v1/chat/completions` ([`src/pollinations.js`](src/pollinations.js)).
- **Connected portraits** use `black-forest-labs/flux.1.1-pro` with `tongyi-mai/z-image-turbo` as a fallback. Pete’s house sketch stays on the card while his portrait is being inked.
- Players connect their account through **Pollinations Pay** using OAuth with PKCE. Live AI requests spend from the player's Pollinations balance ([`src/auth.js`](src/auth.js)).

## Running Locally

Serve the directory with any static HTTP server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

[![Made for pollinations.ai](badge-made-with.svg)](https://pollinations.ai/?ref=badge)
