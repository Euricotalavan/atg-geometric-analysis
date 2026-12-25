#!/usr/bin/env node
"use strict";
const {doShape,permit}=require("./replays/poincare-r03-actual-two-contact-complete-rotation-engine.js");
const {run:arithmetic}=require("./poincare-r03-finite-twenty-nine-contact-two-contact-matrix-replay.js");
const tr=x=>[0,3,6,1,4,7,2,5,8].map(i=>x[i]);
const wide=x=>Math.max(...[0,1,2].map(i=>x.slice(3*i,3*i+3).reduce((a,b)=>a+b)));
const expected=[[182,false,37,5964,1550,21,[3902,1334,830,0,0,0,0],[4851404,0],0,264,[416,0,0],[],0],[194,false,39,6744,1744,24,[7510,2396,1046,2,0,0,0],[3445580,0],2,332,[448,0,0],[],0],[211,false,59,9928,2510,37,[11982,4084,1804,0,0,0,0],[5986752,0],0,460,[512,0,0],[],0]];
function run(){
 const rows=arithmetic().rows.filter(r=>!r.light&&r.twos===2).filter(r=>[182,194,211].includes(r.idx));
 if(rows.length!==3||rows.reduce((a,b)=>a+b.M.length,0)!==135)throw Error("same named three actual profiles without a short pair");
 const out=rows.map(q=>{
  const T=tr(q.N),flip=wide(T)<wide(q.N),N=flip?T:q.N;
  return {id:q.idx,flip,...doShape(N,true,{keep:permit(N),mats:flip?q.M.map(tr):q.M,connected:true,interleave:true,mincut:true,gapOrder:true,oppPrefix:true,finalOpp:true,firstMax:true,simpleGraph:true})};
 });
 const check=out.map(g=>[g.id,g.flip,g.mat,g.initialTrial,g.initialPlanar,g.groups,g.tally,g.minVeto,g.earlyCut,g.preBad,g.veto,g.fenced,g.survivors.length]);
 if(JSON.stringify(check)!==JSON.stringify(expected))throw Error("all three actual complete paired rotation runs");
 return {check,out};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
