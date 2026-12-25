#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"replays",n),"utf8");
const local=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js").body;
const pilot=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js").body;
const tail='const pilot=runBothClean(N,W,"012","012",{rank2:4}),expectedC=',start="const perms=[[0,1,2]";
const K="\nreturn {N,W,stats};";
if(!local.endsWith(K)||pilot.split(tail).length!==2||pilot.split(start).length!==2)throw Error("unique physical predecessor guards");
let geom=start+pilot.split(tail)[0].split(start)[1];
function edit(s,x,y){if(s.split(x).length!==2)throw Error("unique exact marked source "+x);return s.replace(x,y);}
geom=edit(geom,"let list=opt.all?A.map((_,i)=>i):A.flatMap((z,i)=>rankC(z.rec)===1?[i]:[]);\n if(!opt.all)list.push(...A.flatMap((z,i)=>rankC(z.rec)===2?[i]:[]).slice(0,opt.rank2??4));list.sort((i,j)=>i-j);",
 "const list=A.flatMap((z,i)=>z.rec.tag.clean?[i]:[]).slice(opt.lo,opt.hi);\n const Bsel=B.flatMap((z,i)=>!z.rec.tag.star&&z.rec.tag.roots.endsWith('4')?[i]:[]);\n ck(Bsel.length===28&&Bsel.every(i=>B[i].rec.tag.roots==='114'),'all 28 true wide fourth root reps');\n const wb=new Set(Bsel);");
geom=edit(geom,'const b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);','if(!wb.has(bI))continue;\n   const b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isOsC(a,b);');
geom=edit(geom,"list.length*B.length*2","list.length*Bsel.length*2");
geom=edit(geom,"function rankC(A){return gW(v(A.cusp[1],A),v(A.cusp[2],A))===0?1:2;}",
 "function rankC(A){const x=v(A.cusp[1],A),y=v(A.cusp[2],A);return gW(x,y)?2:x.some(Boolean)||y.some(Boolean)?1:0;}");
geom=edit(geom,"return {k,u:du===0?1:2,v:dv===0?1:2};","return {k,u:du?2:top(1).some(Boolean)||top(2).some(Boolean)?1:0,v:dv?2:bottom(1).some(Boolean)||bottom(2).some(Boolean)?1:0};");
const po="return {evaluate,F,bound,h,hh,word,trace,cutSeam:c0};";
geom=edit(geom,po,po.slice(0,-2)+",N,pos,port,ac,signed};");
const faceRaw=read("poincare-r03-both-clean-wide-rank-one-actual-a-and-face-words-replay-suffix.js"),faceKey="\nconst checkedW1=wideRankOneGeometry";
if(faceRaw.split(faceKey).length!==2)throw Error("unique inherited actual chronology boundary");
const face=edit(faceRaw.split(faceKey)[0],"z.before===520&&","z.before===u.res.filter(t=>!t.wit.some(Boolean)).length&&");
const body=local.slice(0,-K.length)+"\n"+geom+face+read("poincare-r03-wide-fourth-root-missing-star-light-theta-replay-suffix.js");
const previous=read("poincare-r03-both-clean-two-rank-two-normalized-terminal-infinitude-witnesses.js"),verifierKey="\nconst witnesses22=";
if(previous.split(verifierKey).length!==2)throw Error("same exact finite verifier constructor");
const verify=Function("rows",previous.split(verifierKey)[0]+read("poincare-r03-wide-fourth-root-missing-star-light-theta-witnesses.js"));
function run(){
 const phase=Function(body)();
 return {...phase,terminal:verify(phase.left)};
}
module.exports={body,run};
if(require.main===module)console.log(JSON.stringify(run(),null,2));
