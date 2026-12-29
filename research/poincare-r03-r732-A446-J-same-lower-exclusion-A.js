
function pKey(M){return M.flatMap((x,i)=>x>=i?[[i,x]]:[])}
function ord(a){return a.slice().sort((x,y)=>x-y)}
function sortJ(a){return a.slice().sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y)))}
function pairKey(X,Y,a,b){let M=a.M.map((x,i)=>Math.max(x,b.M[i]));return [X.id,Y.id,pKey(M),[ord(a.O.codes),ord(b.O.codes)]]}
function groupKey(g){return [Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.sets.map(ord))]}
function ckeyA(c){return ordCap(c.map(([z,e],i)=>[z,Math.min(e,c[(i+c.length-1)%c.length][1]),Math.max(e,c[(i+c.length-1)%c.length][1])]))}
function ordCap(c){return c.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])}

 const V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>(K(y)+3-(j-K(x)+3)%3)%3;
 function exp(orders,ends){let off=[0];for(let o of orders)off.push(off.at(-1)+o.length);let lo=Array(3*off.at(-1)).fill(-1);for(let v=0;v<orders.length;v++)for(let j=0;j<orders[v].length;j++){let a=off[v]+j,b=off[v]+(j+1)%orders[v].length;lo[3*a+1]=3*b+2;lo[3*b+2]=3*a+1;let e=orders[v][j],w=ends[e].find(x=>x!==v),l=orders[w].indexOf(e);lo[3*a]=3*(off[w]+l)}return lo}
 function lo310(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<[3,1,3,1][i];j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
 function lo211(){let ends=[],E=Array.from({length:4},()=>Array.from({length:4},()=>[]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<((i===0&&j===1)||(i===2&&j===3)?2:1);k++){E[i][j].push(ends.length);E[j][i].push(ends.length);ends.push([i,j])}let rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];return exp(rot.map((r,i)=>r.flatMap(j=>i<j?E[i][j]:[...E[i][j]].reverse())),ends)}
 function cube(){return exp([[0,1,2,3],[3,2,1,0]],Array.from({length:4},()=>[0,1]))}
 function combine(a,b){return a.concat(b.map(x=>a.length+x))}
 function rings(lo){let seen=new Set(),F=[];for(let i=0;i<lo.length;i++)if(!seen.has(i)){let a=[],x=i;do{seen.add(x);a.push(x);let y=lo[x];x=slot(V(y),(K(y)+2)%3)}while(x!==i);F.push({side:a,edge:a.map(x=>Math.min(x,lo[x])),slot:a.map(x=>slot(V(x),(K(x)+2)%3)),id:F.length})}return F}
 function mid(lo,M,I){
 let idx=new Map(I.map((x,i)=>[x,i])),N=2*I.length,h0=Array(N),h1=Array(N),e0=Array(N),C=Array(N);
 for(let i=0;i<I.length;i++)for(let p=0;p<2;p++){let x=I[i],j=(K(x)+1+p)%3,a=slot(V(x),3-K(x)-j),b=lo[a],y=slot(V(b),trans(a,K(x),b)),d=(trans(a,j,b)-K(y)+3)%3-1,l=idx.get(y);if(l===undefined||d<0||d>1)return null;h0[2*i+p]=2*l+d;e0[2*i+p]=Math.min(a,b);C[2*i+p]=3*x+j;let w=M[x],q=idx.get(w),f=(trans(x,j,w)-K(w)+3)%3-1;if(q===undefined||f<0||f>1)return null;h1[2*i+p]=2*q+f}
 let seen=new Set(),F=[];for(let i=0;i<N;i++)if(!seen.has(i)){let c=[],x=i;do{if(seen.has(x))return null;seen.add(x);c.push(x);x=h0[x];if(seen.has(x))return null;seen.add(x);c.push(x);x=h1[x]}while(x!==i);F.push({codes:c.map(x=>C[x]),ids:c.filter((_,i)=>!(i%2)).map(x=>e0[x]),sides:c.filter((_,i)=>!(i%2)).map(x=>[C[x],C[h0[x]]])})}return F;
 }
function perm(a){if(!a.length)return[[]];let r=[];for(let i=0;i<a.length;i++)for(let b of perm(a.filter((_,j)=>j!==i)))r.push([a[i],...b]);return r}
function caps(M,C){
 let map=new Map();for(let s of C){let x=s/3|0,j=s%3,o=3-K(x)-j,z=slot(V(x),o);if(!map.has(z))map.set(z,[]);map.get(z).push(x)}
 if([...map.values()].some(a=>a.length!==2||a[0]===a[1]))return null;
 let unused=new Set(map.keys()),out=[];
 while(unused.size){let z=unused.values().next().value,start=z,x=map.get(z)[0],first=x,c=[];
 do{if(!unused.has(z))return null;unused.delete(z);let y=M[x];if(y<0)return null;let w=slot(V(y),trans(x,K(z),y));if(!map.has(w)||!map.get(w).includes(y))return null;c.push([z,Math.min(x,y)]);x=map.get(w).find(a=>a!==y);z=w}while(z!==start||x!==first);out.push(c)}
 return out;
}
function typ(c){let vs=c.map(x=>V(x[0])),es=c.map(x=>x[1]);if(c.length!==4)return"bad";if(new Set(vs).size===4&&new Set(es).size===4)return"C";if(new Set(vs).size===2&&new Set(es).size===3&&[...new Set(vs)].every(v=>vs.filter(x=>x===v).length===2)&&es.filter(e=>es.filter(x=>x===e).length===2).length===2)return"D";return"bad"}
function partialUpper(M){
 let N=M.length/3,adj=Array.from({length:N},()=>[]);for(let x=0;x<M.length;x++){let y=M[x];if(y>=0&&x<y){adj[V(x)].push(V(y));adj[V(y)].push(V(x))}}
 let seen=new Set();for(let v=0;v<N;v++)if(!seen.has(v)&&adj[v].length){let q=[v],loops=0,par=false;seen.add(v);for(let i=0;i<q.length;i++){let x=q[i],a=adj[x],n=a.filter(y=>y===x).length;if(n>2)return false;if(n)loops++;let z=a.filter(y=>y!==x);if(new Set(z).size!==z.length)return false;if(n&&z.length>1)return false;for(let y of z)if(!seen.has(y)){seen.add(y);q.push(y)}}if(loops&&q.length>2)return false;if(!loops&&q.length>8)return false;
 // ordinary cube any connected no-loop subgraph bipartite; if no loops, could be dumbbell bridge on two verts, also bipartite.
 let col=new Map([[v,0]]);for(let x of q)for(let y of adj[x])if(y!==x){if(!col.has(y))col.set(y,1-col.get(x));else if(col.get(y)===col.get(x))return false}
 }
 return true;
}

function prism(){return exp([[0,1,2,3,4,5],[5,4,3,2,1,0]],Array.from({length:6},()=>[0,1]))}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
function pairings(a){if(!a.length)return [[]];let R=[];for(let j=1;j<a.length;j++)for(let p of pairings(a.filter((_,k)=>k!==0&&k!==j)))R.push([[a[0],a[j]],...p]);return R}
const opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)};

function cyclic(a,start,sgn){return Array.from({length:a.length},(_,i)=>a[(start+sgn*i+a.length*10)%a.length])}
function run(kind){
let lo0=kind===211?lo211():combine(prism(),prism()),N0=lo0.length/3,lo=combine(combine(lo0,cube()),cube()),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===6),external=F.filter(f=>V(f.slot[0])>=N0),ext1=external.filter(f=>V(f.slot[0])<N0+8),ext2=external.filter(f=>V(f.slot[0])>=N0+8);
let face0=ext1[0];let adj=ext1.find(f=>f.id!==face0.id&&f.slot.some(x=>face0.slot.some(y=>V(x)===V(y)))),oppface=ext1.find(f=>f.id!==face0.id&&f.slot.every(x=>face0.slot.every(y=>V(x)!==V(y))));
let inner=F.filter(f=>V(f.slot[0])<N0&&f.slot.length===4);
let choices=[];for(let [i,e]of inner.entries()){for(let f of inner.slice(i+1))choices.push([e,f]);choices.push([e,face0])}choices.push([face0,adj],[face0,oppface],[face0,ext2[0]]);
function native(M,I){let fs=mid(lo,M,I);if(!fs)return;let h=fs.filter(x=>x.codes.length===6).sort((a,b)=>ord(a.codes).join().localeCompare(ord(b.codes).join())).map(f=>{let E=f.sides.map(s=>s.map(opp)),ids=E.map(s=>{let a=fm.get(s[0]/3|0);if(a!==fm.get(s[1]/3|0))throw Error("side");return a});return {f,E,ids}});return{M,fs,h}}
function locT(X){let out=[];for(let p of pairings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of p)M[x]=y,M[y]=x;let n=native(M,X.slot);if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="6,6")out.push(n)}return out}
function locA(Y,e,f){let out=[],seen=new Set;for(let shift=0;shift<6;shift++)for(let s of [1,-1])for(let t1=0;t1<4;t1++)for(let t2=0;t2<4;t2++)for(let d1 of [1,-1])for(let d2 of [1,-1]){
let C=cyclic(Y.slot,shift,s),E=cyclic(e.slot,t1,d1),G=cyclic(f.slot,t2,d2),M=Array(lo.length).fill(-1);
for(let i=0;i<3;i++)M[C[i]]=E[i],M[E[i]]=C[i],M[C[i+3]]=G[i],M[G[i]]=C[i+3];M[E[3]]=G[3];M[G[3]]=E[3];
let k=pKey(M).join();if(seen.has(k))continue;seen.add(k);let n=native(M,Y.slot.concat(e.slot,f.slot));if(n&&n.fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()==="4,4,4,4,6,6")out.push(n)}return out}
let cache=new Map;function normal(a,b){let k=[a,b].sort((x,y)=>x-y).join();if(cache.has(k))return cache.get(k);let A=F[a],B=F[b],rr=[];if(a!==b&&A.slot.length===B.slot.length)for(let p of perm(B.slot)){let M=Array(lo.length).fill(-1);for(let j=0;j<p.length;j++)M[A.slot[j]]=p[j],M[p[j]]=A.slot[j];let fs=mid(lo,M,A.slot.concat(B.slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))rr.push({M,fs})}cache.set(k,rr);return rr}
// coherent actual lower labels, owner of each connected lower sphere
let lab=Array(lo.length/3),owner=Array(lo.length/3),oid=0;for(let v=0;v<lab.length;v++)if(!lab[v]){lab[v]=[0,1,2];owner[v]=oid++;let q=[v];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=Array(3);for(let j=0;j<3;j++)L[trans(x,j,y)]=lab[u][j];if(!lab[w]){lab[w]=L;owner[w]=owner[u];q.push(w)}else if(L.join()!=lab[w].join())throw Error("coherent label")}}
let stats={cho:choices.length,locT:0,locA:0,pairs:0,perm:0,capPair:0,normal:0,cap:0,typ:0,up:0,},cp=new Map,nn=new Map;const pack=x=>x.map(n=>n.toString(36).padStart(2,"0")).join("");let key=(B,M)=>pack([B.X,B.Y,B.e,B.f])+":"+pack(pKey(M).flat()),emit=(m,k)=>m.set(k,(m.get(k)||0)+1);
for(let X of long)for(let Y of long.filter(f=>f.id!==X.id)){
let J=long.filter(f=>f.id!==X.id&&f.id!==Y.id);if(owner[V(J[0].slot[0])]!==owner[V(J[1].slot[0])])continue;let TT=locT(X);stats.locT+=TT.length;for(let [e,f]of choices){let AA=locA(Y,e,f);stats.locA+=AA.length;for(let a of TT)for(let bc of AA)for(let sw of [0,1]){let b={...bc,h:sw?bc.h.slice().reverse():bc.h};stats.pairs++;for(let p of perm([0,1,2]))for(let q of perm([0,1,2])){stats.perm++;let P=new Map,G=new Map,used=new Set,bhits=[[],[]],ok=true;for(let w=0;w<2;w++)for(let i=0;i<3;i++){if(!ok)break;let j=[p,q][w][i],x=a.h[w].ids[i],y=b.h[w].ids[j],S=a.h[w].E[i].concat(b.h[w].E[j]);if(x===X.id||y===X.id||x===y){ok=false;break}
let inA=[Y.id,e.id,f.id],hX=inA.includes(x),hY=inA.includes(y);if(hX||hY){if(!hX||!hY){ok=false;break}let hit=b.fs.find(f=>f.codes.length===4&&S.every(z=>f.codes.includes(z)));if(!hit||used.has(hit)){ok=false;break}used.add(hit);bhits[w].push(...hit.codes);continue}
if(F[x].slot.length!==F[y].slot.length||(P.has(x)&&P.get(x)!==y)||(P.has(y)&&P.get(y)!==x)){ok=false;break}
P.set(x,y);P.set(y,x);let k=[x,y].sort((a,b)=>a-b).join();if(!G.has(k))G.set(k,{a:x,b:y,S:[]});G.get(k).S.push([w,S])}
if(!ok)continue;stats.capPair++;let B={X:X.id,Y:Y.id,e:e.id,f:f.id},M0=a.M.map((x,i)=>Math.max(x,b.M[i]));emit(cp,key(B,M0)+":"+bhits.map(x=>pack(ord(x))).join("/")+":"+sortJ([...G.values()].map(g=>[Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.S.map(([w,s])=>[w,ord(s)]))])).map(g=>pack([g[0],g[1]])+"/"+g[2].map(([w,s])=>pack([w,...s])).join(".")).join("|"));let opt=[...G.values()].map(g=>normal(g.a,g.b).flatMap(n=>{let hit=g.S.map(([w,s])=>n.fs.find(f=>s.every(x=>f.codes.includes(x))));if(hit.some(x=>!x)||new Set(hit).size!==hit.length)return [];let S=[[],[]];for(let i=0;i<hit.length;i++)S[g.S[i][0]].push(...hit[i].codes);return [{M:n.M,S}]}));if(opt.some(x=>!x.length))continue;
let M=a.M.map((x,i)=>Math.max(x,b.M[i]));function rec(i,M,S){if(i<opt.length){for(let v of opt[i])rec(i+1,M.map((x,j)=>Math.max(x,v.M[j])),[S[0].concat(v.S[0]),S[1].concat(v.S[1])]);return}stats.normal++;
let C=[0,1].map(w=>a.h[w].f.codes.concat(b.h[w].f.codes,bhits[w],S[w])),cy=C.map(c=>caps(M,c));let ca=cy.every(c=>c&&c.length===3&&c.every(x=>x.length===4)),ty=ca&&cy.every(c=>c.every(x=>typ(x)==="C")),up=ty&&partialUpper(M);if(ca)stats.cap++;if(ty)stats.typ++;if(up)stats.up++;emit(nn,key(B,M)+":"+C.map(x=>pack(ord(x))).join("/")+":"+[Number(ca),Number(ty),Number(up)].join("")+":"+(ca?cy.map(c=>sortJ(c.map(ckeyA)).map(x=>pack(x.flat())).join(".")).join("/"):""));}rec(0,M,[[],[]])
}}}}
return {kind,stats,cp:[...cp].sort((a,b)=>a[0].localeCompare(b[0])),nn:[...nn].sort((a,b)=>a[0].localeCompare(b[0]))}}
return [211,"prism"].map(run);