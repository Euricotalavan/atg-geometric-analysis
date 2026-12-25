#!/usr/bin/env node
"use strict";
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const expected={
 "012":[0,2,10,12,14,18,20,22,26,28,38,40,44,46,50,52,54,56,64,66,68,69,84,85,130,131,144,145,154,158,175,188,192,238,246],
 "021":[0,8,34,44,52,53,66,67,70,72,80,82,109,136,140,142,148,158,184,188,190,200,202,206,208,209,220,221,228,232,234,236,238,246,248]
};
const exact={
 "C:111:-:012:111":18,"S:111:01:012:111":1,
 "X:111:12:012:211":3,"X:111:02:012:121":3,
 "X:113:-:002:221":8,"X:112:-:002:221":2
};
function run(){
 const {N}=old.run(),out={};
 for(const t of ["012","021"]){
  const list=N[t].p,types={},ids=[];
  if(list.length!==250||list.some(x=>x.mult!==8))throw Error("all actual original normalized width-nine rows");
  for(const [i,{rec:r}] of list.entries()){
   if(r.signs.length!==6||r.signs.some(s=>s!==1&&s!==-1)||r.names.length!==6||
      ![1,2].every(g=>r.names.filter(x=>x===g).length===3))
     throw Error("original two actual signed contact triples");
   if(![1,2].every(g=>new Set(r.signs.filter((_,j)=>r.names[j]===g)).size===1))continue;
   ids.push(i);
   const {clean,star,roots,conj,code,ranks}=r.tag;
   const k=[clean?"C":star?"S":"X",roots,conj,code,ranks].join(":");
   types[k]=(types[k]??0)+1;
  }
  if(ids.join()!==expected[t].join()||Object.keys(types).length!==Object.keys(exact).length||
     Object.entries(exact).some(([k,n])=>types[k]!==n))
    throw Error("exact complete coherent retained-label width-nine census");
  out[t]={ids,types,oldCopies:8*ids.length,markedPairMapBound:2*ids.length**2};
 }
 return out;
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
