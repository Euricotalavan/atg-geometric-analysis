// Reproduce one independent source at a time: node replay.mjs A or B.
// V8 direct source executions verified; Node wrapper supplied for portability.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const M=JSON.parse(read('common-exact-manifest.json')), code=process.argv[2];
assert.ok(code==='A'||code==='B');
const r=Function(read(code+'-source.js'))();
assert.deepEqual(r.C,M.counts);
assert.equal(r.passing.length,0);assert.equal(r.registry.length,M.registry);
let diag=r.diag;if(code==='A'){diag={};for(const x of r.diagnostics){const k=JSON.stringify(x.slice(0,2));diag[k]=(diag[k]||0)+1}}else assert.equal(r.cubeFingerprints,M.cubeFingerprints);
assert.deepEqual(diag,M.diag);
const rows=r.registry.slice().sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1])||a[2]-b[2]);
const hash=s=>createHash('sha256').update(s).digest('hex');
const raw=JSON.stringify(rows);assert.equal(raw.length,M.rawBytes);assert.equal(hash(raw),M['sha256'+code]);
const alphabet=M.packing.alphabet;
function enc(x,w){let s='';for(let i=0;i<w;i++){s=alphabet[x%64]+s;x=Math.floor(x/64)}assert.equal(x,0);return s}
const pack=rows.map(([id,m,n,f])=>enc(M.packing.types.indexOf(id),1)+enc(parseInt(m,4),6)+enc(n,2)+f);
let pos=0;for(const x of M.manifest){let bytes=read(x.path);assert.equal(bytes.length,x.size_in_bytes);assert.equal(hash(bytes),x.sha256);assert.equal(bytes,pack.slice(pos,pos+x.rows).join(''));pos+=x.rows;}
assert.equal(pos,M.registry);
console.log({code,registry:pos,phases:M.phases,passing:r.passing.length,allTenExact:true,sha256:hash(raw)});
