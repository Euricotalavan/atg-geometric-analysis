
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
function run(kind){
let lo=kind===220?lo220():lo310(),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===8);
function loc(X){let rr=[];for(let P of pairings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of P)M[x]=y,M[y]=x;let fs=mid(lo,M,X.slot);if(!fs||fs.map(f=>f.codes.length).sort((a,b)=>a-b).join()!=="4,6,6")continue;let h=fs.filter(f=>f.codes.length===6).sort((a,b)=>ord(a.codes).join().localeCompare(ord(b.codes).join())).map(f=>{let E=f.sides.map(s=>s.map(opp)),ids=E.map(s=>{let x=fm.get(s[0]/3|0);if(x!==fm.get(s[1]/3|0))throw Error("bad cap");return x});return {f,E,ids}});rr.push({M,h,S:fs.find(f=>f.codes.length===4)})}return rr}
let cache=new Map;function normal(a,b){let k=[a,b].sort((x,y)=>x-y).join();if(cache.has(k))return cache.get(k);let A=F[a],B=F[b],rr=[];if(a!==b&&A.slot.length===B.slot.length)for(let p of perm(B.slot)){let M=Array(lo.length).fill(-1);for(let j=0;j<p.length;j++)M[A.slot[j]]=p[j],M[p[j]]=A.slot[j];let fs=mid(lo,M,A.slot.concat(B.slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))rr.push({M,fs})}cache.set(k,rr);return rr}
let A=loc(long[0]),B=loc(long[1]),stats={local:[A.length,B.length],pair:0,perm:0,capPair:0,normal:0,cap:0,typ:0,distinct:0,up:0},rows=[],cp=[],nn=[];
for(let a of A)for(let b of B){stats.pair++;for(let p of perm([0,1,2]))for(let q of perm([0,1,2])){stats.perm++;let P=new Map,G=new Map,ok=true,usedS=[[],[]],extCount=0;for(let w=0;w<2;w++){let t=[a,b][w],L=t.h[0],R=t.h[1],permw=[p,q][w],X=long[w].id,Y=long[1-w].id,other=[a,b][1-w].S;for(let i=0;i<3;i++){let j=permw[i],x=L.ids[i],y=R.ids[j],S=L.E[i].concat(R.E[j]);if(x===Y||y===Y){if(x!==Y||y!==Y||extCount||S.some(z=>!other.codes.includes(z))||new Set(S).size!==4){ok=false;break}extCount++;usedS[w]=other.codes;continue}if(x===y||F[x].slot.length!==4||F[y].slot.length!==4||(P.has(x)&&P.get(x)!==y)||(P.has(y)&&P.get(y)!==x)){ok=false;break}P.set(x,y);P.set(y,x);let k=[x,y].sort((a,b)=>a-b).join();if(!G.has(k))G.set(k,{a:x,b:y,S:[]});G.get(k).S.push({w,s:S})}if(!ok)break}
if(!ok||kind===310&&extCount!==1||kind===220&&extCount!==0)continue;stats.capPair++;cp.push([pKey(a.M.map((x,i)=>Math.max(x,b.M[i]))),usedS.map(ord),sortJ([...G.values()].map(g=>[Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.S.map(x=>[x.w,ord(x.s)]))]))]);
let opt=[...G.values()].map(g=>normal(g.a,g.b).flatMap(n=>{let hit=g.S.map(x=>n.fs.find(f=>x.s.every(s=>f.codes.includes(s))));if(hit.some(x=>!x)||new Set(hit).size!==hit.length)return [];return [{M:n.M,h:[0,1].map(w=>hit.flatMap((f,i)=>g.S[i].w===w?f.codes:[]))}]}));if(opt.some(x=>!x.length))continue;
let M=a.M.map((x,i)=>Math.max(x,b.M[i]));function rec(i,M,S){if(i<opt.length){for(let v of opt[i])rec(i+1,M.map((x,j)=>Math.max(x,v.M[j])),S.map((s,w)=>s.concat(v.h[w])));return}stats.normal++;let C=[0,1].map(w=>[a,b][w].h.flatMap(f=>f.f.codes).concat(S[w],usedS[w]));let cy=C.map(c=>caps(M,c));let ca=cy.every(c=>c&&c.length===3&&c.every(x=>x.length===4)),ty=ca&&cy.every(c=>c.every(x=>typ(x)!=="bad")&&c.filter(x=>typ(x)==="D").length===1),z=ty?cy.flat(1).flatMap(c=>c.map(x=>x[0])):[],dis=ty&&new Set(z).size===z.length,up=dis&&partialUpper(M),row=[pKey(M),C.map(ord),ca?cy.map(c=>sortJ(c.map(x=>[ckeyA(x),typ(x)]))):null,ca,ty,dis,up];nn.push(row);if(ca)stats.cap++;if(ty)stats.typ++;if(dis)stats.distinct++;if(up){stats.up++;rows.push(row.slice(0,3))}}rec(0,M,[[],[]])
}}
return {kind,stats,cp:sortJ(cp),nn:sortJ(nn),rows:sortJ(rows)}}
function decode(rows){let lo=lo220(),F=rings(lo),out=[];let fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id])));for(let r of rows){let M=Array(48).fill(-1);for(let [x,y]of r[0])M[x]=y,M[y]=x;let un=F.filter(f=>f.slot.every(x=>M[x]<0));let assigned=F.filter(f=>f.slot.length===4&&f.slot.every(x=>M[x]>=0)).map(f=>{let s=new Set(f.slot.map(x=>fm.get(M[x])));if(s.size!==1||s.has(undefined))throw Error(JSON.stringify({f:f.id,M:f.slot.map(x=>M[x]),row:r[0]}));return[f.id,[...s][0]]});let G=Array.from({length:16},()=>[]);for(let [x,y]of r[0])G[V(x)].push(V(y)),G[V(y)].push(V(x));let vis=new Set,cs=[];for(let i=0;i<16;i++)if(!vis.has(i)){let q=[i];vis.add(i);for(let j of q)for(let k of G[j])if(!vis.has(k)){vis.add(k);q.push(k)}cs.push(q.sort((a,b)=>a-b))}
out.push({un:un.map(f=>[f.id,f.slot]),assigned,cs:cs.map(q=>({q,miss:q.flatMap(v=>[0,1,2].map(k=>3*v+k).filter(x=>M[x]<0)),edge:q.reduce((s,v)=>s+G[v].length,0)/2,loop:q.some(v=>G[v].includes(v)),perCap:un.map(f=>f.slot.filter(x=>q.includes(V(x))).length)}))})}return out}
let out=[310,220].map(run);out[1].diag=decode(out[1].rows);return out;