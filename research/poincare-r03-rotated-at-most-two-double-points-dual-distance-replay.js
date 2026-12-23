// Exact signed ribbon + visible quadratic screen. No imports or sampled phases.
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const ORD=perms(["a2","b1","b2"]).map(o=>["a1",...o]);
const inv=w=>[...w].reverse().map(x=>-x),pow=(x,k)=>Array(Math.abs(k)).fill(k<0?-x:x);
const hi=x=>31-Math.clz32(x);
function graph(coh,x,y,mask,order){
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
 for(const o of I){const L={...label};if(L[o]===1)continue;L[o]=0;const show=new Set();let ok=true;
 for(const p of [...Object.keys(L).map(Number),...I]){if(show.has(p))continue;if(!(p in L))L[p]=0;
  const Q=[p];for(let k=0;k<Q.length&&ok;k++){const b=Q[k];if(show.has(b))continue;show.add(b);
   for(const z of C[b].adj){if(z in L&&L[z]===L[b]){ok=false;break;}L[z]=L[b]^1;Q.push(z);}}
 if(!ok)break;
 }
 if(ok)O.push(o);}
 if(!O.length)return [];
 const map={e0:[],e1:[],e2:[],e3:[1,1,1]},Root=new Set(order);for(let k=0;k<2;k++)for(const {name,z,w} of E){if(name.startsWith("e")||Root.has(z)===Root.has(w))continue;map[name]=[];Root.add(z);Root.add(w);}
 let n=1;for(const {name} of E)if(!(name in map))map[name]=[++n];
 if(n!==3+Object.keys(visits).length)throw Error("rank");
 const read=c=>c.flatMap(z=>z.endsWith("+")?map[z.slice(0,-1)]:inv(map[z.slice(0,-1)]));
 const one=E.filter(e=>e.name.startsWith("x")).flatMap(e=>map[e.name]),two=E.filter(e=>e.name.startsWith("y")).flatMap(e=>map[e.name]);
 const del=3*+(order.indexOf("b1")>order.indexOf("b2"));
 return O.map(o=>({n,faces:C,coh,x:x.join(""),y:y.join(""),mask,order,b:C.length-2,o,c:C[o],hidden:I.filter(i=>i!==o).map(i=>C[i]),j:read(C[o].c),rel:I.filter(i=>i!==o).map(i=>read(C[i].c)),one,two,del}));
}
const lv=w=>w.reduce((v,x)=>v^(1<<(Math.abs(x)-1)),0);
function rankvis(r,u){
 const piv={},W=r.rel.map(lv);for(let i=0;i<W.length;i++){let x=W[i],j=1<<i;while(x){const k=hi(x);if(!piv[k]){piv[k]=[x,j];break;}x^=piv[k][0];j^=piv[k][1];}}
 const free=Array.from({length:r.n},(_,i)=>i).filter(i=>!piv[i]);
 if(free.length!==r.n-r.rel.length)throw Error("independent cuffs");
 const d=[...r.one,...pow(1,u),...r.two,...pow(1,r.coh?u+r.del:-u-r.del)];
 let v=lv(d),j=0;while(v){const k=hi(v);if(!piv[k])return -1;v^=piv[k][0];j^=piv[k][1];}
 for(let i=0;i<r.rel.length;i++)if(j&(1<<i))d.push(...r.rel[i]);
 function red(x){for(let k=r.n-1;k>=0;k--)if(piv[k]&&(x&(1<<k)))x^=piv[k][0];return x;}
 let p=0;const Q=Array(r.n).fill(0);
 for(const x of d){const v=red(1<<(Math.abs(x)-1)),l=x<0?p^v:p;for(let i=0;i<r.n;i++)if(l&(1<<i))Q[i]^=v;p^=v;}
 const B={};for(const x of Q){let a=x;while(a){const k=hi(a);if(!B[k]){B[k]=a;break;}a^=B[k];}}
 return Object.keys(B).length;
}

const out=[];
for(const c of [true,false])for(const w of ["","PP","PPQQ","PQPQ","PQQP"]) for(let g=0;g<=w.length;g++) for(let v=0;v<(1<<w.length/2);v++)for(const o of ORD)
 for(const r of graph(c,[...w.slice(0,g)],[...w.slice(g)],{P:v&1,Q:v>>1},o)){
  r.ranks=[rankvis(r,1),rankvis(r,2)];r.pass=r.ranks.includes(r.n-r.b);
  r.dist={};r.dist[r.o]=0;const Q=[r.o];for(let k=0;k<Q.length;k++)for(const z of r.faces[Q[k]].adj)if(!(z in r.dist)){r.dist[z]=r.dist[Q[k]]+1;Q.push(z);}
  if(Q.length!==r.faces.filter(f=>!f.external).length)throw Error("disconnected contour dual");
  r.max=Math.max(...Object.values(r.dist));out.push(r);}
const T={};for(const r of out){const k=r.n-3,y=T[k]??={compatible:0,rank:0,deep:0,capRank4:0};
 y.compatible++;if(r.pass){y.rank++;if(r.max>2)y.deep++;if(r.n-r.b===4)y.capRank4++;}}
const deep=out.filter(r=>r.pass&&r.max>2);
if(deep.length!==4||deep.some(r=>r.coh||r.b!==3||![r.x,r.y].includes("PQPQ")))throw Error("unexpected deep slots");
console.log(JSON.stringify({T,deep:deep.map(r=>({x:r.x,y:r.y,order:r.order,mask:r.mask,distance:r.max}))}));
