"use strict";
// Run with: node research/poincare-r03-one-clean-same-disk-face-band-replay.js
const fs = require("node:fs");
const path = require("node:path");
const previous = require("./poincare-r03-one-clean-retained-a-coannular-replay.js");
function assemble() {
  const old=previous.assemble({includeRibbons:true});
  const suffix=fs.readFileSync(path.join(__dirname,"replays/poincare-r03-one-clean-same-disk-face-band-replay-suffix.js"),"utf8");
  const stop="return {verify,retained,exactRibbons:run.all};";
  if(old.split(stop).length!==2) throw new Error("Expected one exact labelled ribbon export");
  return old.replace(stop,"const bandPrevious={verify,retained,exactRibbons:run.all};\n"+suffix);
}
function run() { return Function(assemble())(); }
if(require.main===module) console.log(JSON.stringify(run(),null,2));
module.exports={assemble,run};
