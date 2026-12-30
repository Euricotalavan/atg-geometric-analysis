// Replays the two independent finite computations at each stage of the
// eight-bridge, four-unit, actual annular-bank obstruction.
// Run from anywhere: node experiments/R784-eight-bridge-obstruction-replay.mjs
import { readFileSync } from 'node:fs';
import { deepStrictEqual } from 'node:assert';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const gaussStem = 'poincare-r03-r784-seat4-six-inactive-connector-gauss-';
const routeStem = 'poincare-r03-r784-seat4-six-inactive-three-through-route-';
const capStem = 'poincare-r03-r785-seat4-b8-annular-cap-orbifold-';
const gauss = JSON.parse(read(gaussStem + 'raw.json'));
const route = JSON.parse(read(routeStem + 'raw.json'));
const cap = JSON.parse(read(capStem + 'raw.json'));
for (const variant of ['A', 'B']) {
  const g = Function(read(gaussStem + variant + '.js'))();
  deepStrictEqual(g, gauss);
  const r = Function('raw', read(routeStem + variant + '.js'))(g);
  deepStrictEqual(r, route);
  const c = Function('raw', 'routes', read(capStem + variant + '.js'))(g, r);
  deepStrictEqual(c, cap);
  console.log(variant + ': all three stages match exact registers');
}
console.log('All six comparisons passed. The geometric proof identifies the group; the finite replay alone does not establish the group or any arbitrary-source theorem.');
