// Run: node experiments/R787-eleven-bridge-remaining-three-finite-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const stem='poincare-r03-r788-seat4-b11-two-six-';
const R=JSON.parse(read(stem+'RS-seam-sum-raw.json'));
const expected=JSON.parse(read(stem+'remaining-three-finite-raw.json'));
for(const id of ['A','B']){
 const t=performance.now();
 deepStrictEqual(Function('R',read(stem+'remaining-three-finite-'+id+'.js'))(R),expected);
 console.log('remaining three '+id+' exact match in '+Math.round(performance.now()-t)+' ms');
}
console.log('Actual boundary injectivity forces a complementary compression in the supplied chart, not recognition.');
