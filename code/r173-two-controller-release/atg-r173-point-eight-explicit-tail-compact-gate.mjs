// Endpoint-only exact Q36 replay, not the .60-.80 phase cover.
 // node this-file.mjs directed-optics-q36.mjs owner-1.json owner-2.json owner-3.json
 // The three inputs are the raw released 32/29/286 owner archive objects
 // (or directly their cells arrays), from the 743-cell R173 join.
import {readFileSync} from 'node:fs';
const argv=process.argv.slice(2);
if(argv.length!==4)throw Error('use directed optics and three exact released owner JSON files');
const source=readFileSync(argv[0],'utf8'),mark1='W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);',mark2="const restoreThrough=i===3?I('.69')[0]:Hi[1];",mark3='const cutMain=';
if(!source.includes("HB=[tb,I('1.27'),I('.805'),I('.80')]")||![mark1,mark2,mark3].every(x=>source.includes(x)))throw Error('not the canonical .80 source');
const pre=source.slice(0,source.indexOf(mark3)).replace(mark1,
  String.raw`W.nodePs=new Proxy(W.nodes,{get(a,k){return typeof k==='string'&&/^\d+$/.test(k)?ownerPoint(ownerAt(i,a[k])).P:Reflect.get(a,k);}});`)
 .replace(mark2,'const restoreThrough=Hi[1];');
const suffix=String.raw`
const st=[...active.map(i=>owners[i].A),ownerPoint(tracePath(I('0'),4))];
const e4=ownerPoint(tracePath(I('.80'),4));
const compact=[owners[1].B,{}, {},e4].map((v,j)=>{
 const i=j+1, start=st[j], g0=sg(start.P[1],i),ex=i===2?T2:i===3?T3:null,
 x=ex?add(ex[0],I('.12')):v.P[0],
 g=ex?sg(yval(ex,x),i):sg(v.P[1],i),
 sp=ex?sg(slopeF(ex,x),i):sg(slopeN(v.N),i);
 pos(sub(start.P[0],I('-10')),'leftmost compact x');
 pos(sub(I('10'),x),'rightmost compact x');
 pos(sub(I('10'),g0),'max compact signed height');
 pos(sub(g,I('.01')),'min compact signed height');
 pos(sub(neg(sp),I('.001')),'min compact downward signed slope magnitude');
 return {i,leftX:start.P[0].map(String),rightX:x.map(String),minimumG:g.map(String),maximumG:g0.map(String),rightSignedSlope:sp.map(String),wholePhysicalSpatialRelease:!!ex};
});
return {compact,scale:String(S),strictLows:{signedG:'.01',negativeSignedSlope:'.001'},fourthPoint:e4.P.map(v=>v.map(String)),fourthNormal:e4.N.map(v=>v.map(String)),evidence:'endpoint-only with archived closed R173 owners, not phase cover'};
`;
const conv=(_,v)=>typeof v==='string'&&/^-?\d+$/.test(v)?BigInt(v):v;
const blobs=argv.slice(1).map(n=>{const r=JSON.parse(readFileSync(n,'utf8'),conv);return Array.isArray(r)?r:r.cells;});
if(blobs.map(x=>x.length).join(',')!=='32,29,286')throw Error('not the exact released owner sizes');
const restore=lab=>blobs[Number(lab.at(-1))-1];
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=await new AF('console','restoreOwner',pre+suffix)({log:()=>{}},restore);
console.log(JSON.stringify(out));
