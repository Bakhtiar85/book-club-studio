# Continuity: things the next episode must remember

Update this after EVERY episode (new running jokes, promises made, vote results).

## Running jokes / catchphrases (use 1–2 per episode, don't overdo)
- Baba calls Noor "beta".
- Baba: "I have a bad feeling about this." → Noor: "You always do, Baba!"
- Baba suspects everything is "a scam".

## Promises / open threads
- ~~After 001: Baba predicted Tangier "goes badly". Pay it off in Part 2 (Santiago is robbed) with Baba: "Told you."~~ **Paid off in 002.**
- ~~After 002: Baba is suspicious of "a crystal shop" and has "a bad feeling about this... again". Pay it off in Part 3 by showing the shop actually thrives.~~ **Paid off in 003** — and Noor flipped Baba's own "Told you" back at him.
- ~~After 003: Baba is already bracing for "a guide across the sand" for Part 4 — a fresh stranger to be wary of.~~ **Addressed in 004** — subverted instead of paid off: Noor says "This stranger's different, Baba," and the Englishman turns out harmless/sympathetic, not a scam.
- After 004: Baba doesn't trust the word "magic" (callback to Noor's "chasing magic!" from 003) and is bracing for "a magic oasis" in Part 5.

## Scoreboard (from comments; update with /results)
| Episode | Question | Team Noor | Team Baba | Winner |
|---|---|---|---|---|
| 001 | Dream or scam? | – | – | – |
| 002 | Is trusting strangers brave or foolish? | – | – | – |
| 003 | Go home safe, or keep chasing? | – | – | – |
| 004 | Learn from books or from life? | – | – | – |

## Production notes (retention / packaging learnings)
- **Ep.003 retention (checked 2026-12-03, ~1.5 days after publish):** 192 views, 187 of them from the Shorts feed (distribution is healthy — the algorithm gave it a fair shot). But only 15.6% "stayed to watch" / 84.4% swiped away, and average watch time was ~3.75s on a 55s video (~7%). That combination means the leak is in the cold open, not the title/thumbnail.
  **Likely cause:** the hook's punch/shake/reaction was cued to a word near the *end* of Baba's spoken line (~50% through it), so nothing visually dynamic happens on screen until viewers have already sat through most of the sentence — easy to swipe away before it ever lands.
  **Fix applied from Ep.004 on:** cue the hook's `punch`/`shake`/`react` to the earliest strong word in Baba's line (ideally within the first 3–4 words), not whichever word scores best on `hookscore.py`'s text — that tool scores the *words*, not *when the visual payoff lands in the audio*, so it can't catch this on its own. Ep.004's hook cues "risk" (word 3 of 16) instead of a later word, same approved sentence/score otherwise. Keep checking retention episode-to-episode to see if this actually moves the needle; one data point isn't proof.

## Facts established on screen (keep consistent)
- Santiago: curly black hair, cream tunic, brown vest, satchel, shepherd's staff.
- The Old King: white beard, purple robe, gold breastplate with gems, small crown.
- The Guide (002, one-scene only): young man, Western dress (gold shirt, blue trousers), dark hair, dark skin — never recurring.
- The Crystal Merchant (003, one-episode only): old shopkeeper, grey hair/moustache, brown robe + apron — never recurring.
- The Englishman (004–, recurring): khaki explorer's coat, pith helmet, satchel of alchemy books. Lives in `world.tsx` (not one-episode) since he recurs through Part 5 too.
