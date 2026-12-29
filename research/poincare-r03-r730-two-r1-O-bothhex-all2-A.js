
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
 let lo=kind===211?lo211():kind===310?lo310():kind===220?lo220():combine(prism(),prism()),F=rings(lo),fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),L=(kind===211||kind==="prism")?6:8,long=F.filter(f=>f.slot.length===L);
 // all local sole-cap O+square models from true h1 mate pairing
 let tor=new Map;for(let X of long){let rr=[];for(let P of pairings(X.slot)){let M=Array(lo.length).fill(-1);for(let [x,y]of P)M[x]=y,M[y]=x;let fs=mid(lo,M,X.slot);if(!fs||fs.length!==L/2-1||fs.map(f=>f.codes.length).sort((a,b)=>a-b).join()!==[...Array(L/2-2).fill(4),8].join())continue;let O=fs.find(f=>f.codes.length===8),E=O.sides.map(side=>side.map(opp));let ids=E.map(side=>{let a=fm.get(side[0]/3|0),b=fm.get(side[1]/3|0);if(a!==b)throw Error("side cap mismatch");return a});rr.push({M,O,E,ids})}tor.set(X.id,rr)}
 let cache=new Map;
 function normal(a,b){let key=[a,b].sort((x,y)=>x-y).join();if(cache.has(key))return cache.get(key);let A=F[a],B=F[b],rr=[];if(a!==b&&A.slot.length===B.slot.length)for(let p of perm(B.slot)){let M=Array(lo.length).fill(-1);for(let j=0;j<p.length;j++)M[A.slot[j]]=p[j],M[p[j]]=A.slot[j];let fs=mid(lo,M,A.slot.concat(B.slot));if(fs&&fs.length===p.length&&fs.every(f=>f.codes.length===4))rr.push({M,fs})}cache.set(key,rr);return rr}
 let stats={tor:[...tor.values()].map(a=>a.length),pairs:0,all2:0,pairPerm:0,capPairs:0,normal:0,ucap:0,utyp:0,up:0},res=[],pa=[],cp=[],nn=[];
 for(let X of long)for(let Y of long.filter(x=>x.id>X.id)){
  for(let a of tor.get(X.id))for(let b of tor.get(Y.id)){stats.pairs++;if(a.ids.some(x=>x===X.id||x===Y.id)||b.ids.some(x=>x===X.id||x===Y.id))continue;stats.all2++;let pk=pairKey(X,Y,a,b);pa.push(pk);
   // W path all2: opposite h0 sides on exactly four square nodes.
   for(let p of perm([0,1,2,3])){stats.pairPerm++;let P=new Map,groups=new Map,good=true;for(let i=0;i<4;i++){let j=p[i],x=a.ids[i],y=b.ids[j];if(x===y||F[x].slot.length!==F[y].slot.length||(P.has(x)&&P.get(x)!==y)||(P.has(y)&&P.get(y)!==x)){good=false;break}P.set(x,y);P.set(y,x);let k=[x,y].sort((a,b)=>a-b).join();if(!groups.has(k))groups.set(k,{a:x,b:y,sets:[]});groups.get(k).sets.push(a.E[i].concat(b.E[j]))}
     if(!good)continue;stats.capPairs++;let G=[...groups.values()];cp.push([pk,sortJ(G.map(groupKey))]);let opts=G.map(g=>normal(g.a,g.b).flatMap(q=>{let hit=g.sets.map(s=>q.fs.find(f=>s.every(c=>f.codes.includes(c))));if(hit.some(x=>!x)||new Set(hit).size!==hit.length)return[];return[{M:q.M,S:hit.flatMap(f=>f.codes)}]}));if(opts.some(x=>!x.length))continue;
     let M=a.M.map((x,i)=>Math.max(x,b.M[i]));function rec(i,M,S){if(i<opts.length){for(let v of opts[i])rec(i+1,M.map((x,j)=>Math.max(x,v.M[j])),S.concat(v.S));return}stats.normal++;let C=a.O.codes.concat(b.O.codes,S),cy=caps(M,C),cap=!!cy&&cy.length===4&&cy.every(c=>c.length===4),ty=cap?cy.map(typ):[],typOK=cap&&!ty.includes('bad'),up=typOK&&partialUpper(M),cr=cy?sortJ(cy.map(c=>[ckeyA(c),typ(c)])):null;nn.push([pk,pKey(M),ord(C),cr,cap,typOK,up]);if(cap)stats.ucap++;if(typOK)stats.utyp++;if(up)stats.up++;}rec(0,M,[])
   }
  }
 }return {kind,stats,pa:sortJ(pa),cp:sortJ(cp),nn:sortJ(nn)};
}
return kinds.map(run)