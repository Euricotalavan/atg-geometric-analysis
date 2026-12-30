// Run: node experiments/R787-eleven-bridge-single-long-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const I=JSON.parse(read('poincare-r03-r787-seat4-incremental-planar-connector-raw.json'));
const prefix='poincare-r03-r787-seat4-b11-';
const next='poincare-r03-r788-seat4-b11-';
const check=(stem,args,values)=>{
  const expected=JSON.parse(read(stem+'raw.json'));
  for(const suffix of ['A','B']){
    const t=performance.now();
    deepStrictEqual(Function(...args,read(stem+suffix+'.js'))(...values),expected);
    console.log(stem+suffix+' exact match in '+Math.round(performance.now()-t)+' ms');
  }
  return expected;
};
const R=check(prefix+'single-three-through-route-',['I'],[I]);
const O=check(prefix+'single-annular-cap-orbifold-',['I','R'],[I,R]);
for(const name of ['first-four-RS-A5-','first-four-boundary-longitude-','first-four-three-face-tunnel-']) check(prefix+name,['O'],[O]);
for(const name of ['fifth-boundary-longitude-','fifth-RS-S3-A5-']) check(next+name,['O'],[O]);
check(next+'fifth-reversal-',['I','O'],[I,O]);
console.log('Only the supplied SINGLE long connector branches are closed by the accompanying actual geometric proof.');
