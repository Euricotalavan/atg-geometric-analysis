"use strict";
function cubicCase(){
"use strict";
// The order of the six basis monomials is 1,b,b^2,c,bc,b^2c.
// Relations are b^3=b^2+2b-1 and c^2=bc-b^2+2.
const z=(...a)=>Array.from({length:6},(_,i)=>a[i]??0);
const add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x),sm=(n,a)=>a.map(x=>n*x);
const one=z(1),b=z(0,1),c=z(0,0,0,1);
function mul(a,b){
 const T=Array.from({length:3},()=>Array(7).fill(0));
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)T[(i/3|0)+(j/3|0)][i%3+j%3]+=a[i]*b[j];
 for(let i=0;i<5;i++){const x=T[2][i];T[1][i+1]+=x;T[0][i+2]-=x;T[0][i]+=2*x;}
 for(let j=0;j<2;j++)for(let i=6;i>=3;i--){const x=T[j][i];T[j][i-1]+=x;T[j][i-2]+=2*x;T[j][i-3]-=x;}
 return [...T[0].slice(0,3),...T[1].slice(0,3)];
}
const sum=A=>A.reduce(add,z());
// Coefficients below are in the basis 1,X,Y,XY and tr X=1, tr Y=b, tr XY=c.
function rx([d,e,f,g]){
 return [sum([neg(e),mul(add(c,neg(b)),f),neg(mul(b,g))]),sum([d,e,mul(b,f),mul(c,g)]),add(f,g),neg(f)];
}
function ry([d,e,f,g]){
 return [neg(f),neg(g),add(d,mul(b,f)),add(e,mul(b,g))];
}
function rd(w){
 let a=[one,z(),z(),z()];
 for(const k of w){
  if(k==="x")a=rx(a);
  if(k==="y")a=ry(a);
  if(k==="X"){const r=rx(a);a=a.map((u,i)=>add(u,neg(r[i])));}
  if(k==="Y"){const r=ry(a);a=a.map((u,i)=>add(mul(b,u),neg(r[i])));}
 }
 return a;
}
function tr([a,d,e,f]){return sum([sm(2,a),d,mul(b,e),mul(c,f)]);}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 const V="XXYxxyXXYxyyXYYxyyXYYxyyXYYxyy",U=["XYYXyxxYXXyxx","XXYxxyy"];
 const e=rd(V),u=U.map(w=>({w,coeff:rd(w),trace:tr(rd(w))})),a=tr(rd("xx"));
 if(!eq(e,[z(-1),z(),z(),z()])||u.some(t=>!eq(t.trace,z()))||!eq(a,z(-1)))throw Error("marked quaternion word check");
 return {v:{w:V,coeff:e},u,xSquaredTrace:a};
}
return run();

}
function quinticCase(){
"use strict";
// Integral polynomials, small monomials low to high in b, then c.
// Clear the denominator in c=N(b)/M, then use exact polynomial pseudo-remainders.
const rows=[{v:"XXyXYYxxyyXYXYYxyyXyXYXYYxxyyXY",U:["yxYYXXyyxyxYY","yxYYXXyyxyxYxx"],sign:-1,P:[1n,0n,2n,-1n,-2n,1n],N:[1n],M:1n,interval:[13581n,13582n]}];
function trim(p){while(p.length&&!p.at(-1))p.pop();return p;}
const pAdd=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)));
const pScale=(a,n)=>trim(a.map(c=>c*n));
function pMul(a,b){const P=Array(a.length+b.length).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)P[i+j]+=a[i]*b[j];return trim(P);}
function pseudo(P,Q){
 P=P.slice();
 while(P.length>=Q.length){
  const c=P.at(-1),d=Q.at(-1),k=P.length-Q.length;
  P=trim(P.map((t,i)=>d*t-c*(Q[i-k]??0n)));
 }
 return P;
}
function mon(i,j,d=1n){return Array.from({length:j+1},(_,k)=>j===k?Array(i).fill(0n).concat(d):[]);}
const one=mon(0,0),b=mon(1,0),c=mon(0,1),zero=[];
function add(a,b){const t=Array.from({length:Math.max(a.length,b.length)},(_,i)=>pAdd(a[i]??[],b[i]??[]));while(t.length&&!t.at(-1).length)t.pop();return t;}
function scale(a,n){if(!n)return [];return a.map(r=>pScale(r,n));}
function mul(a,b){const R=Array.from({length:a.length+b.length},()=>[]);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)R[i+j]=pAdd(R[i+j],pMul(a[i],b[j]));while(R.length&&!R.at(-1).length)R.pop();return R;}
const sum=A=>A.reduce(add,zero),neg=a=>scale(a,-1n);
function rx([d,e,f,g]){return [sum([neg(e),mul(add(c,neg(b)),f),neg(mul(b,g))]),sum([d,e,mul(b,f),mul(c,g)]),add(f,g),neg(f)];}
function ry([d,e,f,g]){return [neg(f),neg(g),add(d,mul(b,f)),add(e,mul(b,g))];}
function read(w){let a=[one,zero,zero,zero];for(const k of w){
 if(k==="x")a=rx(a);
 if(k==="y")a=ry(a);
 if(k==="X"){const r=rx(a);a=a.map((v,i)=>add(v,neg(r[i])));}
 if(k==="Y"){const r=ry(a);a=a.map((v,i)=>add(mul(b,v),neg(r[i])));}
 }return a;
}
function trace([a,d,e,f]){return sum([scale(a,2n),d,mul(b,e),mul(c,f)]);}
function substituteClear(R,N,M){
 let r=R.at(-1)??[],d=1n;
 for(let j=R.length-2;j>=0;j--){d*=M;r=pAdd(pMul(r,N),pScale(R[j],d));}
 return r;
}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){const c=a%b;a=b;b=c;}return a;}
function frac(n,d=1n){if(d<=0n)throw Error("nonpositive rational denominator");const g=gcd(n,d);return [n/g,d/g];}
const plus=([a,b],[c,d])=>frac(a*d+b*c,b*d), times=([a,b],[c,d])=>frac(a*c,b*d);
const minus=([a,b])=>[-a,b];
function cmp([a,b],[c,d]){const k=a*d-b*c;return k<0n?-1:k>0n?1:0;}
const iAdd=([a,b],[c,d])=>[plus(a,c),plus(b,d)];
const iNeg=([a,b])=>[minus(b),minus(a)];
const iConst=c=>[c,c];
function iMul([a,b],[c,d]){const t=[times(a,c),times(a,d),times(b,c),times(b,d)].sort(cmp);return [t[0],t.at(-1)];}
function iScale(a,b){return iMul(a,iConst(b));}
function evalI(P,I){let A=iConst(frac(0n));for(let i=P.length-1;i>=0;i--)A=iAdd(iMul(A,I),iConst(frac(P[i])));return A;}
function run(){
 return rows.map(({v,U,sign,P,N,M,interval})=>{
  const a=read(v),u=U.map(t=>trace(read(t)));
  const R=[add(a[0],scale(one,-BigInt(sign))),...a.slice(1),...u,add(trace(read("xx")),one)];
  if(R.some(r=>pseudo(substituteClear(r,N,M),P).length))throw Error("exact polynomial relation failure");
  const I=interval.map(n=>frac(n,10000n)),S=I.map(x=>cmp(evalI(P,iConst(x))[0],frac(0n)));
  if(S[0]*S[1]!==-1)throw Error("no rational sign change");
  const C=iScale(evalI(N,I),frac(1n,M)),H=iScale(I,frac(1n,2n)),D=iAdd(H,iNeg(C));
  const squares=iAdd(iMul(H,H),iScale(iMul(D,D),frac(1n,3n)));
  const real=iAdd(iConst(frac(1n)),iNeg(squares));
  if(cmp(real[0],frac(1n,3n))<=0)throw Error("real quaternion radicand not positive enough");
  return {v,U,sign,degree:P.length-1,bracketSigns:S,unitRadicandAboveOneThird:true};
 });
}
return run();

}
function run(){return {cubic:cubicCase(),quintic:quinticCase()};}
module.exports={run};
