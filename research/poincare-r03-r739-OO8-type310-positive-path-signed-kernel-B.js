function ord(a){return a.slice().sort((x,y)=>x-y)}function ordCap(c){return c.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])}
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

function mid(lo,M,I){return fB(lo,M,I)}
function perm(a){if(!a.length)return[[]];let r=[];for(let i=0;i<a.length;i++)for(let b of perm(a.filter((_,j)=>j!==i)))r.push([a[i],...b]);return r}
function typ(c){return c.type}
function partialUpper(M){
 let N=M.length/3,adj=Array.from({length:N},()=>[]);for(let x=0;x<M.length;x++){let y=M[x];if(y>=0&&x<y){adj[V(x)].push(V(y));adj[V(y)].push(V(x))}}
 let seen=new Set();for(let v=0;v<N;v++)if(!seen.has(v)&&adj[v].length){let q=[v],loops=0,par=false;seen.add(v);for(let i=0;i<q.length;i++){let x=q[i],a=adj[x],n=a.filter(y=>y===x).length;if(n>2)return false;if(n)loops++;let z=a.filter(y=>y!==x);if(new Set(z).size!==z.length)return false;if(n&&z.length>1)return false;for(let y of z)if(!seen.has(y)){seen.add(y);q.push(y)}}if(loops&&q.length>2)return false;if(!loops&&q.length>8)return false;
 // ordinary cube any connected no-loop subgraph bipartite; if no loops, could be dumbbell bridge on two verts, also bipartite.
 let col=new Map([[v,0]]);for(let x of q)for(let y of adj[x])if(y!==x){if(!col.has(y))col.set(y,1-col.get(x));else if(col.get(y)===col.get(x))return false}
 }
 return true;
}


const F=[[6,8,10,0],[2,1,11,9],[12,14,4,3],[7,5,15,13],[0,1,2,3,4,5,7,6],[1,0,10,11],[3,2,9,8,6,7,13,12],[5,4,14,15],[8,9,11,10],[12,13,15,14]],rho=[1,2,3,0,5,6,7,4,9,8,11,10,13,12,15,14];
function signedOK(S,k){
let list=[],F=S.F,N=S.N;
for(let mask=0;mask<(1<<((N-16)/8+1));mask++){if(!S.allowed.includes(mask&1))continue;let nb=Array.from({length:N},()=>new Map);F.forEach((f,i)=>{let frame=i<10?0:1+((i-10)/6|0),a=mask>>frame&1?f.slice().reverse():f;for(let j=0;j<a.length;j++){let v=a[j],p=a[(j+a.length-1)%a.length],q=a[(j+1)%a.length];nb[v].set(p,q)}});let ord=nb.map(m=>{let u=Math.min(...m.keys()),v=m.get(u),w=m.get(v);if(m.get(w)!==u)throw"ring";return[u,v,w]}),lo=ord.flatMap((a,v)=>a.map(w=>3*w+ord[w].indexOf(v)));
let slots=F.map(f=>Object.fromEntries(f.map((v,j)=>[v,3*v+ord[v].findIndex(w=>w!==f[(j+1)%f.length]&&w!==f[(j+f.length-1)%f.length])]))),M=Array(3*N).fill(-1);
for(let i=0;i<16;i++){let j=S.r[i],x=slots[S.C[i]][S.V[i]],y=slots[S.C[j]][S.V[j]];M[x]=y;M[y]=x}for(let f=0;f<F.length;f++)if(S.M[f]>f){let g=S.M[f],m=S.maps[f];for(let j=0;j<F[f].length;j++){let x=slots[f][F[f][j]],y=slots[g][m[j]];M[x]=y;M[y]=x}}
let tt=mid(lo,M,Object.values(slots[4]).concat(Object.values(slots[6])));if(!tt||tt.map(f=>f.codes.length).sort().join()!=="4,4,4,4,8,8")continue;
let I=M.map((x,i)=>x>=0?i:-1).filter(i=>i>=0),nn=mid(lo,M,I);if(!nn)continue;
let data=[],loc=new Map(nn.flatMap((f,i)=>f.codes.map(c=>[c,i]))),opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)},vis=new Set,good=true;
let Tset=new Set(tt.flatMap(f=>f.codes)),TO=new Set(nn.map((f,i)=>f.codes.length===8&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0)),TS=new Set(nn.map((f,i)=>f.codes.length===4&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0));if(TO.size!==2||TS.size!==4)continue;

let nd=[0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,5],expected=[[0,0,1,1,1,2],[0,0,1,1,2,2],[0,0,1,2,2,3],[0,0,1,2,3,3],[0,0,1,2,3,4],[0,0,1,1,2,2],[0,0,1,1,2,3],[0,0,1,2,3,4]][k],sizes=[[6,4,4],[6,4,4],[6,1,4,4],[6,1,1,4],[6,1,1,4,4],[6,4,4],[6,4,4,4],[6,4,4,4,4]][k],gN=new Map,gD=new Map;
for(let x=0;x<16;x++){let D=S.D[x],a=slots[D.f][D.a],b=lo.slice(3*D.a,3*D.a+3).findIndex(t=>V(t)===D.b);if(b<0||b===K(a))throw "T side";let c=3*a+3-K(a)-b,j=loc.get(c);if(j===undefined||!Tset.has(c))throw "T native";if(gD.has(nd[x])&&gD.get(nd[x])!==j){good=false;break}gD.set(nd[x],j);if(gN.has(j)&&gN.get(j)!==nd[x]){good=false;break}gN.set(j,nd[x])}
if(!good||gN.size!==6)continue;let gg=new Map;
for(let i=0;i<nn.length;i++)if(!vis.has(i)){let q=[i],closed=true;vis.add(i);for(let k=0;k<q.length;k++)for(let c of nn[q[k]].codes){let j=loc.get(opp(c));if(j===undefined){closed=false;continue}if(!vis.has(j)){vis.add(j);q.push(j)}}let o=q.filter(j=>TO.has(j)).length,b=q.filter(j=>TS.has(j)).length;
if(o&&b){good=false;break}let G=[...new Set(q.filter(j=>gN.has(j)).map(j=>expected[gN.get(j)]))];if(G.length>1||G.length===1&&(q.length>sizes[G[0]]||closed&&(q.length!==sizes[G[0]]||q.filter(j=>gN.has(j)).length!==expected.filter(g=>g===G[0]).length))){good=false;break}if(G.length){let h=G[0];if(gg.has(h)&&(closed||gg.get(h))){good=false;break}gg.set(h,closed)}if(closed){let C=q.flatMap(j=>nn[j].codes),cc=capsB(lo,M,C);if(!cc){good=false;break}let e=C.length/4;if(q.length-e+cc.length!==2||cc.some(c=>c.vertices.length!==1&&c.ty==="bad")){good=false;break}data.push({o,b,cc})}}
if(!good||gg.size!==sizes.length||[...gg.values()].some(x=>!x))continue;list.push({mask,lo,M,slots,nn,data})}
return list}
function ker(S,Z){let{lo,M,slots,nn}=Z,edge=lo.map((y,x)=>x<y?x:-1).filter(x=>x>=0),eid=new Map(edge.map((e,j)=>[e,j])),fm=new Map(slots.flatMap((s,i)=>Object.values(s).map(x=>[x,i]))),co=new Map,Mtx=[];
for(let i=0;i<S.F.length;i++){let a=S.F[i],x=slots[i][a[0]],L=[0,1,2].filter(j=>j!==K(x));for(let k=0;k<a.length;k++){let v=a[k],w=a[(k+1)%a.length],x=slots[i][v],e=[0,1,2].map(j=>slot(v,j)).find(t=>V(lo[t])===w),f=lo[e];for(let j=0;j<2;j++)co.set(x*3+L[j],2*i+j);L=L.map(j=>trans(e,j,f))}}
function bit(e){return 1n<<BigInt(eid.get(Math.min(e,lo[e])))}
for(let f of nn){let d=0n;for(let [s]of f.sides)d^=bit(sectorSteps(lo,M,s).nEdge);Mtx.push(d)}
let D=Array(2*S.F.length).fill(0n);for(let e of edge){let v=V(e),k=K(e);for(let j of[1,2]){let c=co.get(3*slot(v,(k+j)%3)+k);if(c===undefined)return{bad:"column"};D[c]^=bit(e)}}Mtx.push(...D);
let O=[];for(let f=0;f<S.F.length;f++)if(S.M[f]===-1&&f!==4&&f!==6){let a=S.F[f];for(let j=0;j<a.length;j++){let v=a[j],w=a[(j+1)%a.length],x=[0,1,2].map(k=>slot(v,k)).find(e=>V(lo[e])===w);O.push(Math.min(x,lo[x]))}}O=[...new Set(O)].sort((a,b)=>a-b);for(let e of O.slice(1))Mtx.push(bit(O[0])^bit(e));
let arr=Mtx.slice(),rank=0;for(let j=edge.length-1;j>=0;j--){let k=arr.findIndex((b,i)=>i>=rank&&(b>>BigInt(j)&1n));if(k<0)continue;[arr[rank],arr[k]]=[arr[k],arr[rank]];for(let i=rank+1;i<arr.length;i++)if(arr[i]>>BigInt(j)&1n)arr[i]^=arr[rank];rank++}
let Tslots=Object.values(slots[4]).concat(Object.values(slots[6])),TS=new Set(Tslots),T=nn.filter(f=>f.codes.every(c=>TS.has(c/3|0))),loc=new Map(T.flatMap((f,i)=>f.codes.map(c=>[c,i]))),adj=T.map(()=>[]);
for(let x of Tslots)if(x<M[x]){let [a,b]=[0,1,2].filter(j=>j!==K(x)).map(j=>loc.get(3*x+j));if(a===undefined||b===undefined)throw"T side";adj[a].push(b);adj[b].push(a)}let color=Array(T.length).fill(-1),bip=true;for(let i=0;i<T.length;i++)if(color[i]<0){let q=[i];color[i]=0;for(let v of q)for(let w of adj[v]){if(color[w]<0){color[w]=1-color[v];q.push(w)}else if(color[v]===color[w])bip=false}}
return{mask:Z.mask,cols:edge,eq:Mtx.map(b=>b.toString(16)).sort(),open:O,rank,dim:edge.length-rank,s:bip?2:1}}
const CF=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]];function allF(N){let a=F.slice();for(let i=16;i<N;i+=8)a.push(...CF.map(f=>f.map(v=>v+i)));return a}
let k=ext.mode,allowed=new Map;for(let d of KR[k].out)if(!d.bad&&d.dim<=d.s&&d.s===2){if(!allowed.has(d.i))allowed.set(d.i,[]);allowed.get(d.i).push(d.mask)}let out=[],hist={};for(let j=0;j<ext.out.length;j++){let e=ext.out[j],seed=R[k].out[e.i],S={...seed,N:e.n,F:allF(e.n),M:e.M,maps:e.maps,allowed:allowed.get(e.i)};let Z=signedOK(S,k);for(let z of Z){let d=ker(S,z);let key=d.bad||[e.n,S.M.filter((m,j)=>m<0&&j!==4&&j!==6).length,d.dim,d.s].join(",");hist[key]=(hist[key]||0)+1;out.push({j,...d,z})}}return {mode:k,hist,out};
