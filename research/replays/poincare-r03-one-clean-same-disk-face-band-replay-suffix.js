
function exactFaceBand(C,side,sig){
 const {E,R}=C,D=C[side===0?"A":"B"],Q=C[side===0?"B":"A"],
       names=[...C.A.flat()].sort(),F=[],face=new Array(E.length),
       mk=d=>d>>1&1,sign=i=>R[4*i]===4*i+2?1:-1;
 ck(E.length===4*(16+sig)&&C.faces===12+sig,"actual filled genus-three ribbon before cutting into spots");
 for(let d=0;d<E.length;d++)if(face[d]==null){
   let x=d;const L=[];
   do{ck(face[x]==null,"genuine original disk face contour");face[x]=F.length;L.push(x);x=R[E[x]];}while(x!==d);
   F.push(L);
 }
 ck(F.length===C.faces,"disk face contours on actual old level");
 const H=new Map(D.flatMap((w,i)=>w.map(x=>[x,i]))),K=new Map(Q.flatMap((w,i)=>w.map(x=>[x,i])));
 const op=d=>K.get(names[d>>2]),me=d=>H.get(names[d>>2]),selected=[];
 for(let d=0;d<E.length;d++){
   ck(R[d]!=null&&E[E[d]]===d&&mk(d)===mk(E[d])&&(d&1)!==(E[d]&1),"true matched actual oriented edges");
   if(mk(d)===side)selected.push(d);
 }
 const spots=[],seen=new Set;
 for(const h of selected)if(!seen.has(h)){
   const Z=[];let s=h;
   do{ck(!seen.has(s)&&mk(s)===side&&me(s)===me(h)&&(s&1)===(h&1),"whole physical scar copy stays on its own oriented old side");
      seen.add(s);Z.push(s);s=E[s]^1;
   }while(s!==h);
   ck(Z.length===D[me(h)].length,"one complete physical scar cycle through all original contact points");
   spots.push(Z);
 }
 ck(spots.length===6&&seen.size===selected.length,"exact six actual cut disk scars");
 const spotW=new Map;
 for(const h of selected){
   const w=[],wd=h&1?-1:1;let s=h;
   do{const d=E[s];w.push((side===0?-1:1)*wd*sign(d>>2)*(1+op(d)));s=d^1;}while(s!==h);
   const k=me(h),ex=[1,2,3].map(u=>w.reduce((s,x)=>s+(x===u)-(x===-u),0));
   ck(ex.every((x,j)=>x===wd*(side===0?-C.M[k][j]:C.M[j][k])),"genuine oriented scar word signed exponents");
   spotW.set(h,w);
 }
 let tested=0;
 for(const [i,h] of selected.entries())for(const k of selected.slice(i+1)){
   if(me(h)===me(k)||face[h]!==face[k])continue;
   tested++;
   const U=spotW.get(h),V=spotW.get(k),W=U.concat(V),wit=witness(W);
   if(wit)return {yes:true,side,tested,h,k,labels:[me(h),me(k)],face:face[h],U,V,W,wit};
 }
 return {yes:false,side,tested};
}
function exactBandCensus(previous){
 const ans={},rest={};
 const expected=[
  [[1,373,1],[1,523,0],[5,373,0],[5,523,1]],[[1,105,0],[1,545,1],[5,105,1],[5,545,0]],
  [[1,373,0],[1,523,1],[5,373,1],[5,523,0]],[[1,105,1],[1,545,0],[5,105,0],[5,545,1]]
 ];
 let n=0;for(const [tag,T] of Object.entries(previous.retained)){
   const D=new Map,values=previous.exactRibbons[tag].values;
   for(const [ai,bi,pi,nn,sig] of T){
     const j=[ai,bi,pi,...nn,sig].join(),r=values.find(u=>[u.ai,u.bi,u.pi,...u.nn,u.sig].join()===j);
     ck(r&&!r.good,"recover the exact current residual labelled full ribbon");
     const [e,c,d]=nn,k=[ai,bi,pi,e,c+d].join();if(!D.has(k))D.set(k,[]);D.get(k).push(r);
   }
   const z={keys:D.size,settings:T.length,good:0,both:0,certifiedSettings:0,tested:0,example:null};const left=[];
   for(const S of D.values()){
     S.sort((a,b)=>a.sig-b.sig);const t=S[0],i=[t.ai,t.bi,t.pi,t.nn,t.sig],
       a=exactFaceBand(t.C,0,t.sig),b=exactFaceBand(t.C,1,t.sig);
     z.tested+=a.tested+b.tested;
     if(a.yes||b.yes){
        z.good++;z.certifiedSettings+=S.length;z.both+=Number(a.yes&&b.yes);z.example??={phase:i,a,b};
     }else{
       ck(S.length===1&&t.sig===13,"all remaining actual coannular keys are single contact-thirteen settings");
       left.push(i);
     }
   }
   ck(z.keys===80&&z.settings===100&&z.good===76&&z.both===76&&z.certifiedSettings===96&&left.length===4,"exact positive actual same-face band certificate tally");
   const dir=n<2?-1:1;
   ck(JSON.stringify(left)===JSON.stringify(expected[n].map(([a,b,c])=>[a,b,c,[0,dir,dir],13])),"all four remaining genuine marked labels");
   ans[tag]=z;rest[tag]=left;n++;
 }
 return {ans,rest};
}
return exactBandCensus(bandPrevious);
