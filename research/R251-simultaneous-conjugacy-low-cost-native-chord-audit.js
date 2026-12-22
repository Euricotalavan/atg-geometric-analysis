"use strict";
// Hosted V8: new Function("console", source)({log:text});

const W=[1,-6,4,-1,3,-4,5,-3,2,-5,6,-2];
const FACE=[[1,11,9,7,5,3],[2,-5,8,-11],[-1,4,-7,10],[-3,6,-9,12]];
const rev=a=>a.slice().reverse().map(z=>-z);
const mul=(...ws)=>{let p=[];for(const w of ws)for(const x of w)if(p.length&&p[p.length-1]===-x)p.pop();else p.push(x);return p;};
const X=[1],Y=[2],Z=[3],U=[1,-3,2,-1,-2];
const Pi=[[],[],[],X,[],Y,[],U,[],[3,-1],U,[-2],Z];
const ImA=[[],[-1],[2,1],[2,1,1]], ImB=[[],[-1],[1,1],[1,2,1]];
const map=(w,I)=>mul(...w.map(z=>z>0?I[z]:rev(I[-z])));
const vi=e=>Math.abs(W[e>0?e-1:(-e)%12]);
const vj=e=>vi(-e);
let E=Array.from({length:7},()=>[]);
let index=0;
function add(i,j,p,once,twice,len,tag){let a=map(p,ImA),b=map(p,ImB);let f=index++;E[i].push({i,j,p,a,b,once,twice,len,id:f*2,tag});E[j].push({i:j,j:i,p:rev(p),a:rev(a),b:rev(b),once,twice,len,id:f*2+1,tag:-tag});}
for(let j=1;j<=12;j++)add(vi(j),vj(j),Pi[j],0,1<<(j-1),1,j);
for(let f=0;f<4;f++){const n=FACE[f].length,V=FACE[f];const mask=V.reduce((m,e)=>m|(1<<(Math.abs(e)-1)),0);
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;
const route=V.slice(i,j);const p=mul(...route.map(e=>e>0?Pi[e]:rev(Pi[-e])));
add(vi(V[i]),vi(V[j]),p,mask,0,Math.min(j-i,n+i-j),100+20*f+4*i+j);
}}

let count={},unique=new Set(),WITS=[];
const canon=w=>[w,w.slice().reverse().map(x=>-x)].flatMap(l=>l.map((_,i)=>l.slice(i).concat(l.slice(0,i)).join(","))).sort()[0];
for(let v=1;v<=6;v++){
 const map=new Map();
 function go(i,last,c,P,A,B,ids){
  const key=i+"|"+A.join(",")+"|"+B.join(",");
  let list=map.get(key);
  if(!list){list=[];map.set(key,list);}
  for(const y of list){
   if(c+y.c>14||(P.join(",")===y.P.join(",")))continue;
   const path=ids.concat(y.ids.slice().reverse().map(z=>-z));
   if(path.some((x,i)=>x===-path[(i+1)%path.length]))continue;
   const key=canon(path);
   if(unique.has(key))continue;unique.add(key);
   const tag=(path.some(z=>Math.abs(z)>12)?"chord":"edge")+":"+(c+y.c);
   count[tag]=(count[tag]??0)+1;
   WITS.push(path);
  }
  
  for(const x of E[i])if(x.len+c<=8&&x.id!==(last^1)){
    go(x.j,x.id,c+x.len,mul(P,x.p),mul(A,x.a),mul(B,x.b),ids.concat(x.tag));
  }
 }
 // Two pass: indexing short paths so a longer path generated before its matching short path cannot be lost.
 function build(i,last,c,P,A,B,ids){
   const key=i+"|"+A.join(",")+"|"+B.join(",");
   let list=map.get(key);if(!list){list=[];map.set(key,list);}list.push({c,P,ids});
   for(const x of E[i])if(x.len+c<=7&&x.id!==(last^1))build(x.j,x.id,c+x.len,mul(P,x.p),mul(A,x.a),mul(B,x.b),ids.concat(x.tag));
 }
 build(v,255,0,[],[],[],[]);
 go(v,255,0,[],[],[],[]);
}

const tags=new Map(E.flat().map(x=>[x.tag,x.p]));
const cycReduce=w=>{let r=w.slice();while(r.length>1&&r[0]===-r[r.length-1])r=r.slice(1,-1);return r;};
const freeClass=w=>canon(cycReduce(w));
const C=freeClass(mul(...Pi.slice(1)));
const classes={};
for(const w of WITS){
 const q=freeClass(mul(...w.map(x=>tags.get(x))));
 classes[q]=(classes[q]??0)+1;
}
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
assert(E.slice(1).every(e=>e.length===9),"all 12 original and 15 face-chord edges");
assert(tags.size===54,"distinct signed edge/chord symbols");
assert(count["edge:12"]===1&&count["edge:14"]===12&&count["chord:14"]===66&&Object.keys(count).length===3,
 "nominal-cost counts");
assert(Object.keys(classes).length===1&&classes[C]===79,"actual marked free-conjugacy class equality");
console.log(JSON.stringify({count,classes,raw:79,coinverseClass:C}));
