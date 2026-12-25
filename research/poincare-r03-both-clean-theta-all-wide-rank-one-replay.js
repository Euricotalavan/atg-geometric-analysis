#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),old=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js").body;
const key='\nconst pilot=runBothClean(N,W,"012","012",{rank2:4}),expectedC=';
if(old.split(key).length!==2)throw Error("unique original pilot final choice");
let body=old.split(key)[0];
const edits=[[" let list=opt.all?A.map((_,i)=>i):A.flatMap((z,i)=>rankC(z.rec)===1?[i]:[]);\n if(!opt.all)list.push(...A.flatMap((z,i)=>rankC(z.rec)===2?[i]:[]).slice(0,opt.rank2??4));list.sort((i,j)=>i-j);"," const list=A.flatMap((z,i)=>rankC(z.rec)===2?[i]:[]);"],["  for(const [bI,b0] of B.entries()){\n   const b=b0.rec,br=rankC(b),rr=ar+\":\"+br,is=isOsC(a,b);","  for(const [bI,b0] of B.entries()){\n   if(rankC(b0.rec)!==1)continue;\n   const b=b0.rec,br=rankC(b),rr=ar+\":\"+br,is=isOsC(a,b);"],["H.raw===list.length*B.length*2&&","H.raw===list.length*B.filter(h=>rankC(h.rec)===1).length*2&&"]];
for(const [left,right] of edits){if(body.split(left).length!==2)throw Error("unique opposite rank input selection");body=body.replace(left,right);}
body+=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-theta-all-wide-rank-one-replay-suffix.js"),"utf8");
function run(){return Function(body)();}
module.exports={body,run};
if(require.main===module){
 const {stats,outW1}=run();
 console.log(JSON.stringify({stats,results:Object.fromEntries(Object.entries(outW1).map(([k,u])=>[k,{table:u.H,remaining:u.res.filter(t=>!t.wit.some(Boolean))}]))},null,2));
}
