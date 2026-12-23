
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
function cutstats(w){let n=w.length;const E=[...w].map((x,i)=>[bar[x],w[(i+1)%n]]);const conn=new Set(["a"]);for(let i=0;i<4;i++)for(const [x,y] of E){if(conn.has(x))conn.add(y);if(conn.has(y))conn.add(x);}if(conn.size!==4)throw Error("disconnected representative "+w);let out=[];for(const x of "aAbB"){const o=[..."aAbB"].filter(y=>y!==x&&y!==bar[x]);const d=E.filter(e=>e.includes(x)).length;for(let k=0;k<4;k++){const S=new Set([x,...o.filter((_,i)=>k>>i&1)]);const t=E.filter(([u,v])=>S.has(u)!==S.has(v)).length;if(t<d)out.push({x,k,d,t})}}return out}
function planarity(w){let n=w.length;let ports=[...w].map((x,i)=>x===x.toLowerCase()?[(2*i+2*n-1)%(2*n),2*i]:[2*i,(2*i+2*n-1)%(2*n)]),L={a:[],b:[]};[...w].forEach((x,i)=>L[x.toLowerCase()].push(i));let r=new Int32Array(2*n),seen=new Uint8Array(2*n),f0=0,ret=false;function reg(I){for(let i=0;i<I.length;i++){let u=I[i],v=I[(i+1)%I.length];r[ports[u][0]]=ports[v][0];r[ports[v][1]]=ports[u][1];}}
function perm(I,i,fn){if(ret)return;if(i>=I.length){fn(I);return}for(let j=i;j<I.length;j++){[I[i],I[j]]=[I[j],I[i]];perm(I,i+1,fn);[I[i],I[j]]=[I[j],I[i]];}}
perm(L.a,1,I=>{reg(I);perm(L.b,1,J=>{reg(J);seen.fill(0);let f=0;for(let i=0;i<2*n;i++)if(!seen[i]){f++;let j=i;do{seen[j]=1;j=r[j^1]}while(j!==i)}f0=Math.max(f0,f);if(f===n-2)ret=true})});return {ret,f0};}
function key(w){let M=[];for(let n=0;n<4;n++)M.push(can([...w].map(l=>n&(l.toLowerCase()==="a"?1:2)?bar[l]:l).join("")));return M.sort()[0];}
const k0=new Map(),rowCounts={},raw={4:new Set(),5:new Set()};
for(let k=4;k<=5;k++){const as=ss(5,k,1), bs=ss(8,k,0);for(const a of as)for(const b of bs){const w=can(a.map((v,i)=>(b[i]>0?"b":"B").repeat(Math.abs(b[i]))+(v>0?"a":"A").repeat(Math.abs(v))).join(""));raw[k].add(w);if(k0.has(w))continue;const A=alex(w);if(!sym(A))continue;let m=min(w);k0.set(w,{m,ak:key(m),A,k});rowCounts[k]=(rowCounts[k]||0)+1;}}
const S=new Map();for(const [w,o] of k0){if(!S.has(o.ak))S.set(o.ak,[]);S.get(o.ak).push({w,...o})}
let out=[];for(const [z,O] of S){const c=cutstats(z);if(c.length){out.push({z,c,...O[0],multiplicity:O.length});continue;}const a=planarity(z);out.push({z,a,...O[0],multiplicity:O.length});}
console.log(JSON.stringify({rawCounts:Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,v.size])),rowCounts,out}));
{
  const R=W=>{const t=[];for(const j of W){if(t.at(-1)===-j)t.pop();else t.push(j);}return t;};
  const inv=W=>W.slice().reverse().map(i=>-i), rows=[[2],[3],[4],[-1,2,-3,4]];
  const phi=W=>R(W.flatMap(j=>j>0?rows[j-1]:inv(rows[-j-1])));
  const C=[-4,3,-2,1,4,-3,2,-1];
  let A=[[1],[2],[3],[4]];for(let k=0;k<10;k++)A=A.map(phi);
  for(let i=0;i<4;i++)if(A[i].join()!==R([...C,i+1,...inv(C)]).join())throw Error("monodromy power");
}