return function(I){
function solve(x){
 const {name,ar,br}=x,m=ar.length,A=br.at(-1),P=Array.from({length:m},(_,i)=>i),N=P.map(t=>br.indexOf(t));
 let F=[],J=[];for(let p of P){let R=[p-1,p].filter(j=>j>=0&&j<m-1).map(j=>br[j]);F[p]=Math.min(...R);J[p]=Math.max(...R)}
 function adj(h){return P.slice(1).map((_,t)=>P.flatMap(p=>t===A||t+1===A?[]:t>=h&&t+1===F[p]&&ar[p]>t?[[p,"F"]]:t<=h&&t===J[p]&&ar[p]<t?[[p,"B"]]:[]))}
 // independent directed unit network and Edmonds-Karp residual BFS
 function flow(E,s,used){let source=2*m,sink=2*m+1,n=2*m+2,G=Array.from({length:n},()=>Array(n).fill(0));for(let p of P)if(!used[p])G[m+p][sink]=1;
 for(let t=s;t<m-1;t++){G[source][t]=1;for(let [p]of E[t])if(!used[p])G[t][m+p]=1}
 let v=0;for(;;){let par=Array(n).fill(-1),Q=[source];par[source]=source;for(let i=0;i<Q.length&&par[sink]<0;i++){let a=Q[i];for(let b=0;b<n;b++)if(G[a][b]>0&&par[b]<0){par[b]=a;Q.push(b)}}if(par[sink]<0)return v;for(let a=sink;a!==source;a=par[a]){G[par[a]][a]--;G[a][par[a]]++}v++}
 }
 let scores=P.slice(1).map((_,h)=>flow(adj(h),0,[])),best=Math.max(...scores),h=scores.indexOf(best),E=adj(h),used=Array(m).fill(false),pairs=[],rem=best;
 for(let t=0;t<m-1;t++){let ok=E[t].find(([p])=>{if(used[p]||rem===0)return false;let z=used.slice();z[p]=true;return flow(E,t+1,z)>=rem-1});if(ok){let [p,tag]=ok;used[p]=true;pairs.push({t,p,tag,j:N[t],k:N[t+1],r:ar[p]});rem--}}
 if(rem)throw Error("incomplete");return{name,m,A,F,J,scores,best:{h,n:best,pairs}}
}
return I.cases.map(solve)
}