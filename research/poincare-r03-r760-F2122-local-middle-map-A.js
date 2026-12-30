
const cyc=P=>{let S=new Set(P.map((_,i)=>i)),out=[];while(S.size){let a=S.values().next().value,q=[],x=a;do{if(!S.delete(x))throw "not cycle";q.push(x);x=P[x]}while(x!==a);out.push(q)}return out};
function canon(a,r){let best;for(let t=0;t<a.length;t++){let ids=Array(a.length).fill(-1),q=[t];ids[t]=0;for(let i=0;i<q.length;i++)for(let v of[a[q[i]],r[q[i]]])if(ids[v]<0){ids[v]=q.length;q.push(v)}if(q.length!==a.length)return null;let k=String.fromCharCode(...q.map(x=>65+ids[a[x]]),...q.map(x=>65+ids[r[x]]));if(best===undefined||k<best)best=k}return best}
function decode(k){let n=k.length/2;return{a:Array.from(k.slice(0,n),x=>x.charCodeAt(0)-65),r:Array.from(k.slice(n),x=>x.charCodeAt(0)-65)}}
const phi=(a,r)=>a.map(x=>r[x]);
function addPath(a,r,F,i){let n=a.length,j=(i+2)%F.length,aa=[...a,n+1,n,n+3,n+2],rr=[...r,-1,-1,-1,-1],x=a[F[(i+F.length-1)%F.length]],y=a[F[(j+F.length-1)%F.length]];rr[x]=n;rr[n]=F[i];rr[y]=n+2;rr[n+2]=F[j];rr[n+1]=n+3;rr[n+3]=n+1;return[aa,rr]}
function addLeafDigon(a,r,F,i,side){let n=a.length,aa=[...a,n+1,n,n+3,n+2],rr=[...r,-1,-1,-1,-1],x=a[F[(i+F.length-1)%F.length]],y=a[F[i]];rr[x]=n;rr[n]=F[i];rr[y]=n+1;rr[n+1]=F[(i+1)%F.length];let f=side?F[i]:n+1,h=aa[f],z=rr[h];rr[h]=n+2;rr[n+2]=z;rr[n+3]=n+3;return[aa,rr]}
function addLeaf(a,r,F,i){let n=a.length,aa=[...a,n+1,n],rr=[...r,-1,n+1],x=a[F[(i+F.length-1)%F.length]];rr[x]=n;rr[n]=F[i];return[aa,rr]}
function guard(a,r,n){let faces=cyc(phi(a,r)),v=cyc(r);if(a.length!==4*n+2||v.length!==n+3||faces.map(q=>q.length).sort((a,b)=>a-b).join()!==Array(n-1).fill(4).concat(6).join())throw Error("sphere H guard");}
let oldMaps=Function(oldSrc.slice(0,oldSrc.lastIndexOf("return out;"))+"return maps.map(M=>[...M].sort())")(),H=[],sphere=[];for(let n=1;n<=5;n++){let M=new Set;function put(a,r){guard(a,r,n);M.add(canon(a,r))}
for(let k of oldMaps[n-1]){let{a,r}=decode(k);for(let F of cyc(phi(a,r)))for(let i=0;i<F.length;i++)put(...addLeaf(a,r,F,i))}
if(n>1)for(let k of H[n-2]){let{a,r}=decode(k);for(let F of cyc(phi(a,r))){for(let i=0;i<(F.length===4?2:F.length);i++)put(...addPath(a,r,F,i));for(let i=0;i<F.length;i++)for(let s=0;s<2;s++)put(...addLeafDigon(a,r,F,i,s));}}
H.push(M);let rows=[];for(let k of[...M].sort()){let{r}=decode(k);let D=cyc(r).map(q=>q.length).sort((a,b)=>b-a);if(D.at(-1)>=2)rows.push({k,d:D})}sphere.push({r:n,all:M.size,rows})}
function parts(n,k,a=0){if(!k)return n?[]:[[]];let O=[];for(let b=a;b<=n;b++)for(let Q of parts(n-b,k-1,b))O.push([b,...Q]);return O}
let torus=[];for(let r=1;r<=3;r++)for(let h of[0,1]){let v=r+h,n=4*r+2*h,target=Array(r-h).fill(4).concat(h?[6]:[]).join(),M=new Set,counts={trials:0,face:0,conn:0};for(let p of parts(2*r,v)){let D=p.map(x=>x+2),rot=[],off=0;for(let d of D){for(let i=0;i<d;i++)rot.push(off+(i+1)%d);off+=d}let a=Array(n).fill(-1);function go(){let i=a.indexOf(-1);if(i<0){counts.trials++;if(cyc(phi(a,rot)).map(q=>q.length).sort((a,b)=>a-b).join()!==target)return;counts.face++;let k=canon(a,rot);if(k===null)return;counts.conn++;M.add(k);return}for(let j=i+1;j<n;j++)if(a[j]<0){a[i]=j;a[j]=i;go();a[i]=a[j]=-1}}go()}
let rows=[...M].sort().map(k=>({k,d:cyc(decode(k).r).map(q=>q.length).sort((a,b)=>b-a)}));torus.push({r,h,rows})}
return{sphere,torus}
