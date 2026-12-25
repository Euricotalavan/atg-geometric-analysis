#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"replays",n),"utf8");
const bodyNames=["poincare-r03-opposite-one-clean-wide-conjugate-bigons-phase-part1.js","poincare-r03-opposite-one-clean-wide-conjugate-bigons-phase-part2.js"];
const body=bodyNames.map(read).join("");
function run(){return Function(body)();}
module.exports={bodyNames,body,run};
if(require.main===module){
 const {stats,outW,allW}=run();
 console.log(JSON.stringify({stats,outW,remaining:Object.fromEntries(Object.entries(allW).map(([k,a])=>[k,a.filter(t=>!t.wit.some(Boolean)).map(({aI,bI,pI,nn,n,M,Q,W,wideSign,narrowRank})=>({aI,bI,pI,nn,n,M,Q,W,wideSign,narrowRank}))]))},null,2));
}
