// Exact signed ribbon + visible quadratic screen. No imports or sampled phases.
"use strict";
// Exact signed ribbon screen for K ordinary double points. Native winding three.
// Adds the genuine rotated q*=3 first-ring tests before choosing hidden topology.
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const ORD=perms(["a2","b1","b2"]).map(o=>["a1",...o]);
const inv=w=>[...w].reverse().map(x=>-x),pow=(x,k)=>Array(Math.abs(k)).fill(k<0?-x:x);
const hi=x=>31-Math.clz32(x);
function graph(K,coh,x,y,mask,order){
 const E=[],G={},V={},visits={};function edge(name,z,w,t){const a=name+"+",b=name+"-";E.push({name,z,w,t,a,b});(G[z]??=[]).push(a);(G[w]??=[]).push(b);}
 for(let i=0;i<4;i++)edge("e"+i,order[i],order[(i+1)%4],0);
 const ends=coh?[["b2","a1",0,1],["b1","a2",0,1]]:[["b1","b2",0,0],["a2","a1",1,1]], seen={};
 for(let j=0;j<2;j++){let W=[x,y][j],[a,b,c,d]=ends[j],p=[a,...W,b],u=[c,...W.map(v=>{let z=seen[v]??0;seen[v]=z+1;return z;}),d],s="xy"[j];
 for(let i=0;i<p.length-1;i++)edge(s+i,p[i],p[i+1],u[i]^u[i+1]);
 for(let i=0;i<W.length;i++)(visits[W[i]]??=[]).push([s+i+"-",s+(i+1)+"+"]);
 }
 for(const [v,[a,b]] of Object.entries(visits))V[v]=mask[v]?[a[0],b[0],a[1],b[1]]:[a[0],b[1],a[1],b[0]];
 for(let i=0;i<4;i++)V[order[i]]=["e"+i+"+",G[order[i]].find(x=>!x.startsWith("e")),"e"+((i+3)%4)+"-"];
 const A={},B={};function join(J,a,b){J[a]=b;J[b]=a;}
 for(const f of Object.values(V))for(let i=0;i<f.length;i++)join(A,f[i]+"L",f[(i+1)%f.length]+"R");
 for(const {a,b,t} of E){join(B,a+"L",b+(t?"L":"R"));join(B,a+"R",b+(t?"R":"L"));}
 const rem=new Set(Object.keys(A)),C=[],idx={};while(rem.size){const o=rem.values().next().value;let k=o,c=[];
 do{c.push(k.slice(0,-1));idx[k]=idx[B[k]]=C.length;rem.delete(k);rem.delete(B[k]);k=A[B[k]];}while(k!==o);
 C.push({c,sector:[],adj:[],external:false});}
 const label={};function between(i,a,b){for(let k=order.indexOf(a);k!==order.indexOf(b);k=(k+1)%4)if(i===k)return 1;return 0;}
 for(let i=0;i<4;i++){const f=idx["e"+i+"+L"],q=idx["e"+i+"+R"];C[f].sector.push(i);C[q].external=true;
   const bit=between(i,"a1","a2")^between(i,"b1","b2");if(f in label&&label[f]!==bit)return [];
   label[f]=bit;
 }
 for(const {name,a} of E)if(!name.startsWith("e")){const u=idx[a+"L"],v=idx[a+"R"];if(u===v)return [];C[u].adj.push(v);C[v].adj.push(u);}
 const I=C.map((x,i)=>!x.external?i:-1).filter(i=>i>=0),O=[];
 const reached=new Set([I[0]]),todo=[I[0]];
 for(let i=0;i<todo.length;i++)for(const z of C[todo[i]].adj)if(!reached.has(z)){reached.add(z);todo.push(z);}
 if(reached.size!==I.length)throw Error("contour dual disconnected or touched exterior");
 for(const o of I){const L={...label};if(L[o]===1)continue;L[o]=0;const show=new Set();let ok=true;
 for(const p of [...Object.keys(L).map(Number),...I]){if(show.has(p))continue;if(!(p in L))L[p]=0;
  const Q=[p];for(let k=0;k<Q.length&&ok;k++){const b=Q[k];if(show.has(b))continue;show.add(b);
   for(const z of C[b].adj){if(z in L&&L[z]===L[b]){ok=false;break;}L[z]=L[b]^1;Q.push(z);}}
 if(!ok)break;
 }
 if(ok)O.push([o,L]);}
 if(!O.length)return [];
 const map={e0:[],e1:[],e2:[],e3:[1,1,1]},Root=new Set(order);for(let k=0;k<K;k++)for(const {name,z,w} of E){if(name.startsWith("e")||Root.has(z)===Root.has(w))continue;map[name]=[];Root.add(z);Root.add(w);}
 let n=1;for(const {name} of E)if(!(name in map))map[name]=[++n];
 if(n!==K+3)throw Error("rank");
 const read=c=>c.flatMap(z=>z.endsWith("+")?map[z.slice(0,-1)]:inv(map[z.slice(0,-1)]));
 const one=E.filter(e=>e.name.startsWith("x")).flatMap(e=>map[e.name]),two=E.filter(e=>e.name.startsWith("y")).flatMap(e=>map[e.name]);
 const del=3*+(order.indexOf("b1")>order.indexOf("b2"));
 return O.map(([o,L])=>({L,C,I,coh,x:x.join(""),y:y.join(""),mask,order,b:C.length-2,o,c:C[o],hidden:I.filter(i=>i!==o).map(i=>C[i]),j:read(C[o].c),rel:I.filter(i=>i!==o).map(i=>read(C[i].c)),one,two,del}));
}
const lv=w=>w.reduce((v,x)=>v^(1<<(Math.abs(x)-1)),0);
function rankvis(K,r,u){
 const n=K+3;
 const piv={},W=r.rel.map(lv);for(let i=0;i<W.length;i++){let x=W[i],j=1<<i;while(x){const k=hi(x);if(!piv[k]){piv[k]=[x,j];break;}x^=piv[k][0];j^=piv[k][1];}}
 const free=Array.from({length:n},(_,i)=>i).filter(i=>!piv[i]);
 if(free.length!==n-r.rel.length)throw Error("independent cuffs");
 const d=[...r.one,...pow(1,u),...r.two,...pow(1,r.coh?u+r.del:-u-r.del)];
 let v=lv(d),j=0;while(v){const k=hi(v);if(!piv[k])return -1;v^=piv[k][0];j^=piv[k][1];}
 for(let i=0;i<r.rel.length;i++)if(j&(1<<i))d.push(...r.rel[i]);
 function red(x){for(let k=n-1;k>=0;k--)if(piv[k]&&(x&(1<<k)))x^=piv[k][0];return x;}
 let p=0;const Q=Array(n).fill(0);
 for(const x of d){const v=red(1<<(Math.abs(x)-1)),l=x<0?p^v:p;for(let i=0;i<n;i++)if(l&(1<<i))Q[i]^=v;p^=v;}
 const B={};for(const x of Q){let a=x;while(a){const k=hi(a);if(!B[k]){B[k]=a;break;}a^=B[k];}}
 return Object.keys(B).length;
}

function scan(K){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ".slice(0,K),words=[];
 function pairWords(w,counts){
  if(w.length===2*K){words.push(w);return;}
  for(let i=0;i<K;i++){
   const count=counts[i];
   if(count===2 || (count===0&&i>0&&counts[i-1]===0))continue;
   counts[i]++;pairWords(w+alphabet[i],counts);counts[i]--;
  }
 }
 pairWords("",Array(K).fill(0));
 let inputs=0;
 const total=[0,0,0,0],sign={coherent:[0,0,0,0],opposite:[0,0,0,0]};
 const terminal=[];let control=0;
 for(const coh of [true,false])for(const w of words)for(let s=0;s<=2*K;s++)for(let p=0;p<2**K;p++)for(const o of ORD){
  inputs++;
  const mask=Object.fromEntries([...alphabet].map((v,i)=>[v,(p>>i)&1]));
  for(const r of graph(K,coh,[...w.slice(0,s)],[...w.slice(s)],mask,o)){
   const T=sign[coh?"coherent":"opposite"],inc=i=>{T[i]++;total[i]++;};
   const v=K+4-r.I.length;
   inc(0);
   if(K===2&&[rankvis(K,r,1),rankvis(K,r,2)].includes(v))control++;
   if(new Set(r.c.adj).size!==r.c.adj.length)continue;
   inc(1);
   const eligible=r.I.filter(i=>i!==r.o&&r.L[i]&&!r.c.adj.includes(i));
   if(!eligible.length&&(v%2||v<4))continue;
   inc(2);
   const ranks=[rankvis(K,r,1),rankvis(K,r,2)];
   if(ranks.includes(v))inc(3);
   terminal.push({coh,x:r.x,y:r.y,mask,order:o,old:r.o,outer:r.I.length,
      eligible,oldDegree:r.c.adj.length,requiredRank:v,ranks});
  }
 }
 return {K,inputs,pairWords:words.length,total,sign,terminal,control};
}
const results=[scan(2),scan(3)];
const [control,result]=results;
if(control.inputs!==720||control.total[0]!==138||control.control!==54)throw Error("two-double source check");
if(result.inputs!==10080||result.pairWords!==15||result.total.join()!=="474,64,8,0")
 throw Error("three-double receipt");
if(result.terminal.some(r=>r.coh||r.oldDegree!==2||r.outer!==5||r.eligible.length!==1||
 r.requiredRank!==2||r.ranks.join()!=="1,1"))throw Error("wrong final eight");
console.log(JSON.stringify(results));
