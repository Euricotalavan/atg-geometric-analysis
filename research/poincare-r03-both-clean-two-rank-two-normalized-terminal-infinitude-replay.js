#!/usr/bin/env node
"use strict";
const physical=require("./poincare-r03-both-clean-two-rank-two-normalized-actual-a-and-face-replay.js");
const verify=require("./replays/poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-witnesses.js");
function run(){
 const {left,report,table}=physical.run();
 const result=verify(left);
 if(report.remain!==348||table.geo!==32728||result.settings.length!==348)
   throw Error("complete frozen actual light theta branch");
 return {table,report,...result};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
