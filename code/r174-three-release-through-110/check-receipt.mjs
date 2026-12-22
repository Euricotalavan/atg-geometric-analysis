// Structural validation for the triple-release exact run; no optical replay.
import {readFile} from "node:fs/promises";
const load=async p=>JSON.parse(await readFile(new URL(p,import.meta.url),"utf8"));
const p="../r171-spline-six-tenths/",Q=10n**36n,n=BigInt,q=(a,b)=>BigInt(a)*Q/BigInt(b);
const pre=await load(p+"all-cells-q36.json"),add=await load("./released-closed-main-q36.json"),
 shape=await load("./shape-and-ancestry-q36.json"),old=await Promise.all([1,2,3].map(i=>load(p+"owner-"+i+"-q36.json"))),
 own=await Promise.all([1,2,3].map(i=>load("./physical-owner-"+i+"-q36.json"))),
 f2=await load("./f2-inherited-donor-q36.json"),f3=await load("./f3-inherited-donor-q36.json");
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clip=(a,z)=>a.filter(v=>n(v.a)<z).map(v=>({...v,b:n(v.b)>z?z.toString():v.b}));
const H=[q(1118,1000),q(110,100),q(110,100)],keep=[H[0],q(805,1000),q(69,100)],prevSizes=[29,29,270],sizes=[29,45,322];
for(let i=0;i<3;i++){
 const r=own[i],a=r.cells,pre=clip(old[i],keep[i]);
 if(a.length!==sizes[i]||pre.length!==prevSizes[i]||!same(pre,a.slice(0,pre.length))||n(r.horizon)!==H[i]||n(r.oldPrefixThrough)!==keep[i]||
   a[0].a!=="0"||n(a.at(-1).b)!==H[i]||a.some((v,k)=>n(v.a)>=n(v.b)||n(v.XP[0])<=q(4,100)||n(v.SG[0])<=0n||(k&&a[k-1].b!==v.a)))
   throw Error("not an exact real inherited/regenerated owner "+(i+1));
}
if(shape.oldK1.length!==4||shape.oldK1.some(x=>n(x.phase[1])>=H[0])||n(shape.oldK3[0])<=q(60,100)||
 n(shape.oldK3[1])>=keep[2]||n(shape.oldDirect[1])>=keep[1]||n(shape.oldNested[1])>=keep[1]||
 n(f2.phase[1])>=H[0]||n(f3.phase[1])>=keep[1]||
 shape.shapeGates.some(x=>["minY","minSlope","minCurv"].some(k=>n(x[k])<=0n)))throw Error("actual release/ancestry gate");
const cover=(a,A,B)=>a[0][0]===A.toString()&&a.at(-1)[1]===B.toString()&&a.every((r,i)=>n(r[0])<n(r[1])&&n(r[2])>0n&&(!i||r[0]===a[i-1][1]));
const mi=a=>a.reduce((x,r)=>n(r[2])<x?n(r[2]):x,1000n*Q);
if(pre.accepted.length!==633||!cover(pre.accepted,0n,q(60,100))||add.accepted.length!==add.leaves||!cover(add.accepted,q(60,100),H[2])||
 add.visits!==2*add.leaves-1||!same(add.owners,sizes)||add.counts.inside+add.counts.exterior+add.counts.both!==3*add.leaves||
 !add.counts.exterior||!add.counts.both||n(add.coversXP)<=q(8,1000)||n(add.coversSG)<=q(1,10000)||mi(add.accepted)!==n(add.minDistance))
 throw Error("gap or invalid true directed final plate");
console.log(JSON.stringify({verified:true,phase:["0","1.10"],priorCells:633,newCells:add.leaves,cells:633+add.leaves,own:sizes,
  addedLower:add.minDistance,addedXPLower:add.coversXP,addedGammaLower:add.coversSG,globalLower:mi([...pre.accepted,...add.accepted]).toString(),branches:add.counts}));
