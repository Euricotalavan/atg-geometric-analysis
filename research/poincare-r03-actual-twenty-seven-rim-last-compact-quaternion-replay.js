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
 const V="XXYxxyXYYXyyxYYXyyxYYXyyxY",U=["YXXyyxx","XXYxxyXXYxx"];
 const e=rd(V),u=U.map(w=>({w,coeff:rd(w),trace:tr(rd(w))})),a=tr(rd("xx"));
 if(!eq(e,[one,z(),z(),z()])||u.some(t=>!eq(t.trace,z()))||!eq(a,z(-1)))throw Error("marked quaternion word check");
 return {v:{w:V,coeff:e},u,xSquaredTrace:a};
}
module.exports={run};
