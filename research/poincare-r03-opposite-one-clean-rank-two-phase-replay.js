"use strict";
// Run: node research/poincare-r03-opposite-one-clean-rank-two-phase-replay.js
const fs=require("node:fs"), path=require("node:path");
function assemble(){
  const base="replays/poincare-r03-opposite-one-clean-rank-two-phase-part";
  return [1,2].map(i=>fs.readFileSync(path.join(__dirname,base+i+".js"),"utf8")).join("");
}
function run(){return Function(assemble())();}
if(require.main===module){
  const q=run(), residual={};
  for(const [tag,R] of Object.entries(q.all))residual[tag]=R.filter(t=>t.wit.every(x=>!x)).map(t=>[t.aI,t.bI,t.pI,t.nn,t.n]);
  console.log(JSON.stringify({stats:q.stats,out:q.out,residual},null,2));
}
module.exports={assemble,run};
