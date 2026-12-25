#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
const old=require("./poincare-r03-all-relevant-nine-ten-old-theta-connecting-arc-replay.js");
const inv=require("./replays/poincare-r03-thirty-contact-nine-ten-signed-target-inverse.js");
const source=fs.readFileSync(path.join(__dirname,"replays","poincare-r03-nine-nine-marked-geometric-phase.js"),"utf8");
const cut="function runBothClean(N,W,m,n,opt={})";
if(source.split(cut).length!==2||(source.match(/\b14\b/g)??[]).length!==7)
 throw Error("exact inherited signed-polygon source and all seven unchanged fourteen-contact bounds");
const prefix=source.split(cut)[0],body=prefix+"\n"+String(function runRange(N,W,inv,lo=0,hi=8,opt={}){
 const A=N["012"].p,B=W["012"].p,rows=[];
 ck(A.length===250&&B.length===1252&&lo>=0&&hi<=A.length&&lo<hi,"actual whole independent normalized width-nine and width-ten banks");
 const H={lo,hi,raw:0,prim:0,ret:0,refs:0,ranks:{},solverRanks:{},directChecks:0,cubicChecks:0,planar:0,det:0,oldLoose:0,targets:0,admitted:0,trials:0,nec:0,nrefs:0,geoRefs:0,geo:0,weak:0,both:0,remain:0,sectorSettings:{},extrema:[0,0,0]};
 const t={prepare:0,inverse:0,direct:0,geometry:0},sum=(a,b)=>a+b,key=a=>a.join(",");
 for(let aI=lo;aI<hi;aI++){
  const a=A[aI].rec,ar=rankC(a);
  ck(a.names.length===6&&[1,2].every(j=>a.names.filter(k=>k===j).length===3),"two tied physical width-nine signs, never silently assign roles");
  for(const [bI,b0] of B.entries()){
   const st=Date.now(),b=b0.rec,br=rankC(b),rr=ar+":"+br,is=isos(a,b),bh=inv.high(b);
   ck(b.names.length===7&&is.length===2&&A[aI].mult*b0.mult===32,"exact both real maps and only retained name/orientation multiplicity");
   for(const [pI,p] of is.entries()){
    H.raw++;bW(H.ranks,rr);
    const V=data(a,b,p);
    if(!V.ok){H.prim++;continue;}
    if(V.n>14){H.ret++;continue;}
    H.refs++;
    const S=Date.now(),q=control(a,b,p),co=coefC(q),o=polygon(a,q),box=boxW(o);
    ck(co.u===ar&&co.v===br,"whole actual reference cuff ranks in both old bases");
    t.prepare+=Date.now()-S;
    const I=Date.now(),T=inv.solve(q,bh,V.ret,box);
    t.inverse+=Date.now()-I;
    if(T.rank!==null)bW(H.solverRanks,T.rank);
    for(const k of ["targets","admitted","trials"])H[k]+=T[k];
    const opts=opt.direct!==false;
    if(opts){
     const J=Date.now(),U={planar:0,det:0,flats:{}},P=phasesC(q,V.ret,box,U,co);
     const D=P.flatMap(n=>{
      const s=inv.signed(q,n),ah=inv.directRoles(q,bh,s).filter(i=>inv.fitsRole(s,V.ret,i));
      return ah.length?[key(n)+":"+key(ah)]:[];
     }).sort(),Q=T.phases.map(x=>key(x.n)+":"+key(x.ah)).sort();
     ck(eq(D,Q),"same actual phase and width-role marks by two independent algorithms");
     H.directChecks++;H.planar+=U.planar;H.det+=U.det;H.oldLoose+=P.length;
     if(opt.cubic&&!H.solverRanks["c:"+rr]){
      const F=phasesC(q,V.ret,box,{planar:0,det:0,flats:{}},co,true);
      ck(eq(P.map(key).sort(),F.map(key).sort()),"independent direct third-coordinate weighted control");
      bW(H.solverRanks,"c:"+rr);H.cubicChecks++;
     }
     t.direct+=Date.now()-J;
    }
    H.nec+=T.phases.length;if(T.phases.length)H.nrefs++;
    let other=null,hit=false;
    const G0=Date.now();
    for(const {n,ah} of T.phases){
     const z=o.evaluate(n),lower=box.D.reduce((s,d,i)=>s+box.h[i]*Math.max(0,Math.abs(n[i])-d),0);
     ck(z.contacts>=lower&&z.contacts===flatW(z.Q).reduce(sum,0)&&eq(flatW(z.M),inv.signed(q,n))&&rankW.every(i=>rankW.every(j=>z.Q[i][j]>=V.ret[i][j]&&z.Q[i][j]>=Math.abs(z.M[i][j])&&(z.Q[i][j]-z.M[i][j])%2===0)),"actual exact signed marked intersections dominate return/cost");
     if(z.contacts!==14)continue;
     const h=ah.find(i=>rankW.every(j=>z.Q[i][j]===4&&z.Q[3-i][j]===3));
     if(!h)continue;
     if(!other){const qa=control(a,b,p,true),oo=polygon(a,qa);other={qa,oo,G:shiftW(q,qa,o,oo)};}
     const {qa,oo,G}=other,nn=n.map((x,i)=>x-G[i]),zz=oo.evaluate(nn);
     ck(eq(flatW(z.M),flatW(zz.M))&&eq(flatW(z.Q),flatW(zz.Q)),"same entire physical phase in both independent references");
     const W=realBwords(o,n,q,b,p),W2=realBwords(oo,nn,qa,b,p);
     ck(W.every((w,i)=>eq(w,W2[i]))&&W.flat().length===14+7,"same two whole real retained-B rims in both references");
     const area=Math.abs(q.M[3-h][0]),wit=W.map(witness),c=wit.filter(Boolean).length;
     hit=true;H.geo++;H.weak+=Number(c>0);H.both+=Number(c===2);H.remain+=Number(c===0);bW(H.sectorSettings,area+":"+c);
     n.forEach((x,i)=>H.extrema[i]=Math.max(H.extrema[i],Math.abs(x)));
     rows.push({aI,bI,pI,nn:n,n:14,W,wit,rank:rr,h,bh,sector:area});
    }
    t.geometry+=Date.now()-G0;
    if(hit)H.geoRefs++;
   }
  }
 }
 ck(H.raw===(hi-lo)*1252*2&&H.raw===H.prim+H.ret+H.refs&&(!opt.direct||H.directChecks===H.refs)&&
     H.geo===H.weak+H.remain&&rows.length===H.geo&&new Set(rows.map(t=>[t.aI,t.bI,t.pI,...t.nn].join())).size===rows.length,
     "exact range and actual unique geometric settings");
 return {H,rows,t};
})+"\nreturn runRange;";
const range=Function(body)();
function run(){
 const q=Date.now(),{N,W}=old.run(),a=Date.now(),out=range(N,W,inv,0,8,{direct:true,cubic:true});
 const fields=["lo","hi","raw","prim","ret","refs","ranks","solverRanks","directChecks","cubicChecks","planar","det","oldLoose","targets","admitted","trials","nec","nrefs","geoRefs","geo","weak","both","remain","sectorSettings","extrema"];
 const expected=[0,8,20032,1568,3540,14924,{"2:2":18432,"2:1":1600},{"2":848,"3":14076,"c:2:2":1,"c:2:1":1},14924,2,1257632,461354,90433,429908,257230,837502,8295,2759,68,72,40,6,32,{"3:1":16,"3:0":8,"3:2":2,"1:0":24,"1:1":18,"1:2":4},[1,1,2]];
 if(JSON.stringify(fields.map(k=>out.H[k]))!==JSON.stringify(expected)||out.rows.length!==72||
    out.rows.filter(r=>!r.wit.some(Boolean)).length!==32||out.rows.some(r=>r.n!==14))
   throw Error("exact first-eight signed-target 9/10 pilot counters and actual labelled residuals");
 return {...out,runtime:{atlas:a-q,phase:Date.now()-a}};
}
module.exports={run,range,body};
if(require.main===module){const q=run();console.log(JSON.stringify({H:q.H,t:q.t,runtime:q.runtime,rows:q.rows.map(x=>[x.aI,x.bI,x.pI,x.nn,x.h,x.bh,x.sector])},null,2));}
