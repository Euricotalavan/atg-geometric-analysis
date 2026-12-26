"use strict";
const P=[2,-1,-2,1,-2,-1,2,1,-2,1];
const Q=[2,-1,2,1,-2,-1,2,-1,-2,1];
const perm=[null,[0,2,1],[1,0,2]],mark=[[1,0],[0,3],[2,4]];
const wa=[null,[0,1],[1,0],[1,0],[0,1]];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const check=(b,m)=>{if(!b)throw Error(m);};
const inv=w=>w.slice().reverse().map(x=>-x);
function lift(w,s){
 const a=[];
 for(let x of w){const g=Math.abs(x),t=perm[g][s],k=x>0?mark[s][g-1]:-mark[t][g-1];if(k)a.push(k);s=t;}
 return [s,a];
}
function wgt(w){const xy=[0,0];for(const x of w){const z=wa[Math.abs(x)];xy[0]+=Math.sign(x)*z[0];xy[1]+=Math.sign(x)*z[1];}return xy;}
const power=(w,n)=>Array.from({length:n},()=>w).flat();
function set(A,k,c){const n=(A.get(k)||0n)+c;if(n)A.set(k,n);else A.delete(k);}
const mon=(u,v)=>u+","+v;
const exp=k=>k.split(",").map(Number);
function prod(A,B){
 const C=new Map();
 for(const [u,a]of A)for(const[v,b]of B){const[u0,u1]=exp(u),[v0,v1]=exp(v);set(C,mon(u0+v0,u1+v1),a*b);}
 return C;
}
function fox(w){
 let t=0,s=0;
 const R=Array.from({length:3},()=>new Map()), col=[null,0,-1,1,2];
 for(const x of w){const [u,v]=wa[Math.abs(x)],j=col[Math.abs(x)];
  if(x<0){t-=u;s-=v;}
  if(j>=0)set(R[j],mon(t,s),x>0?1n:-1n);
  if(x>0){t+=u;s+=v;}
 }
 check(t===0&&s===0,"actual lifted relator has zero abelian weight");
 return R;
}
function det(R){
 const out=new Map();
 for(const [a,b,c,e]of [[0,1,2,1],[1,2,0,1],[2,0,1,1],[0,2,1,-1],[2,1,0,-1],[1,0,2,-1]])
  for(const[k,v]of prod(prod(R[0][a],R[1][b]),R[2][c]))set(out,k,BigInt(e)*v);
 return out;
}
function divideTminus1(F){
 const ks=[...F.keys()].map(exp), ss=[...new Set(ks.map(([,s])=>s))];
 const out=new Map();
 for(const s of ss){
  const ts=ks.filter(([,j])=>s===j).map(([t])=>t);
  let carry=0n;
  for(let t=Math.min(...ts);t<=Math.max(...ts);t++){
   carry-=F.get(mon(t,s))||0n;
   if(carry)set(out,mon(t,s),carry);
  }
  check(carry===0n,"actual minor divisible by t−1");
 }
 return out;
}
function endpoints(F){
 const es=[...F.keys()].map(exp), ts=es.map(([t])=>t);
 const ends=[Math.min(...ts),Math.max(...ts)];
 return ends.map(t=>[t,es.filter(([i])=>i===t).map(([,s])=>[s,Number(F.get(mon(t,s)))]).sort((a,b)=>a[0]-b[0])]);
}
// Full affine two-variable certificate, columns [t degree, s degree, constant, slope].
const affine=[[-3,3,0,1],[-3,5,-1,-1],[-2,-2,-1,-3],[-2,-1,4,12],[-2,0,-8,-21],[-2,1,8,20],[-2,2,-4,-8],[-2,3,0,-2],[-2,4,0,2],[-1,-2,4,10],[-1,-1,-12,-30],[-1,0,16,40],[-1,1,-12,-29],[-1,2,4,10],[-1,3,-1,-1],[0,-4,-1,-1],[0,-3,4,10],[0,-2,-12,-29],[0,-1,16,40],[0,0,-12,-30],[0,1,4,10],[1,-5,0,2],[1,-4,0,-2],[1,-3,-4,-8],[1,-2,8,20],[1,-1,-8,-21],[1,0,4,12],[1,1,-1,-3],[2,-6,-1,-1],[2,-4,0,1]];
function convexHull(P){
 const sorted=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 function half(S){const A=[];for(const b of S){while(A.length>=2&&cross(A.at(-2),A.at(-1),b)<=0)A.pop();A.push(b);}return A.slice(0,-1);}
 return half(sorted).concat(half(sorted.slice().reverse()));
}
function run(){
 const W=[P,Q].map(b=>[0,1,2].map(s=>lift(b,s)));
 for(const b of [P,Q])for(let s=0;s<3;s++){
   check(lift(b,s)[0]===(s+1)%3,"each ten-letter block cycles the sheets");
   const [u,a]=lift(power(b,3),s);
   check(u===s&&eq(wgt(a),[0,0]),"each thirty-letter lifted block has zero bivariate weight");
 }
 const lead=[];
 for(let j=0;j<4;j++){
  const p=60*j+21,q=36*j+13,w=power(P,3*j+1).concat(power(Q,3*j+1));
  const eps=Array.from({length:p-1},(_,i)=>(i%2?1:2)*(Math.floor((i+1)*q/p)%2?-1:1));
  check(eq(eps,w),"actual full Schubert word");
  const r=[1,...w,-2,...inv(w)];
  const M=[0,1,2].map(s=>{const[k,a]=lift(r,s);check(k===s,"actual lifts are closed");return fox(a);});
  const Z=divideTminus1(det(M));
  check(eq(endpoints(Z),[[-3,j===0?[[5,-1]]:[[3,j],[5,-j-1]]],[2,j===0?[[-6,-1]]:[[-6,-j-1],[-4,j]]]]),"exact extreme normalized coefficients");
  const expected=new Map(affine.filter(([, ,a,b])=>a+j*b).map(([t,s,a,b])=>[mon(t,s),BigInt(a+j*b)]));
  check(Z.size===expected.size&&[...Z].every(([k,c])=>expected.get(k)===c),"full exact affine Laurent coefficient row");
  lead.push({j,p,q,terms:Z.size,ends:endpoints(Z)});
 }
 check(affine.every(([, ,a,b])=>b!==0&&a*b>=0),"uniform coefficient size at least j for j positive");
 const hull=convexHull(affine.map(([t,s,a,b])=>[t,s,a+b]));
 check(eq(hull,[[-3,3,1],[-2,-2,-4],[2,-6,-2],[2,-4,1],[1,1,-4],[-3,5,-2]]),"exact unit-vertex register at j=1");
 return {W,lead,affine,hull};
}
module.exports={run};
