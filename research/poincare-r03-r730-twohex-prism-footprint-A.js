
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
const lo=combine(prism(),prism()),F=rings(lo);
let rows=records.filter(r=>r[6]),out=[];
for(let r of rows){
 let pk=r[0],M=Array(lo.length).fill(-1);for(let [a,b] of r[1])M[a]=b,M[b]=a;
 let cy=caps(M,r[2]),capMap=new Map;for(let [i,c] of cy.entries())for(let [z,e] of c){if(capMap.has(z))throw Error("repeat cap point");capMap.set(z,i)}
 let capsCanon=cy.map(c=>c.map(x=>x[0]).sort((a,b)=>a-b));let ext=pk.slice(0,2),ts=[],inc=[],phys=new Map;
 for(let i=0;i<2;i++){let faces=mid(lo,M,F[ext[i]].slot),O=faces.find(f=>f.codes.length===8),S=faces.find(f=>f.codes.length===4),ids=new Map([[O,0],[S,1]]);
    for(let f of [O,S])for(let s of f.codes){let x=s/3|0,z=3*V(x)+s%3;if(phys.has(z))throw Error("repeat T physical vertex");phys.set(z,2*i+ids.get(f))}
    let d=[];
    for(let j=1;j<O.codes.length;j+=2){let s=O.codes[j],t=O.codes[(j+1)%O.codes.length],x=s/3|0,y=t/3|0,ox=3-K(x)-s%3,oy=3-K(y)-t%3,z=3*V(x)+ox,w=3*V(y)+oy,g=3*x+ox,h=3*y+oy,cap=capMap.get(z);if(M[x]!==y||cap===undefined||capMap.get(w)!==cap)throw Error("cap endpoint");let n=O.codes.includes(g)?0:S.codes.includes(g)?1:-1;if(n<0||(n===0?!O.codes.includes(h):!S.codes.includes(h)))throw Error("strip endpoint");d.push({e:Math.min(x,y),z:[z,w].sort((a,b)=>a-b),cap:capsCanon[cap],strip:2*i+n});inc.push({e:Math.min(x,y),z,w,cap,strip:2*i+n,i})}
    if(d.length!==4||d[0].strip!==d[2].strip||d[1].strip!==d[3].strip||d[0].strip===d[1].strip)throw Error("interleave");ts.push(d);
 }
 // actual U/T footprint graph
 let Wsets=Array.from({length:4},()=>[]),Ssets=Array.from({length:4},()=>[]),pc=new Set;for(let x of inc){Wsets[x.cap].push(x.strip);Ssets[x.strip].push(x.cap);pc.add(x.z+"|"+x.strip);pc.add(x.w+"|"+x.strip)}
 if(Wsets.some(s=>s.length!==2||new Set(s).size!==2||(s[0]/2|0)===(s[1]/2|0))||Ssets.some(s=>s.length!==2||new Set(s).size!==2))throw Error("degree graph");
 // physical point coincidences between any selected T disk and any actual U disk only at indicated side endpoints
 for(let [z,strip]of phys)if(capMap.has(z)&&!pc.has(z+"|"+strip))throw Error("extra corner");
 let seen=new Set,comp=[];for(let v=0;v<8;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let x of q){let nxt=x<4?Wsets[x].map(y=>y+4):Ssets[x-4];for(let y of nxt)if(!seen.has(y)){seen.add(y);q.push(y)}}if(q.length!==4)throw Error("not two annuli");comp.push({U:q.filter(x=>x<4).map(x=>capsCanon[x]).sort((a,b)=>a.join().localeCompare(b.join())),strips:q.filter(x=>x>=4).map(x=>x-4).sort((a,b)=>a-b)})}
 out.push({pair:pk,match:r[1],D:ts,annuli:comp.sort((a,b)=>a.strips.join().localeCompare(b.strips.join())),cornerContacts:[...pc].sort()})
}
return out;
