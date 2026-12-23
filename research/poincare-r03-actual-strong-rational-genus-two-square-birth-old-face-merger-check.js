// Exact literal replay of the physical genus-two diagram; no group package.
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
const native=new Set();
function reg(v,w){
  const cycle=[v];for(const c of w)cycle.push(G[cycle.at(-1)][ind(c)]);
  check(cycle.every(v=>v>=0)&&cycle[4]===v,"ordinary crossing rim closes");
  for(let i=0;i<4;i++){
    const p=w.slice(i)+w.slice(0,i);
    native.add(cycle[i]+":"+p);native.add(cycle[i]+":"+iword(p));
  }
}
for(const d of ports.keys()) if(ports[d][0]%2===0){
  const a=labels[ports[d][0]], b=labels[4+2*j[h[d]]+sg[h[d]]];
  check(j[d]===j[h[d]]&&sg[d]!==sg[h[d]],"true two-sided rim contacts");
  reg(f[t[d]],a+b+inverse(a)+inverse(b));
}
let three=0;
for(const v of G.keys())for(let a=0;a<8;a++)for(let b=0;b<8;b++)if((a<4)!==(b<4)){
  let u=G[v][a]; if(u<0)continue;
  u=G[u][b];if(u<0)continue;
  u=G[u][a^1];if(u<0)continue;
  const r=labels[a]+labels[b]+labels[a^1]+labels[b^1];
  check(G[u][b^1]===v&&native.has(v+":"+r),"literal native three-step closure");
  three++;
}
check(three===112&&native.size===112,"exact chart count");
const w="DBBacbbdCA", path=[10];
for(const c of w)path.push(G[path.at(-1)][ind(c)]);
check(same(path,[10,9,8,3,11,0,1,2,3,8,6]),"actual distinct face endpoint path");
check(reduce(w.replace(/[bBdD]/g,""))===""&&reduce(w.replace(/[aAcC]/g,""))==="","both free-factor words trivial");

const X="DBB",Y="ac", births=[];
for(let j=0;j<Y.length;j++)for(let i=X.length-1;i>=0;i--){
  const s=Y.slice(0,j)+X.slice(0,i), a=X[i], b=Y[j];
  births.push(s+a+b+inverse(a)+inverse(b)+iword(s));
}
check(reduce(births.join(""))===w,"literal conjugate-square factorization");
function merge(mask){
  const edges=[];
  for(const i of G.keys())for(let x=0;x<8;x++)if(G[i][x]>=0)edges.push([i,x,G[i][x]]);
  let n=G.length;
  for(const i of births.keys())if(mask&(1<<i)){
    let v=10;
    for(let j=0;j<births[i].length;j++){
      const u=j+1===births[i].length?10:n++, x=ind(births[i][j]);
      edges.push([v,x,u],[u,x^1,v]);v=u;
    }
  }
  const P=Array.from({length:n},(_,i)=>i);
  function F(i){while(P[i]!==i)i=P[i];return i}
  let again=true;
  while(again){
    again=false;const seen=new Map();
    for(const [a,x,b] of edges){
      const k=8*F(a)+x,y=F(b);
      if(seen.has(k)){const z=F(seen.get(k));if(z!==y){P[z]=y;again=true;}}
      else seen.set(k,y);
    }
  }
  return F(10)===F(6);
}
const masks=Array.from({length:64},(_,i)=>i).filter(merge);
check(same(masks,[63]),"only the full given roster merges the endpoints");
console.log(JSON.stringify({words,det,faces:faces.length,native:three,path,births,masks}));

// The six-roster square completion and its actual native cap chain.
let raw=[];for(let v=0;v<G.length;v++)for(let x=0;x<8;x++)if(G[v][x]>=0)raw.push([v,x,G[v][x]]);
let n=G.length;for(const w of births){let v=10;for(let i=0;i<w.length;i++){const u=i+1===w.length?10:n++,x=ind(w[i]);raw.push([v,x,u],[u,x^1,v]);v=u}}
const P=Array.from({length:n},(_,i)=>i);function F(i){while(P[i]!==i)i=P[i];return i}
let again=true;while(again){again=false;const seen=new Map();for(const [a,x,b] of raw){let k=8*F(a)+x,y=F(b);if(seen.has(k)){let z=F(seen.get(k));if(z!==y){P[z]=y;again=true;}}else seen.set(k,y);}}
const V=[...new Set(raw.flatMap(([a,x,b])=>[F(a),F(b)]))].sort((a,b)=>a-b), ix=new Map(V.map((v,i)=>[v,i]));
const J=V.map(()=>Array(8).fill(-1));
for(const [a,x,b] of raw){const u=ix.get(F(a)),v=ix.get(F(b));J[u][x]=v;}
const old=G.map((_,v)=>ix.get(F(v)));
const E=[];const edgeID=new Map();for(let v=0;v<J.length;v++)for(let x=0;x<8;x+=2)if(J[v][x]>=0){const j=E.length,w=J[v][x];E.push([v,x,w]);edgeID.set(8*v+x,[j,1]);edgeID.set(8*w+(x^1),[j,-1]);}
const A=[];const ixC=new Map();
const wh=(a,b)=>[a,b,a^1,b^1];
const fin=(v,c)=>c.reduce((v,k)=>v<0?v:J[v][k],v);
for(let v=0;v<J.length;v++)for(let a=0;a<4;a+=2)for(let b=4;b<8;b+=2)if(fin(v,wh(a,b))===v){
 let col=Array(E.length).fill(0),u=v;
 for(const x of wh(a,b)){const [i,eps]=edgeID.get(8*u+x);col[i]+=eps;u=J[u][x];}
 ixC.set([v,a,b].join(),A.length);A.push({v,a,b,col});
}
const z=Array(A.length).fill(0);for(const e of ports.keys())if(ports[e][0]%2===0){
 const a=ports[e][0],b=4+2*j[h[e]],eps=sg[h[e]]?-1:1;
 const v=eps<0?f[e]:f[t[e]],k=ixC.get([old[v],a,b].join());check(k!==undefined,"literal old cap maps to new cap");
 z[k]+=eps;
}
check(E.every((_,i)=>A.reduce((s,x,j)=>s+x.col[i]*z[j],0)===0),"actual old cap vector closed");
const color=A.map(x=>((x.a/2)*2+(x.b-4)/2));
const M=[...Array(4).keys()].map(t=>color.reduce((s,k,j)=>s+(k===t?z[j]:0),0));

const six={old,V:J.length,E:E.length,F:A.length,z,M,oldNorm:z.reduce((s,x)=>s+Math.abs(x),0)};
check(same(six,{old:[5,7,9,10,0,4,2,1,11,3,2,4],V:12,E:34,F:20,
 z:[1,1,-1,1,0,1,1,0,-1,0,-1,1,-1,0,-1,1,0,1,0,1],M:[0,-1,4,1],oldNorm:14}),"literal capped six-fold chart");

 // Full welded product-cover phase, exactly in Dic_3 normal form t^k s^e.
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
const capPhase=[];
for(const e of ports.keys())if(ports[e][0]%2===0){
  const a=ports[e][0],b=4+2*j[h[e]],sign=sg[h[e]]?-1:1;
  const v=sign<0?f[e]:f[t[e]],q=ph[v];
  capPhase.push([q,a,b,sign]);
}
check(new Set(capPhase.map(c=>c.slice(0,3).join())).size===14,"all old native caps distinct even in full P-cover");
console.log(JSON.stringify({six,ph,lb,capPhase}));
