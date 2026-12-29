// Replay the two independent ribbon generators and cap-tree necessary-domain filters.
// Usage: node verify-R716-ribbon-domain.mjs  (Node 18+)
// A positive result is a reproducibility check, not a geometric realization.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const stem = 'poincare-r03-r716-a1-lower-genus-two-ribbon-domain-';
const read = (name) => readFileSync(new URL(stem + name, import.meta.url), 'utf8');
const func = (name, entry) => Function(read(name) + ';return ' + entry + ';')();
const canonical = x => Array.isArray(x) ? x.map(canonical) : x && typeof x === 'object'
  ? Object.fromEntries(Object.keys(x).sort().map(k => [k, canonical(x[k])])) : x;
const same = (x,y) => assert.equal(JSON.stringify(canonical(x)),JSON.stringify(canonical(y)));
const bytes = (value,name) => assert.equal(JSON.stringify(value),read(name).trim());
const ns = [2,4,6,8];
const A = ns.map(func('A-ribbon-source.js','all'));
const B = ns.map(func('B-ribbon-source.js','calc'));
same(A,JSON.parse(read('A-ribbon-hist.json')));
same(B,JSON.parse(read('B-ribbon-hist.json')));
same(A,B);
const input = A.flatMap(x => Object.keys(x.hist).map(k => {
  const [g,L] = k.split(':');
  return {n:x.n,g:Number(g),L:L.split(',').map(Number),key:x.n+'|'+k};
})).sort((a,b)=>a.n-b.n||a.g-b.g||a.key.localeCompare(b.key));
bytes(input,'cap-tree-domain-input.json');
const a = func('cap-tree-domain-source.js','domain')(input);
const b = func('cap-tree-B-source.js','replay')(input);
bytes(a.rows,'necessary60-raw.json');
const filt = a.rows.filter(r=>r.I.every(x=>r.I.filter(y=>x===y).length%2===0));
bytes(filt,'incomplete-pair39-filtered.json');
bytes(b.keys,'cap-tree-common-keys.json');
bytes(b.freq,'cap-tree-B-freq.json');
const keys = a.rows.map(r=>[r.n,r.S.join(','),r.V[0].K.map(k=>k.sig+'@'+k.D.join(',')).sort().join('+'),
  r.V.slice(1).map(v=>v.K.map(k=>k.sig+'@'+k.D.join(',')).sort().join('+')).sort().join('/')].join('|')).sort();
assert.deepEqual(keys,b.keys);
assert.equal(a.rows.length,60); assert.equal(filt.length,39);
console.log('Both independent histogram and cap-tree runs agree: 60 necessary registers; 39 with the additional incomplete-rim parity condition.');
console.log(A.map(x=>({n:x.n,matrices:x.mc,rotations:x.runs,signatures:Object.keys(x.hist).length})));
