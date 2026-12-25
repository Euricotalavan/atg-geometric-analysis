"use strict";
// Run: node research/poincare-r03-opposite-one-clean-eight-finite-witness-replay.js
const fs=require("node:fs"),path=require("node:path");
const earlier=require("./poincare-r03-opposite-one-clean-dependent-and-face-replay.js");
function assemble(){
  const old=earlier.assemble(), mark="return {rankOne,targets};";
  const suffix=fs.readFileSync(path.join(__dirname,"replays/poincare-r03-opposite-one-clean-eight-finite-witness-suffix.js"),"utf8");
  if(old.split(mark).length!==2) throw new Error("Expected one exact closed-ribbon export");
  return old.replace(mark,"const closedInput={rankOne,targets};\n"+suffix);
}
function run(){return Function(assemble())();}
if(require.main===module) console.log(JSON.stringify(run(),null,2));
module.exports={assemble,run};
