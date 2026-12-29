// Portable Node replay; both exact source paths were executed in V8; this wrapper is provided for convenience.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const A=Function(read('A-source.js'))();
const B=Function('specs',read('B-source.js'))(A.results.map(r=>r.spec));
assert.deepEqual(A,JSON.parse(read('A-raw.json')));
assert.deepEqual(B,JSON.parse(read('B-raw.json')));
let total=0;
for(let i=0;i<A.results.length;i++){
 const a=A.results[i];assert.deepEqual(a.cnt,B[i].cnt);assert.deepEqual(a.ds,B[i].ds);
 assert.deepEqual(a.raw.slice().sort(),B[i].raw.slice().sort());total+=a.raw.length;
 // Actual native cycle, remove O, count connectivity.
 let sigma=[];for(const C of a.spec.C){const k=sigma.length;for(let j=0;j<C.length;j++)sigma.push(k+(j+1)%C.length)}
 for(const key of a.raw){const [,ts,os]=key.split(':'),t=ts.split('.').map(Number),o=os.split('.').map(Number),v=Array(t.length).fill(-1);let count=0;
 for(let ii=0;ii<t.length;ii++)if(v[ii]<0){let z=ii;do{v[z]=count;z=sigma[t[z]]}while(z!==ii);count++}
 const O=v[o[0]],adj=Array.from({length:count},()=>new Set);
 for(let x=0;x<t.length;x++){let l=v[x],r=v[t[x]];if(l!==O&&r!==O){adj[l].add(r);adj[r].add(l)}}
 const q=[...Array(count).keys()].filter(x=>x!==O).slice(0,1),seen=new Set(q);for(let j=0;j<q.length;j++)for(const z of adj[q[j]])if(!seen.has(z)){seen.add(z);q.push(z)}
 assert.equal(seen.size,count-1);
 }}
assert.equal(total,152);
const row=A.results.find(r=>r.spec.level===1&&r.spec.E===1&&r.spec.d===0);
const foot=Function('input',read('mirror-seven-face-footprint-source.js'))(row);
assert.deepEqual(foot,JSON.parse(read('mirror-seven-face-footprint-hist.json')));
console.log({total,allNativeComplementsConnected:true,footprint:foot});
