
const R=[1,2,0,5,3,4,...Array.from({length:32},(_,i)=>(i+6)^1)],V=[0,0,0,1,1,1,...Array.from({length:32},(_,i)=>2+(i>>1))],C=[2,11,13,4,8,6],ports=[[0,5,12,10],[1,7,9,3]],open=ports.flat().sort((a,b)=>a-b);
const partitions=[[1,1,1,1,1],[1,1,1,2],[1,1,3],[1,2,2],[1,4],[2,3],[5]],S=new Set,stats=[];
function all(G,fn){const A=G.map(k=>maps.find(x=>x.n===2*k).rows);let L=[];function f(i){if(i===A.length){fn(L);return}for(let M of A[i]){if(i&&G[i]===G[i-1]&&M.m.join(',')<L[i-1].m.join(','))continue;L.push(M);f(i+1);L.pop()}}f(0)}
for(let G of partitions){let start=S.size,count=0;all(G,L=>{let alpha=[],F=[],comp=[],off=0;for(let i=0;i<L.length;i++){let M=L[i];F.push(...M.faces.map(A=>A.map(d=>d+off)));comp.push(...M.faces.map(()=>i));alpha.push(...M.m.map(d=>d+off));off+=M.m.length}
for(let c=0;c<F.length;c++){if(G[comp[c]]===1)continue;let Q=[0,1,2,3,4].filter(j=>j!==c),opts=[[[Q[0],Q[1]],[Q[2],Q[3]]],[[Q[0],Q[2]],[Q[1],Q[3]]],[[Q[0],Q[3]],[Q[1],Q[2]]]];
for(let X of opts){let Gp=Array.from({length:G.length},(_,i)=>i);const root=i=>Gp[i]===i?i:(Gp[i]=root(Gp[i]));for(let[a,b]of X)Gp[root(comp[a])]=root(comp[b]);if(Gp.some((_,i)=>root(i)!==root(comp[c])))continue;
let A=Array(30).fill(-1);for(let k=0;k<2;k++){let [a,b]=X[k];F[a].forEach((d,i)=>A[d]=14+12*k+2*i)}
for(let oa=0;oa<6;oa++)for(let sa of [1,-1]){for(let j=0;j<6;j++)A[F[c][j]]=C[(oa+sa*j+6)%6];
for(let ob=0;ob<6;ob++)for(let sb of [1,-1]){for(let j=0;j<6;j++)A[F[X[0][1]][j]]=15+2*((ob+sb*j+6)%6);
for(let oc=0;oc<6;oc++)for(let sc of [1,-1]){for(let j=0;j<6;j++)A[F[X[1][1]][j]]=27+2*((oc+sc*j+6)%6);count++;let h=Array(38).fill(0);for(let d=0;d<30;d++)h[A[d]]=A[alpha[d]]+1;S.add(String.fromCharCode(...h.map(x=>65+x)))}}}
}}});stats.push({G,count,states:S.size-start})}
return{R,V,C,ports,open,stats,states:S}
