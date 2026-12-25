"use strict";
const cells=[[1,1],[1,2],[2,1],[2,2]],ids=[0,1,2],even=[-4,-2,0,2,4],odd=[-3,-1,1,3],sg=[-1,1];
const key=a=>a.join(","),abs=Math.abs,fail=t=>{if(!t)throw Error("actual nine/ten signed-target invariant");};
const signIndex=new Map,legal=new Set,table={};
function det(A){
 if(!A.length)return 1;
 if(A.length===1)return A[0][0];
 return A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
}
for(const k of [3,1]){
 const P=k===3?[1,3]:[1],bins=[0,0,0,0];
 for(const c of P)for(const g of P)for(const h of P)
 for(const [i,e] of odd.entries())for(const a of even)for(const b of even)for(const d of even){
   if(abs(det([[a,b,c],[d,e,1],[g,h,k]]))!==1)continue;
   const t=key([c,k,abs(d),abs(e)]),arr=signIndex.get(t)??[];
   arr.push({a,b,c,d,e,g,h,k});signIndex.set(t,arr);legal.add(key([a,b,c,d,e,g,h,k]));bins[i]++;
 }
 table[k]=bins;
}
fail(legal.size===234&&key(table[3])==="26,45,60,35"&&key(table[1])==="12,18,20,18");
function high(b){
 const counts=[1,2].map(i=>b.names.filter(j=>j===i).length);
 fail(counts.slice().sort().join()==="3,4");
 return 1+counts.indexOf(4);
}
function roles(q,bh){
 fail((bh===1||bh===2)&&q.M[0][0]===1&&[1,2].every(i=>[1,3].includes(abs(q.M[i][0])))
      &&even.includes(q.M[0][bh])&&odd.includes(q.M[0][3-bh]));
}
function signed(q,n){return cells.map(([i,j])=>q.M[i][j]+q.cc.reduce((s,[u,v],k)=>s+n[k]*u[i]*v[j],0));}
function invTargets(q,bh){
 roles(q,bh);
 const M=q.M,bl=3-bh,out=new Map;
 for(const ah of [1,2]){
   const al=3-ah,c=abs(M[ah][0]),k=abs(M[al][0]);
   const rh=Math.sign(M[ah][0]),rl=Math.sign(M[al][0]);
   for(const t of signIndex.get(key([c,k,abs(M[0][bh]),abs(M[0][bl])]))??[])
    for(const ch of sg)for(const cl of sg){
      if(ch*t.d!==M[0][bh]||cl*t.e!==M[0][bl])continue;
      const W=Array.from({length:3},()=>[0,0,0]);
      W[ah][bh]=rh*ch*t.a;W[ah][bl]=rh*cl*t.b;W[al][bh]=rl*ch*t.g;W[al][bl]=rl*cl*t.h;
      const v=cells.map(([i,j])=>W[i][j]),s=key(v),prev=out.get(s)??{v,ah:[]};
      if(!prev.ah.includes(ah))prev.ah.push(ah);
      out.set(s,prev);
    }
 }
 return out;
}
function directRoles(q,bh,v){
 roles(q,bh);
 const M=q.M,bl=3-bh,m=(i,j)=>v[2*(i-1)+j-1],pass=[];
 for(const ah of [1,2]){
   const al=3-ah;
   const gh=m(al,bh),hh=m(al,bl);
   if(![1,3].includes(abs(gh))||![1,3].includes(abs(hh)))continue;
   const c=abs(M[ah][0]),k=abs(M[al][0]),rh=Math.sign(M[ah][0]),rl=Math.sign(M[al][0]),
     ch=rl*Math.sign(gh),cl=rl*Math.sign(hh);
   const z=[rh*ch*m(ah,bh),rh*cl*m(ah,bl),c,ch*M[0][bh],cl*M[0][bl],abs(gh),abs(hh),k];
   if(legal.has(key(z)))pass.push(ah);
 }
 return pass;
}
function choose(a,n){
 if(!n)return [[]];
 return a.flatMap((x,i)=>choose(a.slice(i+1),n-1).map(u=>[x,...u]));
}
const levels=ids.slice().reverse();levels.unshift(3);
const minors=levels.flatMap(n=>choose([0,1,2,3],n).flatMap(R=>choose(ids,n).map(C=>({R,C,F:ids.filter(i=>!C.includes(i))}))));
function pivot(L){
 for(const {R,C,F} of minors){
   const P=R.map(i=>C.map(j=>L[i][j])),d=det(P);
   if(d)return {R,C,F,P,d};
 }
 throw Error("empty minor missing");
}
function fitsRole(v,Z,ah){
 return cells.every(([i,j],s)=>{const C=i===ah?4:3;return abs(v[s])<=C&&abs(v[s])%2===C%2&&Z[i][j]<=C;});
}
function solve(q,bh,Z,box,budget=14){
 const L=cells.map(([i,j])=>q.cc.map(([u,v])=>u[i]*v[j])),Q=invTargets(q,bh),found=new Map;
 if(!Q.size)return {phases:[],rank:null,targets:0,admitted:0,trials:0};
 const p=pivot(L),base=cells.map(([i,j])=>q.M[i][j]),cost=(i,x)=>box.h[i]*Math.max(0,abs(x)-box.D[i]);
 let admitted=0,trials=0;
 for(const {v:dst,ah} of Q.values()){
   const dR=directRoles(q,bh,dst);
   fail(key(ah.slice().sort())===key(dR));
   const A=dR.filter(j=>fitsRole(dst,Z,j));
   if(!A.length)continue;
   admitted++;
   const D=dst.map((x,i)=>x-base[i]),n=[0,0,0];
   function rec(i,left){
     if(i<p.F.length){
       const j=p.F[i],top=box.D[j]+Math.floor(left/box.h[j]);
       for(let x=-top;x<=top;x++){n[j]=x;rec(i+1,left-cost(j,x));}
       return;
     }
     trials++;
     const b=p.R.map(i=>D[i]-p.F.reduce((s,j)=>s+L[i][j]*n[j],0));
     const S=p.C.map((_,j)=>det(p.P.map((r,i)=>r.map((x,l)=>l===j?b[i]:x))));
     if(S.some(x=>x%p.d))return;
     p.C.forEach((j,i)=>n[j]=S[i]/p.d);
     if(!L.every((r,i)=>r.reduce((s,x,j)=>s+x*n[j],0)===D[i])||ids.reduce((s,i)=>s+cost(i,n[i]),0)>budget)return;
     fail(key(signed(q,n))===key(dst));
     const M=q.M.map(r=>r.slice());cells.forEach(([i,j],k)=>M[i][j]=dst[k]);fail(abs(det(M))===1);
     found.set(key(n),{n:n.slice(),ah:A.slice()});
   }
   rec(0,budget);
 }
 return {phases:[...found.values()],rank:p.C.length,targets:Q.size,admitted,trials};
}
module.exports={solve,high,directRoles,signed,fitsRole,table};
