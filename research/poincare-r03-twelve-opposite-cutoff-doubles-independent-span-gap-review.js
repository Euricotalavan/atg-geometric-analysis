"use strict";
// Independent V8 oracle: actual span gaps/topological arc matchings, not suppressed ribbon enumeration.

const m=24, st={menu:0,deg:0,pair:0,shape:0,route:0,insideUnit:0,allEven:0,bothNative:0,fail:0},bad=[],details={};
let cache=new Map();
function M(n){if(cache.has(n))return cache.get(n);if(!n)return [[]];
 let all=[];for(let j=1;j<2*n;j+=2)for(const a of M((j-1)/2))for(const b of M(n-(j+1)/2))
 all.push([[0,j],...a.map(([x,y])=>[x+1,y+1]),...b.map(([x,y])=>[x+j+1,y+j+1])]);
 cache.set(n,all);return all;}
function* decorate(s,r,L=[]){
 if(s===0){if(r===0)yield L;return;}
 for(let j=0;j<=r;j++)for(const w of M(j))yield*decorate(s-1,r-j,[...L,w]);
}
function data(S,parts0,parts1){
 let events=[[],[]],A=[],span0={},span1={},n=0;
 for(let cuff=0;cuff<2;cuff++)for(let i=0;i<parts0.length;i++){
  let block=(cuff?parts1:parts0)[i],s=i;
  if(S){s=cuff?(S-i)%S:i;(cuff?span1:span0)[s]=n;events[cuff].push(n++);}
  let r=2*block.length;
  for(let j=0;j<r;j++)events[cuff].push(n+j);
  for(let [a,b] of block)A.push([a+n,b+n]);n+=r;
 }
 if(n!==m||events.some(e=>!e.length))throw Error("endpoints");
 for(let j=0;j<S;j++)A.push([span0[j],span1[j]]);
 const R=Array.from({length:m},()=>[]),cNext=Array(m).fill(-1),org={},arc=[];
 for(let e of events)for(let i=0;i<e.length;i++){
  let v=e[i],q=e[(i+1)%e.length],pr=e[(i+e.length-1)%e.length];
  R[v]=[v+1,0,-pr-1];org[v+1]=v;org[-v-1]=q;cNext[v]=q;
 }
 for(const [i,[a,b]] of A.entries()){
  let k=m+1+i;R[a][1]=k;R[b][1]=-k;org[k]=a;org[-k]=b;arc.push(k);
 }
 const raw=[],seen={};
 for(const vv of R)for(const d of vv)if(!(d in seen)){
  let w=[],a=d;do {seen[a]=raw.length;w.push(a);const p=R[org[-a]],k=p.indexOf(-a);a=p[(k+2)%3];}while(a!==d);
  raw.push(w);
 }
 const out=raw.map(w=>w.every(x=>x<0&&x>=-m)),merge=S?null:events.map(e=>seen[e.at(-1)+1]);
 if(out.filter(Boolean).length!==2)throw Error("true outer contours");
 let V=raw.map((_,i)=>out[i]?-1:merge&&i===merge[1]?merge[0]:i),
     I=V.filter((x,i)=>x===i),
     duel=Object.fromEntries(I.map(i=>[i,[]]));
 for(let a of arc){let u=V[seen[a]],v=V[seen[-a]];if(u<0||v<0)throw Error("arc exterior");if(u===v)return;
   duel[u].push(v);duel[v].push(u);}
 let c0={[I[0]]:0},Q=[I[0]];
 for(let i=0;i<Q.length;i++)for(let a of duel[Q[i]]){
   if(a in c0){if(c0[a]===c0[Q[i]])return;}else{c0[a]=1-c0[Q[i]];Q.push(a);}
 }
 if(Q.length!==I.length)throw Error("disconnected true annulus dual");
 for(let swap=0;swap<2;swap++){
  const odd=I.filter(i=>c0[i]^swap),even=I.filter(i=>!(c0[i]^swap));
  if(odd.length!==6||odd.length+even.length!==12)continue;
  if(merge&&!even.includes(merge[0]))continue;
  if(even.some(i=>(!merge||i!==merge[0])&&duel[i].length!==2))continue;
  let d=odd.map(i=>duel[i].length).sort((a,b)=>a-b).join();
  if(d!=="1,1,1,1,4,4"&&d!=="1,1,2,2,3,3"&&d!=="2,2,2,2,2,2")continue;
  const va={};
  for(const i of odd){
   let w=raw[i],j=w.findIndex(a=>a>0&&a<=m);
   if(w.length!==2*duel[i].length||j<0)throw Error("outside face in chart");
   let z=[...w.slice(j),...w.slice(0,j)];
   if(z.some((x,k)=>(x>0&&x<=m)!==(k%2===0)))throw Error("outside alternating");
   va[i]=z.map(x=>org[x]);
  }
  const B=Array(m).fill(-1);
  for(let i=0;i<m;i++)if(!(c0[V[seen[i+1]]]^swap)){let v=cNext[i];if(B[i]!==-1||B[v]!==-1)throw Error("Q2 matching");B[i]=v;B[v]=i;}
  if(B.some(x=>x<0))throw Error("Q2 completeness");
  st.deg++;for(let P of pair(odd,duel))tryP(va,B,duel,P,Array(m).fill(-1),0,S,events,A);
 }
}
function pair(a,d){if(!a.length)return [[]];let i=a[0],z=[];for(let j of a.slice(1))if(d[i].length===d[j].length)for(let r of pair(a.filter(x=>x!==i&&x!==j),d))z.push([[i,j],...r]);return z;}
function tryP(va,B,duel,Q,p,k,S,events,A){
 if(k<Q.length){const [a,b]=Q[k],L=va[a],R=va[b],n=L.length;
  for(let o=0;o<n;o+=2){for(let i=0;i<n;i++){let j=(o-i+n)%n;p[L[i]]=R[j];p[R[j]]=L[i];}
   tryP(va,B,duel,Q,p,k+1,S,events,A);
  }return;
 }
 st.pair++;
 let D=p.map((v,i)=>p[B[v]]),C=[],seen=Array(m).fill(-1);
 for(let i=0;i<m;i++)if(seen[i]<0){const d=[],t=[i];seen[i]=C.length;
  for(let a=0;a<t.length;a++){let v=t[a];d.push(v);for(let u of [B[v],D[v]])if(seen[u]<0){seen[u]=C.length;t.push(u);}}C.push(d);
 }
 const shape=C.map(x=>x.length).sort((a,b)=>a-b).join();if(shape!=="4,4,4,4,4,4"&&shape!=="2,2,4,4,6,6")return;
 let O=C.map(c=>seen[p[c[0]]]);if(O.some((j,i)=>i===j||O[j]!==i||C[j].length!==C[i].length))return;
 st.shape++;
 let F=C.map((_,i)=>Math.min(i,O[i]));
 for(let [i,j] of Q)if(duel[i].length>=2){st.route++;let T={};
   for(let v of va[i]){let g=F[seen[v]];T[g]=(T[g]??0)+1;}
   
  if(Object.values(T).includes(1)){st.insideUnit++;continue;}
  if(Object.values(T).every(v=>v%2===0)){st.allEven++;continue;}
  const N=Q.filter(x=>!x.includes(i)).map(([a])=>{let H={};for(let v of va[a]){let g=F[seen[v]];H[g]=(H[g]??0)+1;}return Object.entries(H).map(([g,n])=>[Number(g),C[g].length,n]);});
  const mo=Array.from(new Set(F)).filter(g=>C[g].length===(shape==="4,4,4,4,4,4"?4:2));
  if(mo.every(g=>N.every(q=>q.some(([h,l,n])=>h!==g&&n===1)))){st.bothNative++;continue;}
  st.fail++;bad.push({S,events,A,va,D0:i,Q,p:[...p],T,C,N,mo});
 }
}
for(let s=2;s<=12;s+=2){
 let q={...st};
 if(s===0)for(let r=1;r<10;r++)for(const A of M(r))for(const B of M(10-r)){st.menu++;data(0,[A],[B]);}
 else for(let r=0;r<=12-s;r++)
  for(const A of decorate(s,r))
   for(const B of decorate(s,12-s-r)){st.menu++;data(s,A,B);}
 details[s]=Object.fromEntries(Object.keys(st).map(k=>[k,st[k]-q[k]]));
}
if(Object.values(st).join()!=="646646,212,1680,344,672,608,48,16,0")throw Error("changed oracle");
console.log(JSON.stringify({st,details,bad}));
