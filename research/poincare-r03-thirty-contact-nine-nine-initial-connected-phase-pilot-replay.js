#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const source=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-marked-geometric-phase.js"),"utf8");
let src=source;
function replace(a,b){if(src.split(a).length!==2)throw Error("bad unique N30 pilot patch: "+a);src=src.replace(a,b);}
if((src.match(/\b14\b/g)??[]).length!==7)throw Error("expected all seven real nine-nine old bound/report references");
src=src.replace(/\b14\b/g,"15");
replace("const s=rankW.reduce((a,i)=>a+rankW.reduce((b,j)=>b+guardW(turnUpdate(q,N,i,j),Z[i][j]),0),0);\n   if(s<=15)out.push(N.slice());",
"const cell=rankW.flatMap(i=>rankW.map(j=>{const w=turnUpdate(q,N,i,j),lim=Math.abs(w)%2?3:4;return [lim,guardW(w,Z[i][j])];}));\n   if(cell.filter(([l])=>l===3).length===1&&cell.every(([l,g])=>g<=l))out.push(N.slice());");
replace('return rankW.every(i=>rankW.map(j=>Q[i][j]).sort().join()==="3,4")&&rankW.every(j=>rankW.map(i=>Q[i][j]).sort().join()==="3,4");',
'return flatW(Q).slice().sort((a,b)=>a-b).join()==="3,4,4,4";');
replace("if(z.contacts>15)continue;","if(z.contacts!==15||!shape9(z.Q))continue;");
replace("const shape=shape9(z.Q),pattern=cH&&shape?sign9(z.M,z.Q):null;","const shape=shape9(z.Q),pattern=null;ck(shape,\"required actual retained L shape\");");
const m={exports:{}};
Function("require","module","__dirname",src.replace(/^#![^\n]*\n/,""))(require,m,__dirname);
function run(){
 const {N}=old.run(),P=m.exports.run(N,N,"012","012",{lo:0,hi:8,direct:true}),H=P.H;
 const v=[H.raw,H.prim,H.ret,H.refs,H.planar,H.det,H.nec,H.nrefs,H.geoRefs,H.geo,H.weak,H.both,H.remain];
 const expect=[4000,368,162,3470,344032,135605,17254,2148,126,140,50,10,90];
 const positions=["3,4,4,4","4,3,4,4","4,4,3,4","4,4,4,3"];
 if(v.join()!==expect.join()||H.list.join()!=="0,1,2,3,4,5,6,7"||
    positions.map(x=>H.top[x]).join()!=="50,32,31,27"||
    Object.keys(H.top).length!==4||Object.values(H.check).reduce((x,y)=>x+y,0)!==3470||
    P.res.length!==140||P.res.filter(x=>!x.wit.some(Boolean)).length!==90||
    P.res.some(x=>x.n!==15||!x.shape||x.aI<0||x.aI>=8))
    throw Error("exact connected N30 nine-nine initial contact and witness ledger");
 return P;
}
module.exports={run,body:src};
if(require.main===module){
 const P=run();console.log(JSON.stringify({H:P.H,remaining:P.res.filter(x=>!x.wit.some(Boolean))},null,2));
}
