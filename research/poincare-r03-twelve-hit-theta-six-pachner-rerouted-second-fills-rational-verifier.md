# Standalone exact verifier for six Pachner-rerouted second theta fillings

Run the following JavaScript with a BigInt-capable engine. It uses no dependencies or numerical solver. Integer centers and the move lists are data; all verification bounds use exact rational or outward rounded rational arithmetic. The unchanged source face arrays and cusp paths are reindexed explicitly at the top.

```javascript
// Standalone BigInt certificate. The decimal centres are inputs, not trusted floating computations.
const raw={"3":{"1":[[7,"2130"],[9,"2013"],[8,"3210"],[6,"0123"]],"2":[[8,"0231"],[9,"0231"],[6,"3102"],[7,"0123"]],"3":[[7,"0312"],[6,"3210"],[9,"2130"],[8,"0123"]],"4":[[6,"1203"],[9,"0123"],[7,"0312"],[8,"3102"]],"6":[[2,"2130"],[4,"2013"],[3,"3210"],[1,"0123"]],"7":[[3,"0231"],[4,"0231"],[1,"3102"],[2,"0123"]],"8":[[2,"0312"],[1,"3210"],[4,"2130"],[3,"0123"]],"9":[[1,"1203"],[4,"0123"],[2,"0312"],[3,"3102"]]},"7":{"1":[[7,"2130"],[9,"2013"],[8,"3210"],[6,"0123"]],"2":[[8,"0231"],[9,"0231"],[6,"3102"],[7,"0123"]],"3":[[7,"0312"],[6,"3210"],[9,"2130"],[8,"0123"]],"4":[[6,"1203"],[10,"1203"],[7,"0312"],[8,"3102"]],"6":[[2,"2130"],[4,"2013"],[3,"3210"],[1,"0123"]],"7":[[3,"0231"],[4,"0231"],[1,"3102"],[2,"0123"]],"8":[[2,"0312"],[1,"3210"],[4,"2130"],[3,"0123"]],"9":[[1,"1203"],[10,"2310"],[2,"0312"],[3,"3102"]],"10":[[10,"1302"],[10,"2031"],[4,"2013"],[9,"3201"]]}};
const markedV={"u":[[18,0],[24,2],[15,2],[36,2],[8,3],[28,2],[7,1],[39,0],[7,2],[32,2]],"mv":[[18,0],[24,2],[15,0],[30,3],[10,1],[39,0],[7,2],[32,2]]};
const table=n=>Object.fromEntries(Object.entries(raw[n]).map(([i,row])=>[i,row.map(([j,p])=>({j,p:[...p].map(Number)}))]));
const pathsV=markedV, paths={V:[pathsV.u,pathsV.mv],W:[[[5,3],[25,0],[9,3],[29,2]],[[5,2],[34,0],[9,3],[29,2]]],Wp:[[[6,3],[26,1],[17,2],[31,2]],[[6,1],[37,3],[13,0],[31,2]]]};
const inputs={};for (const nm of [3,7]) {const ids=nm==3?[1,2,3,4,6,7,8,9]:[1,2,3,4,6,7,8,9,10], F=table(nm), map=i=>ids.indexOf(i);
inputs[nm]={F:ids.map(i=>F[i].map(({j,p})=>({j:map(j),p}))),ori:ids.map(i=>i>=6?1:0),paths:Object.fromEntries(Object.entries(paths).map(([k,Q])=>[k,Q.map(P=>P.map(([u,f])=>[4*map(u>>2)+u%4,f]))]))};}
const cases=[{"id":0,"nm":3,"port":"V","slope":[-2,1],"moves":[[2,1,1],[2,1,2],[3,1,0,3],[3,1,2,3]],"idx":[0,1,2,3,4],"center":[[-26710558882,619534243567],[374296175214,170567112126],[-236029420103,3260884432662],[2274497328760,1114188443010],[42461510300,440116097039],[261953271748,171015914070],[895159850295,2390373840050],[-349837893987,351320713]],"ref":[[0,1000000000000],[500000000000,500000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000]]},{"id":1,"nm":3,"port":"V","slope":[1,1],"moves":[[2,1,1],[3,2,0,3]],"idx":[0,1,2,4,5],"center":[[-413720448620,624810533844],[1413720448620,624810533844],[736743613750,1112647857142],[798624213756,851110737469],[616781543334,408404024880],[1127131816952,746334217663],[-2007169746537,1329054366106],[-346355410548,229340428934]],"ref":[[0,1000000000000],[1000000000000,1000000000000],[0,1000000000000],[500000000000,500000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000],[0,1000000000000]]},{"id":2,"nm":7,"port":"V","slope":[-2,1],"moves":[[2,0,1],[2,2,1],[3,4,0,3]],"idx":[0,1,2,3,4,5,6],"center":[[-492565202823,1175833233296],[-281939178167,686371599516],[983805151252,1073419491788],[429904828127,546090609604],[1199373852803,1179531781914],[423094410803,475535377243],[-227847564746,68594626416],[-2774377900376,2569337444946],[-440246391983,339014417650],[-957723759801,1381254354381]],"ref":[[294877256151,872271625461],[294877256151,872271625461],[560486031880,693348876265],[652189615220,1028852254137],[-347810384780,1028852254137],[-347810384780,1028852254137],[-439513968120,693348876265],[-26466564315,950561939799],[127733391820,543178251314],[620972063761,1386697752530]]},{"id":3,"nm":7,"port":"V","slope":[1,1],"moves":[[2,0,1],[2,1,3],[2,1,0],[3,5,2,3]],"idx":[0,1,2,3,4,6,7,8],"center":[[182563918581,1130090422843],[2037644929659,2225098181633],[1454374557722,2293354317069],[-41249863092,350344700231],[2663210653138,2936510586883],[-466501331536,169260683095],[-453225849257,539829562072],[-8339605498889,15196717913042],[-114747077581,27209324464],[2291048811699,308621150707],[575720210296,1094469390547]],"ref":[[294877256151,872271625461],[652189615220,1028852254137],[366814333359,1342013511487],[-347810384780,1028852254137],[-673905192390,514426127068],[-705122743849,872271625461],[-166588072285,777224720733],[-633185666641,1342013511487],[-439513968120,693348876265],[493238671941,843519501216],[406347345622,1073536495179]]},{"id":4,"nm":7,"port":"V","slope":[-1,2],"moves":[[2,0,0],[2,0,0],[2,1,2],[3,2,1,3]],"idx":[0,1,2,3,6,7,8,9],"center":[[-208605228590,1752916164890],[720568925744,715899647643],[-146031631464,743241381356],[-1146031631464,743241381356],[-1405226510263,1113756508210],[-187894635921,301602151749],[-1146031631464,743241381356],[193040357322,1101631005285],[1890020349890,679631417406],[-4706007235710,3863088391568],[-36051981354,63609963950]],"ref":[[294877256151,872271625461],[560486031880,693348876265],[366814333359,1342013511487],[-633185666641,1342013511487],[-439513968120,693348876265],[-439513968120,693348876265],[-633185666641,1342013511487],[-410245487699,1744543250923],[127733391820,543178251314],[-410245487699,1744543250923],[127733391820,543178251314]]},{"id":5,"nm":7,"port":"W","slope":[1,1],"moves":[[2,0,1],[2,2,1],[3,4,0,3]],"idx":[0,1,2,3,4,5,6],"center":[[-851176610531,2196164048884],[-170689882482,315777395170],[-367021962927,781735551337],[-619036155706,1116892788181],[-1619036155706,1116892788181],[-448750240786,315233804672],[-537029763047,421651395070],[-442992285440,1124890079107],[929960809784,747979183150],[666713352950,398650307533]],"ref":[[294877256151,872271625461],[294877256151,872271625461],[560486031880,693348876265],[652189615220,1028852254137],[-347810384780,1028852254137],[-347810384780,1028852254137],[-439513968120,693348876265],[-26466564315,950561939799],[127733391820,543178251314],[620972063761,1386697752530]]}];
const inv=p=>p.map((n,i)=>p.indexOf(i)),comp=(a,b)=>b.map(j=>a[j]);const SIG_ABC="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-";
function m23(F,Ai,f,get=false){const N=F.length,{j:Bi,p}=F[Ai][f]; if(Bi==Ai)return null;const opp=p[f],remaining=Array.from({length:N},(_,i)=>i).filter(i=>i!=Ai&&i!=Bi),newID=Object.fromEntries(remaining.map((v,i)=>[v,i])),R=remaining.length,NF=Array.from({length:N+1},()=>Array(4)),G={};G[Ai]=[0,1,2,3];G[Bi]=inv(p);G[Bi][opp]=4;
const ring=[0,1,2,3].filter(i=>i!=f),newTet=ring.map(x=>[f,4,...ring.filter(i=>i!=x)]),sites={};
for(let t of remaining)for(let g=0;g<4;g++)sites[4*t+g]=[newID[t],g,[0,1,2,3]];
for(let t of [Ai,Bi])for(let g=0;g<4;g++)if(!(t==Ai&&g==f||t==Bi&&g==opp)){const face=G[t].filter((_,i)=>i!=g);const idx=newTet.findIndex(K=>face.every(z=>K.includes(z)));if(idx<0)throw "face";const dst=newTet[idx],ng=dst.findIndex(z=>!face.includes(z)),P=G[t].map((z,i)=>i==g?ng:dst.indexOf(z));sites[4*t+g]=[R+idx,ng,P];}
for(let [where,W] of Object.entries(sites)){let t=+where>>2,g=+where%4,old=F[t][g],D=sites[4*old.j+old.p[g]],[s,f,C]=W,[j,ff,X]=D;NF[s][f]={j,p:comp(X,comp(old.p,inv(C)))};}
let I={};for(let s=0;s<3;s++)for(let f=2;f<4;f++){const Z=newTet[s],key=Z.filter((_,i)=>i!=f).sort().join("");if(!(key in I)){I[key]=[s,f];continue}const [t,g]=I[key],W=newTet[t],p=Z.map((z,i)=>i==f?g:W.indexOf(z));NF[R+s][f]={j:R+t,p};NF[R+t][g]={j:R+s,p:inv(p)};delete I[key];}
if(Object.keys(I).length||NF.some(w=>w.some(x=>!x)))throw "missing";return get?{NF,R,newTet,sites,G,remaining,newID,Ai,Bi,f,opp}:NF;}
function parity(p){let s=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])s^=1;return s;}
const order=o=>o?[1,0,2,3]:[0,1,2,3];
function system(F,ids,ori,paths){const M=ids.length;const z=Array(2*M+1).fill(0),u=(t,k)=>{let f=z.slice(),i=ids.indexOf(t);if(i<0)throw t;if(k==0)f[2*i]=1;else if(k==1)f[2*i+1]=-1;else {f[2*i]=-1;f[2*i+1]=1;f[2*M]=1;}return f;},su=(x,y)=>x.map((p,i)=>p+y[i]),neg=x=>x.map(y=>-y),mi=(x,y)=>su(x,neg(y)),fl=x=>{let y=x.slice();y[2*M]++;return y;};
const ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];},oo=t=>order(ori[t]);
let P={},W={},classes=[];for(let t of ids){let a=oo(t);for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(k=>k!=j)];let xr=0;for(let k=0;k<4;k++)for(let l=k+1;l<4;l++)if(p[k]>p[l])xr^=1;if(xr)[p[2],p[3]]=[p[3],p[2]];P[4*t+a[j]]=[ty(p[0],p[1]),p.slice(1).map(k=>a[k])];}for(let l=0;l<4;l++)for(let r=l+1;r<4;r++){W[[t,l,r]]=[t,l,r].join(",");classes.push([t,l,r]);}}
const f=x=>W[x]==x?x:W[x]=f(W[x]);for(let [t,l,r] of classes)for(let g=0;g<4;g++)if(g!=l&&g!=r){let q=F[t][g],a=q.p[l],b=q.p[r];W[f([t,l,r])]=f([q.j,Math.min(a,b),Math.max(a,b)]);}
let E={};for(let [t,l,r] of classes){let j=f([t,l,r]),o=oo(t);E[j]=su(E[j]??z,u(t,ty(o[l],o[r])));}
function diff(n,l,r){let [type,arr]=P[n],x=arr.indexOf(l),y=arr.indexOf(r);if(x>y)return fl(diff(n,r,l));if(x==0&&y==1)return fl(z);if(x==0&&y==2)return fl(u(n>>2,type));let f=z.slice(),t=ids.indexOf(n>>2);if(type==0)f[2*t+1]=1;else if(type==1){f[2*t]=1;f[2*t+1]=-1;f[2*M]=1;}else f[2*t]=-1;return f;}
const C={};for(let [g,ps] of Object.entries(paths)){C[g]=[];for(let P0 of ps){let c=z.slice();for(let i=0;i<P0.length;i++){let [n,j]=P0[i],[q]=P0[(i+1)%P0.length],{p}=F[n>>2][j],[l,r]=[0,1,2,3].filter(k=>k!=n%4&&k!=j);c=su(c,mi(diff(n,l,r),diff(q,p[l],p[r])));}C[g].push(c);}}
return {E:Object.values(E),C, ids};
}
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
if(!lt(Q,rat(79,1000))||!lt(res,rat(15,10n**13n))||!lt(add(res,mul(Q,r0)),r0))throw ["failed",q.nm,q.port,q.slope,fmt(Q),fmt(res)];if(v.some(c=>!lt(r0,c[1])))throw "positive";
return {...q,port:q.port,slope:q.slope,idx:q.idx,center:q.center,Q:fmt(Q),res:fmt(res)};
}
function numericData(q){const {E,C}=systems[q.id];let extra=[],[x,y]=q.slope;for(let [p,R] of Object.entries(C))extra.push(p==q.port?R[0].map((c,j)=>c*x+R[1][j]*y):R[0]);return {R:q.idx.map(i=>E[i]).concat(extra),E,C};}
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
const fieldKit=(()=>{
const rat=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw "zero denom";if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]};
const ra=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);const rn=x=>[-x[0],x[1]],rs=(x,y)=>ra(x,rn(y)),rm=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),ri=x=>rat(x[1],x[0]),r0=rat(0),r1=rat(1);
const field=P=>{const d=P.length,Z=Array(d).fill(r0),I=Z.map((x,i)=>i?x:r1),t=Z.map((x,i)=>i==1?r1:x);const v=x=>I.map(e=>rm(e,rat(x)));const a=(x,y)=>x.map((e,i)=>ra(e,y[i])),n=x=>x.map(rn),s=(x,y)=>a(x,n(y));const m=(x,y)=>{let c=Array(2*d-1).fill(r0);for(let i=0;i<d;i++)for(let j=0;j<d;j++)c[i+j]=ra(c[i+j],rm(x[i],y[j]));for(let j=c.length-1;j>=d;j--)for(let i=0;i<d;i++)c[j-d+i]=ra(c[j-d+i],rm(c[j],P[i]));return c.slice(0,d);};const inv=x=>{let col=Z.map((_,i)=>m(x,Z.map((__,j)=>i==j?r1:r0))),M=Z.map((_,i)=>[...col.map(c=>c[i]),I[i]]);for(let i=0;i<d;i++){let j=M.findIndex((r,j)=>j>=i&&r[i][0]);if(j<0)throw "zero inverse";[M[i],M[j]]=[M[j],M[i]];const k=ri(M[i][i]);M[i]=M[i].map(e=>rm(e,k));for(let l=0;l<d;l++)if(l!=i){const c=M[l][i];M[l]=M[l].map((e,j)=>rs(e,rm(M[i][j],c)))}}return M.map(r=>r[d]);};const div=(x,y)=>m(x,inv(y)),pow=(x,k)=>k<0?pow(inv(x),-k):k?m(x,pow(x,k-1)):I;const fmt=x=>x.map(([n,d])=>d==1n?String(n):n+"/"+d).join(",");return {Z,I,t,v,a,n,s,m,inv,div,pow,fmt};};
return field;})();
function exactMove(vv,F,ori,z,K){const {Z,I,a:A,s:S,m:M,div:D}=K;
function cr(a,b,c,d){if(a==null)return D(S(d,b),S(c,b));if(b==null)return D(S(c,a),S(d,a));if(c==null)return D(S(d,b),S(d,a));if(d==null)return D(S(c,a),S(c,b));return D(M(S(c,a),S(d,b)),M(S(c,b),S(d,a)));}
function crInv(a,b,c,w){if(a==null)return A(b,M(w,S(c,b)));if(b==null)return A(a,D(S(c,a),w));const K=c==null?I:D(S(c,a),S(c,b)),num=S(M(w,a),M(K,b)),den=S(w,K);return den.every(q=>q[0]===0n)?null:D(num,den);}
const {NF,R,newTet,G,remaining,Ai,Bi,f,opp}=vv;let A0=Array(4),B0=Array(4),P0=order(ori[Ai]),Q0=order(ori[Bi]);[A0[P0[0]],A0[P0[1]],A0[P0[2]],A0[P0[3]]]=[null,Z,I,z[Ai]];[B0[Q0[0]],B0[Q0[1]],B0[Q0[2]],B0[Q0[3]]]=[null,Z,I,z[Bi]];
let [a,b,c]=[0,1,2,3].filter(k=>k!=f),p=F[Ai][f].p;let w=cr(B0[p[a]],B0[p[b]],B0[p[c]],B0[opp]);let AB=Array(5);for(let j=0;j<4;j++)AB[G[Ai][j]]=A0[j];AB[G[Bi][opp]]=crInv(A0[a],A0[b],A0[c],w);
let nextOri={}, queue=[0];nextOri[0]=ori[remaining[0]];for(let t of queue)for(let g=0;g<4;g++){const {j,p}=NF[t][g],s=nextOri[t]^1^parity(p);if(!(j in nextOri)){nextOri[j]=s;queue.push(j);}else if(nextOri[j]!=s)throw "orientation";}
let nz=remaining.map(i=>z[i]);for(let i=0;i<newTet.length;i++){const p=order(nextOri[R+i]);let shape=cr(...p.map(k=>AB[newTet[i][k]]));nz.push(shape);}
return {ori:nextOri,z:nz};
}
function exactInitial(nm){
const K=nm==3?fieldKit([rat(-1),rat(0)]):fieldKit([rat(-1,2),rat(-1,2),rat(0)]),{I,t,a,s,inv,div,pow}=K;
const B=inv(s(I,t)),C=div(s(t,I),t);
return [K,nm==3?[t,a(I,t),a(I,t),B,t,B,B,a(I,t)]:[B,t,t,C,B,C,C,t,pow(t,-4)]];
}
const systems={};
const ti=[[div(neg(Rmax),rat(2)),div(neg(Rmin),rat(2))],[il,ih]];
function evalField(e,m){let Z=v0,T=v1,V=m==3?[rn,iv(rat(1))]:ti;
for(const q of e){Z=caI(Z,cmI(T,[iv(q),rn]));T=cmI(T,V);}return Z;}
function exactProduct(R,z,K){let n=z.length;return R.reduce((a,k,i)=>i==2*n?K.m(a,K.v(k%2?-1:1)):K.m(a,K.pow(i%2?K.s(K.I,z[i>>1]):z[i>>1],k)),K.I);}
function checkFaces(F) {for(let t=0;t<F.length;t++)for(let f=0;f<4;f++){let {j,p}=F[t][f],q=F[j][p[f]];if(q.j!==t||q.p.join("")!==inv(p).join("")||t===j&&p[f]===f)throw "pairing";}}
function checkPorts(F,paths){let a=Array.from({length:4*F.length},(_,i)=>i),g=x=>a[x]==x?x:a[x]=g(a[x]);for(let t=0;t<F.length;t++)for(let f=0;f<4;f++){let {j,p}=F[t][f];for(let k=0;k<4;k++)if(k!=f)a[g(4*t+k)]=g(4*j+p[k]);}
const ports=Object.values(paths).map(Q=>{const x=g(Q[0][0][0]);for (const P of Q)for (let i=0;i<P.length;i++){let [u,f]=P[i],{j,p}=F[u>>2][f];if(P[(i+1)%P.length][0]!==4*j+p[u%4]||g(u)!==x||f===u%4)throw "peripheral";}return x;});if(new Set(ports).size!==3||new Set(a.map((_,i)=>g(i))).size!==3)throw "cusps";
}
function build(q){
let {F,ori,paths}=inputs[q.nm], [K,z]=exactInitial(q.nm), pack={ori,z};
checkFaces(F);checkPorts(F,paths);
for(let [d,t,a,b] of q.moves){const V=d==2?m23(F,t,a,true):move32(F,edgeStars(F).find(S=>S.some(([i,j,k])=>i==t&&j==a&&k==b))??[]);
if(!V)throw "illegal Pachner";paths=markAny(V,F,paths);pack=exactMove(V,F,pack.ori,pack.z,K);F=V.NF;checkFaces(F);checkPorts(F,paths);}
const sys=system(F,F.map((_,i)=>i),pack.ori,paths);
const ref=q.ref.map(c=>c.map(k=>rat(k,1000000000000n)));
for(let i=0;i<ref.length;i++){
const [x,y]=evalField(pack.z[i],q.nm),c=ref[i];const max=H=>hi(ab(H[0]),ab(H[1]));if(!lt(add(max(Is(x,iv(c[0]))),max(Is(y,iv(c[1])))),r0)||!lt(r0,c[1]))throw "reference enclosure";
}
for(const row of [...sys.E,...Object.values(sys.C).flat()])if(K.fmt(exactProduct(row,pack.z,K))!==K.fmt(K.I))throw "reference multiplier";
const I2pi=Iw(Ipi,2);
for(const row of sys.E){const arg=Is(Ia(angles(row,ref),Iw(Ipi,row.at(-1))),I2pi);if(!lt(neg(Ipi[0]),arg[0])||!lt(arg[1],Ipi[0]))throw "reference edge winding";}
return {...sys,F,ori:pack.ori,paths,ref};
}
for(let q of cases)systems[q.id]=build(q);
const checked=cases.map(ri);
function affines(cq,zz){let nm=cq.nm;const {F,ids,ori,paths}=systems[cq.id],ty=(i,j)=>{if(i>j)[i,j]=[j,i];return [[-1,0,1,2],[-1,-1,2,1],[-1,-1,-1,0]][i][j];};let D={};for(let i=0;i<ids.length;i++){let o=ids[i],p0=order(ori[o]),Z=triS(box(zz[i]));for(let j=0;j<4;j++){let p=[j,...[0,1,2,3].filter(b=>b!=j)];let s=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(p[a]>p[b])s^=1;if(s)[p[2],p[3]]=[p[3],p[2]];let C={};C[p0[p[1]]]=v0;C[p0[p[2]]]=v1;C[p0[p[3]]]=Z[ty(p[0],p[1])];D[4*o+p0[j]]=C;}}
const tr={};for(let [port,PP] of Object.entries(paths))if(port!=cq.port){let A0=v1,B0=v0;const P=PP[0];for(let i=0;i<P.length;i++){let [n,f]=P[i],[q]=P[(i+1)%P.length],{p}=F[n>>2][f],[l,r]=[0,1,2,3].filter(x=>x!=n%4&&x!=f),X=D[n],Y=D[q];let A1=cdI(csI(X[l],X[r]),csI(Y[p[l]],Y[p[r]])),B1=csI(X[l],cmI(A1,Y[p[l]]));B0=caI(B0,cmI(A0,B1));A0=cmI(A0,A1);}
const errlo=B0.map(u=>u[0][0]*u[1][0]>0n?lo(ab(u[0]),ab(u[1])):rat(0)).reduce(hi,rat(0));if(!lt(rat(1,2),errlo))throw ["translation bound",cq.nm,cq.port,cq.slope,port];tr[port]=Number((errlo[0]*1000n)/errlo[1])/1000;}
return tr;}
function rank(V){let k=0,W=V.map(r=>r.map(x=>rat(x))),M=W[0].length;for(let j=0;j<M&&k<W.length;j++){let h=W.findIndex((a,i)=>i>=k&&a[j][0]);if(h<0)continue;[W[k],W[h]]=[W[h],W[k]];let s=div(rat(1),W[k][j]);for(let i=j;i<M;i++)W[k][i]=mul(W[k][i],s);for(let l=k+1;l<W.length;l++){let v=W[l][j];for(let i=j;i<M;i++)W[l][i]=sub(W[l][i],mul(v,W[k][i]));}k++;}return k;}
let OO=[];for(let cq of checked){const sys=systems[cq.id],v=cq.center.map(x=>x.map(y=>rat(y,1000000000000n))),init=sys.ref;
if(rank(sys.E.map(x=>x.slice(0,-1)))!=sys.ids.length-3||rank(cq.idx.map(j=>sys.E[j].slice(0,-1)))!=sys.ids.length-3)throw "edge rank";
const ls=numericData(cq), all=ls.R.slice();for(let [p,H] of Object.entries(sys.C))if(p!=cq.port)all.push(H[1]);
let maxAng=rat(0);for(let [j,R] of all.entries()){const target=j==cq.idx.length+Object.keys(sys.C).indexOf(cq.port)?2:0;const Z=Is(angles(R,v),angles(R,init)),I1=Is(Z,Iw(Ipi,target));
if(!lt(neg(Ipi[0]),I1[0])||!lt(I1[1],Ipi[0]))throw ["branch",cq.nm,cq.port,cq.slope,j,target,I1.map(fmt)];maxAng=hi(maxAng,hi(ab(I1[0]),ab(I1[1])));}

if(!lt(maxAng,rat(1,20000)))throw "angle upper bound";
const tr=affines(cq,v);
const w=v.map(z=>cs(RC1,z)); const P=sys.C[cq.port][0], J=fvals([P],v,w)[0], JJ=add(mul(J[0],J[0]),mul(J[1],J[1]));
const slopeVar=mul(mul(rat(2),r0),sum(v.flatMap((z,i)=>[
 div(rat(Math.abs(P[2*i])),sub(clo(z),r0)),
 div(rat(Math.abs(P[2*i+1])),sub(clo(w[i]),r0))])));
const l=sub(rat(1),slopeVar),u=add(rat(1),slopeVar);
if(!lt(slopeVar,rat(1,2))||
   !(lt(mul(JJ,mul(u,u)),rat(1))||lt(rat(1),mul(JJ,mul(l,l))))) throw ["nonloxodromic companion",cq.nm,cq.port,cq.slope];OO.push({nm:cq.nm,port:cq.port,slope:cq.slope,maxAng:fmt(maxAng),tr});}
if(OO.length!==6)throw "case count";console.log("Certified all six Pachner-rerouted cases.");
```
