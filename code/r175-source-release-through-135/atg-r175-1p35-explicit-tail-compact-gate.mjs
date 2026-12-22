// Endpoint-only exact R175 Q36 support and new first-source diagnostic.
// node this-file.mjs directed-optics-q36.mjs owner-1.json owner-2.json owner-3.json
import {readFileSync} from 'node:fs';
const args=process.argv.slice(2);
if(args.length!==4)throw Error('supply canonical directed optics and three final owner archives');
const source=readFileSync(args[0],'utf8');
const m1='W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);',
m2='const restored=archive?archive.filter(a=>a.a<restoreThrough).map(a=>({...a,b:min(a.b,restoreThrough)})):null;',
m3='const stack=restored?(restoreThrough<Hi[1]?[[restoreThrough,Hi[1],0]]:[]):[[ta[0],Hi[1],0]];',
m4='const cutMain=';
if(!source.includes("HB=[tb,I('1.35'),I('1.35'),I('1.35')]")||![m1,m2,m3,m4].every(x=>source.includes(x)))throw Error('wrong canonical R175');
const before=source.slice(0,source.indexOf(m4)).replace(m1,String.raw`W.nodePs=new Proxy(W.nodes,{get(a,k){return typeof k==='string'&&/^\d+$/.test(k)?ownerPoint(ownerAt(i,a[k])).P:Reflect.get(a,k);}});`)
 .replace(m2,'const restored=archive??null;').replace(m3,'const stack=restored?[]:[[ta[0],Hi[1],0]];');
const appendix=String.raw`
const st=[...active.map(i=>owners[i].A),ownerPoint(tracePath(I('0'),4))],e4=ownerPoint(tracePath(I('1.35'),4));
const compact=[{}, {}, {},e4].map((v,j)=>{
 const i=j+1, start=st[j], g0=sg(start.P[1],i),ex=i<=3?owners[i].tail:null,
 x=ex?add(ex[0],capL[i]):v.P[0],
 g=ex?sg(yval(ex,x),i):sg(v.P[1],i),
 sp=ex?sg(slopeF(ex,x),i):sg(slopeN(v.N),i);
 pos(sub(start.P[0],I('-10')),'leftmost compact x');
 pos(sub(I('10'),x),'rightmost compact x');
 pos(sub(I('10'),g0),'max compact signed height');
 pos(sub(g,I('.005')),'min compact signed height');
 pos(sub(neg(sp),I('.001')),'min compact downward signed slope magnitude');
 return {i,leftX:start.P[0].map(String),rightX:x.map(String),minimumG:g.map(String),maximumG:g0.map(String),rightSignedSlope:sp.map(String),wholePhysicalSpatialRelease:!!ex};
});
const probe=first(I('1.22')[0],1),sourceDiff=sub(pFirst(probe,0),oldFirst(probe,0)),sourceGerm=sub(pFirst(probe,1),oldFirst(probe,1));
pos(sub(probe,xCut),'real used source probe after release');
pos(sub(I('1.27'),probe),'real used source probe before old face chart end');
if(sourceDiff[0]<=0n&&sourceDiff[1]>=0n)throw Error('source change nonstrict');
return {compact,scale:String(S),strictLows:{signedG:'.005',negativeSignedSlope:'.001'},fourthPoint:e4.P.map(v=>v.map(String)),fourthNormal:e4.N.map(v=>v.map(String)),
 sourceAtF1_122:{x:probe.map(String),newMinusOldHeight:sourceDiff.map(String),newMinusOldSlope:sourceGerm.map(String)},moment:{leftValue:f0.map(String),leftSlope:s0.map(String),rightValue:v1.map(String),rightSlope:s1.map(String),marginLower:sub(B0,G0).map(String),marginUpper:sub(sub(mul(len,excess),G0),B0).map(String),capFit:sub(mul(band0,len),excess).map(String)},evidence:'endpoint-only with archived closed R175 owners, not phase cover'};
`;
const cv=(_,v)=>typeof v==='string'&&/^-?\d+$/.test(v)?BigInt(v):v;
const all=args.slice(1).map(n=>{const r=JSON.parse(readFileSync(n,'utf8'),cv);return Array.isArray(r)?r:r.cells;});
if(all.map(x=>x.length).join(',')!=='45,45,348')throw Error('wrong released owner arrays');
const restore=lab=>all[Number(lab.at(-1))-1];
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=await new AF('console','restoreOwner',before+appendix)({log:()=>{}},restore);
console.log(JSON.stringify(out));
