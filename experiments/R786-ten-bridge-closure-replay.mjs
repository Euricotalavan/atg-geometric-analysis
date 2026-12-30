// Exact replay of the supplied ten-bridge connector and annular-bank registers.
// Run from repository root: node experiments/R786-ten-bridge-closure-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const stages = [
  ['poincare-r03-r787-seat4-incremental-planar-connector-', [], []],
  ['poincare-r03-r787-seat4-b10-ten-inactive-three-through-route-', ['I'], [0]],
  ['poincare-r03-r787-seat4-b10-annular-cap-orbifold-', ['I','R'], [0,1]],
  ['poincare-r03-r787-seat4-b10-annular-cap-RS-A5-', ['O'], [2]],
  ['poincare-r03-r787-seat4-b10-even-boundary-longitude-', ['O'], [2]],
  ['poincare-r03-r787-seat4-b10-three-face-tunnel-', ['O'], [2]]
];
const data=[];
for (const [stem,args,indices] of stages) {
  const want=JSON.parse(read(stem+'raw.json'));
  for (const type of ['A','B']) {
    const t=performance.now();
    deepStrictEqual(Function(...args,read(stem+type+'.js'))(...indices.map(i=>data[i])),want);
    console.log(stem+type+' exact match in '+Math.round(performance.now()-t)+' ms');
  }
  data.push(want);
}
console.log('Finite local registers only. Geometric proof uses the supplied actual configuration.');
