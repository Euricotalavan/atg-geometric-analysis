// Overinclusive H-only phases; M1 four HH and M2 H4+HH+HH unmarked.
// Canonical H4 node subsets by arbitrary label automorphisms of true H-only A.
const A=Array(24),ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(let b=0;b<4;b++)for(let i=0;i<3;i++){let x=6*b+i,y=6*b+3+(1-i+3)%3;A[x]=y;A[y]=x;}
const subsets=[[0,1,2,3],[0,1,2,4],[0,2,4,6]];
function assess(M){let g=new Int8Array(24).fill(-1),sg=new Int8Array(24),q=0;for(let x=0;x<24;x++)if(g[x]<0){g[x]=q;sg[x]=1;let arr=[x];for(let i=0;i<arr.length;i++){let u=arr[i];for(let v of [A[u],M[u]])if(g[v]<0){g[v]=q;sg[v]=-sg[u];arr.push(v)}else if(g[v]!==q||sg[v]===sg[u])throw"cycle"}q++}
function rk(p){let rows=Array.from({length:8},(_,i)=>{let a=new Int8Array(q);for(let j=0;j<3;j++)a[g[3*i+j]]=(a[g[3*i+j]]+sg[3*i+j]+p)%p;return a});let k=0;for(let j=0;j<q;j++){let i=k;while(i<8&&!rows[i][j])i++;if(i===8)continue;[rows[k],rows[i]]=[rows[i],rows[k]];for(let l=k+1;l<8;l++)if(rows[l][j]){let a=rows[l][j]*rows[k][j]%p;for(let h=j;h<q;h++)rows[l][h]=(rows[l][h]-a*rows[k][h]+p*p)%p}k++}return k}
return [q,rk(2),rk(3)]}
let out=[],rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]],cyc=[[0,1,2],[1,2,0],[2,0,1]],revs=[[0,2,1],[1,0,2],[2,1,0]],opp=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];for(let U of subsets){let R=Array.from({length:8},(_,i)=>i).filter(i=>!U.includes(i));for(let j=1;j<4;j++){let a=R[0],b=R[j],C=R.filter(x=>x!==a&&x!==b),M=Array(24),h={},sn=0,n=0,rows=[],data=[];for(let sign of [0,1]){let N=rot.map(q=>sign?[q[0],q[2],q[1]]:q);function go(t,P){if(t<4){for(let p of cyc)go(t+1,[...P,p]);return}let sd=[];
for(let i=0;i<4;i++)for(let k=0;k<3;k++){let z=N[i][P[i][k]],l=P[z].indexOf(N[z].indexOf(i));M[3*U[i]+k]=3*U[z]+l}
for(let p of revs)for(let r of revs){for(let k=0;k<3;k++){M[3*a+k]=3*b+p[k];M[3*b+p[k]]=3*a+k;M[3*C[0]+k]=3*C[1]+r[k];M[3*C[1]+r[k]]=3*C[0]+k}
let [q,e2,e3]=assess(M),key=q+'|'+e2+'|'+e3;h[key]=(h[key]||0)+3;n+=3;for(let o of opp){let sub=o.map(([i,j])=>[U[i],U[j]]),k=String.fromCharCode(...M.map(x=>65+x))+'|'+sub.map(a=>a.slice().sort((x,y)=>x-y).join('')).sort().join(',');data.push([k,{q,e2,e3,pass:q+2<=e2+e3}]);if(q+2<=e2+e3){sn++;rows.push({m:M.slice(),sub,q,e2,e3})}}}}go(0,[])}out.push({U,R:[a,b,...C],n,sn,h,rows,data:data.sort()})}}
return out;