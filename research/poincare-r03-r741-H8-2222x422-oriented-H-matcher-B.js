// Independent cap-ribbon enumeration of [2222] M1, [422] M2, unmarked.
const F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11]];
const rho=x=>x<12?3*(x/3|0)+(x%3+1)%3:x^1,pre=new Map;
for(let r of F)for(let k=0;k<4;k++)pre.set(r[k],r[(k+3)%4]);const tau=x=>pre.get(rho(x));
for(let x of pre.keys())if(tau(tau(x))!==x)throw "not involution";
let base=[],subs=[];for(let x=0;x<12;x++){let y=tau(x);if(y>=24){let z=tau(y^1);base[x]=z;if(x<z)subs.push([x/3|0,z/3|0]);}else base[x]=y}
const A=Array(24);for(let i=0;i<4;i++)for(let j=0;j<3;j++){let x=6*i+j,y=6*i+3+(1-j+3)%3;A[x]=y;A[y]=x}
function assess(m){let g=Array(24).fill(-1),sg=Array(24),q=0;for(let x=0;x<24;x++)if(g[x]<0){let u=x,sign=1;do{if(g[u]>=0)throw "cycle";g[u]=q;sg[u]=sign;u=A[u];if(g[u]>=0)throw "A";g[u]=q;sg[u]=-sign;u=m[u]}while(u!==x);q++}
function rank(p){let rows=Array.from({length:8},(_,i)=>{let a=Array(q).fill(0);for(let j=0;j<3;j++)a[g[3*i+j]]=(a[g[3*i+j]]+sg[3*i+j]+p)%p;return a}),piv=0;for(let col=q-1;col>=0;col--){let j=rows.findIndex((a,i)=>i>=piv&&a[col]);if(j<0)continue;[rows[j],rows[piv]]=[rows[piv],rows[j]];let v=rows[piv][col];for(let i=0;i<8;i++)if(i!==piv&&rows[i][col]){let w=rows[i][col];for(let k=0;k<q;k++)rows[i][k]=(v*rows[i][k]-w*rows[piv][k]+p*p)%p}piv++}return piv}return[q,rank(2),rank(3)]}
const key=(m,sub)=>String.fromCharCode(...m.map(x=>65+x))+"|"+sub.map(a=>a.slice().sort((x,y)=>x-y).join("")).sort().join(",");
function permutations(a){if(!a.length)return [[]];return a.flatMap((x,i)=>permutations(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]))}
let out=[];for(let U of [[0,1,2,3],[0,1,2,4],[0,2,4,6]]){let R=Array.from({length:8},(_,i)=>i).filter(i=>!U.includes(i));for(let t=1;t<4;t++){let a=R[0],b=R[t],C=R.filter(x=>x!==a&&x!==b),all=new Map;for(let order of permutations(U))for(let k=0;k<81;k++){let P=Array.from({length:12},(_,x)=>3*order[x/3|0]+(x%3+Math.floor(k/3**(x/3|0))%3)%3),sub=subs.map(([i,j])=>[order[i],order[j]]);for(let i=0;i<3;i++)for(let j=0;j<3;j++){let m=Array(24);for(let x=0;x<12;x++)m[P[x]]=P[base[x]];for(let d=0;d<3;d++){let x=3*a+d,y=3*b+(i-d+3)%3;m[x]=y;m[y]=x;x=3*C[0]+d;y=3*C[1]+(j-d+3)%3;m[x]=y;m[y]=x}let k=key(m,sub);if(!all.has(k)){let [q,e2,e3]=assess(m);all.set(k,{q,e2,e3,pass:q+2<=e2+e3})}}}
out.push({U,R:[a,b,...C],data:[...all.entries()].sort()})}}
return out;