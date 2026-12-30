
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),cmp=(a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:JSON.stringify(a)>JSON.stringify(b)?1:0,abs=Math.abs,inv=w=>w.slice().reverse().map(x=>-x),ab=w=>[1,2,3].map(i=>w.filter(x=>x===i).length-w.filter(x=>x===-i).length),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function red(w){w=w.slice();for(let k=1;k<w.length;k++)if(w[k]+w[k-1]===0){w.splice(k-1,2);k=Math.max(0,k-2)}while(w.length>1&&w[0]+w.at(-1)===0){w=w.slice(1,-1)}return w}
function cycEq(a,b){return[a,inv(a)].some(x=>x.length===b.length&&x.some((_,i)=>cmp(x.slice(i).concat(x.slice(0,i)),b)===0))}
function face(V,D){let next=[],prev=[];for(let L of V)for(let i=0;i<L.length;i++){next[L[i]]=L[(i+1)%L.length];prev[L[(i+1)%L.length]]=L[i]}let ids=Array(D.length).fill(-1),F=[];for(let i=0;i<D.length;i++)if(ids[i]<0){let Q=[],q=i;do{ids[q]=F.length;Q.push(q);q=next[D[q]]}while(q!==i);F.push(Q)}return{next,prev,ids,F}}
function word(start,D,P,col){let Q=[],u=start;do{Q.push({u,w:(col[u]%2?-1:1)*(1+(col[u]>>1))});u=P[D[u]];if(Q.length>7)throw Error("not 7")}while(u!==start);if(Q.length!==7)throw Error("not full");return Q}
function verifyTie(W,T){let G=[1,2,3];W=W.map(red);for(let q of T.steps){let r=W[q.i];if(cmp(r,q.rel)!==0||r.filter(x=>abs(x)===q.g).length!==1||!G.includes(q.g))throw Error("Tietze rel");let j=r.findIndex(x=>abs(x)===q.g),R=r.slice(j+1).concat(r.slice(0,j)),rhs=r[j]>0?inv(R):R;if(cmp(rhs,q.rhs)!==0)throw Error("Tietze rhs");G=G.filter(x=>x!==q.g);W=W.filter((_,i)=>i!==q.i).map(r=>red(r.flatMap(x=>abs(x)===q.g?(x>0?rhs:inv(rhs)):[x])))}if(cmp(G,T.G)!==0||cmp(W,T.W)!==0||!W.every(x=>!x.length)||G.length!==T.freeRank)throw Error("Tietze final");return G.length}
function decode(row){let[paths,rs,C,match]=row.key,D=[],V=arr(6,()=>[]),col=[];for(let L of paths)for(let j=0;j<L.length-1;j++){let u=D.length,a=L[j],b=L[j+1];D.push(u+1,u);col.push(a,b);V[a].push(u);V[b].push(u+1)}V[1].reverse();let X=face(V,D),P=[],W=[];for(let i=0;i<3;i++){let A=V[2*i],B=V[2*i+1];for(let j=0;j<A.length;j++){let a=A[j],b=B[(rs[i]+A.length-j)%A.length];P[a]=b;P[b]=a;W[a]=C[i][j]}}for(let u=0;u<14;u++)if(W[u]!==undefined)W[P[X.next[u]]]=W[u];
let V2=[],col2=col.slice(),pts=[];for(let L of V){let Z=[];for(let u of L){Z.push(u);pts[u]=[];for(let j=0;j<W[u];j++){pts[u].push(col2.length);Z.push(col2.length);col2.push(col[u])}}V2.push(Z)}let D2=D.slice(),P2=P.slice();for(let[a,b]of match){D2[a]=b;D2[b]=a}for(let u=0;u<14;u++){let v=P[X.next[u]];for(let j=0;j<W[u];j++)P2[pts[u][j]]=pts[v][W[u]-1-j]}let R=face(V2,D2),r0=word(0,D2,P2,col2),r1=word(14,D2,P2,col2),rel=[r0.map(x=>x.w),r1.map(x=>x.w)];if(cmp(rel,[row.first.w,row.second.w])!==0)throw Error("words");

let verts=[],label=[],M=[],Q=[],vertex=[];
for(let i=0;i<4;i++){let L=i<2?r0:r1,after=i%2===0,V=[],seq=[];let data=after?L:L.slice().reverse();for(let d of data){let u=d.u,a=after?u:R.prev[u];let s=Math.min(a,P2[R.next[a]]),j=label.length,l=after?col2[u]:col2[P2[u]];V.push(j);label.push((l%2?-1:1)*(1+(l>>1)));seq.push(label[j]);Q.push(s);vertex.push(i)}if(!cycEq(rel[i>>1],seq))throw Error("peripheral scar word");verts.push(V)}
for(let [i,v]of Q.entries())M[i]=Q.findIndex((x,j)=>x===v&&j!==i);if(M.some((v,i)=>v<0||M[v]!==i||label[v]!==-label[i]))throw Error("duality");let O=face(verts,M),du=M.flatMap((v,u)=>u<v?[[O.ids[u],O.ids[v],label[u],u,v]]:[]);if(O.F.length!==10)throw Error("actual torus");let adj=arr(10,()=>[]);du.forEach(([a,b,l],i)=>{adj[a].push([b,l,i,1]);adj[b].push([a,-l,i,-1])});
return{V:verts,M,label,vertex,du,adj,rel,F:O.F};
}
function homology(T){let{du,vertex,adj}=T,pa=arr(4,()=>[]);du.forEach(([_a,_b,_l,u,v],i)=>{let x=vertex[u],y=vertex[v];pa[x].push([y,i,1]);pa[y].push([x,i,-1])});let root=0,Q=[root],S=new Set(Q),paths=[[]],pTree=new Set;for(let u of Q)for(let[v,e,s]of pa[u])if(!S.has(v)){S.add(v);Q.push(v);pTree.add(e);paths[v]=paths[u].concat([[e,s]])}if(S.size!==4)throw Error("primal tree");
Q=[0];S=new Set(Q);let dTree=new Set,dpath=[[]];for(let u of Q)for(let[v,l,e,s]of adj[u])if(!pTree.has(e)&&!S.has(v)){S.add(v);Q.push(v);dTree.add(e);dpath[v]=dpath[u].concat([[e,s]])}if(S.size!==10)throw Error("dual tree");
let rest=du.flatMap((_,i)=>pTree.has(i)||dTree.has(i)?[]:[i]);if(rest.length!==2)throw Error("rest");let coord=rest.map(e=>{let [,,,u,v]=du[e],x=vertex[u],y=vertex[v],A=arr(14,()=>0);A[e]++;for(let[i,s]of paths[x])A[i]+=s;for(let[i,s]of paths[y])A[i]-=s;return A});let basis=rest.map(e=>{let[a,b]=du[e];return dpath[a].concat([[e,1]],dpath[b].slice().reverse().map(([i,s])=>[i,-s]))});
return{coord,basis,rest,pTree:[...pTree],dTree:[...dTree]}}
const words=(path,T)=>path.map(([i,s])=>T.du[i][2]*s),counts=w=>[1,2,3].map(i=>w.filter(x=>abs(x)===i).length),keyW=w=>JSON.stringify(w);
function prove(R,rank,limit=0){let memo=new Set,nodes=0;function rec(G,W,steps,mul){if(++nodes>8000)return null;if(rank===-1&&G.length<=1)return{G,W,steps,cyclic:true};if(W.every(x=>!x.length))return G.length===rank?{G,W,steps,freeRank:rank}:null;let key=JSON.stringify([G,W,mul]);if(memo.has(key))return null;memo.add(key);
for(let i=0;i<W.length;i++)for(let g of G){let L=W[i],p=L.flatMap((x,j)=>abs(x)===g?[j]:[]);if(p.length!==1)continue;let j=p[0],A=L.slice(j+1).concat(L.slice(0,j)),rhs=L[j]>0?inv(A):A;
let M=W.filter((_,k)=>k!==i).map(w=>red(w.flatMap(x=>abs(x)===g?(x>0?rhs:inv(rhs)):[x]))),s={kind:"elim",i,g,rel:L,rhs};let z=rec(G.filter(x=>x!==g),M,steps.concat(s),mul);if(z)return z}
if(!mul)return null;
function rotations(w){let O=[];for(let s of [1,-1]){let a=s===1?w:inv(w);for(let p=0;p<a.length;p++)O.push({s,p,w:a.slice(p).concat(a.slice(0,p))})}return O}
let rs=W.map(rotations),ops=[],seen=new Set;for(let i=0;i<W.length;i++)for(let j=0;j<W.length;j++)if(i!==j)for(let a of rs[i])for(let b of rs[j]){let c=red(a.w.concat(b.w));if(c.length>=W[i].length)continue;let k=JSON.stringify([i,c]);if(seen.has(k))continue;seen.add(k);ops.push({i,j,a:[a.s,a.p],b:[b.s,b.p],c})}
ops.sort((a,b)=>(a.c.length-W[a.i].length)-(b.c.length-W[b.i].length)||cmp(a,b));
for(let op of ops.slice(0,32)){let V=W.slice();V[op.i]=op.c;let z=rec(G,V,steps.concat({kind:"mul",...op}),mul-1);if(z)return z}return null}
return rec([1,2,3],R.map(red),[],limit)}

function gcd(a,b){return b?gcd(b,a%b):abs(a)}
function candidate(T,H,max){let[X,Y]=H.coord,seen=new Map,out=[];function add(path,x,y){if(gcd(x,y)!==1)return;let w=words(path,T);let k=x+","+y;if(x<0||x===0&&y<0){x=-x;y=-y;k=x+","+y;path=path.slice().reverse().map(([e,s])=>[e,-s]);w=inv(w)}let q=seen.get(k);if(!q||w.length<q.word.length){let v={path,xy:[x,y],word:w};seen.set(k,v)}}
for(let root=0;root<10;root++){let S=[{u:root,x:0,y:0,path:[]}],K=new Set([[root,0,0].join(",")]);for(let i=0;i<S.length;i++){let a=S[i];if(a.u===root&&a.path.length)add(a.path,a.x,a.y);if(a.path.length>=max)continue;for(let[u,l,e,s]of T.adj[a.u]){let x=a.x+s*X[e],y=a.y+s*Y[e],k=[u,x,y].join(",");if(K.has(k))continue;K.add(k);S.push({u,x,y,path:a.path.concat([[e,s]])})}}}
return [...seen.values()].sort((a,b)=>a.path.length-b.path.length||cmp(a,b))}

function todd(R,cap=1000){let rel=R.map(red).filter(x=>x.length).map(w=>w.map(l=>2*(abs(l)-1)+(l<0?1:0))),P=[0],T=[Array(6).fill(-1)],trace=[],ver=0;
let root=i=>P[i]===i?i:P[i]=root(P[i]);
function merge(i,j){let eq=[[i,j]];for(let[a,b]of eq){a=root(a);b=root(b);if(a===b)continue;if(a>b)[a,b]=[b,a];P[b]=a;ver++;for(let g=0;g<6;g++){let x=T[a][g],y=T[b][g];if(x<0)T[a][g]=y;else if(y>=0)eq.push([x,y])}}}
function link(i,g,j){i=root(i);j=root(j);if(T[i][g]>=0)merge(T[i][g],j);i=root(i);j=root(j);if(T[j][g^1]>=0)merge(T[j][g^1],i);i=root(i);j=root(j);if(T[i][g]>=0)merge(T[i][g],j);i=root(i);j=root(j);if(T[i][g]<0){T[i][g]=j;ver++}if(T[j][g^1]<0){T[j][g^1]=i;ver++}}
function scan(i,r,record=true){i=root(i);let w=rel[r],a=i,j=0,v0=ver;for(;j<w.length;j++){let x=T[root(a)][w[j]];if(x<0)break;a=root(x)}if(j===w.length){merge(a,i);if(ver!==v0&&record)trace.push([1,i,r]);return}
let b=i,k=w.length-1;for(;k>j;k--){let x=T[root(b)][w[k]^1];if(x<0)break;b=root(x)}if(k===j)link(a,w[j],b);if(ver!==v0&&record)trace.push([1,i,r]);}
while(true){let vv;do{vv=ver;for(let i=0;i<P.length;i++)if(root(i)===i)for(let r=0;r<rel.length;r++)scan(i,r)}while(ver!==vv);
let hit;outer:for(let i=0;i<P.length;i++)if(root(i)===i)for(let g=0;g<6;g++)if(T[i][g]<0){hit=[i,g];break outer}
if(!hit){let ids=P.flatMap((_,i)=>root(i)===i?[i]:[]);return{order:ids.length,allocated:P.length,trace,table:ids.map(i=>[i,...T[i].map(root)])}}
if(P.length>=cap)return null;let j=P.length;P.push(j);T.push(Array(6).fill(-1));trace.push([0,hit[0],hit[1],j]);link(hit[0],hit[1],j)}
}
let out=[],hist={};
for(let o of gauge.out){let r=input.raw[o.rep],T=decode(r),H=homology(T),F=finite.out.find(x=>x.rep===o.rep),[a,b]=F.bez,[p,q]=F.p;let cs=candidate(T,H,maxLen),hits=[],possible=null,covered=new Set;for(let c of F.cert)for(let i=c.k;i<420;i+=c.ord)covered.add(i);
let term=0,failed=0;for(let c of cs){let d=p*c.xy[0]+q*c.xy[1];if(!d||abs(d)>200)continue;let u=a*c.xy[1]-b*c.xy[0],P=todd(T.rel.concat([c.word]),cap);if(!P){failed++;continue}term++;if(P.order!==abs(d))continue;let ns=[];for(let j=-1;j<=1;j++)if((u+j)%d===0)ns.push((u+j)/d);possible=possible===null?ns:possible.filter(x=>ns.includes(x));hits.push({c,d,u,ns,proof:P});if(possible.every(n=>covered.has((n%420+420)%420)))break}
let left=possible===null?null:possible.filter(n=>!covered.has((n%420+420)%420));let kind=left===null?"none":left.length?"finite":"veto";hist[kind]=(hist[kind]||0)+1;out.push({rep:o.rep,n:o.members.length,kind,term,failed,candidates:cs.length,hits,possible,left})}
return{hist,out};
