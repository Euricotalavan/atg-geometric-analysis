// Replay each of the two independent implementations for the four finite
// registers used in the supplied nine-bridge annular-bank argument.
// Run: node experiments/R784-nine-bridge-obstruction-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const stems = [
 'poincare-r03-r785-seat4-eight-inactive-connector-gauss-',
 'poincare-r03-r785-seat4-eight-inactive-three-through-route-',
 'poincare-r03-r785-seat4-b9-annular-cap-orbifold-',
 'poincare-r03-r785-seat4-b9-P-A4-maps-'
];
const [G,R,C,H]=stems.map(s=>JSON.parse(read(s+'raw.json')));
for (const v of ['A','B']) {
  const g=Function('notify',read(stems[0]+v+'.js'))(()=>{});
  deepStrictEqual(g,G);
  const r=Function('raw',read(stems[1]+v+'.js'))(g);
  deepStrictEqual(r,R);
  const c=Function('raw','routes',read(stems[2]+v+'.js'))(g,r);
  deepStrictEqual(c,C);
  const h=Function(read(stems[3]+v+'.js'))();
  deepStrictEqual(h,H);
  console.log(v+': all four stages match exact registers');
}
console.log('All eight comparisons passed. The geometric proof is required to relate these registers to an actual annular bank. No recognition of the general nine-bridge source is claimed.');
