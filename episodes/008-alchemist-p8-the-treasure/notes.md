# 008 · The Alchemist · Part 8: The Treasure

## Story covered (book pages 117-125 — the book's actual ending)
- At a desert monastery, the alchemist melts lead over a kitchen fire and turns it to solid gold, proving his claim.
- They divide the gold into shares and part ways: the alchemist rides back into the desert, Santiago rides on alone toward the pyramids.
- Under a full moon he finally sees the pyramids and digs where his heart told him to.
- Refugees fleeing the tribal wars catch him digging and beat him for gold he doesn't have — but as they leave, their leader laughs about his own recurring dream: a treasure buried under a sycamore, in a ruined church, back in Spain.
- Santiago travels home, digs beneath that very sycamore (the ruin where his whole journey began), and finds a chest of gold and jewels waiting, just as the old king once promised.
- Book ends on the wind (the levanter) bringing him Fatima's kiss — conveyed through narration and a wind-sweep visual only; Fatima herself is not shown again on screen, consistent with her "never recurring on screen" status from Part 5.
- I checked the PDF through page 127 to confirm pages 126+ are a different Coelho book's excerpt bound into the back of this edition, not more Alchemist story — page 125 ("I'm coming, Fatima") is genuinely the end of the book.

## New one-off characters (local to this episode only, not added to world.tsx)
- **The Monk**: black-robed monastery monk, one scene only, never recurring.
- **The Refugee**: tattered brown-robed desert raider silhouette, background only — deliberately built distinct from Part 7's blue-veiled Tribesman (different robe color/shape) so the two don't read as the same group.

## Reused assets
- `Pyramids` and `Church` (with its built-in sycamore) from `world.tsx` — both already existed from earlier character-sheet/world-building work, no new place assets needed.

## Debate (Noor vs Baba)
- Baba: the treasure is the gold itself — practical, concedes the dream was real but still wants his wealth in a bank, not blisters and bruises.
- Noor: the real treasure was who Santiago became along the way — the book's own thesis.
- Vote question: "Was the journey the real treasure?" (matches the book plan's original debate idea for this part).

## Running jokes / callbacks used
- Baba calls Noor "beta".
- **Paid off:** Baba's "Now I need proof" demand from Episode 007 gets its answer immediately — the gold demonstration opens this episode.
- New thread for the Finale: Noor says "I want a dream of my own" — sets up the viewer vote on the next book.

## Bugs caught and fixed during the quality check
- A floating arched-window shape in the monastery interior background read as a disconnected "bookmark" shape, unrelated to the rest of the scene — removed it entirely rather than trying to anchor it, since it wasn't needed for the scene to read.
- The attacked scene originally rotated Santiago -30° around his own feet to suggest being knocked down, which instead swung his whole body into the center refugee, producing a merged/overlapping mess of limbs. Fixed by keeping Santiago upright (with a small shake effect instead, same pattern as Episode 007's fear scene) and repositioning the three refugees off the centerline (angles -1.6/-0.55/0.55 instead of an evenly-spaced arc through zero) so none of them sit directly in front of him.

## Production note
Hook: "Would you risk dying twice over, after a year's journey across the Sahara?" — cued to "risk" (word 3 of 13), continuing the early-cue discipline. Scored 56 WORKABLE after several WEAK attempts; `hookscore.py` kept flagging STAKES/SPECIFICITY on shorter phrasings, and a digit-based variant ("2 years") scored 60 WORKABLE but was rejected since the bible requires spoken numbers as words, not digits. Per the Ep.007 retention note, not crediting the cue-timing discipline as a proven lever — still just applying it because it's free.
Script needed trimming three separate times to get under the 60s Shorts budget (64.4s → 61.0s → 58.3s → final 56.9s/59.3s with end card) by cutting redundant clauses from the longer narrator lines, not by cutting whole lines.

## Promised for next episode
- The Finale: full recap of the eight-part journey, Noor and Baba's final verdict, the season scoreboard, and the viewer vote on the next book (2-3 options).
