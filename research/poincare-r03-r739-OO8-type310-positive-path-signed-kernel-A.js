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
if(o&&b){good=false;break}let G=[...new Set(q.filter(j=>gN.has(j)).map(j=>expected[gN.get(j)]))];if(G.length>1||G.length===1&&(q.length>sizes[G[0]]||closed&&(q.length!==sizes[G[0]]||q.filter(j=>gN.has(j)).length!==expected.filter(g=>g===G[0]).length))){good=false;break}if(G.length){let h=G[0];if(gg.has(h)&&(closed||gg.get(h))){good=false;break}gg.set(h,closed)}if(closed){let C=q.flatMap(j=>nn[j].codes),cc=caps(M,C);if(!cc){good=false;break}let e=C.length/4;if(q.length-e+cc.length!==2||cc.some(c=>c.length!==1&&typ(c)==="bad")){good=false;break}data.push({o,b,cc})}}
if(!good||gg.size!==sizes.length||[...gg.values()].some(x=>!x))continue;list.push({mask,lo,M,slots,nn,data})}
return list}
function ker(S,Z){let{lo,M,slots,nn}=Z,N=lo.length/3,label=Array(N);
for(let v of [0,...Array.from({length:(N-16)/8},(_,i)=>16+8*i)]){label[v]=[0,1,2];let q=[v];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),l=[];for(let j=0;j<3;j++)l[trans(x,j,y)]=label[u][j];if(!label[w]){label[w]=l;q.push(w)}else if(label[w].join()!=l.join())return{bad:"coherent"}}}
let edge=lo.map((y,x)=>x<y?x:-1).filter(x=>x>=0),eid=new Map(edge.map((e,j)=>[e,j])),fm=new Map(slots.flatMap((s,i)=>Object.values(s).map(x=>[x,i]))),co=slots.map((m,i)=>{let x=m[S.F[i][0]];return[0,1,2].filter(j=>j!==K(x)).map(j=>label[V(x)][j])}),Mtx=[],native=[];
function bit(e){return 1n<<BigInt(eid.get(Math.min(e,lo[e])))}
for(let f of nn){let b=0n;for(let [s]of f.sides){let x=s/3|0,j=s%3,o=3-K(x)-j,e=slot(V(x),o);b^=bit(e)}Mtx.push(b);native.push(b.toString(16))}
let D=Array(2*S.F.length).fill(0n);for(let e of edge){let v=V(e),k=K(e),lab=label[v][k];for(let j of [1,2]){let i=fm.get(slot(v,(k+j)%3)),c=co[i].indexOf(lab);if(c<0)return{bad:"column"};D[2*i+c]^=bit(e)}}Mtx.push(...D);
let open=new Set;for(let f=0;f<S.F.length;f++)if(S.M[f]===-1&&f!==4&&f!==6){let a=S.F[f];for(let j=0;j<a.length;j++){let v=a[j],w=a[(j+1)%a.length],e=lo.slice(3*v,3*v+3).findIndex(x=>V(x)===w);if(e<0)throw"face";let x=3*v+e;open.add(Math.min(x,lo[x]))}}
let O=[...open].sort((a,b)=>a-b);for(let e of O.slice(1))Mtx.push(bit(O[0])^bit(e));
let bas=new Map;for(let b of Mtx)while(b){let p=0;while(!(b>>BigInt(p)&1n))p++;if(bas.has(p))b^=bas.get(p);else{bas.set(p,b);break}}
let P=new Map;function parent(x){if(!P.has(x))P.set(x,x);while(P.get(x)!==x)x=P.get(x);return x}for(let f of[4,6])for(let x of Object.values(slots[f])){let y=M[x],g=fm.get(y);if(g!==4&&g!==6)throw"T";for(let j of[0,1,2])if(j!==K(x)){let a=2*f+co[f].indexOf(label[V(x)][j]),b=2*g+co[g].indexOf(label[V(y)][trans(x,j,y)]);P.set(parent(a),parent(b))}}let s=new Set([...P.keys()].map(parent)).size;
return{mask:Z.mask,cols:edge,eq:Mtx.map(b=>b.toString(16)).sort(),open:O,rank:bas.size,dim:edge.length-bas.size,s}}

const CF=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]];function allF(N){let a=F.slice();for(let i=16;i<N;i+=8)a.push(...CF.map(f=>f.map(v=>v+i)));return a}
let k=ext.mode,allowed=new Map;for(let d of KR[k].out)if(!d.bad&&d.dim<=d.s&&d.s===2){if(!allowed.has(d.i))allowed.set(d.i,[]);allowed.get(d.i).push(d.mask)}let out=[],hist={};for(let j=0;j<ext.out.length;j++){let e=ext.out[j],seed=R[k].out[e.i],S={...seed,N:e.n,F:allF(e.n),M:e.M,maps:e.maps,allowed:allowed.get(e.i)};let Z=signedOK(S,k);for(let z of Z){let d=ker(S,z);let key=d.bad||[e.n,S.M.filter((m,j)=>m<0&&j!==4&&j!==6).length,d.dim,d.s].join(",");hist[key]=(hist[key]||0)+1;out.push({j,...d,z})}}return {mode:k,hist,out};
