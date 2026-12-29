/* Run from the repository: node research/poincare-r03-r728-replay.cjs */
'use strict';
const fs=require('node:fs'); const path=require('node:path'); const assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const assertRaw=(a,b,name)=>{const raw=read(name);assert.equal(JSON.stringify(a),raw);assert.equal(JSON.stringify(b),raw);};
const aStem='poincare-r03-r728-aligned-4466-high-cycle-multiset-';
const a=Function('return '+read(aStem+'A.js'))(), b=Function('return '+read(aStem+'B.js'))();
assertRaw(a,b,aStem+'raw.json');
const man=JSON.parse(read('poincare-r03-r724-c1-shared-octagonal-core-manifest.json'));
const stems=['poincare-r03-r728-shared-O-HH-six-cap-belt-exact-', 'poincare-r03-r728-shared-D12-two-cap-belt-exact-'];
const results={aligned:{2:{domain:a[2].domain,accepted:a[2].accepted,fail:a[2].fail},3:{domain:a[3].domain,accepted:a[3].accepted,fail:a[3].fail}}};
for(const stem of stems){const x=Function('man',read(stem+'A-source.js'))(man),y=Function('man',read(stem+'B-source.js'))(man);assertRaw(x,y,stem+'raw.json');results[stem]={keys:x.length,completions:x.reduce((n,r)=>n+r.rows.length,0)};}
const footprint=Function('rows',read('poincare-r03-r728-trivial-D12-physical-footprint-decoder.js'))(JSON.parse(read('poincare-r03-r728-shared-D12-two-cap-belt-exact-raw.json')));assert.equal(JSON.stringify(footprint),read('poincare-r03-r728-trivial-D12-physical-footprint-raw.json'));results.footprint=footprint.length;
const slots=Function('return '+read('poincare-r03-r728-all-M1-12-4-slot-pairings.js'))();assert.equal(JSON.stringify(slots),read('poincare-r03-r728-all-M1-12-4-slot-pairings-raw.json'));results.slotPairings={domain:slots.domain,accepted:slots.accepted,allSpanning:slots.allSpanning};
console.log(JSON.stringify(results,null,2));
