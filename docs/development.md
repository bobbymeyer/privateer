# development

## running it

Node 22.12+.

```bash
npm install
npm run dev                  # the browser version, http://localhost:5173
npm run build                # static build in dist/
npm run check                # svelte-check and TypeScript

npm test                     # the rules and the voyage, 248 tests
npm run sim                  # card bots × 2000 fights (--target privateer, --ship sloop)
npm run voyage               # whole voyages with a captain bot (see balance)
npm run world -- ne.geojson  # rebuild the world graph from Natural Earth (1:10m); reads coast.json, so build that first
npm run coast -- ne.geojson  # rebuild the coastline the browser draws (1:50m)
npm run bake                 # survey the sea and pack it for the browser (after either of those, or a change to ports, lanes or landmarks)
```

**On a phone.** The sea is surveyed once at build time, not in the browser:
the breadth-first searches that lay the lanes and the waters took over two
seconds on a phone. `survey.ts` builds it, `npm run bake` packs it into
`data/sea.json` (the world graph in hundredths of a degree, the lanes in the
survey's own order, the coastline as one path at the chart's scale), and
`survey.test.ts` proves the packing is the same sea and not stale. On an
emulated mid-range phone (1.6 Mbps, 150 ms, CPU 4× slower), served gzipped:
270 KB → 163 KB, first paint 1.9 s → 0.3 s, ready to play 4.0 s → 1.4 s.

**No lane over land.** The world build drops any leg that touches land, as
the 1:10m or the chart's coastline has it, wherever the sea goes round it in
a few legs; the few that stay are the only way into a narrow sound (the
hand-traced straits). A node those cut off keeps its number with no legs.
The day-steps along the lanes were numbered afresh when this landed (save
24): `world/renumber.ts` and `data/renumber-24.json` bring an older run's
ship, its dead and the graves forward to where they are now.

**Accessibility.** Every action works from the keyboard. Each event, sail,
fight, reckoning and the end are modal dialogs named by their heading: focus
goes to the first choice and stays inside, Escape closes only how to play and
the logbook, and focus goes back where it was. Space or Enter on a focused
button presses that button; in a fight the number keys still pick and Enter
resolves. The chart, the gauges and the cards are described to a screen
reader, the newest line of the log is read when the ship stops, "low" is said
in words as well as red, and motion stops for those who ask for less. axe-core
finds no violations on the main screen, an event, a sail, the fight or the
logbook, at desktop or phone width.

## layout

```
src/
  rng.ts         seeded RNG; its whole state is one integer kept in the game state
  cards.ts       the effect vocabulary, card types and card text
  rules.ts       createEncounter, act, legalActions — pure, no I/O
  setup.ts       every kind of ship and town you can fight, and its deck
  describe.ts    words for events and the cards' glossary
  outfit.ts      the three ships you can choose, and the deck each fights with
  save.ts        saving a voyage to the browser
  logbook.ts     the logbook of finished voyages, and today's voyage
  logchart.ts    the logbook as a chart: tracks, graves, arms, the coasts that remember
  graves.ts      the graves of voyages before, kept in the browser
  lessons.ts     the fight's hints, and which have been read, kept in the browser
  peoples.ts     what the last English ship left on each coast, kept in the browser
  share.ts       the voyage in a few lines, to copy from the end screen
  ui/            Svelte: App, Dialog, RouteChart, Fight, CardView, Gauge, Flag; sound.ts; access.ts, what a screen reader is told
  world/
    data/        world.json and coast.json, from Natural Earth; sea.json, the sea surveyed and packed
    geo.ts       the sphere: distances, great circles, headings
    ports.ts     the ports of 1580, their flags and their names
    ocean.ts     rivers, straits, banks, the great crossings and courses
    passages.ts  the narrow straits, traced by hand
    survey.ts    the world graph split into days, with its lanes and landmarks: run at build time
    map.ts       the sea the game sails, unpacked from sea.json
    landmarks.ts the voyage's landmarks, forks and what each offers
    journey.ts   where you are on the voyage, where you're bound, coming home
    world.ts     createWorld and a day of the voyage — pure, like rules.ts
    course.ts    continuing on, at a pace, and why the ship stops
    events.ts    a day: storms, the weather, the stores
    weather.ts   rain, fish, calms, williwaws, fever, foul water, weevils
    happenings.ts the rest of what happens on the way, by region, and on arriving
    calendar.ts  the days of the year a ship of 1580 kept, Julian
    pets.ts      monkeys and parrots for London
    peoples.ts   the peoples of the coasts: how you treat them, and what they remember
    hands.ts     the hands of note, who of them died and of what, and the graves they leave
    captives.ts  men left ashore who talk, a crew taken on a Spanish coast, Englishmen freed
    jewels.ts    jewels from prizes and towns, and what the Queen makes of them
    pressed.ts   men pressed from prizes, soldiers, jail-hands and a renegade interpreter
    disguise.ts  under false colours at a Spanish port; Persian silk
    brazil.ts    the coast of Brazil in 1580: a settlement that may deal, the Normans at Guanabara
    warnings.ts  the master's warning before a leg the stores won't see out
    dilemmas.ts  events that ask you something, and what each choice stakes
    stores.ts    hands, food, water, spares, powder; the shore; the market; a fight's cost and a prize's hold
    meet.ts      a sail sighted by the waters, attacking, raiding a town, settling a fight
    treasure.ts  the treasure ship off Cape San Francisco, asleep or warned
    rumors.ts    rumors heard, the detours they open, and what's at the end of them
    landfalls.ts storms that drive you onto an island
    arms.ts      the Queen's arms set up where nobody holds the land
    labels.ts    where the chart's names go, so none falls on another
    reckoning.ts whose money you sail on, privateer or pirate, and the reckoning at home
    reading.ts   what you can tell of a ship before you engage her
    record.ts    the voyage's tally, and the last fight told
    score.ts     the score, and the voyage of the time it was like
cli/
  sim.ts         card bots and their outcome tables
  voyage.ts      whole voyages with a captain bot
  bots.ts        the bots
```

`rules.ts` knows nothing about drawing. A renderer reads `EncounterState`
and its `events` log and sends `Action`s back.
