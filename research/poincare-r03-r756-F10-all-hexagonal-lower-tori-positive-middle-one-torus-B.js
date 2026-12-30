
function groups(total,a=1){if(!total)return[[]];let O=[];for(let i=a;i<=total;i++)for(let r of groups(total-i,i))O.push([i,...r]);return O}
function layouts(G){let O=[];function rec(i,L){if(i===G.length){O.push(L);return}let A=maps.find(x=>x.n===G[i]*2&&x.L.every(l=>l===6)).rows;for(let a of A)if(i===0||G[i]!==G[i-1]||a.m.join(',')>=L[i-1].m.join(','))rec(i+1,[...L,a])}rec(0,[]);return O}
function embed(L){let F=[],g=[],alpha=[],own=[];let off=0;for(let [i,M]of L.entries()){for(let C of M.faces){let z=F.length;F.push(C.map(d=>d+off));g.push(i);for(let d of C)own[d+off]=z}for(let d of M.m)alpha.push(d+off);off+=M.m.length}return{F,g,alpha,own}}
function pairing(X){if(!X.length)return[[]];let b=X[X.length-1],R=X.slice(0,-1),out=[];for(let a of R)for(let Q of pairing(R.filter(i=>i!==a)))out.push([...Q,[a,b]]);return out}
const mapsNative=[{f:[0,3,2,1,5,4],r:[1,0,3,4,5,2]},{f:[0,4,2,3,1,5],r:[1,2,0,4,5,3]}];
let out=[];for(let G of groups(5)){let cnt=0,capPass=0,genPass=0,topPass=0,hit=0,rows=[];
for(let L of layouts(G)){let {F,g,alpha,own}=embed(L);
for(let c=0;c<5;c++){if(G[g[c]]===1||!F[c].some(d=>own[alpha[d]]===c))continue;
for(let Q of pairing([0,1,2,3,4].filter(i=>i!==c))){let P=Array.from({length:G.length},(_,i)=>i);function find(i){return P[i]===i?i:(P[i]=find(P[i]))}for(let[a,b]of Q)P[find(g[a])]=find(g[b]);if(P.some((_,i)=>find(i)!==find(g[c])))continue;
let A=Array(30).fill(-1);function captest(){let seen=new Set,length=[],hist=Array(31).fill(0);for(let d=0;d<30;d++)if(!seen.has(d)){let j=d,k=0;do{seen.add(j);j=A[alpha[j]];k++}while(j!==d);hist[k]++;if(k!==1&&k!==4&&k!==6)return}if(hist[1]===8&&hist[4]===4&&hist[6]===1)capPass++}
for(let N of mapsNative){let C=F[c];for(let z=0;z<6;z++)for(let e of [1,-1]){let U=[];for(let k=0;k<6;k++)U[N.f[k]]=C[(z+6+e*k)%6];for(let k=0;k<6;k++)A[U[k]]=U[N.r[k]];function install(i){if(i===Q.length){cnt++;captest();return}let[a,b]=Q[i],U=F[a],V=F[b];for(let z=0;z<6;z++)for(let e of [1,-1]){for(let k=0;k<6;k++){let x=U[k],y=V[(z+6+e*k)%6];A[x]=y;A[y]=x}install(i+1)}}install(0)}}}}}
if(capPass)throw Error('unexpected cap survivor');out.push({G,cnt,capPass,genPass,topPass,hit,rows})}return out