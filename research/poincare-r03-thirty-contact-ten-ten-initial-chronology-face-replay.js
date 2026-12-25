#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const pilot=require("./poincare-r03-thirty-contact-ten-ten-initial-connected-phase-pilot-replay.js");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
let face=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js"),"utf8"),geo=pilot.body;
function edit(s,x,y){if(s.split(x).length!==2)throw Error("unique same actual chronology edit "+x);return s.replace(x,y);}
geo=edit(geo,"module.exports={run:runBothClean,coherent:coh9};","");
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
geo=edit(geo,end,end.slice(0,-2)+",N,pos,port,ac,signed};");
face=edit(face,'ck(E.length===4*(15+sig)&&C.faces===11+sig,','ck(E.length===4*(17+sig)&&C.faces===13+sig,');
face=edit(face,'ck(C.faces===11+t.n&&C.E.length===4*(15+t.n),','ck(C.faces===13+t.n&&C.E.length===4*(17+t.n),');
const {runBothClean,wideRankOneGeometry}=Function(geo+"\n"+face+"\nreturn {runBothClean,wideRankOneGeometry};")();
const labels=[[5,779,1,[0,0,1],13],[5,792,0,[0,1,0],13],[5,1105,1,[0,0,1],13],[5,1214,0,[0,0,1],13]];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 const {W}=old.run(),P=runBothClean(W,W,"012","012",{lo:0,hi:8,direct:true});
 if(!eq([P.H.raw,P.H.refs,P.H.geo,P.H.weak,P.H.remain],[20032,8996,8,4,4])||
    !eq(P.res.filter(t=>!t.wit.some(Boolean)).map(t=>[t.aI,t.bI,t.pI,t.nn,t.n]),labels))
  throw Error("same actual four unresolved marked phase labels");
 const r=wideRankOneGeometry(W,W,{"012:012":P}),z=r.report["012:012"],p=r.positives["012:012"];
 if(!eq([z.before,z.SA,z.SB,z.A,z.bothA,z.FaceA,z.FaceB,z.BothFace,z.tested,z.newSelected,z.newA,z.newFace,z.remain],
        [4,0,0,0,0,4,4,4,22,0,0,4,0])||
    !eq(p.map(u=>u.label),labels)||p.some(u=>u.reason!=="actual face band"||!u.aF.yes||!u.bF.yes)||
    r.left["012:012"].length)throw Error("all four true marked phase settings have genuine face-band witnesses on both sides");
 const cohort=W["012"].p.map(({rec:r},i)=>{
   const k=[1,2].find(j=>r.names.filter(n=>n===j).length===3),sg=r.names.flatMap((n,t)=>n===k?[r.signs[t]]:[]);
   if(sg.length!==3)throw Error("actual width-nine retained name");
   return Math.abs(sg.reduce((a,b)=>a+b,0))===3?i:null;
 }).filter(i=>i!==null);
 if(cohort.length!==437||cohort.filter(i=>i<8).join()!=="6,7")throw Error("exact old width-three name coherence diagnostic");
 return {r,coherent3:cohort.length,coherent3pilot:cohort.filter(i=>i<8)};
}
module.exports={run};
if(require.main===module){
 const {r,coherent3,coherent3pilot}=run();console.log(JSON.stringify({report:r.report,coherent3,coherent3pilot},null,2));
}
