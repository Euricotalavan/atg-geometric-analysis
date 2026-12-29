// Run: node replay.mjs A  and independently node replay.mjs B.
// Frozen implementations were independently replayed in V8; Node wrapper supplied for portability.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read = f => fs.readFileSync(new URL(f,import.meta.url),'utf8');
const manifest=JSON.parse(read('common-exact-manifest.json'));
const branch=process.argv[2];
assert.ok(branch==='A'||branch==='B','Choose A or B');
const {sortReg,sortPass,pack,hashes}=Function(read('archive-helper.js')+'\nreturn {sortReg,sortPass,pack,hashes};')();
const actual=Function(read(branch+'-source.js'))();
sortReg(actual.registry);sortPass(actual.passing);
assert.deepEqual(actual.counts,manifest.counts);
assert.equal(actual.registry.length,manifest.registry);
assert.equal(actual.passing.length,manifest.passing);
assert.equal(new Set(actual.passing.map(r=>r[2])).size,manifest.uniqueMate);
const digest=hashes(actual);
assert.deepEqual(digest,branch==='A'?manifest.ah:manifest.bh);
const compact=pack(actual.registry,actual.passing);
assert.deepEqual(compact.stats,manifest.encoding.stats);
assert.deepEqual(compact.pairs,manifest.encoding.pairs);
assert.equal(compact.ps.length,manifest.passGroups);
const chunks={registry:[],passing:[]};
for (const entry of manifest.manifest) {
 const bytes=read(entry.file);
 assert.equal(bytes.length,entry.chars);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256);
 chunks[entry.file.includes('registry')?'registry':'passing'].push(bytes);
}
assert.equal(chunks.registry.join(''),compact.reg.join(''));
assert.equal(chunks.passing.join(''),compact.ps.join(''));
console.log(JSON.stringify({branch,counts:actual.counts,digest,archiveExact:true},null,2));
