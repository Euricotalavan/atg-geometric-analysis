
function targetChronology(N,W,source){
 const rr={},all={};const bump=(h,k,n=1)=>h[k]=(h[k]??0)+n;
 for(const [tag,run] of Object.entries(source)){
   const [m,n]=tag.split(":"),A=N[m].p,B=W[n].p,
   z={initial:0,positive:0,both:0,remain:0,counts:{},depth:{},nb:null,positiveExample:null,passFaces:0,sym:{},selected0:0,selected1:0};
   const residual=[],values=[];
   for(const [ai,bi,pi,nn,sig] of run.failSettings){
     const a=A[ai].rec,b=B[bi].rec,p=isos(a,b)[pi],q=control(a,b,p),w=control(a,b,p,true),o=polygon(a,q),t=polygon(a,w),
       h=translate(q,w,o,t),C=chronology(a,b,p,q,o,nn),D=chronology(a,b,p,w,t,nn.map((v,j)=>v-h[j])),
       same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
     ck(same(C,D)&&o.evaluate(nn).contacts===sig&&C.R.length===4*(16+sig),"same actual full paired old ribbon in both independent physical phase gauges");
     const names=[...C.A.flat()].sort(),bid=new Map(C.B.flatMap((r,i)=>r.map(x=>[x,i])));
     const ix=new Map(names.map((v,j)=>[v,j]));
     ck(names.length===bid.size&&new Set(names).size===names.length,"same actual A and B contact identifiers");
     const AW=C.A.map((r,i)=>r.map(x=>{
       const j=ix.get(x),t=4*j;
       ck(C.R[t]===t+2||C.R[t]===t+3,"physical signed four-corner rotation");
       return -(C.R[t]===t+2?1:-1)*(1+bid.get(x));
     }));
     for(const [i,w] of AW.entries()){
       const ex=[1,2,3].map(k=>w.reduce((t,e)=>t+(e===k)-(e===-k),0));ck(ex.every((x,j)=>x===-C.M[i][j]),"actual signed whole A words in opposite cut-disk basis");
     }
     const old=realBwords(o,nn,q,b,p);ck(old.every(v=>!witness(v)),"precise prior no-positive retained B setting");
     const cert=AW.map(witness),good=cert.slice(1).filter(Boolean);z.initial++;z.selected0+=Number(Boolean(cert[0]));
     z.passFaces+=Number(C.faces===12+sig);
     for(const [i,v] of C.sym.entries())bump(z.sym,i+":"+v[1]);
     bump(z.counts,sig+":"+good.length);
     if(good.length){z.positive++;z.both+=Number(good.length===2);bump(z.depth,Math.min(...good.map(t=>t.h.length)));z.positiveExample??={ai,bi,pi,nn,sig,AW,cert};}
     else{z.remain++;residual.push([ai,bi,pi,nn,sig]);z.nb??={ai,bi,pi,nn,sig,AW};}
     values.push({ai,bi,pi,nn,sig,C,AW,old,cert,good:good.length});
   }
   ck(z.initial===152&&z.initial===z.positive+z.remain&&z.selected0===0,"exact 152 prior unknown true settings, selected A remains no-positive");
   rr[tag]=z;all[tag]={residual,values};
 }
 return {rr,all};
}

const run=targetChronology(N,W,out5), verify={}, retained={};
const auxBump=(o,k,n=1)=>o[k]=(o[k]??0)+n;
const auxSame=(A,B)=>Object.keys(A).length===Object.keys(B).length&&Object.keys(A).every(k=>A[k]===B[k]);
for(const [tag,t] of Object.entries(run.rr)){
 ck(t.initial===152&&t.positive===32&&t.both===8&&t.remain===120&&t.passFaces===152,"exact actual A-certificate and face count");
 ck(auxSame(t.counts,{"10:0":4,"11:0":36,"11:1":8,"12:0":16,"13:0":64,"13:1":16,"13:2":8})&&auxSame(t.depth,{3:16,4:2,5:10,6:4}),"exact genuine contact and A-witness depth histograms");
 const G=new Map,rr={keys:0,passKeys:0,added:0,mixedKeys:0,still:0,stillKeys:0,still13:0,min:0,min13:0,stillHist:{},orbits:{},example:null};
 for(const x of run.all[tag].values){const [e,c,d]=x.nn,k=[x.ai,x.bi,x.pi,e,c+d].join();if(!G.has(k))G.set(k,[]);G.get(k).push(x);}
 retained[tag]=[];
 for(const [k,S] of G){
   const P=S.filter(t=>t.good),L=S.map(t=>t.sig).sort((a,b)=>a-b);
   if(P.length){
     rr.passKeys++;rr.added+=S.length-P.length;rr.mixedKeys+=Number(S.length>P.length);
     if(tag==="012:012"&&k==="1,444,1,0,-1")rr.example={phase:S.map(x=>[x.nn,x.sig,x.good]),certificate:P[0].cert};
     continue;
   }
   rr.still+=S.length;rr.stillKeys++;rr.still13+=L.filter(x=>x===13).length;
   rr.min+=L.filter(x=>x===L[0]).length;if(L[0]===13)rr.min13+=L.length;
   S.forEach(x=>{auxBump(rr.stillHist,x.sig);retained[tag].push([x.ai,x.bi,x.pi,x.nn,x.sig]);});
   auxBump(rr.orbits,L.join());
 }
 rr.keys=G.size;
 ck(rr.keys===112&&rr.passKeys===32&&rr.added===20&&rr.mixedKeys===16&&rr.still===100&&rr.stillKeys===80&&rr.still13===60&&rr.min===80&&rr.min13===52,"real coannular propagation and retained conditional minima");
 ck(auxSame(rr.stillHist,{11:24,12:16,13:60})&&auxSame(rr.orbits,{"11":4,"12":4,"13":52,"11,12":12,"11,13":8}),"exact surviving genuine phase and contact orbit histogram");
 if(tag==="012:012")ck(rr.example&&rr.example.phase.map(x=>x[1]).join()==="13,10,13"&&rr.example.certificate[2].h.join()==="22,7,37,1,1","actual positive nonminimal representative transfers to low relative contact");
 verify[tag]={directA:t,propagated:rr};
}
return {verify,retained};
