/** Day-steps renumbered when the lanes stopped crossing land: saves and graves brought forward. Run with `npm test`. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decode } from '../save.ts';
import { forwardGrave } from '../graves.ts';
import { RENUMBERED, renumber24 } from './renumber.ts';
import table from './data/renumber-24.json' with { type: 'json' };
import { createSea, createWorld } from './world.ts';

const sea = createSea();
const olds = (() => {
  let o = 0;
  return table.old.map((d) => (o += d));
})();

test('every renumbered day-step lands on a lane', () => {
  assert.ok(RENUMBERED > 1000);
  for (const o of olds) {
    const n = renumber24(o);
    assert.ok(n >= 0 && n < sea.map.nodes.length, `${o} -> ${n}`);
    assert.ok(sea.map.adj[n].length > 0, `${o} -> ${n} is off the lanes`);
  }
});

test('landmarks and anything not renumbered keep their ids', () => {
  for (const id of Object.values(sea.map.landmarks)) assert.equal(renumber24(id), id);
  assert.equal(renumber24(0), 0);
});

test('a run saved at 23 comes forward with the ship and the dead renumbered', () => {
  const w = createWorld(sea, 1);
  const old = olds[0];
  const hands = w.hands.map((h, i) => (i === 0 ? { ...h, dead: { turn: 3, node: old, place: 'at sea', cause: 'scurvy' } } : h));
  const saved = decode(JSON.stringify({ version: 23, seed: 1, world: { ...w, player: old, hands } }))!;
  assert.equal(saved.world.player, renumber24(old));
  assert.equal(saved.world.hands[0].dead!.node, renumber24(old));
});

test('an old grave is renumbered once; a new one is left be', () => {
  const g = { id: 'x', node: olds[0], place: 'at sea', name: 'Tom', title: 'the boy', date: '1 May 1581', cause: 'scurvy', epitaph: 'He served his turn.' };
  const once = forwardGrave(g);
  assert.equal(once.node, renumber24(olds[0]));
  assert.equal(once.sea, 24);
  assert.deepEqual(forwardGrave(once), once);
});
