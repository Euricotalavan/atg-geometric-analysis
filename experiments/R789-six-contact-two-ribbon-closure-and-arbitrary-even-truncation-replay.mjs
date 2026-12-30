import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),read=n=>fs.readFileSync(path.join(root,n),'utf8'),json=n=>JSON.parse(read(n));
const check=(label,a,b)=>{if(JSON.stringify(a)!==b)throw Error(label+' literal mismatch');console.log(label+' exact');};
const old='poincare-r03-r789-seat2-N6-two-ribbon-one-clasp-t2-circlefree-register-',M=json('poincare-r03-r789-seat2-N6-r2-t2-one-tip-meridian-register-raw.json'),R=JSON.parse(read(old+'raw-1.json.part')+read(old+'raw-2.json.part'));
for(const stem of ['114-double-meridian-lobes-cap-register-','231-mixed-lobes-cap-register-','141-cut-edge-and-five-pivots-register-','114-single-lobe-zero-sheet-four-pivots-register-']){const p='poincare-r03-r790-seat2-N6-r2-'+stem;for(const k of ['A','B'])check(stem+k,Function('raw','mer',read(p+k+'.js'))(R,M),read(p+'raw.json'));}
const p='poincare-r03-r789-seat4-universal-even-terminal-rim-',g='poincare-r03-r789-seat4-b11-two-six-inner-invariant-tethers-',t='poincare-r03-r790-seat4-all-even-terminal-triplet-truncation-';
const a=Function(read(p+'A.js'))(),b=Function(read(p+'B.js'))();check('universal ordered inputs',a,JSON.stringify(b));const U=json(p+'raw.json');
for(const [k,z] of [['A',a],['B',b]]){const EXT=[{pos:1,rows:z.map(x=>x.row)}],S=[{occ:z.map((_,i)=>[1,i])}];const q=Function('S','EXT',read(g+k+'.js'))(S,EXT);check('universal compact '+k,{ctl:q.ctl,rows:z.map((x,i)=>x.r+':'+x.mask.toString(16)+':'+q.charts[0].rows[i].q.map(t=>t.found?1:0).join(''))},read(p+'raw.json'));}
for(const k of ['A','B']){const f=Function('MASK','U',read(t+k+'.js'));const v={unpruned:[1,3,5].map(mask=>({mask,q:f(mask,null)})),pruned:[1,3,5,7,15].map(mask=>({mask,q:f(mask,U)}))};check('all-even-truncation '+k,v,read(t+'raw.json'));}
console.log('ALL 13 literal comparisons passed');
