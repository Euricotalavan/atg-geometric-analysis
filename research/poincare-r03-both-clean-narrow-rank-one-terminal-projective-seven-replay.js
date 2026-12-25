#!/usr/bin/env node
"use strict";
const prior=require("./poincare-r03-both-clean-narrow-rank-one-actual-a-and-face-words-replay.js");
const test=require("./replays/poincare-r03-both-clean-narrow-rank-one-terminal-projective-seven-witnesses.js");
function run(){return test(prior.run());}
module.exports={run};
if(require.main===module) console.log(JSON.stringify(run(),null,2));
