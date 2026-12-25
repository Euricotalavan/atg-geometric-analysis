#!/usr/bin/env node
"use strict";
const base=require("./poincare-r03-both-clean-theta-weighted-quadratic-pilot-replay.js").body;
const tail="const perms=[[0,1,2]";
if(base.split(tail).length!==2)throw Error("unique inherited two-old-bank physical export endpoint");
let s=base.split(tail)[0];
function replace(x,y){
 if(s.split(x).length!==2)throw Error("unique exact old-bank physical export edit "+x);
 s=s.replace(x,y);
}
replace("if(de===1&&!conj&&ans.join('')==='111'&&code==='012'&&!all.length)exportGeom(B,base,bSlot,parts,s,names,match,'C');",
"const star=ans.join('')==='111'&&code==='012';\n const clean=de===1&&!conj&&star&&!all.length;\n exportGeom(B,base,bSlot,parts,s,names,match,{clean,star,roots:[d0,d1,de].join(\"\"),conj:conj||\"-\",code,ranks:ans.join(\"\")});");
replace("if(z.clean)exportGeom(B,base,bSlot,parts,s,names,E,'C');",
"exportGeom(B,base,bSlot,parts,s,names,E,{clean:z.clean,star:z.star,roots:z.root,conj:z.eqs,code:z.code,ranks:z.ranks});");
replace("if(o0)o0.mult++;else D.set(f.key,{rec:a,norm:f.norm,mult:1});",
"if(o0){ck(JSON.stringify(o0.rec.tag)===JSON.stringify(a.tag),\"same intrinsic number and star marks under retained disk names/orientations only\");o0.mult++;}\n   else D.set(f.key,{rec:a,norm:f.norm,mult:1});");
replace('ck(a.tot===1408&&a.p.length===176&&b.tot===3688&&b.p.length===922,"exact physical two clean old bank records");',
'ck(a.tot===2000&&a.p.length===250&&b.tot===5008&&b.p.length===1252,"all vetted actual old physical cuff records and true simple arcs");');
const body=s.trim()+"\nreturn {N,W,stats};";
function run(){
 const {N,W,stats}=Function(body)(),sizes={};
 const exact=[
 {C2:170,C1:6,S1:6,X2:58,X1:10},
 {S1:28,C2:882,C1:40,X2:226,X1:32,S2:44}
 ];
 const types=[
 {"C:111:-:012:111":176,"X:113:-:002:221":30,"X:111:12:012:211":5,"X:111:02:012:121":5,"X:112:-:002:221":28,"S:111:01:012:111":6},
 {"C:111:-:012:111":922,"X:113:-:002:221":88,"X:123:-:012:211":6,"S:121:-:012:111":22,"X:111:12:012:211":16,"S:211:-:012:111":22,"X:111:02:012:121":16,"X:213:-:012:121":6,"X:112:-:002:221":86,"X:114:-:002:221":28,"S:111:01:012:111":28,"X:122:-:012:211":6,"X:212:-:012:121":6}
 ];
 const same=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.entries(b).every(([k,x])=>a[k]===x);
 for(const t of ["012","021"]){
  sizes[t]=[N[t],W[t]].map((z,i)=>{
   const rank={},T={};
   for(const {rec:r} of z.p){
    const basis=Q=>{const v=[0,0];for(const x of Q)v[r.names[x>>1]-1]+=(x&1?-1:1)*r.signs[x>>1];return v;};
    const [e,c,d]=r.cusp.map(basis),L=c[0]*d[1]-c[1]*d[0]?2:c.some(Boolean)||d.some(Boolean)?1:0;
    if(e.some((x,j)=>x+c[j]+d[j]))throw Error("actual three coherent cuff homology directions");
    const {clean,star,roots,conj,code,ranks}=r.tag,k=clean?"C":star?"S":"X",
          m=k+L,n=[k,roots,conj,code,ranks].join(":");
    rank[m]=(rank[m]??0)+1;T[n]=(T[n]??0)+1;
   }
   if(!same(rank,exact[i])||!same(T,types[i]))throw Error("actual old marked rank/star/type data");
   return {rank,types:T};
  });
 }
 return {N,W,stats,sizes};
}
module.exports={body,run};
if(require.main===module){
 const {stats,sizes}=run();
 console.log(JSON.stringify({stats,sizes},null,2));
}
