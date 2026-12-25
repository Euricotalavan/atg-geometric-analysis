#!/usr/bin/env node
"use strict";
const {doShape,permit,oldControls,det}=require("./replays/poincare-r03-actual-two-contact-complete-rotation-engine.js");
const profiles=[
 [[3,2,2,2,2,5,2,5,6],[[1,0,0,0,0,1,0,1,2]]],
 [[3,2,2,2,3,5,3,3,6],[1,3].flatMap(z=>[1,3].map(t=>[1,0,0,0,1,1,z,t,2]))],
 [[3,2,2,3,3,5,2,3,6],[1,3].flatMap(z=>[1,3].map(t=>[1,0,0,z,1,1,0,t,2]))]
];
const change=x=>[x[0],x[2],x[1],x[3],x[5],x[4],x[6],x[8],x[7]];
function run(controls=false){
 if(controls)oldControls();
 const full=profiles.map(([N,M])=>{
   if(N.reduce((x,y)=>x+y,0)!==29||!M.every(P=>Math.abs(det(P))===1&&P.every((x,i)=>Math.abs(x)<=N[i]&&(x-N[i])%2===0&&permit(N)(P))))throw Error("all nine literal actual marked signed possibilities");
   const Q=change(N);if(![Q[0],Q[4],Q[8]].every(x=>x%2))throw Error("same real normalized disk marking");
   return doShape(Q,true,{keep:permit(Q),mats:M.map(change),connected:false,interleave:true,mincut:true,gapOrder:true,oppPrefix:true,finalOpp:true,firstMax:true,simpleGraph:true});
 });
 const check=full.map(r=>[r.mat,r.groups,r.initialTrial,r.initialPlanar,r.tally,r.minVeto,r.preBad,r.earlyMixed,r.earlyCut,r.survivors.length,r.veto,r.fenced]);
 const expect=[
 [1,1,24,24,[160,40,16,0,0,0,0],[688828,0],8,0,0,0,[0,0,0],[]],
 [4,1,24,24,[424,96,24,0,0,0,0],[693344,0],0,0,0,0,[0,0,0],[]],
 [4,2,48,48,[2568,672,152,2,0,0,0],[413396,0],24,1,2,0,[0,0,0],[]]
 ];
 if(JSON.stringify(check)!==JSON.stringify(expect))throw Error("actual finite N29 light branch full genuine rotations");
 return {check,full};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(true),null,2));
