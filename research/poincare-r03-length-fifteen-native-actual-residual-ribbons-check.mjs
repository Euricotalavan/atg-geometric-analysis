
const bar={a:"A",A:"a",b:"B",B:"b"}
const inv=w=>[...w].reverse().map(x=>bar[x]).join("");
function rc(w){let s=[];for(let c of w){if(s.at(-1)===bar[c])s.pop();else s.push(c)}while(s.length&&s[0]===bar[s.at(-1)]){s.shift();s.pop()}return s.join("")}
function can(w){w=rc(w);let q=w;for(const s of [w,inv(w)])for(let i=0;i<s.length;i++){const t=s.slice(i)+s.slice(0,i);if(t<q)q=t;}return q;}
function parts(n,k,p=[],out=[]){if(k===0){if(n===0)out.push(p);return out}for(let i=1;i<=n-k+1;i++)parts(n-i,k-1,[...p,i],out);return out}
function ss(n,k,sum){const out=[];for(const p of parts(n,k))for(let m=0;m<1<<k;m++){const t=p.map((v,i)=>m>>i&1?-v:v);if(t.reduce((s,v)=>s+v,0)===sum)out.push(t)}return out}
function alex(w){let h=0,c={};for(let q of w){if(q==="b")h++;else if(q==="B")h--;else c[h]=(c[h]||0)+(q==="a"?1:-1);}return Object.entries(c).map(([s,v])=>[+s,v]).filter(x=>x[1]).sort((u,v)=>u[0]-v[0]);}
function sym(a){return a.every(([h,v],i)=>h+a.at(-i-1)[0]===a[0][0]+a.at(-1)[0]&&v===a.at(-i-1)[1]);}
function only(w){return [...w].map(c=>bar[c]).join("");}
function aut(w,x,y,t){const im=t?x+y:y+x;return can([...w].map(c=>c===x?im:c===bar[x]?inv(im):c).join(""));}
function min(w){while(true){let v=w;for(const x of "ab")for(const y of x==="a"?"bB":"aA")for(let t=0;t<2;t++){const q=aut(w,x,y,t);if(q.length<v.length)v=q;}if(v===w)break;w=v;}return w;}
function cutstats(w){let n=w.length;const E=[...w].map((x,i)=>[bar[x],w[(i+1)%n]]);let out=[];for(const x of "aAbB"){const o=[..."aAbB"].filter(y=>y!==x&&y!==bar[x]);const d=E.filter(e=>e.includes(x)).length;for(let k=0;k<4;k++){const S=new Set([x,...o.filter((_,i)=>k>>i&1)]);const t=E.filter(([u,v])=>S.has(u)!==S.has(v)).length;if(t<d)out.push({x,k,d,t})}}return out}
function key(w){let M=[];for(let n=0;n<4;n++)M.push(can([...w].map(l=>n&(l.toLowerCase()==="a"?1:2)?bar[l]:l).join("")));return M.sort()[0];}

function planarity_fast(w,limit=Infinity){
 const n=w.length,N=2*n, port=[...w].map((x,i)=>x===x.toLowerCase()?[(2*i+2*n-1)%N,2*i]:[2*i,(2*i+2*n-1)%N]);
 const slots={a:[],b:[]},tau=[];[...w].forEach((l,i)=>{const[a,b]=port[i];slots[l.toLowerCase()].push(a);tau[a]=b;tau[b]=a;});
 const f=new Int32Array(N),prev=new Int32Array(N);f.fill(-1);prev.fill(-1);const seen=new Int32Array(N);let gen=0;let ret=0,visits=0;const schedules=[];
 function budget(){gen++;let v=0;for(const startkind of [true,false])for(let i=0;i<N;i++)if(seen[i]!==gen&&(!startkind||prev[i]===-1)) {
   let len=0,j=i;while(j!==-1&&seen[j]!==gen){seen[j]=gen;len++;j=f[j];}
   if(j===i&&len<2)return false;
   v+=Math.max(len-2,0);if(v>4)return false;
 }return true;}
 function add(x,y){const v=x^1,w=tau[y]^1,z=tau[x];f[v]=y;f[w]=z;prev[y]=v;prev[z]=w;}
 function rem(x,y){const v=x^1,w=tau[y]^1,z=tau[x];f[v]=f[w]=-1;prev[y]=prev[z]=-1;}
 function sub(L,k,next){if(ret>=limit)return;if(k===L.length){const x=L.at(-1),y=L[0];add(x,y);visits++;if(budget())next();rem(x,y);return;}
  for(let j=k;j<L.length;j++){[L[j],L[k]]=[L[k],L[j]];const x=L[k-1],y=L[k];add(x,y);visits++;if(budget())sub(L,k+1,next);rem(x,y);[L[j],L[k]]=[L[k],L[j]];}}
 sub(slots.a,1,()=>sub(slots.b,1,()=>{ret++;schedules.push([slots.a.slice(),slots.b.slice()]);}));
 return {ret,visits,schedules};
}

function connected(w){const e=[...w].map((x,i)=>[bar[x],w[(i+1)%w.length]]);if(e.some(([a,b])=>a===b))throw Error("loop in reduced Whitehead graph");const S=new Set(["a"]);for(let i=0;i<4;i++)for(const [a,b] of e){if(S.has(a)||S.has(b)){S.add(a);S.add(b);}}return S.size===4;}
const K=new Map(),raw={};
for(const [A,B] of [[5,10],[7,8]])for(let k=5;k<=A;k++){const as=ss(A,k,1),bs=ss(B,k,0),t=A+"-"+B+"-"+k;raw[t]=new Set();for(const a of as)for(const b of bs){
 const w=can(a.map((v,i)=>(b[i]>0?"b":"B").repeat(Math.abs(b[i]))+(v>0?"a":"A").repeat(Math.abs(v))).join(""));
 if(raw[t].has(w))continue;raw[t].add(w);let f=alex(w);if(!sym(f))continue;let c=key(min(w));if(cutstats(c).length)throw Error("minimum pathway");if(!K.has(c))K.set(c,[]);K.get(c).push({w,f,k,A,B});
}}
const out=[];
for(const [c,Kc] of K){if(!connected(c))throw Error("unexpected disconnected minimum");const F=planarity_fast(c);if(F.ret)out.push({c,F,n:Kc.length,rep:Kc[0],all:Kc});}
const expected=["AAABaBabbbbaBaB","AAABaBabbbaBaB","AABaBAABabbbbaB","AABBAABaB","AABaBAABabbaB","AABAAbb","AAABaabbbaaB","AAABabbaBabbaB","AABaBAABabbbaB","AABabABaBAbaB","AABaBAbabABaB"];
const sum=[...K.values()].reduce((a,v)=>a+v.length,0);
if(Object.values(raw).map(v=>v.size).join(",")!=="1040,3610,4050,1050"||K.size!==180||sum!==664||out.map(x=>x.c).join()!==expected.join()||out.some(x=>x.n!==2||x.F.ret!==2||x.rep.A!==7||x.rep.B!==8))throw Error("unexpected exact classification");
for(const {F} of out)for(let j=0;j<2;j++)if(F.schedules[0][j].slice(1).reverse().join()!==F.schedules[1][j].slice(1).join()||F.schedules[0][j][0]!==F.schedules[1][j][0])throw Error("not simultaneous mirrors");
console.log(JSON.stringify({raw:Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,v.size])),reciprocal:[...K.values()].reduce((a,v)=>a+v.length,0),minima:K.size,out}));