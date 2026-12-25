#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),prior=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js").body;
const split='\nconst pilot=runBothClean(N,W,"012","012",{rank2:4}),expectedC=';
if(prior.split(split).length!==2)throw Error("unique exact base pilot terminator");
const suffix=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-both-clean-theta-all-narrow-rank-one-replay-suffix.js"),"utf8");
const body=prior.split(split)[0]+suffix;
function run(){return Function(body)();}
module.exports={body,run};
if(require.main===module){
 const {stats,lines,outN1}=run();
 console.log(JSON.stringify({stats,lines,results:Object.fromEntries(Object.entries(outN1).map(([k,u])=>[k,{table:u.H,remaining:u.res.filter(t=>!t.wit.some(Boolean))}]))},null,2));
}
