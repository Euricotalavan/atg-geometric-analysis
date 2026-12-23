// Standalone physical-ribbon to Dic_3 phase-cover mod-two minimum proof.
"use strict";
const check=(b,m)=>{if(!b) throw Error(m)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const labels="aAcCbBdD", ind=c=>labels.indexOf(c), inverse=c=>labels[ind(c)^1];
const iword=w=>[...w].reverse().map(inverse).join("");
function reduce(w){const s=[]; for(const c of w){if(s.at(-1)===inverse(c))s.pop();else s.push(c)}return s.join("")}
const rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];
const m=[[0,1,2,4],[1,0,4,2],[2,4,0,1],[4,2,1,0]];
const ports=[], R=rot.map((u,i)=>u.flatMap(j=>Array.from({length:m[i][j]},(_,k)=>{
  ports.push([i,j,k]); return ports.length-1;
})));
const center=new Map(ports.map(([u,v,k],i)=>[[u,v,k].join(),i]));
const t=ports.map(([u,v,k])=>center.get([v,u,m[u][v]-1-k].join()));
const s=[], h=[];
R.forEach(l=>l.forEach((d,i)=>s[d]=l[(i+1)%l.length]));
[[0,1,1],[2,3,2]].forEach(([u,v,p])=>R[u].forEach((d,i)=>{
  const e=R[v][(p-i+7)%7];h[d]=e;h[e]=d;
}));
const f=[], faces=[];
for(const d of ports.keys()) if(f[d]===undefined){
  let e=d, row=[]; do{f[e]=faces.length;row.push(e);e=s[t[e]]}while(e!==d);faces.push(row);
}
const j=[], sg=[], B=[];
for(const d of ports.keys()) if(j[d]===undefined){
  let e=d, c=[]; do{
    check(j[e]===undefined&&j[t[e]]===undefined,"distinct oriented B circuits and their reverses");
    j[e]=j[t[e]]=B.length;sg[e]=0;sg[t[e]]=1;c.push(e);e=h[t[e]];
  }while(e!==d); B.push(c);
}
const words=B.map(c=>c.map(d=>labels[ports[t[d]][0]]).join(""));
check(same(words,["AcaccacA","cacACA"]),"literal oriented native relators");
const exponent=(w,c)=>[...w].reduce((a,x)=>a+(x===c)-(x===inverse(c)),0);
const det=exponent(words[0],"a")*exponent(words[1],"c")-exponent(words[0],"c")*exponent(words[1],"a");
check(det===4&&B.length===2&&faces.length===12&&faces.every(f=>f.length>=2),"diagram signs/surface faces");
const G=faces.map(()=>Array(8).fill(-1));
function edge(u,v,k){
  check(u!==v&&G[u][k]<0&&G[v][k^1]<0,"no actual loop / immersion");
  G[u][k]=v;G[v][k^1]=u;
}
for(const d of ports.keys()){
  const a=ports[d][0];
  if(a%2===0)edge(f[t[d]],f[h[d]],a);
  if(sg[d]===0)edge(f[d],f[t[d]],4+2*j[d]);
}
const mul=(a,b)=>{
  const e=a>=6?1:0,f=b>=6?1:0;
  return ((a%6+(e?-1:1)*(b%6)+3*e*f+12)%6)+6*(e^f);
};
const gi=a=>Array.from({length:12},(_,i)=>i).find(i=>mul(a,i)===0);
const la=[11,8,7,10]; // x=t^-1 s, y=x^-1 t and actual inverses
check(la.every((a,i)=>gi(a)===la[i^1])&&words.every(w=>[...w].reduce((g,c)=>mul(g,la[ind(c)]),0)===0),"true Dic3 evaluation");
const ph=[0],todo=[0];
while(todo.length){
  const u=todo.pop();
  for(let k=0;k<4;k++)if(G[u][k]>=0){
    const v=G[u][k], q=mul(la[k^1],ph[u]);
    if(ph[v]===undefined){ph[v]=q;todo.push(v);}
    else check(ph[v]===q,"literal A phase recurrence");
  }
}
check(ph.length===G.length&&G.every((_,i)=>ph[i]!==undefined),"all faces have A-only paths");
const lb=[];
for(const u of G.keys())for(let k=4;k<8;k++)if(G[u][k]>=0){
  const b=mul(gi(ph[u]),ph[G[u][k]]);
  if(lb[k-4]===undefined)lb[k-4]=b; else check(lb[k-4]===b,"literal B phase recurrence");
}
check(lb.length===4&&lb.every((b,i)=>gi(b)===lb[i^1]),"actual oriented B phase labels");

const phaseStep=(u,k)=>k<4?mul(la[k^1],u):mul(u,lb[k-4]);
function phaseBits(u,tape){
  let z=0n;
  for(const k of tape){
    const v=phaseStep(u,k), src=k%2?v:u;
    z^=1n<<BigInt(4*src+(k>>1));u=v;
  }return [u,z]
}
const spanning=[0n], order=[0];
for(let j=0;j<order.length;j++){
 const u=order[j];
 for(let k=0;k<8;k++)if(G[u][k]>=0){const v=G[u][k];
   const [z,e]=phaseBits(ph[u],[k]);check(z===ph[v],"old phase");
   if(spanning[v]===undefined){spanning[v]=spanning[u]^e;order.push(v);}
 }
}
const basis=Array(48).fill(0n);
function red(x){for(let i=47;i>=0;i--)if(((x>>BigInt(i))&1n)&&basis[i])x^=basis[i];return x}
function addB(x){x=red(x);if(x!==0n)basis[x.toString(2).length-1]=x;}
for(let u=0;u<G.length;u++)for(let k=0;k<8;k+=2)if(G[u][k]>=0){
 const v=G[u][k],[z,e]=phaseBits(ph[u],[k]);addB(spanning[u]^e^spanning[v]);
}
const L=[];
for(let u=0;u<12;u++)for(let a=0;a<4;a+=2)for(let b=4;b<8;b+=2){
 const [v,c]=phaseBits(u,[a,b,a^1,b^1]);check(u===v,"square");
 L.push({u,a:labels[a],b:labels[b],co:red(c)});
}
const pairs=[];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(ph[i]===ph[j]) pairs.push([i,j]);
check(same(pairs,[[5,11],[6,10]])&&same(ph,[0,11,3,1,9,7,2,8,6,4,2,7])&&same(lb,[11,8,4,2]),"literal phase table and all possible merge pairs");
const gate=pairs.map(([i,j])=>red(spanning[i]^spanning[j]));
const wts=new Map(),prev=new Map();
let row=[0n];wts.set(0n,0);let d=0;
const cat=[];
for(;row.length;d++){
 cat.push(row.length);
 if(gate.every(x=>wts.has(x)))break;
 const out=[];
 for(const v of row)for(let i=0;i<L.length;i++){
  const w=v^L[i].co;
  if(!wts.has(w)){wts.set(w,d+1);out.push(w);prev.set(w,[v,i]);}
 }
 row=out;
}
const recon=x=>{const a=[];while(x){const [v,i]=prev.get(x);a.push([L[i].u,L[i].a,L[i].b]);x=v;}return a;};
check(basis.filter(x=>x).length===17&&L.filter(x=>x.co).length===34&&new Set(L.map(x=>x.co)).size===33,"relative boundary column roster");
check(gate.every(x=>x===0x550n&&wts.get(x)===6)&&same(cat,[1,32,487,4646,30592,137682,369305]),"every phase-eligible old pair first appears at length six");
console.log({pairs,oldImageRank:basis.filter(x=>x).length,phasecols:L.filter(x=>x.co).length,unique:new Set(L.map(x=>x.co)).size,gate:gate.map(x=>x.toString(16)),dist:gate.map(x=>wts.get(x)),capFits:gate.map(recon),cat});