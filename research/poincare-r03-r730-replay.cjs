/* Run from repo root: node research/poincare-r03-r730-replay.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,path.basename(n)),'utf8'),json=n=>JSON.parse(read(n));
const base='poincare-r03-r730-two-r1-O-bothhex-all2-',oct='poincare-r03-r730-two-r1-O-bothoct-all2-',foot='poincare-r03-r730-twohex-prism-footprint-',act='poincare-r03-r730-bothoct-all2-action-';
const A=Function('kinds',read(base+'A.js')), B=Function('kinds',read(base+'B.js'));
function stage(m,kind,s){return m.files.filter(x=>x.kind===kind&&x.stage===s).sort((a,b)=>a.index-b.index).flatMap(f=>{const v=json(f.path);assert.equal(v.length,f.count);return v;});}
function replay(stem,kinds){const m=json(stem+'manifest.json'),a=A(kinds),b=B(kinds);
for(let i=0;i<kinds.length;i++){assert.deepEqual(a[i].stats,m.stats[i].stats);assert.deepEqual(b[i].stats,m.stats[i].stats);for(const s of ['pa','cp','nn']){const exp=JSON.stringify(stage(m,kinds[i],s));assert.equal(JSON.stringify(a[i][s]),exp);assert.equal(JSON.stringify(b[i][s]),exp);}}
return {m,a};}
const hex=replay(base,[211,'prism']),bothOct=replay(oct,[310,220]);
const input=stage(hex.m,'prism','nn'),fm=json(foot+'manifest.json'),fr=fm.files.filter(x=>x.path.endsWith('.json')).flatMap(x=>json(x.path)),fa=Function('records',read(foot+'A.js'))(input),fb=Function('records',read(foot+'B.js'))(input);
assert.equal(JSON.stringify(fa),JSON.stringify(fr));assert.equal(JSON.stringify(fb),JSON.stringify(fr));
const rec=stage(bothOct.m,220,'nn'),oa=Function('records',read(act+'A.js'))(rec),ob=Function('records',read(act+'B.js'))(rec);assert.equal(JSON.stringify(oa),read(act+'raw.json'));assert.equal(JSON.stringify(ob),read(act+'raw.json'));
const d='poincare-r03-r730-M1-only-D12-ordinary-action-',man=json('poincare-r03-r724-c1-shared-octagonal-core-manifest.json'),rows=json('poincare-r03-r729-M1-only-D12-planar-middle-sphere-raw.json').filter(r=>r.cap.length===4);
const da=Function('man','rows',read(d+'A-source.js'))(man,rows),db=Function('man','rows',read(d+'B-source.js'))(man,rows);assert.equal(JSON.stringify(da),read(d+'raw.json'));assert.equal(JSON.stringify(db),read(d+'raw.json'));
const o='poincare-r03-r730-M1-r2-OO-44-actual-W-cap-opposite-pair-',xa=Function(read(o+'A.js'))(),xb=Function(read(o+'B.js'))();assert.equal(JSON.stringify(xa),read(o+'raw.json'));assert.equal(JSON.stringify(xb),read(o+'raw.json'));
console.log(JSON.stringify({hex:hex.a.map(x=>({kind:x.kind,stats:x.stats})),oct:bothOct.a.map(x=>({kind:x.kind,stats:x.stats})),footprints:fr.length,octAction:oa.length,D12:da.length,OO44Raw:xa.length,OO44Accepted:xa.filter(x=>x.ok).length},null,2));
