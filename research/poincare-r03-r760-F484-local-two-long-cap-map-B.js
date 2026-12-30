
function cycles(P){let seen=new Set,out=[];for(let i=0;i<P.length;i++)if(!seen.has(i)){let q=[],j=i;do{if(seen.has(j))throw "C";seen.add(j);q.push(j);j=P[j]}while(j!==i);out.push(q)}return out}
function rot(a,F){let ph=Array(a.length);for(let q of F)for(let j=0;j<q.length;j++)ph[q[j]]=q[(j+1)%q.length];return a.map(v=>ph[v])}
function code(a,F){let R=rot(a,F),best=null;for(let t=0;t<a.length;t++){let names=new Map([[t,0]]),L=[t];for(let i=0;i<L.length;i++)for(let y of[a[L[i]],R[L[i]]])if(!names.has(y)){names.set(y,L.length);L.push(y)}if(L.length!==a.length)return null;let k=L.map(x=>String.fromCharCode(65+names.get(a[x]))).join("")+L.map(x=>String.fromCharCode(65+names.get(R[x]))).join("");if(best===null||k<best)best=k}return best}
function decode(k){let n=k.length/2,a=Array.from(k.slice(0,n),x=>x.charCodeAt(0)-65),r=Array.from(k.slice(n),x=>x.charCodeAt(0)-65),F=cycles(a.map(x=>r[x]));return{a,F,r}}

let oldMaps=Function(oldSrc.slice(0,oldSrc.lastIndexOf("return maps.map"))+"return maps.map(M=>[...M].sort())")(),H=[],D=[],sphere=[];
function leaf(a,F,j,i){let z=a.length,q=F[j].slice(i).concat(F[j].slice(0,i));return[a.concat([z+1,z]),F.slice(0,j).concat([[z,z+1,...q]],F.slice(j+1))]}
function path(a,F,j,i,gap=2){let z=a.length,q=F[j].slice(i).concat(F[j].slice(0,i));return[a.concat([z+1,z,z+3,z+2]),F.slice(0,j).concat([[...q.slice(0,gap),z+3,z+1],[...q.slice(gap),z,z+2]],F.slice(j+1))]}
function digon(a,F,j,i,s){let z=a.length,d=F[j].slice(i).concat(F[j].slice(0,i)),Q=[z,...d.slice(1)];return[a.concat([z+1,z,z+3,z+2]),F.slice(0,j).concat([Q,s?[d[0],z+2,z+3,z+1]:[d[0],z+1,z+2,z+3]],F.slice(j+1))]}
function step(n,lower,previous,k){let M=new Set;function put(a,F){let r=rot(a,F),V=cycles(r),L=F.map(x=>x.length);if(V.length!==n+2+k||L.length!==n||L.reduce((a,x)=>a+x,0)!==4*n+2*k||L.some(l=>l<4))throw Error("sphere");M.add(code(a,F))}
for(let key of lower){let{a,F}=decode(key);for(let j=0;j<F.length;j++)for(let i=0;i<F[j].length;i++)put(...leaf(a,F,j,i))}
if(previous)for(let key of previous){let{a,F}=decode(key);for(let j=0;j<F.length;j++){let l=F[j].length;for(let i=0;i<(l===4?2:l);i++)put(...path(a,F,j,i));if(l===8)for(let i=0;i<4;i++)put(...path(a,F,j,i,4));for(let i=0;i<l;i++)for(let s=0;s<2;s++)put(...digon(a,F,j,i,s))}}
return M}
for(let r=1;r<=4;r++){let M=step(r,oldMaps[r-1],r>1?H[r-2]:null,1);H.push(M);let N=step(r,M,r>1?D[r-2]:null,2);D.push(N);sphere.push({r,all:N.size,rows:[...N].sort().flatMap(k=>{let{a,F,r}=decode(k),d=cycles(r).map(x=>x.length).sort((a,b)=>b-a),L=F.map(x=>x.length).sort((a,b)=>a-b);return d.at(-1)>=2?[{k,d,L}]:[]})})}
let torus=[];for(let r=1;r<=2;r++){let LL=[Array(r-1).fill(4).concat(8)];if(r>=2)LL.push(Array(r-2).fill(4).concat(6,6));for(let L of LL){let off=0,F=L.map(l=>Array.from({length:l},()=>off++)),a=Array(off).fill(-1),M=new Set;function go(){let j=a.lastIndexOf(-1);if(j<0){let R=rot(a,F),V=cycles(R);if(V.length!==r+2||V.some(q=>q.length<2))return;let k=code(a,F);if(k)M.add(k);return}for(let i=0;i<j;i++)if(a[i]<0){a[i]=j;a[j]=i;go();a[i]=a[j]=-1}}go();torus.push({r,L,rows:[...M].sort().map(k=>({k,d:cycles(decode(k).r).map(x=>x.length).sort((a,b)=>b-a)}))})}}
return{sphere,torus}
