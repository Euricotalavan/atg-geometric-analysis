// Node structural replay only: node check-receipt.mjs
import {readFile} from "node:fs/promises";
const load=async p=>JSON.parse(await readFile(new URL(p,import.meta.url),"utf8"));
const p="../r171-spline-six-tenths/";
const pre=await load(p+"all-cells-q36.json"), add=await load("./released-110-cells-q36.json");
const shape=await load("./shape-and-ancestry-q36.json"), guard=await load("./f3-prefix-exact-donor-q36.json");
const old=await Promise.all([1,2,3].map(i=>load(p+"owner-"+i+"-q36.json"))), own=await Promise.all([1,2,3].map(i=>load("./physical-owner-"+i+"-q36.json")));
const Q=10n**36n,n=BigInt,q=(a,b)=>BigInt(a)*Q/BigInt(b),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const at=[q(127,100),q(805,1000),q(80,100)],clip=(a,z)=>a.filter(v=>n(v.a)<z).map(v=>({...v,b:n(v.b)>z?z.toString():v.b}));
const C=clip(old[2],q(69,100));
if(C.length!==270||!eq(old[0],own[0].cells)||!eq(clip(old[1],at[1]),own[1].cells)||!eq(C,own[2].cells.slice(0,270))||
 own.map(x=>x.cells.length).join()!=="32,29,286"||own[2].visits!==31||
 own.some((d,i)=>d.horizon!==at[i].toString()||d.cells[0].a!=="0"||d.cells.at(-1).b!==d.horizon||
 d.cells.some((r,k)=>n(r.a)>=n(r.b)||n(r.XP[0])<=q(4,100)||n(r.SG[0])<=0n||(k&&r.a!==d.cells[k-1].b))))
  throw Error("not the same physical owner inheritance plus genuine regenerated suffix");
if(n(shape.oldDirect[1])>=at[1]||n(shape.oldK3[0])<=q(60,100)||n(shape.oldK3[1])>=q(69,100)||
 n(shape.oldNested[1])>=at[1]||n(guard.phase[1])>=at[1]||
 [...shape.gate2,...shape.gate3].some(r=>n(r[0])<=0n))throw Error("real pinned ancestry or physical exterior support failed");
const cover=(a,A,B)=>a[0][0]===A.toString()&&a.at(-1)[1]===B.toString()&&a.every((r,i)=>n(r[0])<n(r[1])&&n(r[2])>0n&&(!i||r[0]===a[i-1][1]));
const mi=a=>a.reduce((x,r)=>n(r[2])<x?n(r[2]):x,1000n*Q);
if(pre.accepted.length!==633||add.accepted.length!==110||!cover(pre.accepted,0n,q(60,100))||!cover(add.accepted,q(60,100),q(80,100))||
 add.visits!==219||add.depth!==8||add.owners.join()!=="32,29,286"||!eq(add.counts,{inside:246,exterior:82,both:2})||
 n(add.coversXP)<=q(8,1000)||n(add.coversSG)<=q(1,10000)||mi(add.accepted)!==n(add.minDistance))throw Error("wrong prior/real released cover");
console.log(JSON.stringify({verified:true,cells:743,phase:["0",".80"],newCells:110,own:[32,29,286],addedLower:add.minDistance,addedXPLower:add.coversXP,addedGammaLower:add.coversSG}));
