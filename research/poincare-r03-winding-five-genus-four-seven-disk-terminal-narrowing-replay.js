"use strict";
// Inputs: unchanged all-shapes mod-two, integral phase, and original linked-axis sources.
let charts;
new Function("source","phaseSource","console",axisSource)(source,phaseSource,{log:s=>{
 if(charts)throw Error("unexpected multiple input outputs");charts=JSON.parse(s);
}});
const tools=new Function(axisSource.split("const assert=(x,m)")[0]+"return {axes,contours};")();
const inv=w=>[...w].reverse().map(x=>-x);
const red=w=>{let r=[];for(const x of w)if(x===-r.at(-1))r.pop();else r.push(x);return r;};
const mod=(x,n)=>(x%n+n)%n;
function contain(d,w,s){
 const ed=[];let V=2;
 function add(a,b,W,rev=false){
  let k=a;
  for(let i=0;i<W.length;i++){
   let next=i===W.length-1?b:V++;
   ed.push([k,W[i],next]);if(rev)ed.push([next,-W[i],k]);k=next;
  }
  if(!W.length)ed.push([a,0,b]);
 }
 // Initial and terminal d circuits may be traversed in either direction.
 // The intervening w path is directed and cannot be traversed back.
 add(0,0,d,true);add(0,1,w);add(1,1,d,true);
 const M=Array.from({length:V},(_,i)=>Array.from({length:V},(_,j)=>i===j));
 for(const [a,x,b] of ed)if(x===0)M[a][b]=true;
 let change=true;
 while(change){
  change=false;
  for(let k=0;k<V;k++)for(let i=0;i<V;i++)if(M[i][k])for(let j=0;j<V;j++)
   if(M[k][j]&&!M[i][j]){M[i][j]=true;change=true;}
  for(const [a,x,b] of ed)if(x!==0)for(const [c,y,d] of ed)
   if(y===-x&&M[b][c]&&!M[a][d]){M[a][d]=true;change=true;}
 }
 let L=Array.from({length:V},(_,k)=>k).filter(k=>M[0][k]);
 for(const x of s){
  const next=new Set();
  for(const [a,y,b] of ed)if(y===x&&L.includes(a))for(let k=0;k<V;k++)if(M[b][k])next.add(k);
  L=[...next];
 }
 return L.includes(1);
}
const choices={
 "0:-4":["01","02","03","04","05","23"],"0:-2":["02","03","04","05","12","23"],
 "1:1":["01","02","03","04","05","34"],"1:-1":["01","02","03","04","05","45"],
 "4:-4":["01","02","03","04","05","23"],"4:-2":["01","02","03","04","05","34"],
 "5:1":["01","02","03","04","05","12"],"5:-1":["01","02","03","04","05","45"],
 "22:-4":["01","02","03","04","05","23"],"22:-2":["01","02","03","04","05","34"],
 "23:1":["01","02","03","04","12","45"],"23:-1":["01","02","03","04","05","23"],
 "26:-4":["01","02","03","04","05","23"],"26:-2":["01","02","03","04","05","34"],
 "27:1":["02","03","04","05","12","23"],"27:-1":["01","02","03","04","05","23"]
};
const result=[];
for(const X of charts){
 const ev=tools.axes(X.J,X.rho,[0,...X.theta]), C=tools.contours(X.J,ev), n=ev.length;
 const w0=i=>X.J[mod(i,X.J.length)];
 const interval=(s,t)=>s<=t?Array.from({length:t-s},(_,i)=>w0(s+i)):inv(Array.from({length:s-t},(_,i)=>w0(t+i)));
 const EW=ev.map((a,i)=>interval(a.projectedAnchor,ev[(i+1)%n].projectedAnchor+(i===n-1?X.J.length:0)));
 if(C.length!==3||C.filter(c=>c.word.length!==0).length!==1)throw Error("lost marked disk contours");
 const O=C.find(c=>c.word.length),d=red(O.path.flatMap(e=>e>0?EW[e-1]:inv(EW[-e-1])));
 if(d.join()!==O.word.join())throw Error("old anchor does not equal cyclic representative");
 const prefix=c=>{
  const P={};let w=[];
  for(const e of c.path){
   const t=EW[Math.abs(e)-1];
   if(e<0){w=red(w.concat(inv(t)));P[-e]=w;}
   else{P[e]=w;w=red(w.concat(t));}
  }return P;
 };
 const A=prefix(O), disks=C.filter(c=>c!==O).map(c=>({
   doors:c.path.map(Math.abs).filter(e=>A[e]!==undefined),P:prefix(c)
 })).sort((a,b)=>b.doors.length-a.doors.length);
 if(disks.map(x=>x.doors.length).join()!=="6,2")throw Error("unexpected actual doors");
 const B=choices[X.i+":"+X.u].map(w=>[+w[0],+w[1]]);
 if(B.some(([a,b])=>B.some(([c,d])=>(a<c&&c<b&&b<d)||(c<a&&a<d&&d<b))))
  throw Error("interleaving large-disk arcs");
 const selected=B.map(([a,b])=>[0,disks[0].doors[a],disks[0].doors[b]]);
 selected.push([1,...disks[1].doors]);
 const W=selected.map(([i,a,b])=>red(A[a].concat(inv(disks[i].P[a]),disks[i].P[b],inv(A[b]))));
 for(let i=0;i<W.length;i++){
  if(contain(d,[],W[i]))throw Error("old-peripheral return");
  for(let j=0;j<i;j++)if(contain(d,W[i],W[j])||contain(d,W[i],inv(W[j])))throw Error("parallel pair");
 }
 result.push({slot:X.i,u:X.u,n:W.length,doors:disks.map(x=>x.doors),chosen:selected,words:W});
}
if(result.length!==16||result.some(x=>x.n!==7))throw Error("bad seven-disk receipt");
console.log(JSON.stringify(result));