"use strict";
const assert=require("node:assert/strict");
const A=[5,3,8,1,7,0,6,4,2],B=[0,4,5,7,1,2,8,3,6],C=[7,6,4,3,2,8,1,0,5],I=[0,1,2,3,4,5,6,7,8],q=14;
const m=(a,b)=>a.map((_,i)=>a[b[i]]),iv=a=>{const v=[];a.forEach((x,i)=>v[x]=i);return v;},eq=(a,b)=>a.every((x,i)=>x===b[i]),word=(...a)=>a.reduce(m,I);
const pow=(a,n)=>{let b=I;for(;n;n>>=1,a=m(a,a))if(n&1)b=m(b,a);return b;};
const parity=a=>a.reduce((s,x,i)=>s+a.slice(i+1).filter(t=>t<x).length,0)%2;
for(const a of [A,B,C]){assert.deepEqual(a.slice().sort(),I);assert(eq(m(a,a),I));assert.equal(parity(a),0);}
const h=pow(word(A,B,C),8*q),hi=iv(h);
assert(eq(A,word(h,A,B,A,hi)));assert(eq(B,word(h,C,hi)));assert(eq(C,word(h,C,A,C,hi)));
function order(g){const Q=[I],S=new Set([I.join("")]);for(let i=0;i<Q.length;i++)for(const f of g){const v=m(Q[i],f),k=v.join("");if(!S.has(k)){S.add(k);Q.push(v);}}return Q.length;}
assert.equal(order([A,B,C]),181440);assert.equal(order([m(A,B),m(B,C)]),181440);
function canonical(a,b,c){const gs=[a,b,c];let best=null;for(let r=0;r<9;r++){const route=[r],reg=Array(9).fill(-1);reg[r]=0;for(let i=0;i<route.length;i++)for(const g of gs){const v=g[route[i]];if(reg[v]<0){reg[v]=route.length;route.push(v);}}assert.equal(route.length,9);const key=route.map(v=>""+reg[a[v]]+reg[b[v]]+reg[c[v]]).join("");if(best===null||key<best)best=key;}return best;}
const Q=[[A,B,C]],S=new Set([canonical(A,B,C)]);let k=0;
function next(v){const c=canonical(...v);if(!S.has(c)){S.add(c);Q.push(v);}}
for(let i=0;i<Q.length;i++){const [a,b,c]=Q[i],xx=pow(m(a,b),2),t=m(b,c);if(eq(pow(word(xx,t,iv(xx),iv(t)),q),I))k++;next([word(a,b,a),a,c]);next([a,c,word(c,b,c)]);}
assert.equal(Q.length,315);assert.equal(k,73);
console.log(JSON.stringify({q,group:"A9",states:Q.length,excluded:k,misses:Q.length-k}));