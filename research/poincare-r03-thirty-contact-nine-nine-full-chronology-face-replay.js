#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const phase=require("./poincare-r03-thirty-contact-nine-nine-full-connected-phase-replay.js");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const face=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js"),"utf8");
let src=phase.body;
function edit(x,y){if(src.split(x).length!==2)throw Error("same marked chronology export "+x);src=src.replace(x,y);}
edit("module.exports={run:runBothClean,coherent:coh9};","");
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
edit(end,end.slice(0,-2)+",N,pos,port,ac,signed};");
const wideRankOneGeometry=Function(src+"\n"+face+"\nreturn wideRankOneGeometry;")();
const fields=["before","SA","SB","A","bothA","FaceA","FaceB","BothFace","tested","newSelected","newA","newFace","remain"];
const per=[
 [0,25,148,58,86,4,2503],[25,50,232,154,78,0,2392],[50,75,178,58,114,6,2819],
 [75,100,332,188,128,16,6303],[100,125,342,208,122,12,5858],[125,150,182,66,110,6,2796],
 [150,175,276,78,180,18,5496],[175,200,310,62,234,14,5547],[200,225,408,188,204,16,8489],[225,250,500,204,264,32,12516]
];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 const t0=Date.now(),q=phase.run(),t1=Date.now(),{N}=old.run(),t2=Date.now(),key="012:012";
 if(q.summary.raw!==125000||q.summary.geo!==4784||q.summary.weak!==1876||q.rows.length!==2908)
  throw Error("same exact full baseline actual stage");
 const report={},left={[key]:[]},positives={[key]:[]},checks=[],hist={},sym={};
 const sum=Object.fromEntries(fields.map(x=>[x,0]));
 let control=null;
 for(let lo=0;lo<250;lo+=25){
   const res=q.rows.filter(x=>x.aI>=lo&&x.aI<lo+25);
   const R=wideRankOneGeometry(N,N,{[key]:{res}}),Z=R.report[key];
   if(Z.before!==res.length)throw Error("same actual full retained phase subslice");
   for(const k of fields)sum[k]+=Z[k];
   for(const [k,v] of Object.entries(Z.hist))hist[k]=(hist[k]??0)+v;
   for(const [k,v] of Object.entries(Z.sym))sym[k]=(sym[k]??0)+v;
   left[key].push(...R.left[key]);positives[key].push(...R.positives[key]);
   checks.push([lo,lo+25,Z.before,Z.newA,Z.newFace,Z.remain,Z.tested]);control??=Z.control;
 }
 const label=t=>[t.aI,t.bI,t.pI,t.nn,t.n].join();
 const oldLabelSet=new Set(q.rows.map(label)),all=left[key].concat(positives[key]),seen=new Set(all.map(x=>x.label.join()));
 if(!eq(checks,per)||!eq(fields.map(x=>sum[x]),[2908,0,0,1264,164,2448,2548,2224,54719,0,1264,1520,124])||
    hist[15]!==124||Object.keys(hist).length!==1||sym["0,0,0,0"]!==120||sym["0,0,0,1"]!==4||
    left[key].length!==124||positives[key].length!==2784||seen.size!==oldLabelSet.size||seen.size!==2908||
    all.some(x=>!oldLabelSet.has(x.label.join()))||left[key].some(x=>x.C.faces!==26||x.C.R.length!==120))
    throw Error("each and only same genuine 2908 addresses either certified by a real A/face witness or retained");
 report[key]={...sum,hist,sym,binary:{},control};
 return {report,left,positives,checks,phaseSummary:q.summary,runtime:{phase:t1-t0,atlas:t2-t1,aface:Date.now()-t2}};
}
module.exports={run};
if(require.main===module){
 const r=run(),x=r.left["012:012"];
 console.log(JSON.stringify({report:r.report,checks:r.checks,runtime:r.runtime,remaining:x.map(q=>({label:q.label,aw:q.aw,bw:q.bw,faces:q.C.faces}))},null,2));
}
