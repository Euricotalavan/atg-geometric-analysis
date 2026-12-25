#!/usr/bin/env node
"use strict";
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const initial=require("./poincare-r03-thirty-contact-nine-nine-initial-connected-phase-pilot-replay.js");
const body=initial.body,m={exports:{}};
Function("require","module","__dirname",body.replace(/^#![^\n]*\n/,""))(require,m,__dirname);
const main=["raw","prim","ret","refs","planar","det","nec","nrefs","geoRefs","geo","weak","both","remain"];
const merge=["hist","ranks","byC","kappa","coherence","filtered","flats","check","finiteShapes","top"];
const rowsExpected=[
 [0,25,12500,1256,504,10740,42664,242,94,148],
 [25,50,12500,1264,530,10706,29563,426,194,232],
 [50,75,12500,1384,444,10672,45130,306,128,178],
 [75,100,12500,1792,434,10274,49878,470,138,332],
 [100,125,12500,1376,512,10612,38491,520,178,342],
 [125,150,12500,1928,328,10244,47920,356,174,182],
 [150,175,12500,2952,486,9062,37883,570,294,276],
 [175,200,12500,2952,440,9108,36116,574,264,310],
 [200,225,12500,216,724,11560,63966,604,196,408],
 [225,250,12500,0,1184,11316,80169,716,216,500]
];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 const start=Date.now(),{N}=old.run(),mark=Date.now(),key="012",summary={},details=[],rows=[],max=[0,0,0],dst={};
 for(const k of merge)dst[k]={};
 if(N[key].p.length!==250)throw Error("same two whole normalized actual old banks");
 for(let lo=0;lo<250;lo+=25){
   const o=m.exports.run(N,N,key,key,{lo,hi:lo+25,direct:true}),H=o.H;
   if(H.list.length!==25||H.list[0]!==lo||H.list.at(-1)!==lo+24||o.res.length!==H.geo||
      Object.values(H.check).reduce((x,y)=>x+y,0)!==H.refs)
      throw Error("each contiguous actual full phase chunk with direct exact comparison");
   for(const k of main)summary[k]=(summary[k]??0)+H[k];
   for(const k of merge)for(const [u,v] of Object.entries(H[k]))dst[k][u]=(dst[k][u]??0)+v;
   H.extrema.forEach((v,i)=>{max[i]=Math.max(max[i],v);});
   rows.push(...o.res.filter(q=>!q.wit.some(Boolean)));
   details.push([lo,lo+25,H.raw,H.prim,H.ret,H.refs,H.nec,H.geo,H.weak,H.remain]);
 }
 const actual=[125000,15120,5586,104294,11943256,3906534,471780,59121,4136,4784,1876,352,2908];
 const pos=["3,4,4,4","4,3,4,4","4,4,3,4","4,4,4,3"];
 if(!eq(details,rowsExpected)||!eq(main.map(k=>summary[k]),actual)||!eq(max,[1,4,4])||
    !eq(pos.map(k=>dst.top[k]),[1168,1192,1192,1232])||Object.keys(dst.top).length!==4||
    rows.length!==2908||summary.geo!==summary.weak+rows.length||
    new Set(rows.map(q=>[q.aI,q.bI,q.pI,...q.nn].join())).size!==rows.length||
    rows.some(q=>q.n!==15||!q.shape||q.wit.some(Boolean)))
   throw Error("exact whole actual thirty-contact nine-nine phase register, no terminal claim");
 return {summary,details,dst,max,rows,runtime:{atlas:mark-start,phase:Date.now()-mark}};
}
module.exports={run,body};
if(require.main===module){
 const p=run();console.log(JSON.stringify({summary:p.summary,details:p.details,top:p.dst.top,max:p.max,runtime:p.runtime},null,2));
}
