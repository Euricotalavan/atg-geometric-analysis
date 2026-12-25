#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const base=require("./poincare-r03-both-clean-theta-all-narrow-rank-one-replay.js").body;
const suffix=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-narrow-rank-one-actual-a-and-face-words-replay-suffix.js"),"utf8");
function exactly(body,old,newText){if(body.split(old).length!==2)throw Error("unique edit "+old);return body.replace(old,newText);}
const pol="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
const body=exactly(exactly(base,pol,pol.slice(0,-2)+",N,pos,port,ac,signed};"),"return {stats,lines,outN1};",suffix);
function run(){return Function(body)();}
module.exports={run,body};
if(require.main===module){
 const {report,left}=run();
 console.log(JSON.stringify({report,left:Object.fromEntries(Object.entries(left).map(([k,u])=>[k,u.map(({label,aw,bw})=>({label,aw,bw}))]))},null,2));
}
