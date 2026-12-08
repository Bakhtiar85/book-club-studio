# 005 · The Alchemist · Part 5: The Oasis

## Story covered (book pages 72-88)
- At the oasis well, Santiago falls in love at first sight with a desert girl named Fatima.
- She tells him to keep chasing his treasure rather than stay for her — love, in her words, needs no ownership.
- Watching desert hawks one evening, Santiago has a sudden vision of warriors attacking the oasis.
- He warns the tribal chieftains; after a long tense audience, the eldest chieftain decides to trust the omen and arm the oasis for one day.
- That night, a masked horseman tests him at swordpoint ("Who dares read the flight of the hawks?") — and Santiago realizes: he has finally met the alchemist.
- Not covered (left for Part 6, which is literally titled "The Alchemist"): the battle itself, the tribal chieftain's reward, and Santiago's proper sit-down meeting with the alchemist in his tent. This chunk had enormous plot density (romance + omen + politics + reveal); the cliffhanger line "The boy had met the alchemist" was too good a stopping point to pass up.

## New characters (not full CharacterSheet characters)
- **Fatima**: one-episode only, never recurring after this arc (added to `world.tsx` and the book plan's Cast table, same treatment as the Guide/Crystal Merchant).
- **The masked horseman** (the alchemist's first appearance): built locally in this episode's `scenes.tsx`, deliberately abstract/shadowy — intentionally not a full character design yet, since the book keeps him masked here and Part 6 (titled "The Alchemist") is the right place to design his proper look once he's actually revealed/named on screen.
- The tribal chieftains are simple unnamed background figures, same treatment as the Crowd silhouettes from Episodes 002/003.

## Bug caught in review
`fatima_well`'s well prop was positioned too close to Fatima — her dress painted over most of its structure, leaving only a stray blue blob at her feet instead of a recognizable well. Fixed by spacing the well and both characters further apart before the final render.

## Debate (Noor vs Baba)
- Baba: stay where you're loved — surprisingly the more protective/sentimental position this time.
- Noor: real love means letting him follow his heart (which doubles as pursuing his Personal Legend) — this is actually the book's own thesis, voiced by Fatima herself.
- Vote question: "Follow your heart or stay where you're loved?"

## Running jokes / callbacks used
- Baba calls Noor "beta" (via the debate line, reworked so it still lands).
- Baba's teaser pays off Episode 004's "magic oasis" distrust: "Next, he finally meets this 'alchemist.' More magic, I bet."

## Production note: hook timing
Continuing the fix from Episode 004 — hook punch cued to "leave" (word 3 of 14), scored 56 WORKABLE. Per the Dec 8 check logged in `continuity.md`, Episode 004's retention looked dramatically better (65.2% stay vs. ~15% for Episode 003) but on a very small sample (23 views) — not confirmed yet. Keep watching.

## Promised for next episode
- Part 6: The Alchemist — opens with the battle (two thousand armed men vs. five hundred raiders), the chieftain's reward, then Santiago's real sit-down with the alchemist in his tent. Baba's already primed to be skeptical of "magic."
