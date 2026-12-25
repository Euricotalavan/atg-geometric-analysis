"use strict";
// Run from the repository with:
// node research/poincare-r03-one-clean-retained-a-coannular-replay.js
const fs = require("node:fs");
const path = require("node:path");
function read(p) { return fs.readFileSync(path.join(__dirname,p),"utf8"); }
function uniqueReplace(source, from, to) {
  if(source.split(from).length!==2) throw new Error("Expected one exact assembly marker: "+from);
  return source.replace(from,to);
}
function assemble({includeRibbons=false}={}) {
  const raw1=read("replays/seat4-r521-narrow-nonclean-wide-clean-phase-replay-part1.js");
  const raw2=read("replays/seat4-r521-narrow-nonclean-wide-clean-phase-replay-part2.js");
  const chronology=read("poincare-r03-full-theta-paired-chronology-replay.js");
  const a=chronology.indexOf("function chronology("), b=chronology.indexOf("\nconst out4={};",a);
  if(a<0||b<=a) throw new Error("The exact full marked chronology function was not found");
  let suffix=read("replays/poincare-r03-one-clean-retained-a-coannular-replay-suffix.js");
  if(includeRibbons) suffix=uniqueReplace(suffix,"return {verify,retained};","return {verify,retained,exactRibbons:run.all};");
  let source=uniqueReplace(raw1+raw2,"return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};",
    "return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0,N,pos,port,ac,signed};");
  source=uniqueReplace(source,"return {out5,allfails};",chronology.slice(a,b)+"\n"+suffix);
  return source;
}
function run(options) { return Function(assemble(options))(); }
if(require.main===module) console.log(JSON.stringify(run(),null,2));
module.exports={assemble,run};
