
function parts(n,a=1){if(!n)return[[]];let R=[];for(let j=a;j<=n;j++)for(let Q of parts(n-j,j))R.push([j,...Q]);return R}
function layouts(G){let R=[];function rec(i,L){if(i===G.length){R.push(L);return}for(let a of maps.find(x=>x.n===G[i]*2).rows)if(i===0||G[i]!==G[i-1]||a.m.join(',')>=L[i-1].m.join(','))rec(i+1,[...L,a])}rec(0,[]);return R}
function embed(L){let F=[],g=[],alpha=[],own=[],role=[],third=[],K=0,off=0;for(let [i,M]of L.entries()){let base=F.length;for(let [j,C]of M.faces.entries()){let z=F.length;F.push(C.map(d=>d+off));g.push(i);role.push(K+M.role[j]);for(let d of C)own[d+off]=z}for(let [j,d]of M.m.entries()){alpha.push(d+off);third.push(base+M.fid[j-j%3+(j+2)%3])}off+=M.m.length;K+=M.degree.length}return{F,g,alpha,own,role,third,K}}
function pairs(A){if(!A.length)return[[]];let [a,...R]=A,O=[];for(let b of R)for(let Q of pairs(R.filter(c=>c!==b)))O.push([[a,b],...Q]);return O}
let R=[1,2,0,5,3,4],a1=Array(14).fill(-1),D=[3,3,2,2,2,2,...Array(12).fill(2)],V=[0,0,0,1,1,1],P=[0,1,1,0,1,0,...Array.from({length:12},(_,i)=>2+2*Math.floor(i/6)+i%2)];for(let j=6;j<38;j++)R[j]=j^1;for(let k=0;k<16;k++)V.push(k+2,k+2);a1[0]=3;a1[3]=0;for(let k=1;k<3;k++){let a=6+4*(k-1),b=a+2;for(let [u,v]of [[k,a],[a+1,b],[b+1,k+3]])a1[u]=v,a1[v]=u}
let caps=[],seen=new Set;for(let i=0;i<14;i++)if(!seen.has(i)){let X=[],j=i;do{seen.add(j);X.push(j);j=R[a1[j]]}while(j!==i);caps.push(X)}let C=caps.find(A=>A.length===6),ports=caps.filter(A=>A.length===4),open=ports.flat().sort((a,b)=>a-b);
let S=new Set,stats=[],enc=A=>String.fromCharCode(...A.map(x=>65+x));
for(let G of parts(5)){let count=0,start=S.size;for(let L of layouts(G)){let {F,g,alpha}=embed(L);
for(let c=0;c<5;c++){if(G[g[c]]===1)continue;for(let Q of pairs([0,1,2,3,4].filter(i=>i!==c))){let T=new Set([g[c]]);for(let i=0;i<G.length;i++)for(let [a,b]of Q)if(T.has(g[a])||T.has(g[b]))T.add(g[a]),T.add(g[b]);if(T.size!==G.length)continue;
let U=Array(38).fill(-1);function rec2(k){if(k===3){count++;let inv=[];for(let j=0;j<38;j++)if(U[j]>=0)inv[U[j]]=j;let h=U.map(d=>d<0?0:inv[alpha[d]]+1);S.add(enc(h));return}
if(k===0){for(let z=0;z<6;z++)for(let r of [1,-1]){for(let j=0;j<6;j++)U[C[j]]=F[c][(z+r*j+6)%6];rec2(1)}}
else{let [a,b]=Q[k-1],base=14+12*(k-1);for(let z=0;z<6;z++)for(let r of [1,-1]){for(let j=0;j<6;j++){U[base+2*j]=F[a][j];U[base+2*j+1]=F[b][(z+r*j+6)%6]}rec2(k+1)}}}rec2(0)
}}}stats.push({G,count,states:S.size-start})}
return {R,V,P,C,ports,open,stats,states:S}
