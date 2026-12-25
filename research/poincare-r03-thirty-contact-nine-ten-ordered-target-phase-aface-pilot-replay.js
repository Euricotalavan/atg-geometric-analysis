#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const inv=require("./replays/poincare-r03-thirty-contact-nine-ten-signed-target-inverse.js");
const phase=require("./poincare-r03-thirty-contact-nine-ten-ordered-target-phase-pilot-replay.js");
const source=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-marked-geometric-phase.js"),"utf8");
let face=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js"),"utf8");
const cut="function runBothClean(N,W,m,n,opt={})";
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
if(source.split(cut).length!==2||source.split(end).length!==2)throw Error("unchanged original physical phase and polygon access");
const prefix=source.split(cut)[0].replace(end,end.slice(0,-2)+",N,pos,port,ac,signed};");
function edit(x,y){if(face.split(x).length!==2)throw Error("one actual chronology dimension marker "+x);face=face.replace(x,y);}
edit("E.length===4*(15+sig)&&C.faces===11+sig","E.length===4*(16+sig)&&C.faces===12+sig");
edit("C.faces===11+t.n&&C.E.length===4*(15+t.n)","C.faces===12+t.n&&C.E.length===4*(16+t.n)");
const scan=Function(prefix+"\n"+face+"\nreturn wideRankOneGeometry;")();
const keys=["before","SA","SB","A","bothA","FaceA","FaceB","BothFace","tested","newSelected","newA","newFace","remain"];
function runFace(N,W,rows){
 const tag="012:012",sectors={},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const s of [3,1]){
   const r=rows.filter(w=>w.sector===s),known=r.filter(w=>!w.wit.some(Boolean)),Q=scan(N,W,{[tag]:{res:r}}),
     f=Q.report[tag],rem=Q.left[tag],positives=Q.positives[tag];
   if(f.before!==known.length||f.remain!==rem.length||rem.length+positives.length!==known.length||
      !eq([...rem,...positives].map(x=>JSON.stringify(x.label)).sort(),known.map(x=>JSON.stringify([x.aI,x.bI,x.pI,x.nn,x.n])).sort())||
      rem.some(x=>x.C.faces!==26||x.C.E.length!==120||x.aw.flat().length!==30||x.bw.flat().length!==30))
     throw Error("exact same actual surviving pilot addresses and genuine thirty-contact ribbons");
   sectors[s]={report:f,tally:keys.map(k=>f[k]),rows:rem,positives};
 }
 return sectors;
}
function run(){
 const t=Date.now(),{N,W}=old.run(),m=Date.now(),p=phase.range(N,W,inv,0,8,{direct:true,cubic:true}),f=Date.now();
 if(p.H.geo!==72||p.H.weak!==40||p.H.remain!==32)throw Error("exact inherited scoped phase gate");
 const a=runFace(N,W,p.rows);
 const want=[[8,0,0,2,0,6,6,6,186,0,2,6,0],[24,0,0,6,0,24,24,24,104,0,6,18,0]];
 if(JSON.stringify([a[3].tally,a[1].tally])!==JSON.stringify(want)||a[3].rows.length||a[1].rows.length)
   throw Error("same all 32 genuine A/face exclusions and no remaining marked phase");
 return {a,phase:p.H,runtime:{atlas:m-t,phase:f-m,face:Date.now()-f}};
}
module.exports={run,runFace};
if(require.main===module){
 const q=run();
 console.log(JSON.stringify({phase:q.phase,runtime:q.runtime,sectors:Object.fromEntries(Object.entries(q.a).map(([k,v])=>[k,{tally:v.tally,hist:v.report.hist,rows:v.rows.map(x=>[x.label,x.aw,x.bw,x.C.faces,x.C.E.length/4])}]))},null,2));
}
