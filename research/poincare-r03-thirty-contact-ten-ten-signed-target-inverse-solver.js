"use strict";
// This module only solves actual affine signed targets; it does not construct any ribbon.
const T={
  "1":[[-2,-4,0],[-4,-2,-2],[2,-2,2],[-2,0,-4],[0,0,0],[2,0,4],[2,2,-2],[0,2,2],[2,4,0],[-4,4,4]],
 "-1":[[2,-4,-4],[-4,-4,4],[0,-2,-2],[0,0,0],[2,2,2],[-4,4,-4]]
};
const cells=[[1,1],[1,2],[2,1],[2,2]], ids=[0,1,2];
const key=z=>z.join(","), abs=Math.abs;
const roster=new Set(Object.entries(T).flatMap(([e,a])=>a.map(x=>key([+e,...x]))));
function guard(x){if(!x)throw Error("actual signed target inverse solver invariant");}
function det(M){
 if(!M.length)return 1;
 if(M.length===1)return M[0][0];
 if(M.length===2)return M[0][0]*M[1][1]-M[0][1]*M[1][0];
 return M[0].reduce((z,a,j)=>z+(j===1?-1:1)*a*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
}
function comb(a,n){if(!n)return [[]];return a.flatMap((x,i)=>comb(a.slice(i+1),n-1).map(v=>[x,...v]));}
function high(z){
 const v=[1,2].map(i=>z.names.filter(k=>k===i).length);
 guard(v.slice().sort().join()==="3,4");return 1+v.indexOf(4);
}
function coherent(z){
 const low=3-high(z);
 return abs(z.names.reduce((t,x,i)=>t+(x===low?z.signs[i]:0),0))===3;
}
function mark(q){
 const [ah,bh]=q.four,al=3-ah,bl=3-bh,M=q.M;
 guard(M[0][0]===1&&abs(M[al][0])===3&&abs(M[0][bl])===3);
 return {ah,bh,al,bl,sgnA:Math.sign(M[al][0]),sgnB:Math.sign(M[0][bl])};
}
function targets(q){
 const {ah,bh,al,bl,sgnA,sgnB}=mark(q),out=new Map;
 for(const [ee,L] of Object.entries(T))for(const [a,b,d] of L)for(const rh of [-1,1])for(const ch of [-1,1]){
   if(rh*q.M[ah][0]!==b||ch*q.M[0][bh]!==d)continue;
   const Q=Array.from({length:3},()=>[0,0,0]);
   Q[ah][bh]=rh*ch*a;Q[ah][bl]=rh*sgnB;Q[al][bh]=sgnA*ch;Q[al][bl]=sgnA*sgnB*3*(+ee);
   const v=cells.map(([i,j])=>Q[i][j]);out.set(key(v),v);
 }
 return [...out.values()];
}
// Independent direct control: normalize the five actual tree entries, not target matrices.
function readDirect(q,val){
 const {ah,bh,al,bl,sgnA,sgnB}=mark(q),m=(i,j)=>val[2*(i-1)+(j-1)];
 const c=m(ah,bl),g=m(al,bh),k=m(al,bl);
 if(abs(c)!==1||abs(g)!==1||abs(k)!==3)return false;
 const rh=Math.sign(c)*sgnB,ch=Math.sign(g)*sgnA;
 return roster.has(key([Math.sign(k)*sgnA*sgnB,rh*ch*m(ah,bh),rh*q.M[ah][0],ch*q.M[0][bh]]));
}
function signed(q,n){return cells.map(([i,j])=>q.M[i][j]+q.cc.reduce((s,[u,v],k)=>s+n[k]*u[i]*v[j],0));}
function subPivot(L){
 for(let r=3;r>=0;r--)for(const R of comb([0,1,2,3],r))for(const C of comb(ids,r)){
   const P=R.map(i=>C.map(j=>L[i][j])),d=det(P);
   if(d)return {R,C,P,d,F:ids.filter(j=>!C.includes(j))};
 }
 throw Error("empty minor should always exist");
}
const times=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)));
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const adj=([[a,b],[c,d]])=>[[d,-b],[-c,a]];
function solve(q,Z,box,budget=13){
 const {ah,bh}=mark(q);
 const L=cells.map(([i,j])=>q.cc.map(([u,v])=>u[i]*v[j]));
 const base=cells.map(([i,j])=>q.M[i][j]);
 const rows=targets(q), p=subPivot(L);
 const U=[1,2].map(i=>[q.cc[1][0][i],q.cc[2][0][i]]),V=[1,2].map(i=>[q.cc[1][1][i],q.cc[2][1][i]]);
 const uv=det(U)*det(V);
 guard(!uv||p.C.length===3);
 for(const i of [1,2])for(const j of [0,1])guard(q.cc.reduce((s,t)=>s+t[j][i],0)===0);
 const cap=cells.map(([i,j])=>i===ah&&j===bh?4:3);
 const bound=cells.map(([i,j])=>Z[i][j]);
 const cost=(i,x)=>Math.max(0,abs(x)-box.D[i])*box.h[i];
 const found=new Map;
 let trials=0,admitted=0;
 for(const dst of rows){
   if(dst.some((v,i)=>abs(v)>cap[i]||abs(v)%2!==cap[i]%2||bound[i]>cap[i]))continue;
   admitted++;
   const D=dst.map((x,i)=>x-base[i]);
   let rankAnswer=null;
   if(uv){
      const Y=times(times(adj(U),[D.slice(0,2),D.slice(2,4)]),tr(adj(V))).flat();
      if(Y.every(x=>x%uv===0)&&Y[1]===Y[2])rankAnswer=[Y[1]/uv,(Y[0]-Y[1])/uv,(Y[3]-Y[1])/uv];
   }
   const nn=[0,0,0];
   function recurse(k,left){
     if(k<p.F.length){
       const j=p.F[k],lim=box.D[j]+Math.floor(left/box.h[j]);
       for(let x=-lim;x<=lim;x++){nn[j]=x;recurse(k+1,left-cost(j,x));}
       return;
     }
     trials++;
     const b=p.R.map(i=>D[i]-p.F.reduce((s,j)=>s+L[i][j]*nn[j],0));
     const raw=p.C.map((_,j)=>det(p.P.map((r,i)=>r.map((x,l)=>l===j?b[i]:x))));
     const pivotValid=raw.every(x=>x%p.d===0);
     if(pivotValid)p.C.forEach((j,k)=>nn[j]=raw[k]/p.d);
     const linear=pivotValid&&L.every((v,i)=>v.reduce((s,x,j)=>s+x*nn[j],0)===D[i]);
     if(uv)guard(linear===(rankAnswer!==null)&&(!linear||key(nn)===key(rankAnswer)));
     if(!linear||ids.reduce((s,i)=>s+cost(i,nn[i]),0)>budget)return;
     guard(readDirect(q,dst)&&key(signed(q,nn))===key(dst));
     const full=q.M.map(row=>row.slice());
     cells.forEach(([i,j],k)=>full[i][j]=dst[k]);
     guard(abs(det(full))===1);
     found.set(key(nn),nn.slice());
   }
   recurse(0,budget);
 }
 return {phases:[...found.values()],rank:p.C.length,targets:rows.length,admitted,trials};
}
module.exports={solve,coherent,high,signed,readDirect,targets};
