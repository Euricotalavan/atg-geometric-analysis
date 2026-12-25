#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"replays",n),"utf8");
const parts=["poincare-r03-both-clean-theta-weighted-quadratic-pilot-part1.js","poincare-r03-both-clean-theta-weighted-quadratic-pilot-part2.js"];
const body=parts.map(read).join("");
function run(){return Function(body)();}
module.exports={run,body,parts};
if(require.main===module){
 const {stats,pilot}=run();
 console.log(JSON.stringify({stats,table:pilot.H,remaining:pilot.res.filter(q=>!q.wit.some(Boolean))},null,2));
}
