/* Run from repo root: node research/poincare-r03-r732-replay.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root='poincare-r03-r732-',read=n=>fs.readFileSync(path.join(__dirname,path.basename(n)),'utf8'),json=n=>JSON.parse(read(n)),fn=n=>Function(read(n))(),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b)),raw=(a,n)=>assert.equal(JSON.stringify(a),read(n));
function slices(a,names){let pos=0;for(let name of names){const len=json(name).length;raw(a.slice(pos,pos+len),name);pos+=len;}assert.equal(pos,a.length);}
{
const p=root+'two-HH8-split-type220-',a=fn(p+'A.js'),b=fn(p+'B.js');same(a,b);const m=json(p+'manifest.json');same(a.stats,m.stats);raw(a.cp,p+'cp.json');slices(a.nn,[0,1,2].map(i=>p+'nn-'+i+'.json'));raw(a.rows,p+'rows.json');raw(a.components,p+'components.json');
}
{
const p=root+'two-HH8-same-W-',a=fn(p+'A.js'),b=fn(p+'B.js');same(a,b);same(a.map((v,i)=>[[310,220][i],v.stats]),json(p+'manifest.json').stats);raw(a[0].cp,p+'310-cp.json');raw(a[1].cp,p+'220-cp.json');slices(a[1].nn,[0,1].map(i=>p+'220-nn-'+i+'.json'));raw(a[1].rows,p+'220-rows.json');raw(a[1].diag,p+'220-diag.json');
}
{
const p=root+'A446-J-same-lower-exclusion-',a=fn(p+'A.js'),b=fn(p+'B.js'),m=json(p+'manifest.json');same(a,b);same(a.map(v=>[v.kind,v.stats]),m.stats);for(const v of a)for(const k of ['cp','nn']){const names=m.files.filter(f=>f.case===v.kind&&f.kind===k).sort((x,y)=>x.index-y.index).map(f=>f.path);slices(v[k],names);}
}
{
const p=root+'OO8-W-intermediate-three-normal-upper-',a=fn(p+'upper-A.js'),b=fn(p+'upper-B.js'),m=json(p+'manifest.json');same(a,b);same(a.counts,m.counts);slices(a.out,m.files.filter(f=>f.kind==='upper').sort((a,b)=>a.index-b.index).map(f=>f.path));const rec=a.out.filter(r=>r.ok),x=Function('rows',read(p+'profile-A.js'))(rec),y=Function('rows',read(p+'profile-B.js'))(rec);same(x,y);slices(x,m.files.filter(f=>f.kind==='profile').sort((a,b)=>a.index-b.index).map(f=>f.path));
}
{
const p=root+'unmarked-r2-M2-intrinsic-square-cap-',a=fn(p+'A.js'),b=fn(p+'B.js');same(a,b);raw(a,p+'raw.json');
}
{
const p=root+'DOO-two-r2-M2-same-role-',R=json(root+'unmarked-r2-M2-intrinsic-square-cap-raw.json'),a=Function('R',read(p+'A.js'))(R),b=Function('R',read(p+'B.js'))(R);same(a,b);raw(a,p+'raw.json');
}
{
const p=root+'common-D12-D12-r4-M2-',a=fn(p+'A.js'),b=fn(p+'B.js'),m=json(p+'manifest.json');same(a,b);for(const f of m.parts)raw(a.raw.slice(f.lo,f.hi),f.path);
}
console.log('All R732 archived A/B outputs and literal raw chunks match.');
