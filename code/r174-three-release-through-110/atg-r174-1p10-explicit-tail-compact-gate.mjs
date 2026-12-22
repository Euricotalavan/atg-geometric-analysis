// Endpoint-only resolver for the R174 [0,1.10] atlas. No full phase-cover replay.
// node this-file.mjs directed-optics-q36.mjs owner-1.json owner-2.json owner-3.json
import {readFileSync} from 'node:fs';
const argv=process.argv.slice(2);
if(argv.length!==4)throw Error('use directed optics and three released owner files');
const source=readFileSync(argv[0],'utf8'),mark1='W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);',mark2="const restoreThrough=i===3?I('.69')[0]:i===2?I('.805')[0]:Hi[1];",mark3='const cutMain=';
if(!source.includes("HB=[tb,I('1.118'),I('1.10'),I('1.10')]")||![mark1,mark2,mark3].every(x=>source.includes(x)))throw Error('wrong frozen directed source');
const pre=source.slice(0,source.indexOf(mark3)).replace(mark1,
 String.raw`W.nodePs=new Proxy(W.nodes,{get(a,k){return typeof k==='string'&&/^\d+$/.test(k)?ownerPoint(ownerAt(i,a[k])).P:Reflect.get(a,k);}});`)
 .replace(mark2,'const restoreThrough=Hi[1];');
const suffix=String.raw`
const st=[...active.map(i=>owners[i].A),ownerPoint(tracePath(I('0'),4))],e4=ownerPoint(tracePath(I('1.10'),4));
const compact=[{}, {}, {},e4].map((v,j)=>{
 const i=j+1, start=st[j], g0=sg(start.P[1],i),ex=i<=3?owners[i].tail:null,
 x=ex?add(ex[0],capL[i]):v.P[0],
 g=ex?sg(yval(ex,x),i):sg(v.P[1],i),
 sp=ex?sg(slopeF(ex,x),i):sg(slopeN(v.N),i);
 pos(sub(start.P[0],I('-10')),'leftmost compact x');
 pos(sub(I('10'),x),'rightmost compact x');
 pos(sub(I('10'),g0),'max compact signed height');
 pos(sub(g,I('.01')),'min compact signed height');
 pos(sub(neg(sp),I('.001')),'min compact downward signed slope magnitude');
 return {i,leftX:start.P[0].map(String),rightX:x.map(String),minimumG:g.map(String),maximumG:g0.map(String),rightSignedSlope:sp.map(String),wholePhysicalSpatialRelease:!!ex};
});
return {compact,scale:String(S),strictLows:{signedG:'.01',negativeSignedSlope:'.001'},fourthPoint:e4.P.map(v=>v.map(String)),fourthNormal:e4.N.map(v=>v.map(String)),evidence:'endpoint-only with archived closed R174 owners, not phase cover'};
`;
const conv=(_,v)=>typeof v==='string'&&/^-?\d+$/.test(v)?BigInt(v):v;
const blobs=argv.slice(1).map(n=>{const r=JSON.parse(readFileSync(n,'utf8'),conv);return Array.isArray(r)?r:r.cells;});
if(blobs.map(x=>x.length).join(',')!=='29,45,322')throw Error('wrong released owners');
const restore=lab=>blobs[Number(lab.at(-1))-1];
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=await new AF('console','restoreOwner',pre+suffix)({log:()=>{}},restore);
console.log(JSON.stringify(out));
