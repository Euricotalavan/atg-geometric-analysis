#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const base=require("./poincare-r03-both-clean-two-rank-two-normalized-phase-replay.js").body;
const originalFace=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-wide-rank-one-actual-a-and-face-words-replay-suffix.js"),"utf8");
const faceKey="\nconst checkedW1=wideRankOneGeometry";
if(originalFace.split(faceKey).length!==2)throw Error("unique inherited same-face geometry boundary");
function exact(body,old,next){if(body.split(old).length!==2)throw Error("unique actual source edit "+old);return body.replace(old,next);}
const ports="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
const face=exact(originalFace.split(faceKey)[0],"z.before===520&&","z.before===u.res.filter(t=>!t.wit.some(Boolean)).length&&");
const final=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-two-rank-two-normalized-actual-a-and-face-replay-suffix.js"),"utf8");
const body=exact(exact(base,ports,ports.slice(0,-2)+",N,pos,port,ac,signed};"),"return {stats,table,chunkMetrics,phase22};",face+final);
function run(){return Function(body)();}
module.exports={body,run};
if(require.main===module){
 const {table,report,left,positiveHistogram}=run();
 console.log(JSON.stringify({table,report,positiveHistogram,left:left.map(({label,aw,bw})=>({label,aw,bw}))},null,2));
}
