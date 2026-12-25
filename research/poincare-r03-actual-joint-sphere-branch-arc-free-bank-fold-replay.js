"use strict";

// True northern fan indices are i=0,...,7, stored as the signed letters ±(i+1).
const turns=[1,-2,1,4,-3], A=[0,0,1,1,2,2,3,3];
function reduce(w){const v=[];for(const x of w){if(v.at(-1)===-x)v.pop();else v.push(x);}return v;}
const inv=w=>w.slice().reverse().map(x=>-x);
function turn(w,i,s){
 const x=i+1,y=(i+1)%8+1, X=s>0?[x,y,-x]:[y],Y=s>0?[x]:[-y,x,y];
 return reduce(w.flatMap(a=>Math.abs(a)===x?(a>0?X:inv(X)):Math.abs(a)===y?(a>0?Y:inv(Y)):[a]));
}
function pair(w,s){
 const i=Math.abs(s)-1;
 return turn(turn(w,i,Math.sign(s)),i+4,-Math.sign(s));
}
function fromA(w){
 const v=[];
 for(const x of w){const a=A[Math.abs(x)-1];if(v.at(-1)===a)v.pop();else v.push(a);}
 if(v.length%2)throw Error("The true lifted basis word must be even.");
 return reduce(v.map((a,i)=>i%2?-a:a).filter(Boolean));
}
function fold(words){
 let n=1;const edges=[];
 for(const w of words){let a=0;for(let k=0;k<w.length;k++){
   const b=k===w.length-1?0:n++, x=w[k];
   edges.push(x>0?[a,x,b]:[b,-x,a]);a=b;
 }}
 const initial={vertices:n,edges:edges.length};
 const p=Array.from({length:n},(_,i)=>i);
 function get(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i];}return i;}
 let revised=true;
 while(revised){
  revised=false;const seen=new Map();
  for(const [a,l,b] of edges)for(const [u,x,v] of [[a,l,b],[b,-l,a]]){
   const k=get(u)+"/"+x,r=get(v);
   if(!seen.has(k))seen.set(k,r);else{
    const s=get(seen.get(k));if(s!==r){p[s]=r;revised=true;}
   }
  }
 }
 const V=new Set(p.map((_,i)=>get(i))), E=new Set(edges.map(([a,l,b])=>get(a)+"/"+l+"/"+get(b)));
 return {initial,final:{vertices:V.size,edges:E.size,rank:E.size-V.size+1,positiveLabels:[...E].map(k=>+k.split("/")[1]).sort()}};
}
const spell=w=>w.map(a=>a>0?"xyz"[a-1]:"XYZ"[-a-1]).join("");
function run(){
 // q surrounds the very real starting (2,3) segment; mate surrounds (6,7).
 // The true complementary four point loops have initial indices 0,1,4,5.
 const [q,t,u,v,w,mate]=[[3,4],[1],[2],[5],[6],[7,8]].map(w=>turns.reduce(pair,w));
 const actualBasis=[q,reduce([...t,...q,...t]),...[u,v,w].map(x=>reduce([...x,...t]))];
 const lifted=actualBasis.map(fromA), words=lifted.map(spell), graph=fold(lifted);
 const expected=["xzyX","ZZXZZXZYxzzxzz","xzz","yXyZyXyzzxzz","yXyZyXyXyZyXyzzxzz"];
 if(JSON.stringify(words)!==JSON.stringify(expected)||graph.final.vertices!==1||graph.final.edges!==3
   ||graph.final.rank!==3||graph.final.positiveLabels.join(",")!=="1,2,3")throw Error("The marked free-bank fold changed.");
 return {turns,q,mate,words,graph};
}
module.exports={run};
