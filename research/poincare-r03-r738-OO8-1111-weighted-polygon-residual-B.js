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


function signedOK(S,Tedge,mode,full=false){
let F=S.F,N=S.n,frames=1+(N-16)/8;
let orient=Array(F.length).fill(0),start=[0,...Array.from({length:frames-1},(_,j)=>10+6*j)];
function edge(f,u,v){return f.some((x,j)=>x===u&&f[(j+1)%f.length]===v)}
let byV=Array.from({length:N},()=>[]);F.forEach((f,i)=>f.forEach(v=>byV[v].push(i)));
for(let i of start){orient[i]=1;let q=[i];for(let k=0;k<q.length;k++){let f=q[k],a=F[f];for(let j=0;j<a.length;j++){let u=a[j],v=a[(j+1)%a.length],g=byV[u].find(h=>h!==f&&byV[v].includes(h)&& (edge(F[h],u,v)||edge(F[h],v,u)));if(g===undefined)throw"edge";let s=(edge(F[g],u,v)?-1:1)*orient[f];if(!orient[g]){orient[g]=s;q.push(g)}else if(orient[g]!==s)throw"orient"}}}
let list=[];for(let mask=0;mask<1<<frames;mask++){let nb=Array.from({length:N},()=>new Map);F.forEach((f,i)=>{let frame=Math.floor((f[0]-16)/8)+1;if(f[0]<16)frame=0;let a=orient[i]*(mask>>frame&1?-1:1)>0?f:f.slice().reverse();for(let j=0;j<a.length;j++){let v=a[j],p=a[(j+a.length-1)%a.length],q=a[(j+1)%a.length];nb[v].set(p,q)}});let ord=nb.map(m=>{let u=Math.min(...m.keys()),v=m.get(u),w=m.get(v);if(m.get(w)!==u)throw"ring";return[u,v,w]}),lo=ord.flatMap((a,v)=>a.map(w=>3*w+ord[w].indexOf(v)));
let slots=F.map(f=>Object.fromEntries(f.map((v,j)=>[v,3*v+ord[v].findIndex(w=>w!==f[(j+1)%f.length]&&w!==f[(j+f.length-1)%f.length])]))),M=Array(3*N).fill(-1);
for(let[a,b]of Tedge){let x=slots[a<8?8:9][a],y=slots[b<8?8:9][b];M[x]=y;M[y]=x}for(let f=0;f<F.length;f++)if(S.M[f]>f){let g=S.M[f],m=S.maps[f];for(let j=0;j<F[f].length;j++){let x=slots[f][F[f][j]],y=slots[g][m[j]];M[x]=y;M[y]=x}}
let tt=mid(lo,M,Object.values(slots[8]).concat(Object.values(slots[9])));if(!tt||tt.map(f=>f.codes.length).sort().join()!=="4,4,4,4,8,8")continue;
let I=M.map((x,i)=>x>=0?i:-1).filter(i=>i>=0),nn=mid(lo,M,I);if(!nn)continue;
let data=[];let loc=new Map(nn.flatMap((f,i)=>f.codes.map(c=>[c,i]))),Tset=new Set(tt.flatMap(f=>f.codes)),TO=new Set(nn.map((f,i)=>f.codes.length===8&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0)),TS=new Set(nn.map((f,i)=>f.codes.length===4&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0));
if(TO.size!==2||TS.size!==4)continue;
let opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)},vis=new Set,good=true,Wcount=0,Ucounts=[];
for(let i=0;i<nn.length;i++)if(!vis.has(i)){let q=[i],closed=true;vis.add(i);for(let k=0;k<q.length;k++)for(let c of nn[q[k]].codes){let j=loc.get(opp(c));if(j===undefined){closed=false;continue}if(!vis.has(j)){vis.add(j);q.push(j)}}let o=q.filter(j=>TO.has(j)).length,b=q.filter(j=>TS.has(j)).length;if(o){if(o!==2||b!==0||!closed||q.length!==6){good=false;break}Wcount++}else if(b){if(!closed||q.length!==4||b>2){good=false;break}Ucounts.push(b)}if(closed){let C=q.flatMap(j=>nn[j].codes),cb=capsB(lo,M,C),cc=cb&&cb.map(d=>{let a=d.vertices.map(z=>[z,0]);a.type=d.ty;return a});if(!cc){good=false;break}let e=C.length/4;if(q.length-e+cc.length!==2||cc.some(c=>c.length!==1&&typ(c)==="bad")){good=false;break}data.push({o,b,cc})}}
if(!good||Wcount!==1||Ucounts.sort().join()!==(mode===0?"1,1,2":"1,1,1,1"))continue;
if(full&&M.some(v=>v<0))throw"full mismatch";list.push({mask,lo,M,slots,data,nn})}
return list}

let F0=Array.from({length:8},(_,i)=>[i,(i+1)%8,8+(i+1)%8,8+i]).concat([[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15]]),cubeFaces=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],mod=(x,n)=>(x%n+n)%n;
function check(ed,n){let A=Array.from({length:n},()=>[]);for(let[a,b]of ed){A[a].push(b);A[b].push(a)}if(A.some(x=>x.length>3))return null;let C=Array(n).fill(-1),co=[],mk=0;for(let i=0;i<n;i++)if(C[i]<0){let c=[i],mark=false,clr=Array(n).fill(-1);C[i]=co.length;clr[i]=0;for(let k=0;k<c.length;k++){let v=c[k],L=A[v].filter(w=>w===v).length,O=A[v].filter(w=>w!==v);if(L>2||new Set(O).size!==O.length||L&&O.length>1)return null;if(L)mark=true;for(let w of O){if(C[w]<0){c.push(w);C[w]=C[i];clr[w]=1-clr[v]}else if(clr[v]===clr[w])return null}}if(mark&&c.length>2||!mark&&c.length>8)return null;let full=c.every(v=>A[v].length===3);if(full&&(mark&&(c.length!==2||c.some(v=>!A[v].includes(v)))||!mark&&c.length!==8))return null;if(mark)mk++;if(mk>4)return null;
if(!mark&&c.length>2){let order=c.slice().sort((a,b)=>A[b].length-A[a].length),mp=Array(n).fill(-1);function emb(k,used){if(k===order.length)return true;let v=order[k];for(let z=0;z<8;z++)if(!(used>>z&1)&&A[v].every(w=>mp[w]<0||[1,2,4].includes(z^mp[w]))){mp[v]=z;if(emb(k+1,used|1<<z))return true;mp[v]=-1}return false}mp[order[0]]=0;if(!emb(1,1))return null}
co.push({c,mark,full,degs:c.map(v=>A[v].length).sort()})}return{A,C,co,mk}}
function partner(S,f,g,m){if(f===g||S.F[f].length!==4||S.F[g].length!==4)return null;let e=S.F[f],t=S.F[g];if(S.M[f]>=0||S.M[g]>=0){if(S.M[f]!==g||S.M[g]!==f||S.maps[f].some((v,j)=>v!==m[j]))return null;return S}let M=S.M.slice(),maps=S.maps.slice(),ed=S.ed.slice();M[f]=g;M[g]=f;maps[f]=m;maps[g]=t.map(v=>e[m.indexOf(v)]);for(let j=0;j<4;j++)ed.push([e[j],m[j]]);let T=check(ed,S.n);return T?{...S,M,maps,ed,T}:null}
function append(S){let n=S.n,F=S.F.concat(cubeFaces.map(f=>f.map(v=>v+n))),M=S.M.concat(Array(6).fill(-1)),maps=S.maps.concat(Array(6).fill(null));return {...S,n:n+8,F,M,maps}}
function nbr(S,f,u,v){for(let i=0;i<S.F.length;i++)if(i!==f){let a=S.F[i];if(a.some((x,j)=>x===u&&a[(j+1)%a.length]===v||x===v&&a[(j+1)%a.length]===u))return i}throw"nbr "+f+" "+u+" "+v}
function force(S,U){for(let [[f,a,b],[g,c,d]]of U){let F=S.M[f],G=S.M[g];if(F<0||G<0)throw"open R";let [u,v]=[S.maps[f][S.F[f].indexOf(a)],S.maps[f][S.F[f].indexOf(b)]], [w,z]=[S.maps[g][S.F[g].indexOf(c)],S.maps[g][S.F[g].indexOf(d)]];let H=nbr(S,F,u,v),J=nbr(S,G,w,z);if(H===J||S.F[H].length!==4||S.F[J].length!==4)return null;let E=S.F[H],B=S.F[J],opts=[];for(let sg of [1,-1])for(let k=0;k<4;k++){let z0=E.map((_,j)=>B[mod(k+sg*j,4)]);if(z0[E.indexOf(u)]===z&&z0[E.indexOf(v)]===w)opts.push(z0)}if(opts.length!==1)return null;let m=opts[0];S=partner(S,H,J,m);if(!S)return null}return S}

function rankA(M){let bas=new Map;for(let row of M){let b=0n;for(let j=0;j<row.length;j++)if(row[j]&1)b|=1n<<BigInt(j);while(b){let k=0;while(!(b>>BigInt(k)&1n))k++;if(bas.has(k))b^=bas.get(k);else{bas.set(k,b);break}}}return bas.size}
function rankDiag(Z,F){let{lo,M,slots,data}=Z,N=M.length/3,label=Array(N);
for(let i of [0,...Array.from({length:(N-16)/8},(_,j)=>16+8*j)]){label[i]=[0,1,2];let q=[i];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=label[u][j];if(!label[w]){label[w]=L;q.push(w)}else if(label[w].join()!=L.join())return{mask:Z.mask,kind:"coherent-bad"}}}
let fm=new Map(slots.flatMap((m,i)=>Object.values(m).map(x=>[x,i]))),co=new Map;
for(let i=0;i<F.length;i++){let a=F[i],x=slots[i][a[0]],L=[0,1,2].filter(j=>j!==K(x));for(let k=0;k<a.length;k++){let v=a[k],w=a[(k+1)%a.length],x=slots[i][v],e=[0,1,2].map(j=>slot(v,j)).find(t=>V(lo[t])===w),f=lo[e];for(let j=0;j<2;j++)co.set(x*3+L[j],2*i+j);L=L.map(j=>trans(e,j,f))}}
let ce=e=>{let v=V(e),k=K(e);return [1,2].map(j=>co.get(3*slot(v,(k+j)%3)+k))};
let rows=data.map(bank=>({o:bank.o,cc:bank.cc.map(c=>c.map(([z])=>Math.min(z,lo[z])).sort((a,b)=>a-b)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))})),W=rows.find(r=>r.o===2);if(!W||W.cc.length!==4||rows.some(r=>r!==W&&r.cc.length!==2))return{mask:Z.mask,kind:"roster-bad"};
let R=rows.filter(r=>r!==W).map(r=>r.cc[0]).concat(W.cc.slice(0,3)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),g=R.length,mt=R.map(r=>{let a=Array(2*F.length).fill(0);for(let e of r)for(let x of ce(e)){if(x<0)throw"co-core";a[x]++}return a});return{mask:Z.mask,kind:"rank",g,rank:rankA(mt),matrix:mt}}
function finish(S,R,data){if(!R.length){if(S.T.mk!==4)return{kind:"closed-wrong-marks",marked:S.T.mk};let r=data.map(z=>rankDiag(z,S.F));return{kind:r.every(z=>z.kind!=="rank"||z.rank<z.g-2)?"rank-veto":"open-full",r}}
if(S.T.mk)return{kind:"unresolved"};let P=S.T.co.filter(c=>!c.full);if(P.length&&P.every(c=>!c.mark&&c.c.length===4&&c.c.every(v=>S.T.A[v].length===2)))return{kind:"pure-C4"};
if(R.length===2&&P.length===2){let A=P.find(c=>c.c.length===6),B=P.find(c=>c.c.length===2),p=R[0],q=R[1],common=S.F[p].filter(v=>S.F[q].includes(v));if(A&&B&&p>=10&&q>=10&&Math.floor((p-10)/6)===Math.floor((q-10)/6)&&common.length===2&&B.c.every(v=>common.includes(v)&&S.T.A[v].length===1)&&S.F[p].concat(S.F[q]).filter(v=>!common.includes(v)).every(v=>A.c.includes(v)&&S.T.A[v].length===2)&&A.c.filter(v=>S.T.A[v].length===2).length===4)return{kind:"A6B2"}}
return{kind:"unresolved"}}


function ker(S,Z){let{lo,M,slots,nn}=Z,edge=lo.map((y,x)=>x<y?x:-1).filter(x=>x>=0),eid=new Map(edge.map((e,j)=>[e,j])),fm=new Map(slots.flatMap((s,i)=>Object.values(s).map(x=>[x,i]))),co=new Map,Mtx=[];
for(let i=0;i<S.F.length;i++){let a=S.F[i],x=slots[i][a[0]],L=[0,1,2].filter(j=>j!==K(x));for(let k=0;k<a.length;k++){let v=a[k],w=a[(k+1)%a.length],x=slots[i][v],e=[0,1,2].map(j=>slot(v,j)).find(t=>V(lo[t])===w),f=lo[e];for(let j=0;j<2;j++)co.set(x*3+L[j],2*i+j);L=L.map(j=>trans(e,j,f))}}
function bit(e){return 1n<<BigInt(eid.get(Math.min(e,lo[e])))}
for(let f of nn){let d=0n;for(let [s]of f.sides)d^=bit(sectorSteps(lo,M,s).nEdge);Mtx.push(d)}
let D=Array(2*S.F.length).fill(0n);for(let e of edge){let v=V(e),k=K(e);for(let j of[1,2]){let c=co.get(3*slot(v,(k+j)%3)+k);if(c===undefined)return{bad:"column"};D[c]^=bit(e)}}Mtx.push(...D);
let O=[];for(let f=0;f<S.F.length;f++)if(S.M[f]===-1){let a=S.F[f];for(let j=0;j<a.length;j++){let v=a[j],w=a[(j+1)%a.length],x=[0,1,2].map(k=>slot(v,k)).find(e=>V(lo[e])===w);O.push(Math.min(x,lo[x]))}}O=[...new Set(O)].sort((a,b)=>a-b);// unrestricted boundary
let arr=Mtx.slice(),rank=0;for(let j=edge.length-1;j>=0;j--){let k=arr.findIndex((b,i)=>i>=rank&&(b>>BigInt(j)&1n));if(k<0)continue;[arr[rank],arr[k]]=[arr[k],arr[rank]];for(let i=rank+1;i<arr.length;i++)if(arr[i]>>BigInt(j)&1n)arr[i]^=arr[rank];rank++}
let Tslots=Object.values(slots[8]).concat(Object.values(slots[9])),TS=new Set(Tslots),T=nn.filter(f=>f.codes.every(c=>TS.has(c/3|0))),loc=new Map(T.flatMap((f,i)=>f.codes.map(c=>[c,i]))),adj=T.map(()=>[]);
for(let x of Tslots)if(x<M[x]){let [a,b]=[0,1,2].filter(j=>j!==K(x)).map(j=>loc.get(3*x+j));if(a===undefined||b===undefined)throw"T side";adj[a].push(b);adj[b].push(a)}let color=Array(T.length).fill(-1),bip=true;for(let i=0;i<T.length;i++)if(color[i]<0){let q=[i];color[i]=0;for(let v of q)for(let w of adj[v]){if(color[w]<0){color[w]=1-color[v];q.push(w)}else if(color[v]===color[w])bip=false}}
return{mask:Z.mask,cols:edge,eq:Mtx.map(b=>b.toString(16)).sort(),open:O,rank,dim:edge.length-rank,s:bip?2:1}}

function paths(r,Z,F,prep){let sideID=new Map(prep.side.map((a,i)=>[a.f+"|"+key(ek(a.u,a.v)),i])),adj=new Map;for(let f=0;f<F.length;f++)for(let i=0;i<F[f].length;i++){let e=key(ek(F[f][i],F[f][(i+1)%F[f].length]));if(!adj.has(e))adj.set(e,[]);adj.get(e).push(f)}
let P=[];for(let a of prep.side){let {f,u,v}=a,edges=[ek(u,v)],j,flip;while(true){let sides=adj.get(key(ek(u,v)));if(sides.length!==2||!sides.includes(f))throw"edge incidence";let g=sides.find(x=>x!==f);if(r.M[g]===-1){j=sideID.get(g+"|"+key(ek(u,v)));if(j===undefined)throw"unknown side";let b=prep.side[j];flip=b.u===u?0:1;if((flip?b.u:b.v)!==v)throw"endpoint";break}if(g===8||g===9||r.M[g]<0)throw"non-normal fragment";let Fg=F[g],m=r.maps[g];u=m[Fg.indexOf(u)];v=m[Fg.indexOf(v)];f=r.M[g];let e=ek(u,v);if(edges.some(a=>key(a)===key(e)))throw"old path loop";edges.push(e);if(edges.length>4)throw"old path too long"}P.push({j,flip,edges})}return P}

function orient(F,n,mask){let O=Array(F.length).fill(0),starts=[0,...Array.from({length:(n-16)/8},(_,i)=>10+6*i)];function edge(f,u,v){return f.some((x,j)=>x===u&&f[(j+1)%f.length]===v)}for(let i of starts){O[i]=1;let q=[i];for(let k=0;k<q.length;k++){let f=q[k],a=F[f];for(let j=0;j<a.length;j++){let u=a[j],v=a[(j+1)%a.length],g=F.findIndex((b,g)=>g!==f&&(edge(b,u,v)||edge(b,v,u))),s=(edge(F[g],u,v)?-1:1)*O[f];if(!O[g]){O[g]=s;q.push(g)}else if(O[g]!==s)throw"orient"}}}return O.map((s,i)=>s*(mask>>(i<10?0:1+((i-10)/6|0))&1?-1:1))}
let ek=(a,b)=>[Math.min(a,b),Math.max(a,b)],key=a=>a.join(",");
function prepare(r,Z,F){let O=orient(F,r.n,Z.mask),G=F.map((f,i)=>O[i]>0?f:f.slice().reverse()),side=[];if(!r.M.every((g,f)=>g<=f||((F[g].indexOf(r.maps[f][1])-F[g].indexOf(r.maps[f][0])+4)%4===1?1:-1)*O[f]*O[g]===-1))throw"known orientation";
for(let f of r.open)for(let i=0;i<4;i++)side.push({f,u:G[f][i],v:G[f][(i+1)%4]});return{G,side}}
function polys(P){let vis=new Set,ans=[];for(let i=0;i<P.length;i++)if(!vis.has(i)){let q=[i];vis.add(i);for(let j=0;j<q.length;j++)for(let w of[P[q[j]].j,4*(q[j]>>2)+((q[j]%4)^2)])if(!vis.has(w)){vis.add(w);q.push(w)}ans.push(q.sort((a,b)=>a-b))}return ans}
function validate(P){let E=new Set,path=[];for(let i=0;i<P.length;i++){let p=P[i],r=P[p.j];if(i===p.j||r.j!==i||r.flip!==p.flip||JSON.stringify(r.edges)!==JSON.stringify(p.edges.slice().reverse()))throw"reciprocal path";if(i<p.j){for(let a of p.edges){let k=key(a);if(E.has(k))throw"repeated old edge";E.add(k)}path.push({a:i,b:p.j,flip:p.flip,edges:p.edges})}}return{path,weight:E.size}}
function rankLow(B){let A=new Map;for(let b of B)while(b){let p=0;while(!(b>>BigInt(p)&1n))p++;if(A.has(p))b^=A.get(p);else{A.set(p,b);break}}return A.size}
function rankHigh(B){let A=B.slice(),rank=0,n=A.reduce((m,b)=>Math.max(m,b.toString(2).length),0);for(let j=n-1;j>=0;j--){let k=A.findIndex((x,i)=>i>=rank&&(x>>BigInt(j)&1n));if(k<0)continue;[A[k],A[rank]]=[A[rank],A[k]];for(let i=rank+1;i<A.length;i++)if(A[i]>>BigInt(j)&1n)A[i]^=A[rank];rank++}return rank}
function finishP(r,Z,F,P,prep,rank){let d=ker({...r,F},Z),{side}=prep,{path,weight}=validate(P),polygons=polys(P),q=polygons.length,w=r.open.length;
let dict=new Map(d.cols.map((e,i)=>[key(ek(V(e),V(Z.lo[e]))),i])),edgeIndex=side.map(a=>dict.get(key(ek(a.u,a.v))));if(edgeIndex.some(i=>i===undefined))throw"edge index";
let eq=d.eq.map(x=>BigInt("0x"+x)),base=rank(eq),d0=d.cols.length-rank(eq.concat(edgeIndex.map(i=>1n<<BigInt(i)))),b=d.cols.length-base-d0;
let extra=[];for(let i=0;i<P.length;i++){extra.push((1n<<BigInt(edgeIndex[i]))^(1n<<BigInt(edgeIndex[P[i].j])));extra.push((1n<<BigInt(edgeIndex[i]))^(1n<<BigInt(edgeIndex[4*(i>>2)+((i%4)^2)])))}
if(rank(eq.concat(extra))!==base)throw"old polygon equality";
let cap=d.s-d0+q-b,chi4=4*q-4*w+weight,verdict=chi4>8*cap;
return{mask:Z.mask,ports:r.open,side,path,polygons,cols:d.cols,eq:d.eq,rank:base,fullDim:d.cols.length-base,d0,b,q,weight,s:d.s,cap,chi4,verdict}}
function test(rows){let out=[];for(let ri=0;ri<rows.length;ri++){let r=rows[ri],F=F0.slice();for(let a=16;a<r.n;a+=8)F.push(...cubeFaces.map(f=>f.map(v=>v+a)));let Z=signedOK({...r,F},r.Tedge,r.mode).filter(z=>r.masks.includes(z.mask));for(let z of Z){let prep=prepare(r,z,F),P=paths(r,z,F,prep);out.push({ri,...finishP(r,z,F,P,prep,rankHigh)})}}return out}
return test(rows)