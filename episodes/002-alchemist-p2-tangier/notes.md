# 002 · The Alchemist · Part 2: Tangier

## Story covered (book pages 35-41)
- Santiago arrives in Tangier, overwhelmed by a country he's never seen.
- A friendly young stranger offers to guide him to the pyramids; Santiago trusts him with all his money.
- Distracted for a moment at a sword stall, he turns around — his new "friend" and the money are gone.
- Alone in the empty market as night falls, he weeps, until he feels the old king's two stones (Urim & Thummim) still in his pocket.
- By morning he decides: he will be an adventurer in search of treasure, not the victim of one bad day. Helps a candy seller set up his stall as the market reopens.
- Not covered (left for later): the beautiful sword he admired; the candy seller's "language without words" realization — folded into the resolve beat instead.

## New character
- **The Guide** (the young Tangier stranger): one-scene only, never recurring — added to `world.tsx` and the book plan's Cast table, same treatment as "the dream child" (no CharacterSheet approval needed since he never returns).

## Debate (Noor vs Baba)
- Baba: "Told you" — the new friend vanished with the money, pays off Episode 001's promise.
- Noor: he chose to be brave, not bitter.
- Vote question: "Is trusting strangers brave or foolish?"

## Running jokes / callbacks used
- Baba calls Noor "beta". Baba: "I have a bad feeling about this... again." Noor: "You always do, Baba!" (same cue word "bad" as Episode 001, intentional callback.)
- Baba's "a scam" suspicion paid off literally this time.

## Engine fix (not episode-specific)
Found during review: the vote card's question text (`Main.tsx` → `VoteCard`) had a fixed font size of 66px with no scaling, so this episode's longer question ("Is trusting strangers brave or foolish?") overflowed the card on both sides — unreadable. Fixed with a shrink-to-fit font size based on question length, verified it reproduces the exact same 66px for Episode 001's short question ("Dream or scam?"), so nothing changes for already-published episodes.

## Promised for next episode
- Part 3: The Crystal Merchant — Baba is suspicious of "a crystal shop" and still has "a bad feeling about this". Pay off by showing the shop actually does well because of Santiago's ideas.
