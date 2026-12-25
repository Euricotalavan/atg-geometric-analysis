#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),base=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js").body;
const key='\nconst pilot=runBothClean(N,W,"012","012",{rank2:4}),expectedC=';
if(base.split(key).length!==2)throw Error("unique unchanged original pilot terminal");
let body=base.split(key)[0];
const edits=[
["let list=opt.all?A.map((_,i)=>i):A.flatMap((z,i)=>rankC(z.rec)===1?[i]:[]);\n if(!opt.all)list.push(...A.flatMap((z,i)=>rankC(z.rec)===2?[i]:[]).slice(0,opt.rank2??4));list.sort((i,j)=>i-j);","let list=A.flatMap((z,i)=>rankC(z.rec)===2&&i>=opt.lo&&i<opt.hi?[i]:[]);"],
['const b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);','const b=b0.rec,br=rankC(b);if(br!==2)continue;const rr=ar+":"+br,is=isOsC(a,b);'],
["list.length*B.length*2","list.length*B.filter(h=>rankC(h.rec)===2).length*2"]
];
for(const [l,r] of edits){if(body.split(l).length!==2)throw Error("unique actual rank-two input mark");body=body.replace(l,r);}
body+=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-two-rank-two-normalized-phase-replay-suffix.js"),"utf8");
function run(){return Function(body)();}
module.exports={body,run};
if(require.main===module){
 const {stats,table,chunkMetrics,phase22}=run();
 console.log(JSON.stringify({stats,table,chunkMetrics,remaining:phase22.res.filter(x=>!x.wit.some(Boolean))},null,2));
}
