#!/usr/bin/env node
"use strict";
const labels=[1,-1,2,-2],inv=w=>w.slice().reverse().map(x=>-x);
const ab=w=>w.reduce((a,k)=>(a[Math.abs(k)-1]+=Math.sign(k),a),[0,0]);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const key=w=>w.join(",");
function rotations(w,first=false){
 if(!first)return w.map((_,i)=>w.slice(i).concat(w.slice(0,i)));
 const a=[];
 function rec(p,r){if(!r.length){a.push(p);return;}for(let i=0;i<r.length;i++)rec(p.concat(r[i]),r.slice(0,i).concat(r.slice(i+1)));}
 rec([w[0]],w.slice(1));return a;
}
function linear(n){
 const ans=[];
 function f(w){if(w.length===n){ans.push(w);return;}for(const d of labels)if(w.at(-1)!==-d)f(w.concat(d));}
 f([]);return ans;
}
const shortest=w=>rotations(w).map(key).sort()[0];
function canonical(u,v){
 let best=null;
 for(const p of [[1,2],[2,1]])for(const a of [-1,1])for(const b of [-1,1]){
   const T=w=>w.map(x=>Math.sign(x)*(Math.abs(x)===1?a*p[0]:b*p[1]));
   for(const ws of [[u,v],[inv(u),inv(v)]]){
     const pair=ws.map(w=>shortest(T(w))).sort().join("|");
     if(best===null||pair<best)best=pair;
   }
 }
 return best;
}
const upon=s=>s.split("|").map(x=>x.split(",").map(Number));
function fconnect(V,E){
 if(!V.length)return false;
 const S=new Set([V[0]]);
 for(;;){const n=S.size;for(const e of E)if(S.has(e[0])||S.has(e[1]))S.add(e[0]).add(e[1]);if(n===S.size)return n===V.length;}
}
function fold(v,edges){
 const p=Array.from({length:v},(_,i)=>i);
 function root(i){while(i!==p[i])i=p[i];return i;}
 for(;;){
  let hit=false;const go=new Map;
  for(const [a,b,d] of edges)for(const [u,w,k] of [[a,b,d],[b,a,-d]]){
    const A=root(u),W=root(w),K=A+","+k;
    if(!go.has(K)){go.set(K,W);continue;}
    const B=root(go.get(K));if(B!==W){p[W]=B;hit=true;}
  }
  if(!hit)break;
 }
 const nv=new Set(p.map(root)).size,ne=new Set(edges.map(([a,b,k])=>[root(a),root(b),k].join(","))).size;
 return ne-nv+1;
}
function actual(ws){
 const w=ws.flat(),n=w.length,prev=[],next=[];
 let lo=0;
 for(const u of ws){for(let j=0;j<u.length;j++){prev[lo+j]=lo+(j+u.length-1)%u.length;next[lo+j]=lo+(j+1)%u.length;}lo+=u.length;}
 if(!fconnect(labels,w.map((x,j)=>[x,-w[next[j]]])))return {rot:0,con:0,inj:0,D:[]};
 const occ=[1,2].map(v=>w.flatMap((x,j)=>Math.abs(x)===v?[j]:[]));
 const T=j=>w[j]>0?[2*j,2*prev[j]+1]:[2*prev[j]+1,2*j];
 let rot=0,con=0,inj=0;const D=[];
 for(const p of rotations(occ[0],true))for(const q of rotations(occ[1],true)){
  const R=Array(2*n),F=Array(2*n).fill(-1),E=[];
  for(const o of [p,q])for(let i=0;i<o.length;i++){
    R[T(o[i])[0]]=T(o[(i+1)%o.length])[0];R[T(o[i])[1]]=T(o[(i+o.length-1)%o.length])[1];
  }
  let nf=0;
  for(let j=0;j<2*n;j++)if(F[j]<0){for(let a=j;F[a]<0;a=R[a^1])F[a]=nf;nf++;}
  if(nf!==n-2)continue;rot++;
  for(const [i,o] of [p,q].entries())for(let j=0;j<o.length;j++)
    E.push([F[T(o[(j+1)%o.length])[1]^1],F[T(o[j])[0]^1],i+1]);
  if(!fconnect(F.slice(0,nf).map((_,i)=>i),E))continue;con++;
  if(fold(nf,E)!==3)continue;inj++;
  const P=Array(nf);P[0]=[];
  for(let pass=0;pass<nf;pass++)for(const [a,b,k] of E){if(P[a]&&!P[b])P[b]=P[a].concat(k);if(P[b]&&!P[a])P[a]=P[b].concat(-k);}
  if(P.filter(Boolean).length!==nf)throw Error("actual connected spanning paths");
  const spans=[0,ws[0].length].map(j=>P[F[2*j]].concat(inv(P[F[2*j+1]])));
  D.push({p,q,E,spans});
 }
 return {rot,con,inj,D};
}
function run(){
 const out=[];
 for(const n of [6,7,8]){
   const rows={},raw=new Map();
   for(let l=1;l<n;l++)for(const a of linear(l))for(const b of linear(n-l)){
     const w=a.concat(b),x=w.filter(x=>Math.abs(x)===1).length,k=[x,n-x].sort().join(",");
     if(!({6:["3,3"],7:["2,5","3,4"],8:["3,5"]})[n].includes(k))continue;
     const p=ab(a),q=ab(b);
     if(gcd(p[0]-q[0],p[1]-q[1])!==1)continue;
     const K=canonical(a,b);raw.set(K,k);
   }
   for(const [k,t] of raw){
     const V=rows[t]??={counts:[0,0,0,0,0,0,0,0],surv:[]};
     const ws=upon(k),r=actual(ws);V.counts[0]++;
     if(r.rot){V.counts[1]++;V.counts[2]+=r.rot;}
     if(r.con){V.counts[3]++;V.counts[4]+=r.con;}
     if(!r.inj)continue;V.counts[5]++;V.counts[6]+=r.inj;
     const direct=ws.map(w=>[1,2].filter(j=>w.filter(k=>Math.abs(k)===j).length===1));
     if(direct.some(x=>x.length))V.counts[7]++;
     const a=ab(ws[0]),b=ab(ws[1]),charge=Math.abs(a[0]*b[1]-a[1]*b[0]);
     V.surv.push({k,direct,charge,ab:[a,b],...r});
   }
   out.push(rows);
 }
 return out;
}
function check(){
 const out=run(),wants=[
  ["3,3",[31,19,44,18,42,7,14,7],[]],
  ["2,5",[71,33,168,31,160,9,36,9],[]],
  ["3,4",[153,83,218,77,206,31,66,30],[
     ["-1,-1,-1,-2,-2|2,2",4,6]
  ]],
  ["3,5",[326,151,458,143,438,69,150,68],[
     ["-1,-1|-1,-2,-1,-2,1,-2",4,6]
  ]]
 ];
 const report=out.flatMap(row=>Object.entries(row).map(([k,h])=>[k,h.counts,h.surv.filter(r=>r.direct.every(d=>!d.length)).map(r=>[r.k,r.inj,r.charge])]));
 if(JSON.stringify(report)!==JSON.stringify(wants))throw Error("exact marked short two-foot atlas");
 return {report,out};
}
module.exports={check};
if(require.main===module)console.log(JSON.stringify(check().report,null,2));
