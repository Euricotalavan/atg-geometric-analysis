
function groups(n,a=1){if(!n)return[[]];let R=[];for(let j=a;j<=n;j++)for(let Q of groups(n-j,j))R.push([j,...Q]);return R}
function layouts(G){let R=[];function rec(i,L){if(i===G.length){R.push(L);return}for(let a of maps.find(x=>x.n===G[i]*2&&x.L.every(l=>l===6)).rows)if(i===0||G[i]!==G[i-1]||a.m.join(',')>=L[i-1].m.join(','))rec(i+1,[...L,a])}rec(0,[]);return R}
function embed(L){let F=[],g=[],alpha=[],own=[];let off=0;for(let [i,M]of L.entries()){for(let C of M.faces){let z=F.length;F.push(C.map(d=>d+off));g.push(i);for(let d of C)own[d+off]=z}for(let d of M.m)alpha.push(d+off);off+=M.m.length}return{F,g,alpha,own}}
let R=[1,2,0,5,3,4],alpha1=Array(18).fill(-1);for(let j=6;j<18;j++)R[j]=j^1;for(let k=0;k<3;k++){let a=6+4*k,b=a+2;for(let [u,v] of [[k,a],[a+1,b],[b+1,k+3]])alpha1[u]=v,alpha1[v]=u}
let caps=[],seen=new Set;for(let i=0;i<18;i++)if(!seen.has(i)){let X=[],j=i;do{seen.add(j);X.push(j);j=R[alpha1[j]]}while(j!==i);caps.push(X)}
const perms=I=>I.flatMap(i=>I.filter(j=>j!==i).map(j=>[i,j,I.find(k=>k!==i&&k!==j)]));
let out=[];
for(let G of groups(5)){let cnt=0,pre=0,hit=0,rows=[];for(let L of layouts(G)){let {F,g,alpha,own}=embed(L),A=new Int8Array(30),U=new Int8Array(30),h=new Int8Array(30),inv=new Int8Array(30),rho=Int8Array.from([...R,19,18,21,20,23,22,25,24,27,26,29,28]);for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){
let I=[a,b,c],J=[0,1,2,3,4].filter(i=>!I.includes(i)),T=new Set(I.map(i=>g[i]));if(J.some(i=>T.has(g[i])))for(let i of J)T.add(g[i]);if(T.size!==G.length)continue;
for(let Q of perms(I)){let C=Q.map(i=>F[i]);function rec(i){if(i===3){pre++;let ok=false;h.fill(0);for(let k=0;k<6;k++)h[U[k]]=1;for(let k=0;k<6;k++)if(h[alpha[U[k]]]){ok=true;break}if(!ok)return;

for(let z=0;z<6;z++)for(let r of [-1,1]){for(let d=0;d<6;d++){let x=F[J[0]][d],y=F[J[1]][(z+r*d+6)%6];U[18+2*d]=x;U[19+2*d]=y}for(let d=0;d<30;d++)inv[U[d]]=d;for(let d=0;d<30;d++)A[d]=inv[alpha[U[d]]];cnt++;let mask=0,n1=0,n4=0,n6=0,valid=true;for(let d=0;d<30;d++)if(!(mask>>d&1)){let k=0,j=d;do{mask|=1<<j;j=rho[A[j]];k++;if(k>6){valid=false;break}}while(j!==d);if(!valid)break;if(k===1)n1++;else if(k===4)n4++;else if(k===6)n6++;else{valid=false;break}}if(valid&&n1===8&&n4===4&&n6===1){hit++;rows.push({m:L.map(x=>x.m),I,J,Q,U:[...U.slice(0,18)],z,r})}}return}
for(let z=0;z<6;z++)for(let e of [-1,1]){for(let j=0;j<6;j++)U[caps[i][j]]=C[i][(z+e*j+6)%6];rec(i+1)}}rec(0)}
}}out.push({G,pre,cnt,hit,rows})}return{R,caps,out}