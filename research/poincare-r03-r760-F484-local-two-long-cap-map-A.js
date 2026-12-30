
const cyc=P=>{let S=new Set(P.map((_,i)=>i)),out=[];while(S.size){let a=S.values().next().value,q=[],x=a;do{if(!S.delete(x))throw "not cycle";q.push(x);x=P[x]}while(x!==a);out.push(q)}return out};
function canon(a,r){let best;for(let t=0;t<a.length;t++){let ids=Array(a.length).fill(-1),q=[t];ids[t]=0;for(let i=0;i<q.length;i++)for(let v of[a[q[i]],r[q[i]]])if(ids[v]<0){ids[v]=q.length;q.push(v)}if(q.length!==a.length)return null;let k=String.fromCharCode(...q.map(x=>65+ids[a[x]]),...q.map(x=>65+ids[r[x]]));if(best===undefined||k<best)best=k}return best}
function decode(k){let n=k.length/2;return{a:Array.from(k.slice(0,n),x=>x.charCodeAt(0)-65),r:Array.from(k.slice(n),x=>x.charCodeAt(0)-65)}}
const phi=(a,r)=>a.map(x=>r[x]);
function addPath(a,r,F,i,gap=2){let n=a.length,j=(i+gap)%F.length,aa=[...a,n+1,n,n+3,n+2],rr=[...r,-1,-1,-1,-1],x=a[F[(i+F.length-1)%F.length]],y=a[F[(j+F.length-1)%F.length]];rr[x]=n;rr[n]=F[i];rr[y]=n+2;rr[n+2]=F[j];rr[n+1]=n+3;rr[n+3]=n+1;return[aa,rr]}
function addLeafDigon(a,r,F,i,side){let n=a.length,aa=[...a,n+1,n,n+3,n+2],rr=[...r,-1,-1,-1,-1],x=a[F[(i+F.length-1)%F.length]],y=a[F[i]];rr[x]=n;rr[n]=F[i];rr[y]=n+1;rr[n+1]=F[(i+1)%F.length];let f=side?F[i]:n+1,h=aa[f],z=rr[h];rr[h]=n+2;rr[n+2]=z;rr[n+3]=n+3;return[aa,rr]}
function addLeaf(a,r,F,i){let n=a.length,aa=[...a,n+1,n],rr=[...r,-1,n+1],x=a[F[(i+F.length-1)%F.length]];rr[x]=n;rr[n]=F[i];return[aa,rr]}
function guard(a,r,n){let faces=cyc(phi(a,r)),v=cyc(r);if(a.length!==4*n+2||v.length!==n+3||faces.map(q=>q.length).sort((a,b)=>a-b).join()!==Array(n-1).fill(4).concat(6).join())throw Error("sphere H guard");}

let oldMaps=Function(oldSrc.slice(0,oldSrc.lastIndexOf("return out;"))+"return maps.map(M=>[...M].sort())")(),H=[],D=[],sphere=[];
for(let n=1;n<=4;n++){
let HM=new Set;for(let k of oldMaps[n-1]){let{a,r}=decode(k);for(let F of cyc(phi(a,r)))for(let i=0;i<F.length;i++)HM.add(canon(...addLeaf(a,r,F,i)))}
if(n>1)for(let k of H[n-2]){let{a,r}=decode(k);for(let F of cyc(phi(a,r))){for(let i=0;i<(F.length===4?2:F.length);i++)HM.add(canon(...addPath(a,r,F,i)));for(let i=0;i<F.length;i++)for(let s=0;s<2;s++)HM.add(canon(...addLeafDigon(a,r,F,i,s)))}}H.push(HM);
let M=new Set;function put(a,r){let L=cyc(phi(a,r)).map(q=>q.length).sort((a,b)=>a-b);if(L.length!==n||L.reduce((a,x)=>a+x,0)!==4*n+4||L[0]<4||cyc(r).length!==n+4)throw Error("D");M.add(canon(a,r))}
for(let k of HM){let{a,r}=decode(k);for(let F of cyc(phi(a,r)))for(let i=0;i<F.length;i++)put(...addLeaf(a,r,F,i))}
if(n>1)for(let k of D[n-2]){let{a,r}=decode(k);for(let F of cyc(phi(a,r))){for(let i=0;i<(F.length===4?2:F.length);i++)put(...addPath(a,r,F,i));if(F.length===8)for(let i=0;i<4;i++)put(...addPath(a,r,F,i,4));for(let i=0;i<F.length;i++)for(let s=0;s<2;s++)put(...addLeafDigon(a,r,F,i,s));}}D.push(M)
sphere.push({r:n,all:M.size,rows:[...M].sort().flatMap(k=>{let{a,r}=decode(k),d=cyc(r).map(x=>x.length).sort((a,b)=>b-a),L=cyc(phi(a,r)).map(x=>x.length).sort((a,b)=>a-b);return d.at(-1)>=2?[{k,d,L}]:[]})})}
let torus=[];for(let r=1;r<=2;r++){let FList=[Array(r-1).fill(4).concat(8)];if(r>=2)FList.push(Array(r-2).fill(4).concat(6,6));for(let L of FList){let v=r+2,n=4*r+4,M=new Set;function pt(rem,k,lo=0){if(!k)return rem?[]:[[]];let out=[];for(let a=lo;a<=rem;a++)for(let S of pt(rem-a,k-1,a))out.push([a,...S]);return out}for(let p of pt(2*r,v)){let r0=[],off=0;for(let d of p.map(x=>x+2)){for(let j=0;j<d;j++)r0.push(off+(j+1)%d);off+=d}let a=Array(n).fill(-1);function go(){let i=a.indexOf(-1);if(i<0){if(cyc(phi(a,r0)).map(x=>x.length).sort((a,b)=>a-b).join()!==L.join())return;let key=canon(a,r0);if(key)M.add(key);return}for(let j=i+1;j<n;j++)if(a[j]<0){a[i]=j;a[j]=i;go();a[i]=a[j]=-1}}go()}torus.push({r,L,rows:[...M].sort().map(k=>({k,d:cyc(decode(k).r).map(x=>x.length).sort((a,b)=>b-a)}))})}}
return{sphere,torus}
