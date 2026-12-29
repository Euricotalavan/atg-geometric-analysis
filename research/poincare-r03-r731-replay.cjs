/* Run from repository root: node research/poincare-r03-r731-replay.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,path.basename(n)),'utf8'),json=n=>JSON.parse(read(n));
const oct=json('poincare-r03-r730-two-r1-O-bothoct-all2-manifest.json');
const rec=oct.files.filter(x=>x.kind===220&&x.stage==='nn').sort((a,b)=>a.index-b.index).flatMap(x=>json(x.path));
assert.equal(rec.length,210);
for(const name of ['upper-components','bip-cap-transport']){const p='poincare-r03-r731-bothoct-all2-'+name+'-';const a=Function('records',read(p+'A.js'))(rec),b=Function('records',read(p+'B.js'))(rec);assert.equal(JSON.stringify(a),read(p+'raw.json'));assert.equal(JSON.stringify(b),read(p+'raw.json'));}
for(const name of ['H4-W-intermediate-actual-upper-shared-oct','OO6-adjacent-upper-belt','OO6-separate-mono-upper-belt']){const p='poincare-r03-r731-'+name+'-';const a=Function(read(p+'A.js'))(),b=Function(read(p+'B.js'))();assert.equal(JSON.stringify(a),read(p+'raw.json'));assert.equal(JSON.stringify(b),read(p+'raw.json'));}
const stem='poincare-r03-r731-D20-marked-middle-torus-local-',m=json(stem+'manifest.json'),a=Function(read(stem+'A-source.js'))(),b=Function(read(stem+'B-source.js'))();assert.equal(JSON.stringify(a),JSON.stringify(b));for(let i=0;i<m.parts.length;i++)assert.equal(JSON.stringify(a.out[i]),read(m.parts[i].path));
function decode(a){let out=[];for(let {sel,pass} of a.out)for(let r of pass){let cap=[...r.UF,...r.U],M=cap.findIndex((f,i)=>i<3&&f.length===4),monos=cap.flatMap((f,i)=>f.length===1?[i]:[]),U=3;let high=r.dual.filter(x=>monos.some(i=>x[1].includes(i))&&x[1].includes(U)),miss=r.dual.filter(x=>x[1][0]===M&&x[1][1]===M),ord=r.dual.filter(x=>x[1].includes(U)&&x[1].includes(M));let all=[...high,...miss].flatMap(x=>x[2].map(f=>f+":"+x[3]));out.push({sel,key:r.key,mono:monos,move:M,high,miss,ord,distinctHighLow:new Set(all).size===6,rank:high.length===2&&new Set(high.map(x=>x[3])).size===2?2:-1,disjointFaces:new Set(high.flatMap(x=>x[2])).size===4});}return out}
assert.equal(JSON.stringify(decode(a)),read(stem+'dual-diag.json'));assert.equal(JSON.stringify(decode(b)),read(stem+'dual-diag.json'));console.log(JSON.stringify({octPredecessor:rec.length,D20Parts:m.parts.length,D20Keys:decode(a).length,allExact:true},null,2));
