#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const prior=require("./poincare-r03-thirty-contact-ten-ten-ordered-target-initial-replay.js");
const solver=require("./poincare-r03-thirty-contact-ten-ten-signed-target-inverse-solver.js");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
let face=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js"),"utf8"),geo=prior.body;
function edit(s,x,y){if(s.split(x).length!==2)throw Error("unique same actual full chronology edit "+x);return s.replace(x,y);}
geo=edit(geo,"module.exports={run:runBothClean,coherent:coh9};","");
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
geo=edit(geo,end,end.slice(0,-2)+",N,pos,port,ac,signed};");
face=edit(face,'ck(E.length===4*(15+sig)&&C.faces===11+sig,','ck(E.length===4*(17+sig)&&C.faces===13+sig,');
face=edit(face,'ck(C.faces===11+t.n&&C.E.length===4*(15+t.n),','ck(C.faces===13+t.n&&C.E.length===4*(17+t.n),');
const {runBothClean,wideRankOneGeometry}=Function("TARGET",geo+"\n"+face+"\nreturn {runBothClean,wideRankOneGeometry};")(solver);
function prepare(){
 const {W}=old.run();
 const ids=W["012"].p.flatMap(({rec},i)=>solver.coherent(rec)?[i]:[]);
 if(ids.length!==437||ids.slice(0,8).join()!=="6,7,10,11,12,13,14,16")throw Error("literal full ordered-target coherent width-10 roster");
 return {W,ids};
}
function runChunk(R,lo,hi,direct=false){
 const {W,ids}=R;
 if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<0||hi<=lo||hi>ids.length)throw Error("actual cohort bounds");
 const P=runBothClean(W,W,"012","012",{aids:ids.slice(lo,hi),direct});
 if(P.H.raw!==2*437*(hi-lo)||P.res.length!==P.H.geo||
    (direct&&Object.values(P.H.check).reduce((a,b)=>a+b,0)!==P.H.refs))throw Error("actual complete chunk accounting");
 const G=wideRankOneGeometry(W,W,{"012:012":P}),C=G.report["012:012"],pos=G.positives["012:012"],left=G.left["012:012"];
 if(C.before!==P.H.remain||C.before!==pos.length+left.length||C.remain!==left.length)throw Error("every actual ordered-target setting gets both complete gauges");
 return {lo,hi,H:P.H,C,
  phase:P.res.map(t=>({label:[t.aI,t.bI,t.pI,t.nn,t.n],w:t.wit,wB:t.W})),
  pos,
  left:left.map(t=>({label:t.label,aw:t.aw,bw:t.bw,M:t.C.M,Q:t.C.Q,faces:t.C.faces,sym:t.C.sym.map(x=>x[1]),E:t.C.E,R:t.C.R}))
 };
}
module.exports={prepare,runChunk};
if(require.main===module){
 const R=prepare(),lo=process.argv[2]==null?0:+process.argv[2],hi=process.argv[3]==null?R.ids.length:+process.argv[3];
 const chunk=64;
 for(let a=lo;a<hi;a+=chunk)console.log(JSON.stringify(runChunk(R,a,Math.min(a+chunk,hi),false)));
}
