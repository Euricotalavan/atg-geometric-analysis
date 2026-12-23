# Exact verifier for 85 additional actual theta branches

Run this JavaScript with the verified JSON result of the [previous bulk verifier](poincare-r03-twelve-hit-theta-bulk-third-and-final-slope-rational-verifier.md) as argument, or call `verifyEightyFive(bulk,sixCode,finalCode,data)` using the standalone code blocks of [the six-case verifier](poincare-r03-twelve-hit-theta-six-pachner-rerouted-second-fills-rational-verifier.md) and [the final-row verifier](poincare-r03-twelve-hit-theta-all-233-final-rows-exact-verifier.md), together with the [two exact data arrays](poincare-r03-twelve-hit-theta-reference-free-eighty-five-move-center-and-witness-data.md). All comparisons validating geometry use outward BigInt rational arithmetic. Numerical inverse matrices are untrusted candidates. Neither the prior unfilled shapes nor a positively geometric complete reference on any moved chart is used.

```javascript
const perms=(a)=>a.length==0?[[]]:a.flatMap((x,i)=>perms(a.filter((y,j)=>i!=j)).map(y=>[x,...y]));const ps=perms([0,1,2,3]);const inv=p=>p.map((n,i)=>p.indexOf(i)),comp=(a,b)=>b.map(j=>a[j]);const SIG_ABC="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-";
function m23(F,Ai,f,get=false){const N=F.length,{j:Bi,p}=F[Ai][f]; if(Bi==Ai)return null;const opp=p[f],remaining=Array.from({length:N},(_,i)=>i).filter(i=>i!=Ai&&i!=Bi),newID=Object.fromEntries(remaining.map((v,i)=>[v,i])),R=remaining.length,NF=Array.from({length:N+1},()=>Array(4)),G={};G[Ai]=[0,1,2,3];G[Bi]=inv(p);G[Bi][opp]=4;
const ring=[0,1,2,3].filter(i=>i!=f),newTet=ring.map(x=>[f,4,...ring.filter(i=>i!=x)]),sites={};
for(let t of remaining)for(let g=0;g<4;g++)sites[4*t+g]=[newID[t],g,[0,1,2,3]];
for(let t of [Ai,Bi])for(let g=0;g<4;g++)if(!(t==Ai&&g==f||t==Bi&&g==opp)){const face=G[t].filter((_,i)=>i!=g);const idx=newTet.findIndex(K=>face.every(z=>K.includes(z)));if(idx<0)throw "face";const dst=newTet[idx],ng=dst.findIndex(z=>!face.includes(z)),P=G[t].map((z,i)=>i==g?ng:dst.indexOf(z));sites[4*t+g]=[R+idx,ng,P];}
for(let [where,W] of Object.entries(sites)){let t=+where>>2,g=+where%4,old=F[t][g],D=sites[4*old.j+old.p[g]],[s,f,C]=W,[j,ff,X]=D;NF[s][f]={j,p:comp(X,comp(old.p,inv(C)))};}
let I={};for(let s=0;s<3;s++)for(let f=2;f<4;f++){const Z=newTet[s],key=Z.filter((_,i)=>i!=f).sort().join("");if(!(key in I)){I[key]=[s,f];continue}const [t,g]=I[key],W=newTet[t],p=Z.map((z,i)=>i==f?g:W.indexOf(z));NF[R+s][f]={j:R+t,p};NF[R+t][g]={j:R+s,p:inv(p)};delete I[key];}
if(Object.keys(I).length||NF.some(w=>w.some(x=>!x)))throw "missing";return get?{NF,R,newTet,sites,G,remaining,newID,Ai,Bi,f,opp}:NF;}
function edgeStars(F){const N=F.length,E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],ef=(a,b)=>E.findIndex(([x,y])=>(x==a&&y==b)||(x==b&&y==a));let d=Array.from({length:6*N},(_,i)=>i),g=x=>d[x]==x?x:d[x]=g(d[x]);for(let t=0;t<N;t++)for(let e=0;e<6;e++){let [a,b]=E[e];for(let f=0;f<4;f++)if(f!=a&&f!=b){let {j,p}=F[t][f];d[g(6*t+e)]=g(6*j+ef(p[a],p[b]));}}
let out={};for(let t=0;t<N;t++)for(let e=0;e<6;e++)(out[g(6*t+e)]??=[]).push([t,...E[e]]);return Object.values(out);}
function move32(F,star){if(star.length!=3||new Set(star.map(l=>l[0])).size!=3)return null;const S=new Map(star.map(([t,a,b])=>[t,[a,b]]));let [A,a,b]=star[0],G={},q=[A],G0=Array(4);G0[a]=0;G0[b]=1;let rem=[0,1,2,3].filter(x=>x!=a&&x!=b);G0[rem[0]]=2;G0[rem[1]]=3;G[A]=G0;let B,ff,opp;
for(let t of q){const [a,b]=S.get(t);for(let f=0;f<4;f++)if(f!=a&&f!=b){const {j,p}=F[t][f];if(!S.has(j))throw "wrong star";let row=Array(4);for(let k=0;k<4;k++)if(k!=f)row[p[k]]=G[t][k];row[p[f]]=[2,3,4].find(x=>!G[t].includes(x));if(G[j]){if(G[j].join("")!=row.join(""))return null;}else{G[j]=row;q.push(j);if(B==null){B=j;ff=f;opp=p[f];}}}}
const n=F.length,remaining=Array.from({length:n},(_,i)=>i).filter(i=>!S.has(i)),R=remaining.length, NF=Array.from({length:n-1},()=>Array(4)),sites={},newTet=[[0,2,3,4],[1,2,3,4]];
for(let [t,i] of remaining.map((a,i)=>[a,i]))for(let f=0;f<4;f++)sites[4*t+f]=[i,f,[0,1,2,3]];
for(let [t,a,b] of star)for(let f of [a,b]){let face=G[t].filter((_,i)=>i!=f),ix=newTet.findIndex(T=>face.every(x=>T.includes(x))),dt=newTet[ix],g=dt.findIndex(x=>!face.includes(x)),P=G[t].map((x,i)=>i==f?g:dt.indexOf(x));sites[4*t+f]=[R+ix,g,P];}
for(let [where,W] of Object.entries(sites)){let t=+where>>2,g=+where%4,old=F[t][g],D=sites[4*old.j+old.p[g]],[s,f,C]=W,[j,ff,X]=D;NF[s][f]={j,p:comp(X,comp(old.p,inv(C)))};}
NF[R][0]={j:R+1,p:[0,1,2,3]};NF[R+1][0]={j:R,p:[0,1,2,3]};return {NF,R,newTet,sites,G,remaining,Ai:A,Bi:B,f:ff,opp,int:[4*R,4*(R+1)]};}
function markAny(V,F,paths){const {NF,R,sites}=V,out={};for(let [c,PP] of Object.entries(paths)){out[c]=[];for(let P of PP){let L=[];for(let [n,f] of P){if(!(4*(n>>2)+f in sites))continue;let [j,k,C]=sites[4*(n>>2)+f],src=4*j+C[n%4],{j:a,p}=NF[j][k],end=4*a+p[C[n%4]];L.push({src,k,end});}
if(L.length==0)throw "all inside"; let all=[];for(let i=0;i<L.length;i++){let {src,k,end}=L[i],next=L[(i+1)%L.length].src;all.push([src,k]);if(end==next)continue;
let q=[[end,[]]],seen=new Set([end]),got=false;for(let [t,P] of q){if(t==next){all.push(...P);got=true;break;}if(t>>2<R)continue;for(let f=0;f<4;f++)if((V.int?V.int.includes(4*(t>>2)+f):f>=2)&&f!=t%4){let {j,p}=NF[t>>2][f],s=4*j+p[t%4];if(seen.has(s))continue;seen.add(s);q.push([s,P.concat([[t,f]])]);}}
if(!got)throw [c,src,end,next];}
out[c].push(all);}}return out;}
function checkFaces(F) {for(let t=0;t<F.length;t++)for(let f=0;f<4;f++){let {j,p}=F[t][f],q=F[j][p[f]];if(q.j!==t||q.p.join("")!==inv(p).join("")||t===j&&p[f]===f)throw "pairing";}}
function checkPorts(F,paths){let a=Array.from({length:4*F.length},(_,i)=>i),g=x=>a[x]==x?x:a[x]=g(a[x]);for(let t=0;t<F.length;t++)for(let f=0;f<4;f++){let {j,p}=F[t][f];for(let k=0;k<4;k++)if(k!=f)a[g(4*t+k)]=g(4*j+p[k]);}
const ports=Object.values(paths).map(Q=>{const x=g(Q[0][0][0]);for (const P of Q)for (let i=0;i<P.length;i++){let [u,f]=P[i],{j,p}=F[u>>2][f];if(P[(i+1)%P.length][0]!==4*j+p[u%4]||g(u)!==x||f===u%4)throw "peripheral";}return x;});if(new Set(ports).size!==3||new Set(a.map((_,i)=>g(i))).size!==3)throw "cusps";
}

function parity(p){let s=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])s^=1;return s;}
const order=o=>o?[1,0,2,3]:[0,1,2,3];
function system(F,ids,ori,paths){const M=ids.length;const z=Array(2*M+1).fill(0),u=(t,k)=>{let f=z.slice(),i=ids.indexOf(t);if(i<0)throw t;if(k==0)f[2*i]=1;else if(k==1)f[2*i+1]=-1;else {f[2*i]=-1;f[2*i+1]=1;f[2*M]=1;}return f;},su=(x,y)=>x.map((p,i)=>p+y[i]),neg=x=>x.map(y=>-y),mi=(x,y)=>su(x,neg(y)),fl=x=>{let y=x.slice();y[2*M]++;return y;};
const ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];},oo=t=>order(ori[t]);
let P={},W={},classes=[];for(let t of ids){let a=oo(t);for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(k=>k!=j)];let xr=0;for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)if(p[k]>p[l])xr^=1;if(xr)[p[2],p[3]]=[p[3],p[2]];P[4*t+a[j]]=[ty(p[0],p[1]),p.slice(1).map(k=>a[k])];}for(let l=0;l<4;l++)for(let r=l+1;r<4;r++){W[[t,l,r]]=[t,l,r].join(",");classes.push([t,l,r]);}}
const f=x=>W[x]==x?x:W[x]=f(W[x]);for(let [t,l,r] of classes)for(let g=0;g<4;g++)if(g!=l&&g!=r){let q=F[t][g],a=q.p[l],b=q.p[r];W[f([t,l,r])]=f([q.j,Math.min(a,b),Math.max(a,b)]);}
let E={};for(let [t,l,r] of classes){let j=f([t,l,r]),o=oo(t);E[j]=su(E[j]??z,u(t,ty(o[l],o[r])));}
function diff(n,l,r){let [type,arr]=P[n],x=arr.indexOf(l),y=arr.indexOf(r);if(x>y)return fl(diff(n,r,l));if(x==0&&y==1)return fl(z);if(x==0&&y==2)return fl(u(n>>2,type));let f=z.slice(),t=ids.indexOf(n>>2);if(type==0)f[2*t+1]=1;else if(type==1){f[2*t]=1;f[2*t+1]=-1;f[2*M]=1;}else f[2*t]=-1;return f;}
const C={};for(let [g,ps] of Object.entries(paths)){C[g]=[];for(let P0 of ps){let c=z.slice();for(let i=0;i<P0.length;i++){let [n,j]=P0[i],[q]=P0[(i+1)%P0.length],{p}=F[n>>2][j],[l,r]=[0,1,2,3].filter(k=>k!=n%4&&k!=j);c=su(c,mi(diff(n,l,r),diff(q,p[l],p[r])));}C[g].push(c);}}
return {E:Object.values(E),C, ids,roots:Object.keys(E).map(x=>x.split(',').map(Number))};
}
const aa=x=>x<0n?-x:x;
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw "D=0";if(d<0){n=-n;d=-d;}let a=aa(n),b=d;while(b)[a,b]=[b,a%b];return [n/a,d/a];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),ab=a=>[aa(a[0]),a[1]],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],hi=(a,b)=>lt(a,b)?b:a,lo=(a,b)=>lt(a,b)?a:b,sum=a=>a.reduce((a,b)=>add(a,b),rat(0)),fmt=a=>Number((a[0]*1000000000000000n+a[1]-1n)/a[1])/1e15;
const RC0=[rat(0),rat(0)],RC1=[rat(1),rat(0)];const cp=(a,b)=>a.map((x,i)=>add(x,b[i])),cn=a=>a.map(neg),cs=(a,b)=>cp(a,cn(b)),cm=([a,b],[c,d])=>[sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))],cf=(a,x)=>a.map(y=>mul(y,x)),ci=([a,b])=>{let den=add(mul(a,a),mul(b,b));return [div(a,den),div(neg(b),den)];},cd=(a,b)=>cm(a,ci(b)),cpo=(a,k)=>k==0?RC1:k<0?cpo(ci(a),-k):cm(a,cpo(a,k-1)),cl1=a=>add(ab(a[0]),ab(a[1])),clo=a=>hi(ab(a[0]),ab(a[1]));
const r0=rat(1,1000000);const lnorm=v=>v.map(cl1).reduce(hi,rat(0));const onorm=U=>U.map(row=>sum(row.map(cl1))).reduce(hi,rat(0));
function fvals(R,z,w){let n=z.length;return R.map(x=>cf(z.reduce((A,q,i)=>cm(A,cm(cpo(q,x[2*i]),cpo(w[i],x[2*i+1]))),RC1),rat(x[2*n]%2? -1:1)));}

function exactInv(U){const n=U.length,Y=U.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>i==j?RC1:RC0)));for(let k=0;k<n;k++){const j=Y.findIndex((r,i)=>i>=k&&cl1(r[k])[0]!=0);if(j<0)throw "singular exact";[Y[k],Y[j]]=[Y[j],Y[k]];let s=ci(Y[k][k]);for(let i=k;i<2*n;i++)Y[k][i]=cm(Y[k][i],s);for(let l=0;l<n;l++)if(l!=k){const y=Y[l][k];for(let i=k;i<2*n;i++)Y[l][i]=cs(Y[l][i],cm(y,Y[k][i]));}}
return Y.map(r=>r.slice(n));}
const ratround=q=>rat((q[0]*1000000000000n)/q[1],1000000000000n);
function ri(q){let ls=numericData(q),n=ls.R.length;
const v=q.center.map(x=>x.map(k=>rat(k,1000000000000n))),w=v.map(x=>cs(RC1,x)),f0=fvals(ls.R,v,w),q0=f0.map(z=>cs(z,RC1)),din=v.map(c=>sub(clo(c),r0)),dout=w.map(c=>sub(clo(c),r0));if(din.some(d=>d[0]<=0)||dout.some(d=>d[0]<=0))throw "margin";const p=(i,j)=>i==j?RC1:RC0;
const Z=ls.R.map(s=>v.map((v,i)=>cs(cf(ci(v),rat(s[2*i])),cf(ci(w[i]),rat(s[2*i+1])))));
const df=Z.map((r,k)=>r.map(z=>cm(f0[k],z))), T=exactInv(Z).map(r=>r.map((z,j)=>cd(z,f0[j]).map(ratround)));
const prod=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,h,i)=>cp(s,cm(h,B[i][j])),RC0)));const E=prod(T,df).map((r,i)=>r.map((x,j)=>cs(p(i,j),x)));
const L=ls.R.map(s=>sum(v.flatMap((_,i)=>[div(rat(Math.abs(s[2*i])),din[i]),div(rat(Math.abs(s[2*i+1])),dout[i])])));
const K=ls.R.map(s=>sum(v.flatMap((_,i)=>[div(rat(Math.abs(s[2*i])),mul(din[i],din[i])),div(rat(Math.abs(s[2*i+1])),mul(dout[i],dout[i]))])));
if(L.some(x=>!lt(mul(r0,x),rat(1,2))))throw "exp";
const DF=ls.R.map((_,i)=>mul(cl1(f0[i]),mul(r0,add(mul(rat(2),mul(L[i],L[i])),K[i])))).reduce(hi,rat(0));
const Q=add(onorm(E),mul(onorm(T),DF)),res=lnorm(T.map(r=>r.reduce((s,x,i)=>cp(s,cm(x,q0[i])),RC0)));
if(!lt(add(res,mul(Q,r0)),r0)||!lt(Q,rat(24,1000))||!lt(res,rat(36,1000000000000n)))throw ["failed",q.nm,q.port,q.slope,fmt(Q),fmt(res)];if(v.some(c=>!lt(r0,c[1])))throw "positive";
return {nm:q.nm,port:q.port,slope:q.slope,idx:q.idx,center:q.center,Q:fmt(Q),res:fmt(res)};
}
const K0=10n**18n;
const down=(a)=>{let p=a[0]*K0,q=a[1],t=p/q;return rat(t-(p<0n&&p%q?1n:0n),K0);};
const up=(a)=>neg(down(neg(a)));
const rn=[rat(0),rat(0)], iv=a=>[a,a],Ird=a=>[down(a[0]),up(a[1])],Ia=(a,b)=>Ird([add(a[0],b[0]),add(a[1],b[1])]),In=a=>[neg(a[1]),neg(a[0])],Is=(a,b)=>Ia(a,In(b)),Im=(a,b)=>{const x=a.flatMap(v=>b.map(w=>mul(v,w)));return Ird([x.reduce(lo),x.reduce(hi)]);},Ii=a=>{if(a[0][0]*a[1][0]<=0n)throw "zero interval";return Ird([div(rat(1),a[1]),div(rat(1),a[0])]);},Id=(a,b)=>Im(a,Ii(b)),Iw=(a,b)=>Im(a,iv(rat(b)));
function atan0(x){let A=rat(0),t=x,u=mul(x,x);for(let i=0;i<8;i++){let h=div(t,rat(2*i+1));A=i%2?sub(A,h):add(A,h);t=mul(t,u);}return Ird([A,add(A,div(t,rat(17)))]);}
function atans(x){let M=10n**8n,u=x[0]*M/x[1];return [atan0(rat(u,M))[0],atan0(rat(u+1n,M))[1]];}
const Ipi=Is(Iw(atans(rat(1,5)),16),Iw(atans(rat(1,239)),4));
const pi4=Id(Ipi,iv(rat(4))),pi2=Id(Ipi,iv(rat(2)));
function atanu(x){return lt(rat(1,2),x)?Is(pi4,atans(div(sub(rat(1),x),add(rat(1),x)))):atans(x);}
function arg([a,b]){if(!b[0])throw "real center";if(b[0]<0n)return In(arg([a,neg(b)]));if(a[0]<0n)return Is(Ipi,arg([neg(a),b]));return lt(a,b)?Is(pi2,atanu(div(a,b))):atanu(div(b,a));}
function angles(R,arr){let J=rn,err=rat(0);for(let i=0;i<arr.length;i++){let z=arr[i],w=cs(RC1,z);J=Ia(J,Ia(Iw(arg(z),R[2*i]),Iw(arg(w),R[2*i+1])));err=add(err,add(div(rat(Math.abs(R[2*i])),sub(clo(z),r0)),div(rat(Math.abs(R[2*i+1])),sub(clo(w),r0))));}err=mul(err,r0);return [sub(J[0],err),add(J[1],err)];}
const cfI=x=>x.map(iv),box=x=>x.map(q=>[sub(q,r0),add(q,r0)]),caI=(a,b)=>a.map((x,i)=>Ia(x,b[i])),cnI=a=>a.map(In),csI=(a,b)=>caI(a,cnI(b)),
cmI=([a,b],[c,d])=>[Is(Im(a,c),Im(b,d)),Ia(Im(a,d),Im(b,c))],
cgI=([a,b])=>{let n=Ia(Im(a,a),Im(b,b));return[Id(a,n),Id(In(b),n)];},cdI=(a,b)=>cmI(a,cgI(b));
const v0=cfI(RC0),v1=cfI(RC1),triS=z=>[z,cgI(csI(v1,z)),cdI(csI(z,v1),z)];
const Rmin=rat(-589754512302n,10n**12n),Rmax=rat(-589754512301n,10n**12n),poly=x=>add(add(mul(rat(2),mul(x,mul(x,x))),x),rat(1));if(!(poly(Rmin)[0]<0&&poly(Rmax)[0]>0))throw "root bracket";
const im2=r=>add(rat(1,2),mul(rat(3,4),mul(r,r))),il=rat(872271625460n,10n**12n),ih=rat(872271625463n,10n**12n);if(!lt(mul(il,il),im2(Rmax))||!lt(im2(Rmin),mul(ih,ih)))throw "im bracket";
const a3=[rat(0),rat(1)],b3=[rat(1,2),rat(1,2)],c3=[rat(1),rat(1)],z=[rat(294877256151n,10n**12n),rat(872271625461n,10n**12n)],b7=ci(cs(RC1,z)),c7=cd(cs(z,RC1),z);
const inits={3:[a3,c3,c3,b3,a3,b3,b3,c3],7:[b7,z,z,c7,b7,c7,c7,z,cpo(z,-4)]};
function affines(cq,zz){let nm=cq.nm;const F=table(nm),ids=systems[nm].ids,ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];};let D={};for(let i=0;i<ids.length;i++){let o=ids[i],p0=o>=6?[1,0,2,3]:[0,1,2,3],Z=triS(box(zz[i]));for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(b=>b!=j)];let s=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(p[a]>p[b])s^=1;if(s)[p[2],p[3]]=[p[3],p[2]];let C={};C[p0[p[1]]]=v0;C[p0[p[2]]]=v1;C[p0[p[3]]]=Z[ty(p[0],p[1])];D[4*o+p0[j]]=C;}}
const tr={};for(let [port,PP] of Object.entries(paths))if(port!=cq.port){let A0=v1,B0=v0;const P=PP[0];for(let i=0;i<P.length;i++){let [n,f]=P[i],[q]=P[(i+1)%P.length],{p}=F[n>>2][f],[l,r]=[0,1,2,3].filter(x=>x!=n%4&&x!=f),X=D[n],Y=D[q];let A1=cdI(csI(X[l],X[r]),csI(Y[p[l]],Y[p[r]])),B1=csI(X[l],cmI(A1,Y[p[l]]));B0=caI(B0,cmI(A0,B1));A0=cmI(A0,A1);}
const errlo=B0.map(u=>u[0][0]*u[1][0]>0n?lo(ab(u[0]),ab(u[1])):rat(0)).reduce(hi,rat(0));if(!lt(rat(21,25),errlo))throw ["translation bound",cq.nm,cq.port,cq.slope,port];tr[port]=Number((errlo[0]*1000n)/errlo[1])/1000;}
return tr;}
function rank(V){let k=0,W=V.map(r=>r.map(x=>rat(x))),M=W[0].length;for(let j=0;j<M&&k<W.length;j++){let h=W.findIndex((a,i)=>i>=k&&a[j][0]);if(h<0)continue;[W[k],W[h]]=[W[h],W[k]];let s=div(rat(1),W[k][j]);for(let i=j;i<M;i++)W[k][i]=mul(W[k][i],s);for(let l=k+1;l<W.length;l++){let v=W[l][j];for(let i=j;i<M;i++)W[l][i]=sub(W[l][i],mul(v,W[k][i]));}k++;}return k;}

function latticeShape(cq,zz,F,ori,paths,ids,Rad=r0,ignore=[cq.port]){
const ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];};
const D={};
for(let i=0;i<ids.length;i++){
let o=ids[i],p0=ori(o)?[1,0,2,3]:[0,1,2,3],Z=triS(zz[i].map(x=>[sub(x,Rad),add(x,Rad)]));
for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(b=>b!=j)],s=0;
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(p[a]>p[b])s^=1;
if(s)[p[2],p[3]]=[p[3],p[2]];
let C={};C[p0[p[1]]]=v0;C[p0[p[2]]]=v1;C[p0[p[3]]]=Z[ty(p[0],p[1])];D[4*o+p0[j]]=C;
}}
function steps(P){
let A=v1,B=v0;for(let [n,f] of P){
let {j,p}=F[n>>2][f],q=4*j+p[n%4],[l,r]=[0,1,2,3].filter(k=>k!=n%4&&k!=f),X=D[n],Y=D[q];
let a=cdI(csI(X[l],X[r]),csI(Y[p[l]],Y[p[r]])),b=csI(X[l],cmI(a,Y[p[l]]));B=caI(B,cmI(A,b));A=cmI(A,a);}
return [A,B];
}
function back(u,v){let Q=[[u,[]]], seen=new Set([u]);for(let [n,P] of Q){
if(n==v)return P;for(let f=0;f<4;f++)if(f!=n%4){let {j,p}=F[n>>2][f],w=4*j+p[n%4];if(!seen.has(w)){seen.add(w);Q.push([w,P.concat([[n,f]])]);}}
}throw "cusp path";}
return Object.fromEntries(Object.entries(paths).filter(([k])=>!ignore.includes(k)).map(([k,[P,Q]])=>{
const [,B1]=steps(P),[,B2]=steps(Q),[S]=steps(back(P[0][0],Q[0][0]));return [k,cdI(cmI(S,B2),B1)];
}));
}
const sqI=X=>{let [a,b]=X;if(!lt(a,rat(0)))return [mul(a,a),mul(b,b)];if(!lt(rat(0),b))return [mul(b,b),mul(a,a)];return [rat(0),hi(mul(a,a),mul(b,b))];};
const vecNorm=(t,m,n)=>Ia(sqI(Ia(iv(rat(m)),Iw(t[0],n))),sqI(Iw(t[1],n)));
function gc(x,y){x=Math.abs(x);y=Math.abs(y);while(y)[x,y]=[y,x%y];return x;}
function short(t){let sigma=rat(1);for(let m=-12;m<=12;m++)for(let n=1;n<=9;n++)sigma=lo(sigma,vecNorm(t,m,n)[1]);let lim=mul(rat(36),sigma),z=sqI(t[1])[0];if(!lt(rat(0),z))throw "nonflat tau";let ans=[];
for(let n=1;!lt(lim,mul(z,rat(n*n)));n++){
let h=hi(ab(t[0][0]),ab(t[0][1])),u=add(rat(6),mul(rat(n),h)),M=Number(u[0]/u[1]);
if(n>60||M>120)throw ["bad bound",n,M];
for(let m=-M;m<=M;m++)if(gc(m,n)==1 && m*m+n*n+m*n!=1 && !lt(lim,vecNorm(t,m,n)[0]))ans.push([m,n]);}
return ans;}
const axes={V:[[0,0,1,0],[0,0,0,-1]],W:[[1,2,2,2],[-1,1,2,0]],Wp:[[0,2,2,1],[-2,0,1,-1]]};
const rm=([a,b],[m,n])=>a.map((x,i)=>m*x+n*b[i]);
function det(A){if(A.length==1)return A[0][0];return A[0].reduce((s,x,j)=>s+((-1)**j)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!=j))),0);}
function stageRoster(cq,T){
const M1=cq.nm==3?[1,2,0,0]:[3,1,0,0],M2=rm(axes[cq.port],cq.slope);
return Object.fromEntries(Object.entries(T).map(([port,t])=>{
const extra=Object.keys(axes).find(k=>k!=port&&k!=cq.port);
return [port,short(t).flatMap(s=>{const rows=[M1,M2,rm(axes[port],s)],d=axes[extra].map(x=>det(rows.concat([x])));return gc(...d)==1?[[s,d]]:[];})];
}));
}

const A=([a,b],[c,d])=>[a+c,b+d],S=([a,b],[c,d])=>[a-c,b-d],N=([a,b])=>[-a,-b],M=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],D=([a,b],[c,d])=>{let q=c*c+d*d;return [(a*c+b*d)/q,(b*c-a*d)/q];},Ln=([a,b])=>[Math.log(Math.hypot(a,b)),Math.atan2(b,a)],Z=[0,0],I=[1,0],abs=([a,b])=>Math.hypot(a,b),f=(x,a)=>[x[0]*a,x[1]*a],maxabs=a=>Math.max(...a.map(abs));let rr=-.6;for(let k=0;k<10;k++)rr-=(2*rr**3+rr+1)/(6*rr**2+1);const t=[-rr/2,Math.sqrt(rr*rr+.5-rr*rr/4)],tp=D(I,S(I,t)),tpp=D(S(t,I),t),w=D(I,M(M(t,t),M(t,t))),a=[0,1],b=[.5,.5],c=[1,1];
function solve(a,b,eps=1e-12){const M=a.length,W=a.map((r,i)=>r.concat([b[i]]));for(let k=0;k<M;k++){let ix=k, mx=abs(W[k][k]);for(let j=k+1;j<M;j++)if(abs(W[j][k])>mx){mx=abs(W[j][k]);ix=j;}if(mx<eps)return null;[W[k],W[ix]]=[W[ix],W[k]];let t=W[k][k];for(let j=k;j<=M;j++)W[k][j]=D(W[k][j],t);for(let l=0;l<M;l++)if(l!==k){let s=W[l][k];for(let j=k;j<=M;j++)W[l][j]=S(W[l][j],Mmult(s,W[k][j]));}}return W.map(r=>r[M]);}const Mmult=M;

const FPREC=10n**24n;
const fdown=(a,b)=>{if (b<0n){a=-a;b=-b;}if(!b)throw "zero interval denominator";const q=a/b;return q-(a<0n&&a%b?1n:0n);};
const fup=(a,b)=>-fdown(-a,b);
const iz=[0n,0n],io=[FPREC,FPREC],ia=(x,y)=>[x[0]+y[0],x[1]+y[1]],ine=x=>[-x[1],-x[0]],isu=(x,y)=>ia(x,ine(y));
const vlo=x=>x.reduce((a,b)=>a<b?a:b),vhi=x=>x.reduce((a,b)=>a>b?a:b),fa=x=>x<0n?-x:x,imodU=x=>vhi(x.map(fa));
function imu(x,y){const vals=x.flatMap(a=>y.map(b=>a*b));return [fdown(vlo(vals),FPREC),fup(vhi(vals),FPREC)];}
function iinv(x){if(x[0]*x[1]<=0n)throw "interval crosses zero";return [fdown(FPREC*FPREC,x[1]),fup(FPREC*FPREC,x[0])];}
function isq(x){const l=x[0]*x[1]>0n?vlo(x.map(t=>t*t)):0n;return [fdown(l,FPREC),fup(vhi(x.map(t=>t*t)),FPREC)];}
const ifrom=q=>[fdown(q[0]*FPREC,q[1]),fup(q[0]*FPREC,q[1])];
const ci0=[iz,iz],ci1=[io,iz],ica=([a,b],[c,d])=>[ia(a,c),ia(b,d)],ics=([a,b],[c,d])=>[isu(a,c),isu(b,d)];
const icm=([a,b],[c,d])=>[isu(imu(a,c),imu(b,d)),ia(imu(a,d),imu(b,c))];
const ici=([a,b])=>{const w=iinv(ia(isq(a),isq(b)));return [imu(a,w),imu(ine(b),w)];};
const iscale=(z,j)=>{j=BigInt(j);return z.map(x=>{const r=x.map(a=>a*j);return [vlo(r),vhi(r)];});};
function icp(z,n){if(n<0)return icp(ici(z),-n);if(!n)return ci1;const x=icp(icm(z,z),Math.floor(n/2));return n%2?icm(z,x):x;}
const icu=z=>imodU(z[0])+imodU(z[1]);
const icl=z=>vhi(z.map(a=>a[0]*a[1]>0n?vlo(a.map(fa)):0n));
const icnorm=A=>vhi(A.map(row=>row.reduce((s,x)=>s+icu(x),0n)));
const upperMul=(x,y)=>fup(x*y,FPREC);
function exactThirdQ(cq,Rs,centre,rad0){
const n=centre.length;
const FF=centre.map(a=>a.map(x=>[BigInt(x)*10n**12n,BigInt(x)*10n**12n])),GG=FF.map(z=>ics(ci1,z));
const g=Rs.map(row=>row.reduce((h,k,i)=>i===2*n?(k%2?iscale(h,-1):h):icm(h,icp(i%2?GG[i>>1]:FF[i>>1],k)),ci1));
const iF=FF.map(ici),iG=GG.map(ici);
const Zi=Rs.map(row=>FF.map((_,i)=>ics(iscale(iF[i],row[2*i]),iscale(iG[i],row[2*i+1]))));
const U=Zi.map((r,i)=>r.map(x=>icm(g[i],x)));
const V=U.map(r=>r.map(z=>z.map(([a,b])=>Number(a+b)/(2*Number(FPREC)))));
const T0=Array.from({length:n},(_,j)=>solve(V,Array.from({length:n},(_,k)=>k==j?[1,0]:[0,0]),1e-16));
if(T0.some(x=>x===null))return null;
const T=V.map((_,i)=>V.map((__,j)=>T0[j][i].map(x=>{
const a=Math.round(x*1e12);if(!Number.isSafeInteger(a))throw "inverse centre";let b=BigInt(a)*10n**12n;return [b,b];})));
const prod=(r,k)=>r.reduce((z,x,i)=>ica(z,icm(x,k[i])),ci0);
const BDF=T.map((r,i)=>U.map((_,j)=>ics(i==j?ci1:ci0,prod(r,U.map(h=>h[j])))));
const NN=icnorm(BDF),TN=icnorm(T),E=vhi(T.map(r=>icu(prod(r,g.map(x=>ics(x,ci1))))));
for(const rad of rad0){const radius=ifrom(rad)[1],a=FF.map(z=>icl(z)-radius),b=GG.map(z=>icl(z)-radius);
if(a.concat(b).some(x=>x<=0n)||FF.some(z=>z[1][0]<=radius))continue;
const ceilRat=(x,y)=>fup(x,y);
const L=Rs.map(s=>FF.reduce((p,_,i)=>p+ceilRat(BigInt(Math.abs(s[2*i]))*FPREC**2n,a[i])+ceilRat(BigInt(Math.abs(s[2*i+1]))*FPREC**2n,b[i]),0n));
const K=Rs.map(s=>FF.reduce((p,_,i)=>p+ceilRat(BigInt(Math.abs(s[2*i]))*FPREC**3n,a[i]*a[i])+ceilRat(BigInt(Math.abs(s[2*i+1]))*FPREC**3n,b[i]*b[i]),0n));
if(L.some(x=>upperMul(x,radius)*2n>=FPREC))continue;
const D=vhi(g.map((z,i)=>upperMul(upperMul(icu(z),radius),2n*upperMul(L[i],L[i])+K[i]))),Q=NN+upperMul(TN,D);
if(E+upperMul(Q,radius)<radius){const trueR=rat(fup(E*FPREC,FPREC-Q),FPREC);return {rad,trueR,Q,E};}}
return null;
}
function close4(q,kept,T){
const ans={};for(let [p,t] of Object.entries(T)){const last=short(t).map(s=>[s,kept.d[0]*s[0]+kept.d[1]*s[1]]).filter(row=>Math.abs(row[1])==1).map(row=>row[0]);ans[p]=last;}
return ans;
}


function cacheAngles(arr,rad){
 const z0=arr.flatMap(z=>[z,cs(RC1,z)]);
 const argv=z0.map(arg),radV=z0.map(z=>div(rad,sub(clo(z),rad)));
 return row=>{let J=rn,E=rat(0);for(let i=0;i<argv.length;i++)if(row[i]){
 J=Ia(J,Iw(argv[i],row[i]));E=add(E,mul(rat(Math.abs(row[i])),radV[i]));}
 return [sub(J[0],E),add(J[1],E)];};
}

function quadraticI([a,b]){return ia(isq(a),isq(b));}
function closeProof(q,case3,T,C,F,ori,path,ref){
const {idx,center}=q, JJ=Object.keys(T.C),P2=q.port,P3=case3.port,last=JJ.find(k=>k!=P2&&k!=P3);
const uu=(g,v)=>T.C[g][0].map((k,i)=>k*v[0]+T.C[g][1][i]*v[1]);
const eq2=uu(P2,q.slope),eq3=uu(P3,case3.s),Rs=idx.map(i=>T.E[i]).concat(JJ.map(k=>k==P2?eq2:k==P3?eq3:T.C[last][0]));
const {rad,trueR,Q,E}=exactThirdQ(q,Rs,case3.center,[rat(1,1000000),rat(1,10000000),rat(1,100000000)])??{};
if(!rad)throw "contraction";
const v=case3.center.map(x=>x.map(h=>rat(h,10n**12n))),rr=hi(trueR,rat(1,10n**17n));
const all=T.E.map(r=>[r,0]).concat([[eq2,2],[eq3,case3.sign*2],[T.C[last][0],0],[T.C[last][1],0]]);
let maxAng=rat(0);const az=cacheAngles(v,rr),ar=cacheAngles(ref,r0);
for(let [r,theta] of all){const X=Is(Is(az(r),ar(r)),Iw(Ipi,theta));
if(!lt(neg(Ipi[0]),X[0])||!lt(X[1],Ipi[0]))throw "unwrapped angle";
maxAng=hi(maxAng,hi(ab(X[0]),ab(X[1])));}
const V=v.map(z=>z.map(x=>ifrom(sub(x,rr))[0]).map((a,i)=>[a,ifrom(add(z[i],rr))[1]])),W=V.map(z=>ics(ci1,z)),n=V.length;
for(let p of [P2,P3]){
const row=T.C[p][0],m=(p==P2?q.slope:case3.s)[1];
if(m<=0)throw "not independent";
const R=row.reduce((x,j,i)=>i==2*n?x:icm(x,icp(i%2?W[i>>1]:V[i>>1],j)),ci1), X=quadraticI(R);
if(X[0]<=FPREC&&X[1]>=FPREC)throw "filled companion not loxodromic";
}
const S=latticeShape({port:P2},v,F,ori,path,T.ids,rr,[P2,P3]),lastAns=close4(q,case3,S);
return {Q:String(Q),E:String(E),radius:[String(rr[0]),String(rr[1])],maxAng:fmt(maxAng),last,lastAns,Tshape:Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v.map(w=>w.map(([a,b])=>[String(a),String(b)]))]))};
}


function edgeIncidence(F,roots){
 const N=F.length,Q=Array.from({length:4*N},(_,i)=>i),r=i=>Q[i]===i?i:Q[i]=r(Q[i]);
 for(const [i,A] of F.entries())for(const [f,{j,p}] of A.entries()) for(let k=0;k<4;k++)if(k!==f)Q[r(4*i+k)]=r(4*j+p[k]);
 const V=[...new Set(Q.map((_,i)=>r(i)))];if(V.length!==3)throw "actual cusp incidence";
 const H=V.map(v=>roots.map(([t,a,b])=>Number(r(4*t+a)===v)+Number(r(4*t+b)===v)));
 return H;
}
function cuspCoordinates(F,ori,zz,rad){
 const D=[],ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];};
 for(let t=0;t<F.length;t++){
 const o=ori[t]?[1,0,2,3]:[0,1,2,3],Z=triS(zz[t].map(x=>[sub(x,rad),add(x,rad)]));
 for(let j=0;j<4;j++){
 const p=[j,...[0,1,2,3].filter(x=>x!==j)];if(parity(p))[p[2],p[3]]=[p[3],p[2]];
 const A={};A[o[p[1]]]=v0;A[o[p[2]]]=v1;A[o[p[3]]]=Z[ty(p[0],p[1])];
 D[4*t+o[j]]=A;
 }}
 const ab=(n,f)=>{const {j,p}=F[n>>2][f],k=4*j+p[n%4],[l,r]=[0,1,2,3].filter(i=>i!==n%4&&i!==f),X=D[n],Y=D[k];
 const a=cdI(csI(X[l],X[r]),csI(Y[p[l]],Y[p[r]]));
 return [k,p[f],a,csI(X[l],cmI(a,Y[p[l]])),ciI(caI(X[l],X[r]),rat(1,2))];};
 const ciI=(x,k)=>x.map(a=>Im(a,iv(k))),mid=n=>ciI(Object.values(D[n]).reduce(caI,v0),rat(1,3));
 const aff=(P)=>{let A=v1,B=v0;for(const [n,f] of P){const [,,c,d]=ab(n,f);B=caI(B,cmI(A,d));A=cmI(A,c);}return [A,B];};
 const invPath=P=>P.slice().reverse().map(([n,f])=>ab(n,f).slice(0,2));
 const follow=s=>{const Q=[s],E={[s]:[]};for(let n of Q)for(let f=0;f<4;f++)if(f!==n%4){
 const [j]=ab(n,f);if(j in E)continue;Q.push(j);E[j]=E[n].concat([[n,f]]);}
 return E;};
 return {D,ab,mid,aff,invPath,follow};
}
const isgn=x=>x[0][0]>0n?1:x[1][0]<0n?-1:0;
const cross=(a,b)=>Is(Im(a[0],b[1]),Im(a[1],b[0]));
function checkWind(C,PP,slope){
 const {D,ab,mid,aff,invPath,follow}=C,[P,Q]=PP,n=P[0][0],B=follow(n),link=B[Q[0][0]];
 if(!link)throw "other cusp";
 const G=Q[0][0]===n?Q:link.concat(Q,invPath(link)), [a,b]=aff(P),O=cdI(b,csI(v1,a));
 for(const [k,W] of Object.entries(B)){
 const [s,t]=aff(W),pts=Object.values(D[k]).map(x=>caI(cmI(s,x),t));let o=false;
 for(let j=0;j<3;j++){
 const X=csI(pts[(j+1)%3],pts[j]),Y=csI(O,pts[j]),Z=csI(pts[(j+2)%3],pts[j]);
 if(isgn(cross(X,Y))*isgn(cross(X,Z))===-1){o=true;break;}}
 if(!o)throw "axis in possible developed triangle";
 }
 const p=(W,m)=>Array.from({length:Math.abs(m)},()=>m<0?invPath(W):W).flat(),J=p(P,slope[0]).concat(p(G,slope[1]));
 const pts=[mid(n)];let A=v1,Bb=v0,j0=n;
 for(let [w,f] of J){if(w!==j0)throw "path jump";const [j,,s,t,M]=ab(w,f);
 pts.push(caI(cmI(A,M),Bb));Bb=caI(Bb,cmI(A,t));A=cmI(A,s);
 pts.push(caI(cmI(A,mid(j)),Bb));j0=j;}
 if(j0!==n)throw "open slope";pts[pts.length-1]=pts[0];
 const X=pts.map(z=>csI(z,O));
 for(let k=-40;k<=40;k++){
 let Y=X.map(([a,b])=>[Ia(a,Iw(b,k)),Is(b,Iw(a,k))]),cnt=0,done=true;
 if(Y.some(y=>!isgn(y[1])))continue;
 for(let i=1;i<Y.length;i++){const p=Y[i-1],q=Y[i],u=isgn(p[1]),v=isgn(q[1]);
 if(u===v)continue;const k=isgn(cross(p,q))*v;if(!k){done=false;break;}if(k>0)cnt+=v;}
 if(done){if(Math.abs(cnt)!==1)throw ["wrong actual winding",cnt];return cnt;}
 }
 throw "ray interval not separated";
}
function directProof(T,F,ori,paths,P2,s2,P3,s3,idx,center,d){
 const ks=Object.keys(T.C),last=ks.find(k=>k!==P2&&k!==P3),n=F.length,h=edgeIncidence(F,T.roots),miss=F.map((_,i)=>i).filter(i=>!idx.includes(i));
 if(T.E.length!==n||T.roots.length!==n)throw 'actual edge count';
 if(miss.length!==3||det(h.map(r=>miss.map(j=>r[j])))===0)throw "omitted edge incidence";
 const comb=(k,v)=>T.C[k][0].map((x,i)=>x*v[0]+T.C[k][1][i]*v[1]),
 Rs=idx.map(j=>T.E[j]).concat(ks.map(p=>p===P2?comb(p,s2):p===P3?comb(p,s3):T.C[p][0]));
 const ans=exactThirdQ(null,Rs,center,[rat(1,1000000),rat(1,10000000),rat(1,100000000),rat(1,1000000000)]);
 if(!ans)throw "direct contraction";
 const v=center.map(x=>x.map(y=>rat(y,10n**12n))),r=hi(ans.trueR,rat(1,10n**17n)),ar=cacheAngles(v,r);
 for(const j of idx){const E=T.E[j],ang=Ia(ar(E),Iw(Ipi,E.at(-1)-2));if(!lt(neg(Ipi[0]),ang[0])||!lt(ang[1],Ipi[0]))throw "direct edge angle";}
 const V=v.map(z=>z.map(x=>[ifrom(sub(x,r))[0],ifrom(add(x,r))[1]])),W=V.map(z=>ics(ci1,z));
 for(const k of [P2,P3]){
 const a=T.C[k][0].reduce((z,e,i)=>i===2*n?z:icm(z,icp(i%2?W[i>>1]:V[i>>1],e)),ci1),q=quadraticI(a);
 if(q[0]<=FPREC&&q[1]>=FPREC)throw "direct companion not lox";
 }
 const C=cuspCoordinates(F,ori,v,r),w=[checkWind(C,paths[P2],s2),checkWind(C,paths[P3],s3)];
 const S=latticeShape({port:P2},v,F,i=>ori[i],paths,T.ids,r,[P2,P3]),lastAns=close4({port:P2},{d},S);
 return {last,lastAns,w,Q:String(ans.Q),E:String(ans.E)};
}

function rorient(V,ori){const R=V.NF,ans={},Q=[0];ans[0]=ori[V.remaining[0]];for(let t of Q)for(let j=0;j<4;j++){const {j:k,p}=R[t][j],q=ans[t]^1^parity(p);if(!(k in ans)){ans[k]=q;Q.push(k);}else if(ans[k]!==q)throw "orient";}return ans;}
function moveFrom(A,seq){let {F,ori,paths}=A;checkFaces(F);checkPorts(F,paths);for(const [d,t,a,b] of seq){
const V=d===2?m23(F,t,a,true):move32(F,edgeStars(F).find(S=>S.some(([i,j,k])=>i===t&&j===a&&k===b))??[]);
if(!V)throw "actual move";paths=markAny(V,F,paths);ori=rorient(V,ori);F=V.NF;checkFaces(F);checkPorts(F,paths);
}return {F,ori,paths};}


function verifyEightyFive(bulk,code6,finalCode,data){
const start=new Function(code6.slice(0,code6.indexOf("const inv=p"))+"\nreturn {inputs,cases};")();
const verify=new Function("require","module",finalCode+"\nreturn witness;")(undefined,undefined);
const {stage,ans}=bulk, [R,W]=data, key=x=>JSON.stringify(x);
if(stage.length!==33||ans.length!==919||R.length!==85||W.length!==27)throw "source roster count";
const known=new Set(ans.map(x=>key([x.i,x.port,x.s]))),marked=new Set();
const WS=new Map(W.map(([i,p,s,k,f,g,M])=>[key([i,p,s,k,f]),[g,M]]));
if(WS.size!==27)throw "dup final assignment";
let n=0,ne=0,nt=0,cert=[];
for(const [i,p,s,idx,seq,center] of R){
if(i<0||i>=33||!center.every(z=>z.length===2&&z.every(Number.isSafeInteger)))throw "center packet";
const h=key([i,p,s]),q=stage[i];if(known.has(h)||marked.has(h))throw "not an additional unique prefix";
const row=(q.R[p]??[]).find(([x])=>x[0]===s[0]&&x[1]===s[1]);if(!row)throw "not a marked selector row";marked.add(h);
let B=start.inputs[q.nm];
if(i>=27){
const old=start.cases[i-27];if(old.nm!==q.nm||old.port!==q.port||old.slope.join()!==q.slope.join())throw "wrong alignment";
B=moveFrom(B,old.moves);
}
const m=moveFrom(B,seq),T=system(m.F,m.F.map((_,i)=>i),m.ori,m.paths);
if(center.length!==m.F.length)throw "dimension";
const u=directProof(T,m.F,m.ori,m.paths,q.port,q.slope,p,s,idx,center,row[1]);n++;
const L=Object.entries(u.lastAns).flatMap(([k,a])=>a.map(f=>[k,f]));if(!L.length)ne++;
for(const [k,f] of L){
const x=WS.get(key([i,p,s,k,f]));if(!x)throw "no exact finite witness";
const U=q.nm===3?[1,2]:[3,1];if(!verify({U,[q.port]:q.slope,[p]:s,[k]:f},x[0],x[1]))throw "wrong finite witness";nt++;
}
cert.push({i,p,s,...u});
}
if(n!==85||ne!==58||nt!==27)throw ["new count",n,ne,nt];
return {verifiedAdditional:n,emptyLast:ne,finite:nt,cert};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("fs");
 const extract=(p,lang)=>{const ticks=String.fromCharCode(96).repeat(3),s=fs.readFileSync(p,"utf8"),a=new RegExp(ticks+lang+"\\r?\\n([\\s\\S]*?)\\r?\\n"+ticks).exec(s);if(!a)throw p;return a[1];};
 const bulk=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),
 six=extract("poincare-r03-twelve-hit-theta-six-pachner-rerouted-second-fills-rational-verifier.md","javascript"),
 suite=extract("poincare-r03-twelve-hit-theta-all-233-final-rows-exact-verifier.md","javascript"),
 r=JSON.parse(extract("poincare-r03-twelve-hit-theta-reference-free-eighty-five-move-center-and-witness-data.md","json"));
 console.log(JSON.stringify(verifyEightyFive(bulk,six,suite,r)));
 console.log("85 additional actual third prefixes excluded.");
}

```
