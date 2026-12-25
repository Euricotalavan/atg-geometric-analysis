#!/usr/bin/env node
"use strict";
const fs=require("node:fs"), path=require("node:path");
const original=require("./poincare-r03-opposite-one-clean-wide-conjugate-bigons-phase-replay.js").body;
const suffix=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-opposite-one-clean-wide-coannular-weak-pairs-replay-suffix.js"),"utf8");
function exactly(body,old,next){
 if(body.split(old).length!==2)throw Error("expected one literal splice: "+old);
 return body.replace(old,next);
}
function run(){
 const k="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
 const body=exactly(exactly(original,k,k.slice(0,-2)+",N,pos,port,ac,signed};"),"return {stats,outW,allW};",suffix);
 return Function(body)();
}
module.exports={run};
if(require.main===module){
 const {report,primitive}=run();
 console.log(JSON.stringify({primitive,report},null,2));
}
