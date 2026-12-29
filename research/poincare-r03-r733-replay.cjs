/* Run from repository root: node research/poincare-r03-r733-replay.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root='poincare-r03-r733-',read=n=>fs.readFileSync(path.join(__dirname,path.basename(n)),'utf8'),json=n=>JSON.parse(read(n)),fn=n=>Function(read(n))(),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b)),raw=(a,n)=>assert.equal(JSON.stringify(a),read(n));
{
let p=root+'single-OO-all2-forest-',a=fn(p+'A.js'),b=fn(p+'B.js'),m=json(p+'manifest.json');same(a,b);same(a.map(v=>({kind:v.kind,stats:v.stats,raw:v.raw.length})),m.stats);for(let v of a){let pos=0;for(let f of m.files.filter(f=>f.kind===v.kind).sort((a,b)=>a.i-b.i)){raw(v.raw.slice(pos,pos+f.n),f.path);pos+=f.n}assert.equal(pos,v.raw.length);}
}
{
const oldM=json('poincare-r03-r732-common-D12-D12-r4-M2-manifest.json'),old=oldM.parts.sort((a,b)=>a.lo-b.lo).flatMap(f=>json(f.path));assert.equal(old.length,1872);
const p=root+'common-D12-all2-nonbip-two-exclusive-column-peel-',a=Function('R',read(p+'A.js'))(old),b=Function('R',read(p+'B.js'))(old),m=json(p+'manifest.json');same(a,b);same(a.stat,m.stat);for(const f of m.parts)raw(a.raw.slice(f.lo,f.hi),f.path);
}
{
const R=json('poincare-r03-r732-unmarked-r2-M2-intrinsic-square-cap-raw.json');
for(const stem of ['DOO-OO-r2-D-sphere-same-role-','DOO-D12-O-r3-O-r1-']){const p=root+stem,a=Function('R',read(p+'A.js'))(R),b=Function('R',read(p+'B.js'))(R);same(a,b);raw(a,p+'raw.json');}
}
{
const p='poincare-r03-r732-H4-two-separate-upper-incomplete-internal-pair-',a=fn(p+'upper-A.js'),b=fn(p+'upper-B.js'),m=json(p+'manifest.json');same(a,b);same(a.counts,m.counts);
const loA=Function('rows',read(p+'lower-A.js'))(a.out),loB=Function('rows',read(p+'lower-B.js'))(b.out);same(loA,loB);
function slices(v,parts){let pos=0;for(const f of parts){raw(v.slice(pos,pos+f.count),f.path);pos+=f.count;}assert.equal(pos,v.length);}
for(const [kind,v] of [['upper',a.out],['lower',loA]])slices(v,m.files.filter(f=>f.kind===kind).sort((a,b)=>a.index-b.index));
const q=root+'H4-external-phase-',baseA=Function('rows',read(q+'base-A.js'))(a.out),baseB=Function('rows',read(q+'base-B.js'))(b.out);same(baseA,baseB);assert.equal(baseA.length,2048);
const wrapper=Function('rows','source',read(q+'register-wrapper.js'));
const localA=wrapper(baseA,read(q+'local-A.js')),localB=wrapper(baseB,read(q+'local-B.js'));same(localA,localB);slices(localA,json(q+'manifest.json').files.sort((a,b)=>a.index-b.index));
const sub=baseA.filter(z=>z.p==='2,2'),groupA=wrapper(sub,read(q+'general-two4-A.js')),groupB=wrapper(sub,read(q+'general-two4-B.js'));same(groupA,groupB);slices(groupA,json(q+'general-two4-manifest.json').files.sort((a,b)=>a.index-b.index));
const g=Function(read(q+'p12-terminal-guard.js'))(),subset=baseA.filter(z=>z.p==='1,2');
function checkPort(src){const P=Function(read(src))();return subset.map(z=>{const t={};for(const x of P.initial(z))for(const y of P.force(x)){const k=g(y);t[k]=(t[k]||0)+1;}return {z,t};});}
const portA=checkPort(q+'local-A.js'),portB=checkPort(q+'local-B.js');same(portA,portB);slices(portA,json(q+'p12-terminal-manifest.json').files.sort((a,b)=>a.index-b.index));
}
console.log('All R733 archived A/B outputs and literal raw chunks match.');
