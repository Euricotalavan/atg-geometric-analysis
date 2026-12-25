#!/usr/bin/env node
"use strict";
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const phase=require("./poincare-r03-thirty-contact-nine-ten-full-coherent-phase-replay.js");
const aface=require("./poincare-r03-thirty-contact-nine-ten-ordered-target-phase-aface-pilot-replay.js");
function runMeasured(N,W,p){
 const start=Date.now();
 if(p.rows.length!==p.summary.remain||p.rows.some(r=>r.wit.some(Boolean)||r.sector!==3||r.n!==14))
   throw Error("same complete genuine coherent nine/ten B-survivor addresses");
 const {3:S,1:off}=aface.runFace(N,W,p.rows);
 if(S.report.before!==p.rows.length||off.report.before||S.report.remain!==S.rows.length||
    S.report.newSelected+S.report.newA+S.report.newFace+S.report.remain!==p.rows.length)
   throw Error("exact partition across the whole coherent marked phase set");
 if(JSON.stringify(S.tally)!==JSON.stringify([236,0,0,116,20,216,212,204,2842,0,116,120,0])||S.rows.length||S.positives.length!==236)
   throw Error('exact 236 actual paired-face or retained-first-bank positives');
 return {report:S.report,tally:S.tally,positives:S.positives,rows:S.rows.map(q=>({label:q.label,aw:q.aw,bw:q.bw,faces:q.C.faces,V:q.C.E.length/4})),
      elapsed:Date.now()-start};
}
function run(){
 const t=Date.now(),atlas=old.run(),a=Date.now(),p=phase.run({atlas}),f=Date.now(),r=runMeasured(atlas.N,atlas.W,p);
 return {...r,phaseSummary:p.summary,phaseDetails:p.details,runtime:{atlas:a-t,phase:f-a,face:Date.now()-f}};
}
module.exports={run,runMeasured};
if(require.main===module){const q=run();console.log(JSON.stringify({...q,rows:q.rows.length,positives:q.positives.length},null,2));}
