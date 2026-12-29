/* Run from repository root: node research/poincare-r03-r729-replay.cjs */
'use strict';
const fs=require('node:fs'); const path=require('node:path'); const assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const man=JSON.parse(read('poincare-r03-r724-c1-shared-octagonal-core-manifest.json'));
const rows=JSON.parse(read('poincare-r03-r728-shared-D12-two-cap-belt-exact-raw.json'));
const s='poincare-r03-r729-trivial-D12-signed-two-bank-core-';
const a=Function('man','rows',read(s+'A-source.js'))(man,rows),b=Function('man','rows',read(s+'B-source.js'))(man,rows);
assert.equal(JSON.stringify(a),read(s+'raw.json'));assert.equal(JSON.stringify(b),read(s+'raw.json'));
const h0=rows.filter(r=>r.bi).map(r=>{const D=r.native.findIndex(x=>x.split(',').length===12),native=r.native[D===0?1:0];const ids=native.split(',').map(Number).map(s=>{const x=s/3|0,j=s%3,h=3*(x/3|0)+3-(x%3)-j;return Math.min(h,man.lower[h]);});return {key:r.key,native,ids};});
assert.deepStrictEqual(h0.map(x=>x.ids),[[2,14,2,14],[5,17,5,17]]);
const input=Array.from({length:6},(_,i)=>JSON.parse(read('poincare-r03-r724-c1-shared-octagonal-core-raw-'+(i+1)+'.json'))).flat().filter(r=>r[1]==='12');
const m='poincare-r03-r729-M1-only-D12-planar-middle-sphere-';
const c=Function('man','input',read(m+'A-source.js'))(man,input),d=Function('man','input',read(m+'B-source.js'))(man,input);
assert.equal(JSON.stringify(c),read(m+'raw.json'));assert.equal(JSON.stringify(d),read(m+'raw.json'));
const accepted=c.filter(r=>JSON.stringify(r.cap)==='[1,1,4,4]');
console.log(JSON.stringify({signedKeys:a.length,actualSaBandIds:h0,M1OnlyInput:input.length,M1OnlyRaw:c.length,M1OnlyAccepted:accepted.length},null,2));
