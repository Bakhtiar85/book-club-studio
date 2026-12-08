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
- ~~After 004: Baba doesn't trust the word "magic" and is bracing for "a magic oasis" in Part 5.~~ **Carried forward, not resolved** — Part 5 ends on the alchemist's masked reveal before any actual magic happens; Baba restates the same suspicion as Part 6's teaser instead ("More magic, I bet.").
- After 005: Baba's "magic" suspicion is still unpaid — the real test is Part 6, when the alchemist's abilities (turning into the wind) are actually shown. That's the natural place to resolve it, one way or the other.

## Scoreboard (from comments; update with /results)
| Episode | Question | Team Noor | Team Baba | Winner |
|---|---|---|---|---|
| 001 | Dream or scam? | – | – | – |
| 002 | Is trusting strangers brave or foolish? | – | – | – |
| 003 | Go home safe, or keep chasing? | – | – | – |
| 004 | Learn from books or from life? | – | – | – |
| 005 | Follow your heart or stay where you're loved? | – | – | – |

## Production notes (retention / packaging learnings)
- **Ep.003 retention (checked 2026-12-03, ~1.5 days after publish):** 192 views, 187 of them from the Shorts feed (distribution is healthy — the algorithm gave it a fair shot). But only 15.6% "stayed to watch" / 84.4% swiped away, and average watch time was ~3.75s on a 55s video (~7%). That combination means the leak is in the cold open, not the title/thumbnail.
  **Likely cause:** the hook's punch/shake/reaction was cued to a word near the *end* of Baba's spoken line (~50% through it), so nothing visually dynamic happens on screen until viewers have already sat through most of the sentence — easy to swipe away before it ever lands.
  **Fix applied from Ep.004 on:** cue the hook's `punch`/`shake`/`react` to the earliest strong word in Baba's line (ideally within the first 3–4 words), not whichever word scores best on `hookscore.py`'s text — that tool scores the *words*, not *when the visual payoff lands in the audio*, so it can't catch this on its own. Ep.004's hook cues "risk" (word 3 of 16) instead of a later word, same approved sentence/score otherwise.
  **Follow-up (checked 2026-12-04, ~3.5 days after publish):** 222 views (+30 since the first check), stayed-to-watch down slightly to 14.9% (was 15.6%), watch time still ~0.2h (~3.2s avg). Two days on, the number held steady rather than improving — rules out "early data was noisy," this is a stable pattern. The views graph also visibly flattened (88 of the 222 came in just the last 48h vs. the earlier steep climb) — consistent with YouTube throttling distribution once it read the weak retention, confirming the leak is upstream of distribution, not a title/CTR issue. Compare against Ep.004's retention once it has a few days of data — that's the real test of the hook-timing fix.
- **Ep.004 retention — first read (checked 2026-12-08, ~4 days after publish):** only 23 views so far (much slower reach than Ep.003's 192 at a similar point — "How viewers found this Short" doesn't even show a Shorts-feed line yet, just 1 notification view, suggesting it's still in an early algorithm test batch). But **stayed-to-watch is 65.2%** (vs Ep.003's 14.9–15.6%) and **average watch time ~15.65s** (vs ~3.2–3.75s) — a 4x+ jump. Strong directional support for the hook-timing fix, but **n=23 is too small to call this proven** — one or two atypical viewers can swing a percentage this much at that sample size. Also can't yet rule out that the slower initial reach and the stronger retention are related (small test batch retained well → may earn a bigger push next, the opposite trajectory from Ep.003's fast-then-throttled pattern) versus unrelated (something else capping reach). Re-check once Ep.004 has a real sample size (100+ views) before concluding anything.
- **Ep.005 note:** hook-timing fix continued (cued to "leave", word 3 of 14, scored 56 WORKABLE). Still waiting on a real Ep.004 sample size before treating the fix as confirmed — check both episodes next time.

## Facts established on screen (keep consistent)
- Santiago: curly black hair, cream tunic, brown vest, satchel, shepherd's staff.
- The Old King: white beard, purple robe, gold breastplate with gems, small crown.
- The Guide (002, one-scene only): young man, Western dress (gold shirt, blue trousers), dark hair, dark skin — never recurring.
- The Crystal Merchant (003, one-episode only): old shopkeeper, grey hair/moustache, brown robe + apron — never recurring.
- The Englishman (004–, recurring): khaki explorer's coat, pith helmet, satchel of alchemy books. Lives in `world.tsx` (not one-episode) since he recurs through Part 5 too.
- Fatima (005, one-episode only): purple dress, cream veil (face uncovered), water vessel — never recurring on screen.
- The masked horseman / the alchemist's first reveal (005): deliberately abstract/shadowy, not a locked design yet. Part 6 (titled "The Alchemist") should design his proper look once he's shown unmasked/named.
