#!/usr/bin/env node
"use strict";
const {doShape,permit,oldControls}=require("./replays/poincare-r03-actual-two-contact-complete-rotation-engine.js");
const arithmetic=require("./poincare-r03-finite-twenty-nine-contact-two-contact-matrix-replay.js");
const tr=x=>[0,3,6,1,4,7,2,5,8].map(i=>x[i]);
const wide=x=>Math.max(...[0,1,2].map(i=>x.slice(3*i,3*i+3).reduce((a,b)=>a+b)));
function run(controls=false){
 if(controls)oldControls();
 const S=arithmetic.run().rows.filter(q=>!q.light&&q.twos>=4).sort((a,b)=>b.twos-a.twos||a.M.length-b.M.length||a.idx-b.idx);
 if(S.length!==10||S.reduce((a,b)=>a+b.M.length,0)!==48)throw Error("no-light four-or-more true two-contact positions");
 const full=S.map(q=>{
   const t=tr(q.N),flip=wide(t)<wide(q.N),N=flip?t:q.N;
   return {id:q.idx,flip,...doShape(N,true,{keep:permit(N),mats:flip?q.M.map(tr):q.M,connected:false,interleave:true,mincut:true,gapOrder:true,oppPrefix:true,finalOpp:true,firstMax:true,simpleGraph:true})};
 });
 const check=full.map(g=>[g.id,g.flip,g.mat,g.initialTrial,g.initialPlanar,g.groups,g.tally,g.minVeto,g.preBad,g.earlyCut,g.survivors.length]);
 if(JSON.stringify(check)!==JSON.stringify([[247,false,1,3072,288,1,[32,32,32,0,0,0,0],[17504,0],0,0,0],[248,false,3,3072,288,1,[32,32,32,0,0,0,0],[397600,0],0,0,0],[249,true,3,6144,576,2,[204,16,4,0,0,0,0],[7752,0],0,0,0],[250,false,3,6144,576,2,[40,24,8,0,0,0,0],[15448,0],0,0,0],[199,false,4,1096,280,4,[726,104,28,0,0,0,0],[14178,0],6,0,0],[233,false,5,12660,912,5,[2400,1228,700,0,0,0,0],[366296,0],200,0,0],[224,true,6,9216,864,3,[4624,1884,956,0,0,0,0],[1796556,0],478,0,0],[244,false,6,7932,528,3,[2024,1096,688,0,0,0,0],[5542230,0],302,0,0],[228,false,8,10764,780,5,[160,0,0,0,0,0,0],[0,0],0,0,0],[231,false,9,10764,780,5,[160,0,0,0,0,0,0],[0,0],0,0,0]])||full.some(g=>g.veto.some(Boolean)||g.fenced.length))throw Error("all physical no-light high-two N29 shapes, both connectedness types retained");
 return {check,full};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
