#!/usr/bin/env node
"use strict";
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const inv=require("./replays/poincare-r03-thirty-contact-nine-ten-signed-target-inverse.js");
const initial=require("./poincare-r03-thirty-contact-nine-ten-ordered-target-phase-pilot-replay.js");
let src=initial.body;
function edit(x,y){if(src.split(x).length!==2)throw Error("one exact coherent 9/10 pilot export adaptation "+x);src=src.replace(x,y);}
edit("raw:0,prim:0,ret:0,refs:0","raw:0,kCut:0,prim:0,ret:0,refs:0");
edit("const a=A[aI].rec,ar=rankC(a);","const a=A[aI].rec,ar=rankC(a),absK=rankW.map(i=>Math.abs(a.names.reduce((s,j,h)=>s+(j===i?a.signs[h]:0),0)));");
edit("H.raw++;bW(H.ranks,rr);","H.raw++;bW(H.ranks,rr);if(!absK.includes(3)){H.kCut++;continue;}");
const start="const I=Date.now(),T=inv.solve(q,bh,V.ret,box);",finish="H.nec+=T.phases.length;if(T.phases.length)H.nrefs++;";
if(src.split(start).length!==2||src.split(finish).length!==2)throw Error("exact original two-solver interval");
src=src.split(start)[0]+String(function coherentInterval(){
 const J=Date.now(),U={planar:0,det:0,flats:{}},P=phasesC(q,V.ret,box,U,co);
 ck(rankW.every(i=>Math.abs(q.M[i][0])===absK[i-1]),"same actual narrow name signs before and after real reference");
 const T={phases:P.flatMap(n=>{
   const s=inv.signed(q,n),ah=inv.directRoles(q,bh,s).filter(i=>Math.abs(q.M[3-i][0])===3&&inv.fitsRole(s,V.ret,i));
   return ah.length?[{n,ah}]:[];
 })};
 H.directChecks++;H.planar+=U.planar;H.det+=U.det;H.oldLoose+=P.length;
 if(opt.cubic&&!H.solverRanks["c:"+rr]){
   const F=phasesC(q,V.ret,box,{planar:0,det:0,flats:{}},co,true);
   ck(eq(P.map(key).sort(),F.map(key).sort()),"exact direct third-coordinate weighted control");
   bW(H.solverRanks,"c:"+rr);H.cubicChecks++;
 }
 t.direct+=Date.now()-J;
}).split("{").slice(1).join("{").slice(0,-1)+finish+src.split(finish)[1];
edit("H.raw===H.prim+H.ret+H.refs","H.raw===H.kCut+H.prim+H.ret+H.refs");
const runRange=Function(src)();
const narrowKey=x=>JSON.stringify([x.aI,x.bI,x.pI,x.nn,x.h,x.bh,x.sector,x.W,x.wit]);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run({lo=0,hi=250,step=25,pilotControl=true,atlas=null}={}){
 const t=Date.now(),{N,W}=atlas??old.run(),stamp=Date.now(),details=[],all=[],summ={},
       max=[0,0,0],sectors={},times={};
 const order=["raw","kCut","prim","ret","refs","directChecks","cubicChecks","planar","det","oldLoose","nec","nrefs","geoRefs","geo","weak","both","remain"];
 if(!Number.isInteger(lo)||!Number.isInteger(hi)||lo<0||hi>250||lo>=hi||!Number.isInteger(step)||step<1)throw Error("exact measured physical range");
 if(pilotControl){
   const baseline=initial.range(N,W,inv,0,8,{direct:true,cubic:true});
   const speed=runRange(N,W,inv,0,8,{direct:true,cubic:true});
   if(baseline.H.geo!==72||baseline.H.remain!==32||speed.H.geo!==26||speed.H.weak!==18||speed.H.remain!==8||
      !eq(baseline.rows.filter(x=>x.sector===3).map(narrowKey).sort(),speed.rows.map(narrowKey).sort()))
     throw Error("same complete actual coherent contents as independent ordered-target pilot");
 }
 const p=Date.now();
 for(let a=lo;a<hi;a+=step){
   const end=Math.min(a+step,hi),o=runRange(N,W,inv,a,end,{direct:true,cubic:true}),H=o.H;
   if(H.lo!==a||H.hi!==end||H.raw!==(end-a)*2504||H.refs!==H.directChecks||
      o.rows.some(r=>r.n!==14||r.sector!==3))throw Error("same exact physical widths/coherence in all actual rows");
   for(const k of order)summ[k]=(summ[k]??0)+H[k];
   for(const [k,n] of Object.entries(H.sectorSettings))sectors[k]=(sectors[k]??0)+n;
   for(const [k,n] of Object.entries(o.t))times[k]=(times[k]??0)+n;
   for(const [i,w] of H.extrema.entries())max[i]=Math.max(max[i],w);
   details.push([a,end,...order.map(k=>H[k])]);all.push(...o.rows);
 }
 const rows=all.filter(w=>!w.wit.some(Boolean));
 if(summ.raw!==(hi-lo)*2504||summ.geo!==summ.weak+rows.length||
    new Set(all.map(x=>JSON.stringify([x.aI,x.bI,x.pI,x.nn]))).size!==all.length)throw Error("exact disjoint contiguous chart ranges and real relative phase addresses");

 if(lo===0&&hi===250&&step===25){
   const want={"raw":626000,"kCut":262920,"prim":50840,"ret":59770,"refs":252470,"directChecks":252470,"cubicChecks":32,"planar":24888484,"det":5390612,"oldLoose":683890,"nec":66270,"nrefs":24329,"geoRefs":438,"geo":484,"weak":248,"both":60,"remain":236};
   const per=[[0,25,62600,12520,5872,7858,36350,86519,44,44,2,20],[25,50,62600,27544,3848,5154,26054,24844,40,40,4,24],[50,75,62600,12520,6496,7180,36404,89069,42,42,2,16],[75,100,62600,30048,5636,5250,21666,43022,20,22,6,14],[100,125,62600,27544,4592,5578,24886,46047,22,22,4,14],[125,150,62600,20032,7740,5628,29200,64922,40,42,6,24],[150,175,62600,30048,7856,4228,20468,67460,72,90,6,52],[175,200,62600,30048,8224,4294,20034,64807,70,84,6,40],[200,225,62600,35056,576,6358,20610,107999,52,52,18,14],[225,250,62600,37560,0,8242,16798,89201,36,46,6,18]];
   const actual=details.map(x=>[x[0],x[1],x[2],x[3],x[4],x[5],x[6],x[11],x[14],x[15],x[17],x[18]]);
   if(!eq(summ,want)||!eq(actual,per)||!eq(max,[1,3,3])||sectors['3:0']!==236||sectors['3:1']!==188||sectors['3:2']!==60)
     throw Error('exact all 250 actual coherent normalized nine/ten rows');
 }
 return {summary:summ,details,rows,sectors,max,times,runtime:{atlas:stamp-t,pilot:p-stamp,phase:Date.now()-p}};
}
module.exports={run,runRange};
if(require.main===module){const q=run();console.log(JSON.stringify({...q,rows:q.rows.length},null,2));}
