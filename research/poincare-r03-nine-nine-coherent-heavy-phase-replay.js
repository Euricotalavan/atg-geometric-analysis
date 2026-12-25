#!/usr/bin/env node
"use strict";
const banks=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const phase=require("./replays/poincare-r03-nine-nine-marked-geometric-phase.js");
const want=[0,2,10,12,14,18,20,22,26,28,38,40,44,46,50,52,54,56,64,66,68,69,84,85,130,131,144,145,154,158,175,188,192,238,246];
const pairs=x=>Object.entries(x).sort();
const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
function ck(t,s){if(!t)throw Error(s);}
function run(){
 const {N}=banks.run(),A=N["012"].p;
 ck(A.length===250&&A.every(x=>x.mult===8),"actual vetted width-nine marking");
 const ids=A.flatMap((a,i)=>phase.coherent(a.rec)?[i]:[]);
 ck(equal(ids,want),"actual normalized coherent-heavy roster");
 const C={"012":{p:ids.map(i=>A[i])}};
 const {H,res}=phase.run(C,C,"012","012",{lo:0,hi:35,direct:true});
 ck(equal([H.raw,H.prim,H.ret,H.refs,H.nec,H.nrefs,H.geoRefs,H.geo],[2450,1010,150,1290,628,422,176,208]),"exact list through both reference charts");
 ck(equal(pairs(H.hist),pairs({8:8,9:16,10:8,11:48,12:16,13:96,14:16})),"actual relative geometric contact histogram");
 ck(equal(pairs(H.top),pairs({
  "1,4,2,7":2,"2,7,1,4":2,"2,3,5,4":1,"3,2,4,5":1,
  "1,2,4,7":2,"2,1,7,4":2,"5,4,2,3":1,"4,5,3,2":1,
  "2,5,3,4":1,"5,2,4,3":1,"3,4,2,5":1,"4,3,5,2":1
 })),"all actual top-contact retained geometric blocks");
 ck(res.length===208&&res.every(x=>!x.shape&&x.cH)&&Object.values(H.check).reduce((x,y)=>x+y,0)===1290,"no physical checkerboard two-fours block, all direct affine sweeps match");
 for(const r of res){r.aI=ids[r.aI];r.bI=ids[r.bI];}
 return {H,res};
}
module.exports={run};
if(require.main===module){const {H}=run();console.log(JSON.stringify(H,null,2));}
