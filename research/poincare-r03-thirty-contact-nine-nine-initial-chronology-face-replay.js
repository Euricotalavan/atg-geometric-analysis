#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const pilot=require("./poincare-r03-thirty-contact-nine-nine-initial-connected-phase-pilot-replay.js");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const face=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js"),"utf8");
let geo=pilot.body;
function edit(x,y){if(geo.split(x).length!==2)throw Error("same actual chronology export "+x);geo=geo.replace(x,y);}
edit("module.exports={run:runBothClean,coherent:coh9};","");
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
edit(end,end.slice(0,-2)+",N,pos,port,ac,signed};");
const {runBothClean,wideRankOneGeometry}=Function(geo+"\n"+face+"\nreturn {runBothClean,wideRankOneGeometry};")();
function run(){
 const {N}=old.run(),q=runBothClean(N,N,"012","012",{lo:0,hi:8,direct:true});
 if(q.H.geo!==140||q.H.weak!==50||q.H.remain!==90)throw Error("same exact finite small phase ledger");
 const r=wideRankOneGeometry(N,N,{"012:012":q}),t=r.report["012:012"],L=r.left["012:012"],Y=r.positives["012:012"];
 const exact=[t.before,t.newSelected,t.newA,t.newFace,t.remain,t.SA,t.SB,t.A,t.bothA,t.FaceA,t.FaceB,t.BothFace,t.tested];
 const labels=[[5,151,0,[0,1,2],15],[5,183,1,[0,0,2],15]];
 if(exact.join()!=="90,0,32,56,2,0,0,32,0,84,72,72,1612"||L.length!==2||Y.length!==88||
    JSON.stringify(L.map(p=>p.label))!==JSON.stringify(labels)||L.some(p=>p.C.faces!==26||p.C.R.length!==120))
    throw Error("same exact actual 30-contact paired chronology and genuine face trial ledger");
 const a=[0,1,-3,2],rename=w=>w.map(x=>x>0?a[x]:-a[-x]);
 if(JSON.stringify(L[0].aw.map(rename))!==JSON.stringify(L[1].aw))throw Error("literal signed basis rename across the two actual residual presentations");
 return r;
}
module.exports={run};
if(require.main===module){
 const r=run();console.log(JSON.stringify({report:r.report,remaining:r.left["012:012"].map(x=>({label:x.label,aw:x.aw,bw:x.bw,faces:x.C.faces}))},null,2));
}
