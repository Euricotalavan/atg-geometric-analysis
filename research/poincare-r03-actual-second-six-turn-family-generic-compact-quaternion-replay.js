"use strict";
// Each coefficient is [f(b),g(b)] = f(b)+c g(b).
// Polynomials are low-to-high BigInts, with c^2=bc-b^2+2, no relation on b.
const z=(a=[])=>[a.slice(),[]],zero=z(),one=z([1n]),b=z([0n,1n]),c=[[],[1n]];
function trim(a){while(a.length&&!a.at(-1))a.pop();return a;}
function add(a,b){return a.map((r,j)=>trim(Array.from({length:Math.max(r.length,b[j].length)},(_,i)=>(r[i]??0n)+(b[j][i]??0n))));}
const neg=a=>a.map(r=>r.map(x=>-x)),sm=(n,a)=>a.map(r=>r.map(x=>n*x));
function mul(a,b){
 const n=Math.max(...a.map(r=>r.length))+Math.max(...b.map(r=>r.length))+1;
 const T=Array.from({length:3},()=>Array(n).fill(0n));
 for(let k=0;k<2;k++)for(let q=0;q<2;q++)for(let i=0;i<a[k].length;i++)for(let j=0;j<b[q].length;j++)T[k+q][i+j]+=a[k][i]*b[q][j];
 for(let i=0;i<n-2;i++){const x=T[2][i];T[1][i+1]+=x;T[0][i+2]-=x;T[0][i]+=2n*x;}
 return [trim(T[0]),trim(T[1])];
}
const sum=A=>A.reduce(add,zero);
function rx([d,e,f,g]){
 return [sum([neg(e),mul(add(c,neg(b)),f),neg(mul(b,g))]),sum([d,e,mul(b,f),mul(c,g)]),add(f,g),neg(f)];
}
function ry([d,e,f,g]){return [neg(f),neg(g),add(d,mul(b,f)),add(e,mul(b,g))];}
function rd(w){
 let a=[one,zero,zero,zero];
 for(const k of w){
  if(k==="x")a=rx(a);
  if(k==="y")a=ry(a);
  if(k==="X"){const r=rx(a);a=a.map((u,i)=>add(u,neg(r[i])));}
  if(k==="Y"){const r=ry(a);a=a.map((u,i)=>add(mul(b,u),neg(r[i])));}
 }
 return a;
}
function tr([a,d,e,f]){return sum([sm(2n,a),d,mul(b,e),mul(c,f)]);}
const ser=a=>JSON.stringify(a,(_,x)=>typeof x==="bigint"?x.toString():x);
const eq=(a,b)=>ser(a)===ser(b);
const inverse=w=>[...w].reverse().map(c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase()).join("");
function run(){
 const T="XXYxxyXYY",B="XyyxYY",Z=inverse(T)+"Y",usual=["YXXyyxx","XXYxxyXXYxx"];
 const zt=tr(rd(Z)),z2b=rd(Z+Z+B),u=usual.map(w=>({w,read:rd(w),trace:tr(rd(w))}));
 if(!eq(zt,b)||!eq(z2b,[neg(one),zero,zero,zero])||u.some(r=>!eq(r.trace,zero)))throw Error("wrong generic compact evaluation");
 return JSON.parse(ser({T,B,Z,trZ:zt,Z2B:z2b,u}));
}
module.exports={run};
