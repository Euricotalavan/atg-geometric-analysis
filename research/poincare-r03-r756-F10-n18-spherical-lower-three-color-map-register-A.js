
const map=Function(mapSource)(),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function cycles(p){let s=new Set(),a=[];for(let i=0;i<p.length;i++)if(!s.has(i)){let j=i,k=0;do{s.add(j);j=p[j];k++}while(j!==i);a.push(k)}return a.sort((a,b)=>a-b).join(',')}
function std(c){let p=[],j=0;for(let k of c){for(let i=0;i<k;i++)p[j+i]=j+(i+1)%k;j+=k}return p}
function perm(n,fn){let p=[],s=0;function rec(){if(p.length===n){fn(p);return}for(let j=0;j<n;j++)if(!(s>>j&1)){p.push(j);s^=1<<j;rec();s^=1<<j;p.pop()}}rec()}
function build(p,q){let n=p.length,R=[arr(n,i=>i),p,q],m=arr(6*n,()=>-1);for(let c=0;c<3;c++)for(let i=0;i<n;i++){let a=3*i+c,b=3*(n+R[c][i])+(3-c)%3;m[a]=b;m[b]=a}return m}
let out=[];
for(let t of [[[2,2,2,3],[2,2,2,3],[2,2,5]],[[2,2,2,3],[2,2,2,3],[2,3,4]],[[2,2,2,3],[2,2,2,3],[3,3,3]]]){
 let p=std(t[0]),inv=arr(p.length,i=>p.indexOf(i)),S=new Map(),passing=0,connected=0;perm(p.length,q=>{if(cycles(q)!==t[1].join(',')||cycles(q.map(j=>inv[j]))!==t[2].join(','))return;passing++;let S0=new Set([0]),L=[0];for(let i=0;i<L.length;i++)for(let j of [p[L[i]],q[L[i]]])if(!S0.has(j)){S0.add(j);L.push(j)}if(L.length!==p.length)return;connected++;let m=map.canon(build(p,q)),k=m.join(',');if(!S.has(k))S.set(k,map.get(m))});let rows=[...S.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);out.push({t,passing,connected,rows})}
return out