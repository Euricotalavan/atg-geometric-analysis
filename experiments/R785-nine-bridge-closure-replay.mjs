// Exact boundary-longitude and three-face tunnel access replays for the
// supplied nine-bridge geometric closure.
// Run: node experiments/R785-nine-bridge-closure-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const O=JSON.parse(read('poincare-r03-r785-seat4-b9-annular-cap-orbifold-raw.json'));
for (const stem of [
  'poincare-r03-r786-seat4-b9-boundary-seam-longitude-',
  'poincare-r03-r786-seat4-b9-three-face-tunnel-'
]) {
  const expected=JSON.parse(read(stem+'raw.json'));
  for (const type of ['A','B']) deepStrictEqual(Function('O',read(stem+type+'.js'))(O),expected);
  console.log(stem + 'both exact register comparisons passed');
}
console.log('The proof requires the actual physical face/access and cap geometry, not just the finite register.');
