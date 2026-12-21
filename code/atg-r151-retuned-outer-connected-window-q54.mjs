// R151: true retuned outer window .225 ± .0003 plus original R150 outer windows .1 and .2.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];


const neg=([a,b])=>[-b,-a], abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,-a>b?-a:b];
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const sc=(a,k)=>a.map(v=>mul(v,k)), plus=(a,b)=>a.map((v,i)=>add(v,b[i])),
  minus=(a,b)=>a.map((v,i)=>sub(v,b[i])), dot=(a,b)=>a.map((v,i)=>mul(v,b[i])).reduce(add,z);
const norm=a=>sqrt(a.map(sq).reduce(add,z)), unit=a=>{const r=norm(a);return a.map(v=>div(v,r));};
const fmt=a=>Number(a)/1e54;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=52;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(105*106))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(106*107))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=62;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(127));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
}
const LN2=logNear(two);
function logAt(x){
 if(x<S)throw Error('non-positive log branch');
 let X=[x,x],k=0;
 while(X[1]>2n*S){X=div(X,two);k++;}
 return add(logNear(X),mul(I(k),LN2));
}
const Log=x=>[logAt(x[0])[0],logAt(x[1])[1]];
const acosh=x=>Log(add(x,sqrt(sub(sq(x),one))));

const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const J=([x,y])=>[neg(y),x];
const Fs=Array.from({length:5},(_,i)=>[neg(Log(ch(I(i)))),z]);
const H=j=>div(ch(I(j)),sh(I(j)));
const r=I('.04'),m=I('.18'),g=I('.12'),P0=[z,r],eta=add(one,sq(m));
const E0=[neg(div(mul(two,m),eta)),neg(div(sub(one,sq(m)),eta))];
const old=[null];
let mg=100n*S;
function check(x,tag){pos(sub(x,I('.00702')),tag);mg=min(mg,x[0]);return x;}
for(let j=1;j<=4;j++){
 const sg=j%2===1?1:-1;
 const oriented=(v,s=sg)=>s>0?v:neg(v);
 let Q=P0,e=E0,base=r;
 const qp=check(sub(one,mul(r,H(j))),'first axial entrance velocity');
 let vel=[qp,neg(mul(m,qp))],omega=sub(mul(two,mul(g,qp)),H(j));
 for(let i=1;i<j;i++){
  const A=old[i],ell=check(norm(minus(A.p,Q)),'true earlier positive arm');
  const tr=sub(mul(A.slope,e[0]),e[1]);
  check(oriented(tr,i%2===1?1:-1),'correct inward entry at old graph');
  const xp=check(dv(add(dot(vel,J(e)),mul(ell,omega)),tr),'positive earlier hit velocity');
  vel=[xp,mul(A.slope,xp)];
  omega=sub(mul(two,mul(A.gam,div(xp,A.xp))),omega);
  Q=A.p;e=unit(minus(Fs[i],Q));base=add(base,ell);
 }
 const D=check(sub(I(j),base),'positive remaining budget'),d=minus(Q,Fs[j]);
 const L=check(add(D,dot(d,e)),'positive final denominator');
 const numerator=check(sub(sq(D),dot(d,d)),'positive final numerator');
 const rho=check(div(numerator,mul(two,L)),'positive final hit arm');
 const rem=check(sub(D,rho),'positive unsquared final arm');
 const p=plus(Q,sc(e,rho)),N=plus(d,sc(e,D)),M=dot(vel,J(e));
 const W=add(M,mul(rho,omega)),C=add(M,mul(D,omega));
 check(oriented(neg(p[1])),'matching central and tail height sign');
 check(N[0],'central inward normal strictly rightward');
 check(oriented(neg(N[1])),'matching central and tail normal orientation');
 check(oriented(W),'strict forward graph derivative');
 check(oriented(neg(C)),'strict correct curvature sign');
 const xp=check(dv(neg(mul(N[1],W)),L),'strict increasing terminal abscissa');
 const gam=div(mul(L,C),dot(N,N)),slope=neg(dv(N[0],N[1]));
 if(j>1)check(sub(rho,norm(minus(Fs[j-1],Q))),'new interface contact beyond preceding X focus');
 old[j]={p,N,W,C,xp,gam,slope,rem};
}
console.log(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));

const origin=[{p:P0,N:[m,one]},...old.slice(1)];
function buildShell(t,b,m,K,jet3,jet4){
const makePatch=(b,s,c)=>({p:[z,b],N:[neg(s),one],c});
const charts=[makePatch(b,neg(m),K[0])];
const hits=Array.from({length:5},()=>[]), jetOut=[];
let armMin=S*100n,discMin=S*100n,inMin=S*100n,heightMin=S*100n,rightMin=S*100n,crossMin=S*100n,ownMin=S*100n,derivativeMin=S*100n;
const small=(x,a,label)=>{pos(sub(x,I(a)),label);return x[0];};
function verifyArm(x,tag){armMin=min(armMin,small(x,'.001',tag));}
function orient(x,i){return i%2===0?x:neg(x);}
function addHit(i,p,N,j) {
 const on=origin[i];
 pos(sub(I(3),norm(p)),'shell contact bounded by 3');
 pos(sub(I(3),norm(on.p)),'origin contact bounded by 3');
 pos(sub(I(2),norm(N)),'shell normal bounded by 2');
 pos(sub(I(2),norm(on.N)),'origin normal bounded by 2');
 heightMin=min(heightMin,small(orient(p[1],i),'.001','alternating nonzero ordinate'));
 pos(orient(N[1],i),'correct inward normal');
 rightMin=min(rightMin,small(N[0],'.002','rightward inward normal'));
 crossMin=min(crossMin,
   small(dot(on.N,minus(p,on.p)),'.0000001','origin supports shell hit'));
 crossMin=min(crossMin,
   small(dot(N,minus(on.p,p)),'.0000001','shell hit supports origin'));
 hits[i].push({p,N,j,i});
}
for(let j=1;j<=4;j++){
 const cj=ch(I(j)),sj=sh(I(j)),Hj=acosh(mul(cj,ch(t))),sinH=sqrt(sub(sq(mul(cj,ch(t))),one));
 let Q=[t,z],e=[neg(div(mul(cj,sh(t)),sinH)),div(sj,sinH)],D=Hj;
 let V=[one,z],omega=div(mul(mul(cj,ch(t)),sj),sq(sinH));
 for(let i=0;i<j;i++){
  const a=charts[i],X=sub(Q[0],a.p[0]),s=neg(dv(a.N[0],a.N[1])),c=K[i];
  const d=sub(add(add(a.p[1],mul(s,X)),div(mul(c,sq(X)),two)),Q[1]);
  const g0=sub(e[1],mul(add(s,mul(c,X)),e[0]));
  const aa=mul(c,sq(e[0])),disc=sub(sq(g0),mul(mul(two,aa),d));
  discMin=min(discMin,small(disc,'.001','quadratic optical discriminant'));
  const gv=orient(sqrt(disc),i),ell=dv(mul(two,d),add(g0,gv));
  verifyArm(ell,'strict forward relay to shell patch');
  const P=plus(Q,sc(e,ell)),s0=add(s,mul(c,sub(P[0],a.p[0]))),N=[orient(neg(s0),i),orient(one,i)];
  inMin=min(inMin,small(dot(N,e),'.03','true inward hit'));
  const tangent=[one,s0],xp=dv(add(dot(V,J(e)),mul(ell,omega)),dot(tangent,J(e)));
  // True analytic neighborhoods can use different second jets at their distinct hits.
  const jet=i===0&&j===3?jet3:i===0&&j===4?jet4:c;
  V=sc(tangent,xp);
  omega=sub(div(mul(mul(two,jet),xp),add(one,sq(s0))),omega);
  addHit(i,P,N,j);Q=P;D=sub(D,ell);
  e=minus(e,sc(N,div(mul(two,dot(N,e)),dot(N,N))));
 }
 const v=minus(Q,Fs[j]),L=add(D,dot(v,e));
 inMin=min(inMin,small(L,'.004','strict inward final contact'));
 const numerator=sub(sq(D),dot(v,v));
 const rho=div(numerator,mul(two,L));
 verifyArm(rho,'positive terminal incidence arm'); verifyArm(sub(D,rho),'positive terminal outgoing arm');
 const p=plus(Q,sc(e,rho)),N=plus(v,sc(e,D)),Mm=dot(V,J(e)),W=add(Mm,mul(rho,omega)),C=add(Mm,mul(D,omega));
 const XP=div(neg(mul(N[1],W)),L),G=div(mul(L,C),dot(N,N));
 derivativeMin=min(derivativeMin,min(small(XP,'.02','terminal contact advances in x'),small(orient(G,j),'.02','correct terminal curvature')));
 jetOut.push([XP,G].map(a=>a.map(fmt)));
 addHit(j,p,N,j);
 charts.push({p,N});
}
for(const hh of hits) for(let j=0;j<hh.length;j++)for(let k=0;k<hh.length;k++){
 if(j===k)continue;
 ownMin=min(ownMin,small(dot(hh[j].N,minus(hh[k].p,hh[j].p)),'.00000000000001','strict separated shell normals support all own hits'));
}

for(const [x,b,label] of [
 [armMin,'.00245','uniform printed arm bound'],
 [inMin,'.01013','uniform printed inward bound'],
 [heightMin,'.00239','uniform printed height bound'],
 [rightMin,'.00584','uniform printed right normal bound'],
 [crossMin,'.00000565','uniform origin-shell support bound'],
 [ownMin,'.0000000000003103','uniform within-shell support bound'],
 [derivativeMin,'.02328','uniform terminal graph jet bound']
])if(x<=q(b))throw Error(label);
return {hits,
 summary:{forwardArm:fmt(armMin),discriminant:fmt(discMin),inward:fmt(inMin),height:fmt(heightMin),rightNormal:fmt(rightMin),centerToShell:fmt(crossMin),separatedShell:fmt(ownMin),derivative:fmt(derivativeMin),terminalJets:jetOut,
 counts:hits.map(h=>h.length)}};
}
const specs=[
 ['.1','.040065','.17788025','.083409','-.191345','.491299','-.036477','.1072','.11055'],
 ['.2','.03999','.17922','.10397','-.17946','.45359','-.04230','.093','.097'],
 ['.225','.04009356','.1798194','.10573485','-.17527266','.44719275','-.03148385','.0915','.094825']
];
const shells=specs.map(([t,b,m,c1,c2,c3,c4,j3,j4])=>buildShell(I(t),I(b),I(m),[I(c1),I(c2),I(c3),I(c4)],I(j3),I(j4)));
let between=S*100n,betweenCounts=0;
for(let a=0;a<shells.length;a++) for(let b=0;b<shells.length;b++){
 if(a===b)continue;
 for(let i=0;i<5;i++) for(const p of shells[a].hits[i]) for(const q of shells[b].hits[i]){
  const gap=dot(p.N,minus(q.p,p.p));
  pos(sub(gap,I('.0000001')),'genuine pair of shells in same hull');
  between=min(between,gap[0]);betweenCounts++;
 }
}
if(between<=q('.000000177899'))throw Error('uniform between-shell support bound');
console.log(JSON.stringify({interShell:fmt(between),betweenCounts,
 shells:shells.map((p,i)=>({t:specs[i][0],...p.summary}))}));

function band(spec,shell,eta,offset=z){
const [ts,b,m,c1,c2,c3,c4,j3,j4]=spec, Tc=add(I(ts),offset), T=[sub(Tc,eta)[0],add(Tc,eta)[1]];
const C=[c1,c2,c3,c4].map(I), saved=Array.from({length:5},()=>[]);
function keep(node,X,N,xp,K2){
 const i=node.i;
 pos(orient2(N[1],i),'uniform normal orientation over band');
 pos(N[0],'uniform right normal over band');
 pos(orient2(X[1],i),'uniform signed height over band');
 pos(orient2(K2,i),'uniform correct graph curvature over band');
 saved[i].push({node,h:mul(abs(xp),eta),K:abs(K2),xRange:X,normalRange:N,xp});
}
const node=(i,j)=>shell.hits[i].find(a=>a.j===j);
for(let j=1;j<=4;j++){
 const cj=ch(I(j)),sj=sh(I(j)),Hj=acosh(mul(cj,ch(T))),sinH=sqrt(pos(sub(sq(mul(cj,ch(T))),one),'positive sinh² target'));
 let Q=[T,z],e=[neg(div(mul(cj,sh(T)),sinH)),div(sj,sinH)],D=Hj;
 let V=[one,z],omega=div(mul(mul(cj,ch(T)),sj),sq(sinH));
 for(let i=0;i<j;i++){
  const a=node(i,j),X=sub(Q[0],a.p[0]),s=neg(dv(a.N[0],a.N[1]));
  const c=spec[0]==='.225'?(i===2&&j===3?I('.35'):i===2&&j===4?I('.365'):C[i]):i===0&&j===3?I(j3):i===0&&j===4?I(j4):C[i];
  const d=sub(add(add(a.p[1],mul(s,X)),div(mul(c,sq(X)),two)),Q[1]);
  const g0=sub(e[1],mul(add(s,mul(c,X)),e[0]));
  const aa=mul(c,sq(e[0])),disc=pos(sub(sq(g0),mul(mul(two,aa),d)),'positive moved quadratic discriminant');
  const gv=orient2(sqrt(disc),i),ell=pos(dv(mul(two,d),add(g0,gv)),'strict forward moved relay');
  const P=plus(Q,sc(e,ell)),s0=add(s,mul(c,sub(P[0],a.p[0]))),N=[orient2(neg(s0),i),orient2(one,i)];
  pos(dot(N,e),'strict inward moved relay');
  const tangent=[one,s0],xp=dv(add(dot(V,J(e)),mul(ell,omega)),dot(tangent,J(e)));
  V=sc(tangent,xp);
  omega=sub(div(mul(mul(two,c),xp),add(one,sq(s0))),omega);
  keep(a,P,N,xp,c);
  Q=P;D=sub(D,ell);e=minus(e,sc(N,div(mul(two,dot(N,e)),dot(N,N))));
 }
 const v=minus(Q,Fs[j]),L=pos(add(D,dot(v,e)),'strict inward moved final contact');
 const rho=pos(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive moved terminal incidence arm');
 pos(sub(D,rho),'positive moved terminal outgoing arm');
 const p=plus(Q,sc(e,rho)),N=plus(v,sc(e,D)),Mm=dot(V,J(e)),W=add(Mm,mul(rho,omega)),C1=add(Mm,mul(D,omega));
 const XP=pos(div(neg(mul(N[1],W)),L),'strict moved terminal graph xp'),G=div(mul(L,C1),dot(N,N));
 const s2=sq(dv(N[0],N[1])),K2=div(mul(add(one,s2),G),XP);
 keep(node(j,j),p,N,XP,K2);
}
return saved;
}
const orient2=(x,i)=>i%2===0?x:neg(x);
const cover2=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];
function checkWidths(eta){


let localEta=specs.map((_,id)=>id===2?eta:'.0000011');
let its=specs.map((sp,i)=>{
 if(i<2)return band(sp,shells[i],I(localEta[i]));
 const n=256,R=I(eta),w=div(R,I(n));let tmp;
 for(let k=0;k<n;k++){
  const off=sub(mul(w,I(2*k+1)),R),a=band(sp,shells[i],w,off);
  if(!tmp)tmp=a;else for(let j=0;j<5;j++)for(let l=0;l<a[j].length;l++){
   const p=tmp[j][l], v=a[j][l];p.K=cover2(p.K,v.K);p.xp=cover2(p.xp,v.xp);
  }
 }
 for(const hh of tmp)for(const v of hh)v.h=mul(R,abs(v.xp));
 return tmp;
}), endMemo=new Map();
function endpoint(item,i,large){
 const sign=item.xp[0]>0n?1:item.xp[1]<0n?-1:0;
 if(!sign)return null;
 const corner=large?sign:-sign, id=item.id,key=id+':'+corner;
 if(!endMemo.has(key))endMemo.set(key,band(specs[id],shells[id],z,corner>0?I(localEta[id]):neg(I(localEta[id]))));
 const E=endMemo.get(key)[i].find(p=>p.node.j===item.node.j);
 return {p:E.xRange,N:E.normalRange};
}
const mb=Array.from({length:3},()=>100n*S);let mK=0n,mH=0n,nCorner=0,xgap=100n*S;
for(let i=0;i<5;i++){
 const list=[{node:origin[i],h:z,K:z,id:-1},...its.flatMap((A,id)=>A[i].map(x=>({...x,id})))];
 for(let j=0;j<list.length;j++)for(let k=0;k<list.length;k++){
  if(j===k)continue;
  const a=list[j],b=list[k];if(i===0&&a.id===2&&b.id===2)continue;const dx=abs(sub(b.node.p[0],a.node.p[0]));
  xgap=min(xgap,sub(dx,add(a.h,b.h))[0]);
  const slope=p=>neg(dv(p.N[0],p.N[1])),ds=abs(sub(slope(b.node),slope(a.node)));
  const D0=div(dot(a.node.N,minus(b.node.p,a.node.p)),abs(a.node.N[1]));
  const T1=mul(a.K,mul(a.h,add(dx,div(a.h,two))));
  const T2=mul(b.h,add(add(ds,mul(a.K,a.h)),div(mul(b.K,b.h),two)));
  
  let margin=sub(D0,add(T1,T2));
  if(margin[0]<=0n&&a.id>=0&&b.id>=0){
   const signedDX=sub(b.node.p[0],a.node.p[0]),
     order=signedDX[0]>0n?1:signedDX[1]<0n?-1:0,
     signedDS=orient2(sub(slope(b.node),slope(a.node)),i);
   const choose=v=>order>0?v:neg(v);
   if(order&&sub(choose(signedDX),add(a.h,b.h))[0]>0n&&sub(choose(signedDS),add(mul(a.K,a.h),mul(b.K,b.h)))[0]>0n){
    const P=endpoint(a,i,order>0),Q=endpoint(b,i,order<0);
    if(P&&Q){margin=div(dot(P.N,minus(Q.p,P.p)),abs(P.N[1]));nCorner++;}
   }
  }
  const tag=a.id<0||b.id<0?0:a.id===b.id?1:2;
  if(margin[0]<mb[tag])mb[tag]=margin[0];
  if (margin[0]<=0n)throw Error(['parametric support margin failed',eta,i,a.id,b.id,a.node.j,b.node.j,margin.map(fmt),D0.map(fmt),a.h.map(fmt),b.h.map(fmt)].join(' '));
  mK=max(mK,a.K[1]);mH=max(mH,a.h[1]);
 }
}

return {eta,margins:mb.map(fmt),maxK:fmt(mK),maxH:fmt(mH),nCorner,xgap:fmt(xgap),marginsExact:mb.map(x=>x.toString()),xgapExact:xgap.toString()};
}


const result=checkWidths('.0003');
for(const [j,limit] of [[0,'.000033405'],[1,'.00000000000016957'],[2,'.00000072715']]){
 if(BigInt(result.marginsExact[j])<=q(limit))throw Error('claimed R151 band margin');
}
if(result.nCorner!==2)throw Error('expected two closest-corner checks');
console.log(JSON.stringify({retunedOuter:result}));
