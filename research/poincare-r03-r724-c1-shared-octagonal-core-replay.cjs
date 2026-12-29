/* Full exact replay: node research/poincare-r03-r724-c1-shared-octagonal-core-replay.cjs */
'use strict';
const fs=require('node:fs'); const path=require('node:path'); const assert=require('node:assert/strict');
const stem='poincare-r03-r724-c1-shared-octagonal-core-';
const read=s=>fs.readFileSync(path.join(__dirname,stem+s),'utf8');
const t=Date.now(); const a=Function(read('A-source.js'))()[0]; const ta=Date.now()-t;
const b=Function(read('B-source.js'))()[0]; const tb=Date.now()-t-ta;
const manifest=JSON.parse(read('manifest.json'));
for(const k of ['stats','passes']) {assert.deepStrictEqual(a[k],b[k]);assert.deepStrictEqual(a[k],manifest[k]);}
assert.deepStrictEqual(a.archive,b.archive); assert.equal(a.archive.length,manifest.archiveCount);
for(let i=0;i<6;i++) assert.equal(JSON.stringify(a.archive.slice(400*i,400*(i+1))),read('raw-'+(i+1)+'.json'));
console.log(JSON.stringify({A_ms:ta,B_ms:tb,archiveCount:a.archive.length,stats:a.stats,passes:a.passes},null,2));
