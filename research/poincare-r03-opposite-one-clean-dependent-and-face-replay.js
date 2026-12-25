"use strict";
// Run: node research/poincare-r03-opposite-one-clean-dependent-and-face-replay.js
const fs=require("node:fs"), path=require("node:path");
const rank2=require("./poincare-r03-opposite-one-clean-rank-two-phase-replay.js");
const read=p=>fs.readFileSync(path.join(__dirname,p),"utf8");
function between(s,a,b){
  const i=s.indexOf(a),j=s.indexOf(b,i+1);
  if(i<0||j<=i||s.split(a).length!==2||s.split(b).length!==2)throw new Error("Missing unique public function boundaries");
  return s.slice(i,j);
}
function assemble(){
  const old=rank2.assemble(), stop="return {out:newOut,all,stats};";
  if(old.split(stop).length!==2)throw new Error("Unique exact rank-two phase return");
  const pp=read("replays/seat4-r521-narrow-nonclean-wide-clean-phase-replay-part2.js"),
    trip=between(pp,"function polygon(","function realBwords(")
      .replace("function polygon(","function polygonDep(")
      .replace("return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};","return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0,N,pos,port,ac,signed};"),
    chron=between(read("poincare-r03-full-theta-paired-chronology-replay.js"),"function chronology(","const out4={};"),
    band=between(read("replays/poincare-r03-one-clean-same-disk-face-band-replay-suffix.js"),"function exactFaceBand(","function exactBandCensus("),
    suffix=read("replays/poincare-r03-opposite-one-clean-dependent-and-face-replay-suffix.js");
  return old.replace(stop,"const rankTwo={out:newOut,all,stats};\n"+trip+"\n"+chron+"\n"+band+"\n"+suffix);
}
function run(){return Function(assemble())();}
if(require.main===module){
 const z=run(),targets={};
 for(const [tag,x] of Object.entries(z.targets)){
   targets[tag]={...x};delete targets[tag].allRows;
 }
 console.log(JSON.stringify({rankOne:z.rankOne,targets},null,2));
}
module.exports={assemble,run};
