/**
 * When the sea lanes stopped crossing land (save 24), legs were let go and
 * the day-steps along the lanes were numbered afresh. A node id saved before
 * then — the ship's place in a run, where a hand of note died, a grave —
 * is brought forward here: to the same day-step where it still exists, or
 * the nearest on the lanes where its leg was let go. Ports, landmarks and
 * the world's own nodes kept their numbers; only these moved.
 */

import table from './data/renumber-24.json' with { type: 'json' };

const moved = new Map<number, number>();
{
  let old = 0;
  table.old.forEach((d, i) => {
    old += d;
    moved.set(old, old + table.shift[i]);
  });
}

/** A node id from before save 24, as it is numbered now. */
export const renumber24 = (id: number): number => moved.get(id) ?? id;

/** How many day-steps were renumbered: for the tests. */
export const RENUMBERED = moved.size;
