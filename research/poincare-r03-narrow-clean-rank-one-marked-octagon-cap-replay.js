#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),replay=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js");
const body=replay.body,markers=["const ns=(function(){","const ws=(function(){","function ck(t,s){if(!t)throw Error(s);}","const N=quotient(ns,false),W=quotient(ws,false),stats={};"];
const a=body.indexOf(markers[0]),b=body.indexOf(markers[1]),c=body.indexOf(markers[2],b),d=body.indexOf(markers[3],c);
if(!(a>=0&&a<b&&b<c&&c<d&&body.split(markers[0]).length===2&&body.split(markers[1]).length===2&&body.split(markers[3]).length===2))throw Error("unique real narrow Product and normalization boundaries");
const suffix=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-narrow-clean-rank-one-marked-octagon-cap-replay-suffix.js"),"utf8");
function run(){return Function(body.slice(a,b)+body.slice(c,d)+suffix)();}
module.exports={run};
if(require.main===module) console.log(JSON.stringify(run(),null,2));
