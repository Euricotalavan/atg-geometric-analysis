#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"replays",n),"utf8");
const local=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const base=read("poincare-r03-nine-nine-marked-geometric-phase.js");
const exportLine="module.exports={run:runBothClean,coherent:coh9};";
const face=read("poincare-r03-nine-nine-complete-actual-chronology-face-suffix.js");
const end="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
function edit(s,x,y){if(s.split(x).length!==2)throw Error("one exact marked adapter "+x);return s.replace(x,y);}
let geo=edit(base,exportLine,"");
geo=edit(geo,end,end.slice(0,-2)+",N,pos,port,ac,signed};");
const {runBothClean,wideRankOneGeometry}=Function(geo+"\n"+face+"\nreturn {runBothClean,wideRankOneGeometry};")();
const previous=read("poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-witnesses.js"),verifierKey="\nconst witnesses22=";
if(previous.split(verifierKey).length!==2)throw Error("same genuine finite verification constructor");
const verify=Function("rows",previous.split(verifierKey)[0]+read("poincare-r03-nine-nine-all-phases-terminal-witnesses.js"));
const chk=(b,msg)=>{if(!b)throw Error(msg);};
function run(){
 const {N}=local.run(),T="012",key=T+":"+T;
 const P={};const rows=[],checks=[],summary={};
 for(let p=0;p<250;p+=25){
   const r=runBothClean(N,N,T,T,{lo:p,hi:p+25});
   for(const k of ["raw","prim","ret","refs","nec","nrefs","geoRefs","geo","weak","both","remain"])summary[k]=(summary[k]??0)+r.H[k];
   for(const k of ["ranks","hist","finiteShapes"])for(const [u,x] of Object.entries(r.H[k]))(P[k]??={})[u]=(P[k][u]??0)+x;
   rows.push(...r.res.filter(q=>!q.wit.some(Boolean)));checks.push([r.H.geo,r.H.weak,r.H.remain]);
 }
 const c=x=>JSON.stringify(Object.entries(x).sort());
 chk(c(summary)===c({raw:125000,prim:15120,ret:8934,refs:100946,nec:875995,nrefs:80394,geoRefs:17780,geo:36536,weak:25614,both:7658,remain:10922}),"all physical old narrow pair maps and every marked phase");
 chk(c(P.hist)===c({5:48,6:96,7:352,8:628,9:2604,10:2076,11:6100,12:4928,13:12568,14:7136}),"all actual short phase contact multiplicities are retained");
 chk(c(P.finiteShapes)===c({"0,0,2":7492,"0,0,1":17448,"0,1,0":622,"0,0,0":10292,"1,0,1":112,"1,0,2":88,"0,1,1":396,"0,1,2":78,"1,0,0":8}),"actual checkerboard and both coherent strata accounted");
 chk(rows.length===10922&&rows.every(r=>r.n<=14),"all actual short old B-word residual phases, independent of unsigned shape");
 const q=wideRankOneGeometry(N,N,{[key]:{res:rows}}),g=q.report[key];
 chk(Object.keys(g.binary).length===0,"unused legacy diagnostic is empty");
 delete g.control;delete g.binary;
 const stable=x=>Array.isArray(x)?x.map(stable):x!==null&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
 chk(JSON.stringify(stable(g))===JSON.stringify(stable({"before":10922,"SA":0,"SB":0,"A":6774,"bothA":1490,"FaceA":9268,"FaceB":9694,"BothFace":8404,"tested":185866,"newSelected":0,"newA":6774,"newFace":3800,"remain":348,"hist":{"11":24,"12":20,"13":124,"14":180},"sym":{"0,0,0,0":336,"0,0,0,1":8,"1,0,0,0":4}})),"all directly witnessed two-bank words and actual face bands, complete 348-input roster");
 return {summary,profile:P,checks,geometry:g,terminal:verify(q.left[key])};
}
module.exports={run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
