# the loop

A fight is two ships, two decks, and the range between them
(`src/rules.ts`).

- **The range**: grappled, close or far. Most cards care. Long guns reach
  at far, a broadside is heavy close, boarders only go across grappled.
  Opened past far, whoever opened it is away.
- **Her intent is face up**: the top card of her deck, shown before you
  choose.
- **Your hand**: three dealt; keep two, which resolve in the order you name
  them; the third goes under your deck.
- **Where it starts**: close when you attack; far when she comes at you.
  A town can't move: close is the boats offshore, grappled is the party
  ashore, and its relief comes if the raid drags on.
- **Wounds**: a leak, a fire or shot-away sails, as a card on top of the
  wounded ship's deck.
- **The chain: sail → shot → board.** Played in the order of a boarding
  action, each card that follows the one before scales: shot after sail
  +1, board after sail-then-shot +2.

Card text is written from the effects (`cardText` in `src/cards.ts`), so a
card can't say other than it does.

**Taught as it goes** (`src/lessons.ts`). A player's first fight shows a
hint at a time in place — the range, her card face up, two of three, the
chain, what it costs — each gone once understood, or all at once with "no
more hints", and the browser remembers. The first time you raise the
Canaries a fishing boat with no guns is in the roads: practise on her, and
the fight is taught from the start and nothing it costs counts.
