# balance

`npm run voyage` sails whole voyages with a captain bot (`cli/voyage.ts`):
it fits out (hands, water, food, then spares and powder), takes forks at
random, rations by the leg ahead, waters (by night on the Spanish coast if
it must), forages and careens where there's a shore, buys and trades where
it can, mends in the yards, attacks merchants and the treasure ship on a
sound enough hull and never at odds the master calls hopeless,
leaves the coast of Peru asleep for the silver, and fights by one-step
lookahead. It follows a rumor as a captain would: not the Northwest
Passage, the River May or Cuzco's gold, not a prize too strong for her,
not far on a prisoner's word (`--every-rumor` follows them all).

```
npm run voyage -- [--ship pinnace|sloop|brigantine|all] [--backer crown|gentlemen|own|all] [--runs 40] [--from 0] [--raid] [--wake] [--pirate] [--no-rumors] [--every-rumor] [--chronicler] [--french] [--no-truck] [--trace] [--hull] [--every-sail] [--no-press] [--interpreter] [--disguise]
```

It carries three chests of truck, deals fairly with the peoples of the
coasts, keeps company with the Huguenots, never fires on a friend's
merchant unless `--pirate`, and at the reckoning goes to court when the
risk is under three in ten, gives the Queen a gift when it isn't. It
presses men from a prize when below 85% of her complement and always takes
a pilot, hires soldiers when it raids and jail-hands only if broke after
fitting out.

The aim is that a sensible captain comes home 35–55% of the time with any
ship and backer, that Drake's voyage is rare but there, and that the ship
comes home in the state you kept her in. Over 100 voyages each, seeds 0–99
and 100–199 (home %, voyages like Drake's, hull at home for the voyages
that got there were last measured at 52–65% before the pressed men; home %
and voyages like Drake's now):

| ship | the Crown | gentlemen adventurers | your own stake |
| --- | --- | --- | --- |
| pinnace | 54 · 48%, 3 · 3 | 55 · 47%, 6 · 5 | 43 · 47%, 5 · 2 |
| sloop | 39 · 54%, 5 · 4 | 50 · 54%, 3 · 3 | 44 · 47%, 5 · 4 |
| brigantine | 48 · 42%, 8 · 4 | 43 · 43%, 2 · 4 | 46 · 46%, 3 · 3 |

What holds it there: a ship needs a third of her complement to work her;
the scurvy kills at 0.0004 a hand a day past six weeks (it was 0.00035 before men could be pressed); a pinnace stows
three quarters of a bigger ship's hold for her complement. Before hulls
could be kept every voyage came home at about a fifth of her hull, and the
lookout stopped her for some nine sails a voyage; now it's 52–65% of her
hull, and two to five sails. What ends the rest is almost always too few
hands, on the long legs: the Pacific, and Java to the Cape. See
`docs/playtest-1.md` for voyages played by hand. `--hull` says what took
her hull, by cause; `--every-sail` sails with the old lookout.
