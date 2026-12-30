// Run: node experiments/R787-eleven-bridge-two-six-seam-sum-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const I=JSON.parse(read('poincare-r03-r787-seat4-incremental-planar-connector-raw.json'));
const p='poincare-r03-r788-seat4-b11-two-six-';
const codec=Function(read(p+'exterior-planar-codec.js'))();
const w=JSON.parse(read(p+'exterior-planar-raw.json'));
for(const id of ['A','B']){
 deepStrictEqual(codec.encode(Function('I',read(p+'exterior-planar-'+id+'.js'))(I)),w);
 console.log('exterior-planar '+id+' exact match');
}
const T=codec.decode(w),S=JSON.parse(read(p+'inactive-face-raw.json'));
for(const id of ['A','B']) {
 deepStrictEqual(Function('T',read(p+'inactive-face-'+id+'.js'))(T),S);
 console.log('inactive-face '+id+' exact match');
}
const a=JSON.parse(read(p+'orbifold-raw-part0.json')), b=JSON.parse(read(p+'orbifold-raw-part1.json'));
for(const id of ['A','B']){
 const o=Function('S',read(p+'orbifold-'+id+'.js'))(S);
 deepStrictEqual(o.slice(0,6),a);deepStrictEqual(o.slice(6),b);
 console.log('orbifold '+id+' exact match');
}
const R=JSON.parse(read(p+'RS-seam-sum-raw.json'));
for(const id of ['A','B']){
 deepStrictEqual(Function('O',read(p+'RS-seam-sum-'+id+'.js'))(a.concat(b)),R);
 console.log('RS-seam-sum '+id+' exact match');
}
console.log('Scoped necessary chart roster and ten obstructions; three marked chart possibilities remain.');
