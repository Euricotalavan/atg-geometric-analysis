#!/usr/bin/env node
"use strict";
const {doShape,permit}=require("./replays/poincare-r03-actual-two-contact-complete-rotation-engine.js");
const arithmetic=require("./poincare-r03-finite-twenty-nine-contact-two-contact-matrix-replay.js");
const {verify206}=require("./replays/poincare-r03-finite-n29-exactly-three-two-contact-terminal-projective.js");
const tr=x=>[0,3,6,1,4,7,2,5,8].map(i=>x[i]);
const wide=x=>Math.max(...[0,1,2].map(i=>x.slice(3*i,3*i+3).reduce((a,b)=>a+b)));
const expect=[[186,false,10,1412,366,5,[416,160,140,0,0,0,0],[745794,0],52,52280,0,0,0,[96,54,0],[]],[200,false,11,1412,366,5,[656,86,32,0,0,0,0],[145704,0],0,0,0,0,0,[96,12,0],[]],[205,false,11,1812,484,6,[840,294,156,0,0,0,0],[631246,0],72,10568,4,0,0,[160,44,0],[]],[225,false,11,1812,484,6,[1110,390,172,0,0,0,0],[473734,0],96,31544,0,0,0,[160,40,0],[]],[172,true,14,1560,388,6,[902,128,36,0,0,0,0],[98214,0],2,480,0,0,0,[64,12,0],[]],[178,false,14,1560,388,6,[902,128,36,0,0,0,0],[92284,0],4,700,0,0,0,[64,12,0],[]],[181,false,14,3920,1012,14,[5322,1908,822,0,0,0,0],[417044,0],170,15334,8,0,0,[256,0,0],[]],[183,true,14,33960,2440,14,[2908,1172,696,0,0,0,0],[341180,0],156,19630,8,0,0,[480,0,0],[]],[245,false,14,23880,1672,9,[1468,520,124,0,0,0,0],[145718,0],38,4314,0,0,0,[360,6,0],[]],[185,true,15,2508,646,9,[1322,274,116,0,0,0,0],[246472,0],16,4480,0,0,0,[160,28,0],[]],[203,false,15,548,140,2,[328,172,104,2,0,0,0],[13032896,0],0,0,0,2,0,[32,8,0],[]],[184,true,16,2508,646,9,[1326,444,260,0,0,0,0],[799678,0],24,8036,0,0,0,[160,100,0],[]],[222,false,16,2972,754,11,[2574,850,306,6,0,0,0],[745478,0],128,49076,0,6,0,[160,58,0],[]],[216,true,17,29196,2020,12,[5364,2198,920,0,0,0,0],[1080520,0],374,36678,0,0,0,[384,172,0],[]],[239,false,17,33168,2264,13,[1274,384,220,0,0,0,0],[946916,0],56,16646,4,0,0,[456,28,0],[]],[240,false,17,20232,1416,8,[992,310,166,0,0,0,0],[424828,0],82,9000,0,0,0,[264,38,0],[]],[170,true,18,21528,1560,10,[830,162,40,0,0,0,0],[39732,0],4,450,0,0,0,[240,12,0],[]],[175,false,18,1560,388,6,[902,128,36,0,0,0,0],[226908,0],4,1106,0,0,0,[64,12,0],[]],[201,true,18,30720,2880,10,[1498,426,166,0,0,0,0],[296158,0],222,40426,0,0,0,[480,0,0],[]],[230,true,18,22068,1628,9,[3056,1260,684,0,0,0,0],[1057984,0],158,13448,0,0,0,[312,112,0],[]],[232,false,18,21528,1560,10,[830,162,40,0,0,0,0],[37860,0],6,294,0,0,0,[240,12,0],[]],[235,false,18,21528,1560,10,[768,154,30,0,0,0,0],[57408,0],0,0,0,0,0,[240,0,0],[]],[206,true,19,31440,2308,13,[1392,378,136,2,2,2,2],[112596,0],32,3112,0,0,2,[408,32,0],[]],[207,false,19,2740,700,10,[1258,468,274,0,0,0,0],[1200610,0],120,37882,0,0,0,[160,60,0],[]],[217,false,19,2972,754,11,[1660,386,168,0,0,0,0],[699826,0],12,7404,0,0,0,[160,40,0],[]],[221,true,19,31440,2308,13,[1888,768,198,0,0,0,0],[219090,0],60,12510,0,0,0,[408,22,0],[]],[218,true,20,7932,528,3,[1392,604,452,2,0,0,0],[7814984,0],128,20072,0,2,0,[120,76,0],[]],[171,false,21,780,194,3,[108,4,4,0,0,0,0],[576564,0],0,0,0,0,0,[32,0,0],[]],[180,true,21,10764,780,5,[112,0,0,0,0,0,0],[0,0],0,0,0,0,0,[120,0,0],[]],[229,false,27,10764,780,5,[112,0,0,0,0,0,0],[0,0],0,0,0,0,0,[120,0,0],[]]];
const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
function run(lo=0,hi=30){
 if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<0||lo>hi||hi>30)throw Error("actual bounded slice");
 const S=arithmetic.run().rows.filter(q=>!q.light&&q.twos===3).sort((a,b)=>a.M.length-b.M.length||a.idx-b.idx);
 if(S.length!==30||S.reduce((a,b)=>a+b.M.length,0)!==499)throw Error("all finite no-light exactly three physical two-contact positions");
 const check=[],full=[],term=[];
 for(const [j,q] of S.slice(lo,hi).entries()){
  const t=tr(q.N),flip=wide(t)<wide(q.N),N=flip?t:q.N;
  const z=doShape(N,true,{keep:permit(N),mats:flip?q.M.map(tr):q.M,connected:true,interleave:true,mincut:true,gapOrder:true,oppPrefix:true,finalOpp:true,firstMax:true,simpleGraph:true});
  const g={id:q.idx,flip,...z};
  const V=[g.id,g.flip,g.mat,g.initialTrial,g.initialPlanar,g.groups,g.tally,g.minVeto,g.preBad,g.preBadWords,g.earlyMixed,g.earlyCut,g.survivors.length,g.veto,g.fenced];
  if(!equal(V,expect[lo+j]))throw Error("exact actual complete rotation profile "+g.id+" "+JSON.stringify(V));
  if(g.id===206)term.push(verify206(g.survivors));else if(g.survivors.length)throw Error("uncertified physical rotation "+g.id);
  check.push(V);full.push(g);
 }
 if(lo===0&&hi===30&&(full.length!==30||term.length!==1||term[0].settings!==2))throw Error("whole exact physical terminal register");
 return {lo,hi,check,full,term};
}
module.exports={run};
if(require.main===module){
 const [lo,hi]=process.argv.slice(2).map(Number);
 console.log(JSON.stringify(run(lo,hi),null,2));
}
