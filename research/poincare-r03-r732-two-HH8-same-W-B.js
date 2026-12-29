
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
 
const I3=(v,k)=>3*v+k, VX=x=>Math.floor(x/3), AX=x=>x%3;
function transported(a,k,b){return (AX(a)+AX(b)-k+6)%3}
function sectorSteps(lo,M,s){let x=VX(s),j=AX(s),v=VX(x),k=AX(x),o=3-j-k,h=I3(v,o),l=lo[h],y=M[x];if(y==null||y<0)return null;let t0=I3(VX(l),transported(h,k,l)),q0=transported(h,j,l),q1=transported(x,j,y);return {neg:I3(t0,q0),pos:I3(y,q1),nEdge:Math.min(h,l),pEdge:Math.min(x,y)}}
function fB(lo,M,I){let all=new Set;for(let x of I)for(let j=0;j<3;j++)if(j!==AX(x))all.add(I3(x,j));let rec=new Map;for(let s of all){let e=sectorSteps(lo,M,s);if(!e||!all.has(e.neg)||!all.has(e.pos))return null;rec.set(s,e)}let used=new Set,fs=[];for(let s of all)if(!used.has(s)){let q=[s],side=[];used.add(s);for(let v of q){let e=rec.get(v);if(v<e.neg)side.push([v,e.neg]);for(let w of[e.neg,e.pos])if(!used.has(w)){used.add(w);q.push(w)}}if(side.length*2!==q.length)return null;fs.push({codes:q.slice().sort((x,y)=>x-y),sides:side.sort((a,b)=>a[0]-b[0])})}return fs}
function capsB(lo,M,C){let adj=new Map,by=new Set(C);for(let s of by){let x=VX(s),j=AX(s),o=3-AX(x)-j,z=I3(VX(x),o),e=sectorSteps(lo,M,s);if(!e||!by.has(e.pos))return null;let y=VX(e.pos),v=I3(VX(y),transported(x,o,y));if(!adj.has(z))adj.set(z,[]);adj.get(z).push([v,e.pEdge])}
if([...adj.values()].some(v=>v.length!==2))return null;let done=new Set,cs=[];for(let z of adj.keys())if(!done.has(z)){let q=[z];done.add(z);for(let v of q)for(let [w,e] of adj.get(v)){if(!adj.has(w))return null;if(!adj.get(w).some(t=>t[0]===v&&t[1]===e))return null;if(!done.has(w)){done.add(w);q.push(w)}}
let edgeCounts=new Map;for(let v of q)for(let [w,e] of adj.get(v))edgeCounts.set(e,(edgeCounts.get(e)||0)+1);let vs=q.map(VX),es=[...edgeCounts.values()];let ty=q.length===4&&new Set(vs).size===4&&es.length===4&&es.every(n=>n===2)?"C":q.length===4&&new Set(vs).size===2&&es.sort((a,b)=>a-b).join()==="2,2,4"&&vs.filter(v=>v===vs[0]).length===2?"D":"bad";
cs.push({vertices:q.slice().sort((a,b)=>a-b),edges:[...edgeCounts].sort((a,b)=>a[0]-b[0]),detail:ordCap(q.map(z=>[z,...ord(adj.get(z).map(a=>a[1]))])),ty})
}return cs}
function partialB(M){let N=M.length/3|0,rows=Array.from({length:N},()=>[]);for(let x=0;x<M.length;x++)if(M[x]>=0&&M[x]>=x){let v=VX(x),w=VX(M[x]);rows[v].push(w);rows[w].push(v)}let col=new Map;for(let v=0;v<N;v++)if(!col.has(v)){let q=[v],loops=0;col.set(v,0);for(let x of q){let a=rows[x],n=a.filter(y=>y===x).length,rest=a.filter(y=>y!==x);if(n>2||(n&&rest.length>1)||new Set(rest).size!==rest.length)return false;if(n)loops++;for(let y of rest){if(!col.has(y)){col.set(y,1-col.get(x));q.push(y)}else if(col.get(y)===col.get(x))return false}}if(loops?q.length>2:q.length>8)return false}return true}
function matchings(a){let M=[];function rec(todo,p){if(!todo.length){M.push(p.slice());return}let x=todo[0];for(let y of todo.slice(1))rec(todo.filter(z=>z!==x&&z!==y),p.concat([[x,y]]))}rec(a,[]);return M}
function bij(a){let R=[];function rec(todo,p){if(!todo.length){R.push(p.slice());return}for(let x of todo)rec(todo.filter(y=>y!==x),p.concat(x))}rec(a,[]);return R}
function prism(){return exp([[0,1,2,3,4,5],[5,4,3,2,1,0]],Array.from({length:6},()=>[0,1]))}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
function opposite(s){let x=VX(s),j=AX(s);return I3(I3(VX(x),j),AX(x))}
function run(kind){
let lo=kind===220?lo220():lo310(),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),long=F.filter(f=>f.slot.length===8);
function local(A){let out=[];for(let p of matchings(A.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of p)M[x]=y,M[y]=x;let fs=fB(lo,M,A.slot);if(!fs||fs.map(x=>x.codes.length).sort((a,b)=>a-b).join()!=="4,6,6")continue;let hh=fs.filter(x=>x.codes.length===6).sort((a,b)=>a.codes.join().localeCompare(b.codes.join())),h=hh.map(f=>f.sides.map(s=>{let v=s.map(opposite),k=fm.get(VX(v[0]));if(k!==fm.get(VX(v[1])))throw Error("cap");return{k,v}}));out.push({M,h,C:hh.flatMap(f=>f.codes),S:fs.find(f=>f.codes.length===4).codes})}return out}
let cache=new Map;function normal(a,b){if(a>b)[a,b]=[b,a];let k=a+","+b;if(cache.has(k))return cache.get(k);let R=[];if(a!==b)for(let p of bij(F[b].slot)){let M=Array(lo.length).fill(-1);for(let i=0;i<p.length;i++)M[F[a].slot[i]]=p[i],M[p[i]]=F[a].slot[i];let fs=fB(lo,M,F[a].slot.concat(F[b].slot));if(fs&&fs.length===4&&fs.every(f=>f.codes.length===4))R.push({M,fs})}cache.set(k,R);return R}
let A=local(long[0]),B=local(long[1]),stats={local:[A.length,B.length],pair:0,perm:0,capPair:0,normal:0,cap:0,typ:0,distinct:0,up:0},rows=[],cp=[],nn=[];
for(let a of A)for(let b of B){stats.pair++;for(let p of bij([0,1,2]))for(let q of bij([0,1,2])){stats.perm++;let G=new Map,P=Array(F.length).fill(-1),extra=[[],[]],ext=0,ok=true;
for(let w=0;w<2;w++){let t=[a,b][w],s=[a,b][1-w].S,y=long[1-w].id,pl=[p,q][w];for(let i=0;i<3;i++){let x=t.h[0][i],v=t.h[1][pl[i]],z=x.v.concat(v.v);
if(x.k===y||v.k===y){if(x.k!==y||v.k!==y||ext||z.some(x=>!s.includes(x))||new Set(z).size!==4){ok=false;break}extra[w]=s;ext++;continue}
if(x.k===v.k||F[x.k].slot.length!==4||F[v.k].slot.length!==4||(P[x.k]>=0&&P[x.k]!==v.k)||(P[v.k]>=0&&P[v.k]!==x.k)){ok=false;break}
P[x.k]=v.k;P[v.k]=x.k;let k=[x.k,v.k].sort((a,b)=>a-b).join();if(!G.has(k))G.set(k,{a:x.k,b:v.k,s:[]});G.get(k).s.push([w,z])
}if(!ok)break}
if(!ok||kind===310&&ext!==1||kind===220&&ext!==0)continue;stats.capPair++;
cp.push([pKey(a.M.map((x,i)=>Math.max(x,b.M[i]))),extra.map(ord),sortJ([...G.values()].map(g=>[Math.min(g.a,g.b),Math.max(g.a,g.b),sortJ(g.s.map(([w,v])=>[w,ord(v)]))]))]);
let opts=[...G.values()].map(g=>normal(g.a,g.b).flatMap(n=>{let hit=g.s.map(([w,v])=>n.fs.findIndex(f=>v.every(x=>f.codes.includes(x))));if(hit.includes(-1)||new Set(hit).size!==hit.length)return [];let S=[[],[]];for(let j=0;j<hit.length;j++)S[g.s[j][0]].push(...n.fs[hit[j]].codes);return [{M:n.M,S}]}));if(opts.some(o=>!o.length))continue;
function go(i,M,S){if(i<opts.length){for(let o of opts[i])go(i+1,M.map((x,j)=>x<0?o.M[j]:x),[S[0].concat(o.S[0]),S[1].concat(o.S[1])]);return}stats.normal++;
let C=[0,1].map(w=>[a,b][w].C.concat(S[w],extra[w])),cs=C.map(c=>capsB(lo,M,c));let ca=cs.every(c=>c&&c.length===3&&c.every(f=>f.vertices.length===4)),ty=ca&&cs.every(c=>c.every(f=>f.ty!=="bad")&&c.filter(f=>f.ty==="D").length===1),z=ty?cs.flat().flatMap(f=>f.vertices):[],dis=ty&&new Set(z).size===z.length,up=dis&&partialB(M),row=[pKey(M),C.map(ord),ca?cs.map(c=>sortJ(c.map(f=>[f.detail,f.ty]))):null,ca,ty,dis,up];nn.push(row);if(ca)stats.cap++;if(ty)stats.typ++;if(dis)stats.distinct++;if(up){stats.up++;rows.push(row.slice(0,3))}
}go(0,a.M.map((x,i)=>x<0?b.M[i]:x),[[],[]])
}}
return {kind,stats,cp:sortJ(cp),nn:sortJ(nn),rows:sortJ(rows)}}
function decode(rows){let F=rings(lo220()),out=[];for(let r of rows){let M=new Map,rp=Array.from({length:16},(_,i)=>i);function find(x){while(rp[x]!==x)x=rp[x];return x}for(let [x,y]of r[0]){M.set(x,y).set(y,x);rp[find(VX(x))]=find(VX(y))}let un=F.filter(f=>f.slot.every(x=>!M.has(x))),assigned=[];for(let f of F.filter(f=>f.slot.length===4&&f.slot.every(x=>M.has(x)))){let ids=new Set(f.slot.map(x=>F.findIndex(g=>g.slot.includes(M.get(x)))));if(ids.size!==1)throw Error("cap partner");assigned.push([f.id,[...ids][0]])}let cs=new Map;for(let i=0;i<16;i++){let v=find(i);if(!cs.has(v))cs.set(v,{q:[],miss:[],edge:0,loop:false,perCap:un.map(()=>0)});let c=cs.get(v);c.q.push(i);for(let j=0;j<3;j++){let x=3*i+j;if(!M.has(x))c.miss.push(x)}for(let j=0;j<un.length;j++)c.perCap[j]+=un[j].slot.filter(x=>VX(x)===i).length}
for(let [x,y]of r[0]){let c=cs.get(find(VX(x)));c.edge++;if(VX(x)===VX(y))c.loop=true}out.push({un:un.map(f=>[f.id,f.slot]),assigned,cs:[...cs.values()].sort((a,b)=>a.q[0]-b.q[0])})}return out}
let out=[310,220].map(run);out[1].diag=decode(out[1].rows);return out;