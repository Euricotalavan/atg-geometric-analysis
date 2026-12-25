#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const base=require("./poincare-r03-both-clean-theta-all-wide-rank-one-replay.js").body;
const suffix=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-wide-rank-one-actual-a-and-face-words-replay-suffix.js"),"utf8");
function exact(body,old,next){if(body.split(old).length!==2)throw Error("unique inherited marked edit "+old);return body.replace(old,next);}
const p="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};",body=exact(exact(base,p,p.slice(0,-2)+",N,pos,port,ac,signed};"),"return {stats,outW1};",suffix);
function run(){return Function(body)();}
module.exports={run,body};
if(require.main===module){
 const {report,left}=run();
 console.log(JSON.stringify({report,left:Object.fromEntries(Object.entries(left).map(([k,u])=>[k,u.map(({label,aw,bw})=>({label,aw,bw}))]))},null,2));
}
