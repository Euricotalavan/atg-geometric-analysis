"use strict";
// Exact free-product syllables: a (C2), b and B (opposite C3 letters).
const check=(x,m)=>{if(!x)throw Error(m)};
const iword=w=>[...w].reverse().map(x=>x==="a"?"a":x==="b"?"B":"b").join("");
const rotation=(w,j)=>w.slice(j)+w.slice(0,j);
const cyl=w=>new Set([w,iword(w)].flatMap(v=>Array.from({length:v.length},(_,j)=>rotation(v,j))));
const weak=w=>new Set([...cyl(w)].flatMap(r=>{
  if(r[0]==="a")return [r];
  const z=r[0]==="b"?"B":"b";
  return [r,z+r.slice(1)+z];
}));
const sameFactor=(a,b)=>(a==="a")===(b==="a");
// For distinct tapes: exact usual common prefix, plus a possible changed final syllable in the same factor.
function cap(r,t){
  if(r===t)return 0;
  let i=0,n=Math.min(r.length,t.length);
  while(i<n&&r[i]===t[i])i++;
  return i+(i<n&&sameFactor(r[i],t[i]) ? 1 : 0);
}
function* signLists(m){
  if(m===1){yield "b";return;}
  for(let f=0;f<2**(m-2);f++){
    let s="b";
    for(let j=0;j<m-2;j++)s+=(f&(1<<j))?"B":"b";
    s+="b";
    if(!/(bbb|BBB)/.test(s))yield s;
  }
}
function Wof(s){
  const y=[...s.slice(1,-1)].reverse().map(x=>x==="b"?"B":"b").join("");
  const w=s.length===1?"bBBBBbBBBB":s+"BBBBBb"+y+"bBBBBB";
  check([...w].reduce((n,x)=>n+(x==="b"?1:-1),0)===-6,"orientability signed sum");
  return [...w].map(x=>"a"+x).join("");
}
function ordinaryMinima(s){
  const W=Wof(s),R=W.repeat(3),D="ab".repeat(71),w=[...cyl(R)],t=[...cyl(D)],all=[...new Set([...w,...t])];
  const limit=new Map(all.map(r=>[r,Math.max(...all.map(v=>cap(r,v)))]));
  for(const r of t)check(5*limit.get(r)<r.length,"cusp has >=6 pieces");
  let min=Infinity;
  for(const r of w){
    const d=Array(r.length+1).fill(Infinity);d[0]=0;
    for(let i=0;i<r.length;i++){
      const m=Math.min(limit.get(rotation(r,i)),r.length-i);
      for(let j=1;j<=m;j++)d[i+j]=Math.min(d[i+j],d[i]+1);
    }
    min=Math.min(min,d.at(-1));
  }
  return min;
}
const counts=[], minima=[];
for(let m=1;m<=7;m++){const s=[...signLists(m)];counts.push(s.length);minima.push(Math.min(...s.map(ordinaryMinima)));}
check(counts.join()==="1,1,1,3,4,6,11","short sign roster");
check(minima.join()==="6,9,6,9,6,9,6","q3 exact ordinary-piece minima");
const maxima=[];
for(const m of [1,2,4]){
  let mm=0;
  for(const s of signLists(m)){
    const W=Wof(s).repeat(4), wSym=[...weak(W)],tSym=[...weak("ab".repeat(95))], all=[...new Set([...wSym,...tSym])];
    const ww=Math.max(...wSym.map(r=>Math.max(...all.map(t=>cap(r,t)))));
    const tt=Math.max(...tSym.map(r=>Math.max(...all.map(t=>cap(r,t)))));
    check(6*ww<W.length && 6*tt<190,"q4 exact weak C-prime");
    mm=Math.max(mm,ww);
  }
  maxima.push(mm);
}
check(maxima.join()==="11,13,19","q4 short weak piece maxima");
console.log(JSON.stringify({counts,minima,maxima}));
