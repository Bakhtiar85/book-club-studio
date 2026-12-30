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
- ~~After 005: Baba's "magic" suspicion is still unpaid — the real test is Part 6, when the alchemist's abilities (turning into the wind) are actually shown.~~ **Still pending** — Part 6 turned out to be the Fatima-farewell half of what was originally planned as one episode (see the book-plan split below); the wind transformation moved to the new Part 7. Baba's teaser in 006 restates it directly: "soldiers capture them, and want him to turn into the wind?!"
- ~~After 006: Baba's "magic"/"wind" skepticism is primed for Part 7 — that's now definitely where it gets tested, one way or the other.~~ **Paid off in 007** — Santiago actually becomes the wind on screen, astonishing the camp.
- ~~After 007: Baba pivots straight from "wind" to demanding "proof" on turning lead into gold — pay this off in Part 8 with the monastery gold demonstration.~~ **Paid off in 008** — the gold demonstration opens the episode.
- ~~After 008: Noor says "I want a dream of my own" — pay this off in the Finale with the viewer vote on the next book.~~ **Paid off in 009 (Finale)** — becomes her literal teaser into the next-book vote.
- After 009 (Finale): viewers vote on the next book — Alice's Adventures in Wonderland, The Wonderful Wizard of Oz (on screen), or The Jungle Book (pinned comment). Whichever wins starts via `/new-book`.

## Scoreboard (from comments; update with /results)
| Episode | Question | Team Noor | Team Baba | Winner |
|---|---|---|---|---|
| 001 | Dream or scam? | – | – | – |
| 002 | Is trusting strangers brave or foolish? | – | – | – |
| 003 | Go home safe, or keep chasing? | – | – | – |
| 004 | Learn from books or from life? | – | – | – |
| 005 | Follow your heart or stay where you're loved? | – | – | – |
| 006 | Does leaving prove love, or does staying? | – | – | – |
| 007 | Can you really become the wind? | – | – | – |
| 008 | Was the journey the real treasure? | – | – | – |
| 009 (Finale) | Next book? | Alice's Adventures in Wonderland | The Wonderful Wizard of Oz | – |

**Note:** no `/results` command was ever run this season, so there are no real counts above for any episode (001-008 also never had a vote logged) — the Finale was written to acknowledge this honestly (Baba calls the season "close... almost split down the middle") rather than invent a tally. If real comment counts ever surface, backfill this table before compiling the book.

## Production notes (retention / packaging learnings)
- **Ep.003 retention (checked 2026-12-03, ~1.5 days after publish):** 192 views, 187 of them from the Shorts feed (distribution is healthy — the algorithm gave it a fair shot). But only 15.6% "stayed to watch" / 84.4% swiped away, and average watch time was ~3.75s on a 55s video (~7%). That combination means the leak is in the cold open, not the title/thumbnail.
  **Likely cause:** the hook's punch/shake/reaction was cued to a word near the *end* of Baba's spoken line (~50% through it), so nothing visually dynamic happens on screen until viewers have already sat through most of the sentence — easy to swipe away before it ever lands.
  **Fix applied from Ep.004 on:** cue the hook's `punch`/`shake`/`react` to the earliest strong word in Baba's line (ideally within the first 3–4 words), not whichever word scores best on `hookscore.py`'s text — that tool scores the *words*, not *when the visual payoff lands in the audio*, so it can't catch this on its own. Ep.004's hook cues "risk" (word 3 of 16) instead of a later word, same approved sentence/score otherwise.
  **Follow-up (checked 2026-12-04, ~3.5 days after publish):** 222 views (+30 since the first check), stayed-to-watch down slightly to 14.9% (was 15.6%), watch time still ~0.2h (~3.2s avg). Two days on, the number held steady rather than improving — rules out "early data was noisy," this is a stable pattern. The views graph also visibly flattened (88 of the 222 came in just the last 48h vs. the earlier steep climb) — consistent with YouTube throttling distribution once it read the weak retention, confirming the leak is upstream of distribution, not a title/CTR issue. Compare against Ep.004's retention once it has a few days of data — that's the real test of the hook-timing fix.
- **Ep.004 retention — first read (checked 2026-12-08, ~4 days after publish):** only 23 views so far (much slower reach than Ep.003's 192 at a similar point — "How viewers found this Short" doesn't even show a Shorts-feed line yet, just 1 notification view, suggesting it's still in an early algorithm test batch). But **stayed-to-watch is 65.2%** (vs Ep.003's 14.9–15.6%) and **average watch time ~15.65s** (vs ~3.2–3.75s) — a 4x+ jump. Strong directional support for the hook-timing fix, but **n=23 is too small to call this proven** — one or two atypical viewers can swing a percentage this much at that sample size. Also can't yet rule out that the slower initial reach and the stronger retention are related (small test batch retained well → may earn a bigger push next, the opposite trajectory from Ep.003's fast-then-throttled pattern) versus unrelated (something else capping reach). Re-check once Ep.004 has a real sample size (100+ views) before concluding anything.
- **Ep.005 note:** hook-timing fix continued (cued to "leave", word 3 of 14, scored 56 WORKABLE). Still waiting on a real Ep.004 sample size before treating the fix as confirmed — check both episodes next time.
- **Ep.005 retention (checked 2026-12-12, ~4 days after publish) — the fix did NOT replicate:** only 19 views, and **stayed-to-watch 9.5%** / swiped 90.5% — worse than Ep.003's unfixed 14.9–15.6%, despite Ep.005 having the exact same hook-timing fix as Ep.004 (cued to "leave," word 3, ~0.8s in — **verified correct both in the raw word-timing data and visually in the actual rendered frame**, so this isn't an execution bug). This is the real finding: **the timing fix produces identical technical results (early punch, confirmed) but wildly different outcomes (65.2% vs 9.5%) across Ep.004 and Ep.005.** That means hook-cue-timing is not the dominant lever it looked like after one good data point — Ep.004's 65.2% was most likely small-sample noise (n=23), exactly the risk flagged at the time, not a confirmed fix. **Don't keep crediting this fix in future notes without new evidence.** What might actually be driving the swings (hook content/phrasing, algorithm test-batch luck, posting day/time) is still unknown — needs more episodes and larger samples before forming a new hypothesis. Keep applying early-cue timing anyway since it's free and directionally correct in theory, just stop treating it as solved.
- **Ep.006 note:** hook cued to "risk" (word 3 of 14, ~0.8s in), same timing discipline as before, scored 55 WORKABLE — but per the above, not expecting this alone to move retention. No new theory yet; still collecting data.
- **Ep.007 note:** hook cued to "risk" (word 3 of 14, ~0.8s in), same timing discipline, scored 56 WORKABLE. Still no new theory on the real driver of the swings — keep checking retention on this one and the next before forming one.
- **Ep.008 note:** hook cued to "risk" (word 3 of 13), same timing discipline, scored 56 WORKABLE after several WEAK attempts (STAKES/SPECIFICITY kept flagging on shorter phrasings; a digit-based variant scored 60 WORKABLE but rejected since the bible requires spoken numbers as words). No new retention theory yet — still collecting data.
- **Ep.008 retention (checked 2026-12-22, ~1 day after publish):** only 2 views so far, 100% from the Shorts feed, 50.0% stayed / 50.0% swiped. n=2 is not a usable sample — one viewer's behavior swings the percentage by 50 points. Not calling this good or bad; just too early. Re-check once it clears 20+ views before reading anything into it.
- **Ep.007 retention (checked 2026-12-21, ~6 days after publish):** 22 views, 95% from Shorts feed, 54.6% stayed to watch / 45.4% swiped away — the best stay-rate since Ep.004's 65.2% (n=23), well above Ep.003 (14.9–15.6%), Ep.005 (9.5%) and presumably Ep.006 (not logged). Sample is still small (n=22), so not calling this proof of anything either — but it's the second data point in the "early-cue timing episodes can run 50%+" camp vs. the two that tanked despite identical timing. Worth a closer look once Ep.004, 006 and 007 all have 100+ view samples: is there a pattern in which specific episodes/hooks did well vs. badly beyond just the cue timing (hook phrasing? story content? day posted — Ep.004/007 both posted mid-week)? Keep collecting, don't theorize yet.

## Facts established on screen (keep consistent)
- Santiago: curly black hair, cream tunic, brown vest, satchel, shepherd's staff.
- The Old King: white beard, purple robe, gold breastplate with gems, small crown.
- The Guide (002, one-scene only): young man, Western dress (gold shirt, blue trousers), dark hair, dark skin — never recurring.
- The Crystal Merchant (003, one-episode only): old shopkeeper, grey hair/moustache, brown robe + apron — never recurring.
- The Englishman (004–, recurring): khaki explorer's coat, pith helmet, satchel of alchemy books. Lives in `world.tsx` (not one-episode) since he recurs through Part 5 too.
- Fatima (005, one-episode only): purple dress, cream veil (face uncovered), water vessel — never recurring on screen.
- The Alchemist (006–, recurring): masked rider, dark robes, turban + face veil (only eyes show — his actual look, never unmasked in the book), falcon on his left shoulder. Formalized in `world.tsx` in 006 (shown on the CharacterSheet, approved) since he recurs through Parts 7-8.
- The Tribesman (007, background only): blue-veiled silhouette, no face shown, built locally in 007's `scenes.tsx` (unnamed crowd/background pattern, same as Crowd/Camel) — never recurring as an individual.
- The Monk (008, one-scene only): black-robed monastery monk, built locally in 008's `scenes.tsx` — never recurring.
- The Refugee (008, background only): tattered brown-robed desert raider silhouette, built locally in 008's `scenes.tsx` — deliberately distinct from the Tribesman's blue veil so the two groups don't read as the same characters; never recurring as individuals.
