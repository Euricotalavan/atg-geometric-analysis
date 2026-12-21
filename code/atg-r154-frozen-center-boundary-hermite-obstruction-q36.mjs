// R147: Q36 exact origin certificate for five optical banks with free first germ.
const S=10n**36n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(36,'0'))}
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
const fmt=a=>Number(a)/1e36;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=26;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(53*54))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(54*55))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=24;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(51));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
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


const fast=(function(){
const A=(a,b)=>a.map((x,i)=>x+b[i]), B=(a,b)=>a.map((x,i)=>x-b[i]), C=(x,a)=>a.map(v=>x*v),J=e=>[-e[1],e[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],norm=a=>Math.hypot(...a);
const F=Array.from({length:5},(_,d)=>[-Math.log(Math.cosh(d)),0]);
function make([r,m,k,c=0,d=0]){
 const cache=Array.from({length:5},()=>new Map());
 const shape=x=>{const Y=r-m*x+.5*k*x*x+c*x*x*x/6+d*x*x*x*x/24, S=-m+k*x+c*x*x/2+d*x*x*x/6,K=k+c*x+d*x*x/2;return {p:[x,Y],S,K,XP:1,G:K/(1+S*S)}};
 function row(t,j,trace=false){
  if(j===0)return shape(t);
  const old=cache[j];if(!trace&&old.has(t))return old.get(t);
  const sj=Math.sinh(j),cj=Math.cosh(j),ct=Math.cosh(t),ht=Math.acosh(cj*ct),h2=(cj*ct)**2-1,hs=Math.sqrt(h2);
  let e=[-cj*Math.sinh(t)/hs,sj/hs],q=[t,0],v=[1,0],om=cj*ct*sj/h2,D=ht;
  const hits=[];
  for(let i=0;i<j;i++){
   let x=t,p;
   for(let k=0;k<14;k++){
    p=i===0?shape(x):row(x,i);
    const dif=B(p.p,q),cross=dot(dif,J(e)),den=p.XP*(p.S*e[0]-e[1]);
    if(Math.abs(cross)<3e-15)break;
    if(!Number.isFinite(cross)||!Number.isFinite(den)||Math.abs(den)<1e-12)throw Error('root fail '+[j,i,t,x]);
    let δ=cross/den;if(Math.abs(δ)>.25)δ=Math.sign(δ)*.25;x-=δ;
   }
   const ell=dot(B(p.p,q),e),s=p.S,T=s*e[0]-e[1],P=(dot(v,J(e))+ell*om)/T;
   if(ell<0 || ((i%2===0?1:-1)*T)>=0|| x< -1e-9)throw Error('root orientation '+[j,i,t,x,ell,T]);
   hits.push({i,x,ell,px:p.p[0],py:p.p[1],s,vel:P,G:p.G}); 
   v=[P,s*P];om=2*p.G*P/p.XP-om;D-=ell;q=p.p;
   e=[((1-s*s)*e[0]+2*s*e[1])/(1+s*s),(2*s*e[0]-(1-s*s)*e[1])/(1+s*s)];
  }
  const g=B(q,F[j]),L=D+dot(g,e),rho=(D*D-dot(g,g))/(2*L),p=A(q,C(rho,e)),N=A(g,C(D,e)),M=dot(v,J(e)),W=M+rho*om,C0=M+D*om,XP=-N[1]*W/L,G=L*C0/dot(N,N),S=-N[0]/N[1];
  const z={j,t,p,N,W,C0,rho,L,rem:D-rho,XP,G,S,hits,q,D,e,om}; if(!trace)old.set(t,z);return z;
 }
 return {shape,row};
}

 return make([.04,.18,.123888,-.11]);})();
const J=([x,y])=>[neg(y),x],dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y),hitH=Array.from({length:5},(_,i)=>ch(I(i))),hitS=Array.from({length:5},(_,i)=>sh(I(i))),Fs=hitH.map(c=>[neg(Log(c)),z]);
const point=x=>[x,x],hull=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])],slice=T=>point((T[0]+T[1])/2n),oneBool=T=>T[0]===T[1];
function cap(a,b){const c=[max(a[0],b[0]),min(a[1],b[1])];if(c[0]>c[1])throw Error('centered enclosure conflict');return c;}
const meet=(v,v0,d,T)=>cap(v,add(v0,mul(d,sub(T,slice(T)))));
const MICRO=q('.000000000000001');
const BOX=['.21','.208','.161','.131','.1'].map(q);
const r=I('.04'),m=I('.18'),k=I('.123888'),c=I('-.11');
function shape(X){
 const s=add(neg(m),add(mul(k,X),div(mul(c,sq(X)),two))),C=add(k,mul(c,X));
 const y=add(r,add(neg(mul(m,X)),add(div(mul(k,sq(X)),two),div(mul(c,mul(sq(X),X)),I(6)))));
 return {p:[X,y],s,xp:one,ga:div(C,add(one,sq(s)))};
}
let ENVS=[],NV=0,NOCENTER=false;
function tight(m,d,a){
 if(NOCENTER)return {m,d,a};
 let b=m;
 for(let i=0;i<NV;i++){
  if(d[i][0]!==0n||d[i][1]!==0n)b=add(b,mul(d[i],ENVS[i]));
 }
 const r=[max(a[0],b[0]),min(a[1],b[1])];
 if(r[0]>r[1])throw Error('AD center mismatch');
 return {m,d,a:r};
}
const con=x=>({m:x,d:Array(NV).fill(z),a:x}),K=x=>con(I(x));
function jplus(x,y){return tight(add(x.m,y.m),x.d.map((v,i)=>add(v,y.d[i])),add(x.a,y.a))}
const jneg=x=>({m:neg(x.m),a:neg(x.a),d:x.d.map(neg)}),jsub=(x,y)=>jplus(x,jneg(y));
function jmul(x,y){
 return tight(mul(x.m,y.m),x.d.map((v,i)=>add(mul(x.a,y.d[i]),mul(v,y.a))),mul(x.a,y.a));
}
function jdiv(x,y){
 const a=dv(x.a,y.a),m=dv(x.m,y.m);
 return tight(m,x.d.map((v,i)=>dv(sub(v,mul(a,y.d[i])),y.a)),a);
}
function jsq(x){const d=mul(two,x.a);return tight(sq(x.m),x.d.map(v=>mul(v,d)),sq(x.a));}
function jsqrt(x){const a=sqrt(x.a);return tight(sqrt(x.m),x.d.map(v=>div(v,mul(two,a))),a);}
function jlog(x){return tight(Log(x.m),x.d.map(v=>div(v,x.a)),Log(x.a));}
function jshch(x){const [a,b]=coshsinh(x.a),[c,d]=coshsinh(x.m);
 return [tight(c,x.d.map(v=>mul(v,b)),a),tight(d,x.d.map(v=>mul(v,a)),b)];}
const ja=(a,b)=>a.map((x,i)=>jplus(x,b[i])),jb=(a,b)=>a.map((x,i)=>jsub(x,b[i])),jm=(a,b)=>a.map(x=>jmul(x,b)),
 JJ=([x,y])=>[jneg(y),x],DJ=(a,b)=>jplus(jmul(a[0],b[0]),jmul(a[1],b[1])),jscale=(a,c)=>jmul(a,K(c)),SQJ=a=>jplus(jsq(a[0]),jsq(a[1]));
const jshape=x=>{
 const x2=jsq(x),r=K('.04'),m=K('.18'),k=K('.123888'),c=K('-.11'),
 P=jplus(jsub(r,jmul(m,x)),jplus(jdiv(jmul(k,x2),K(2)),jdiv(jmul(c,jmul(x2,x)),K(6)))),
 S=jplus(jneg(m),jplus(jmul(k,x),jdiv(jmul(c,x2),K(2)))),K0=jplus(k,jmul(c,x));
 return {p:[x,P],s:S,xp:K(1),ga:jdiv(K0,jplus(K(1),jsq(S)))};
};
function describe(t,j){
 const xs=[],ds=[],js=[];
 function desc(t,g,fac){
  const P=t===0?fast.row(0,g):fast.row(t,g);
  return P.hits.map((H,i)=>{
   const k=xs.length,old=i===0?1:fast.row(H.x,i).XP,frac=fac*H.vel/old;
   xs.push(H.x);ds.push(frac);js.push(i);
   return {i,k,sub:i===0?[]:desc(H.x,i,frac)};
  });
 }
 const tree=desc(t,j,1);
 return {xs,ds,js,tree};
}
let track=null, record=null;function jeval(T,j,branches,U,R,H,speed=one){
 const [CT,ST]=jshch(T),x=jmul(con(hitH[j]),CT),y=jsqrt(jsub(jsq(x),K(1))),Hj=jlog(jplus(x,y));
 let q=[T,K(0)],v=[K(1),K(0)],e=[jneg(jdiv(jmul(con(hitH[j]),ST),y)),jdiv(con(hitS[j]),y)],
       D=Hj,om=jdiv(jmul(x,con(hitS[j])),jsq(y));
 for(const b of branches){
  const i=b.i,P=U[b.k],A=i===0?jshape(P):jeval(P,i,b.sub,U,R,H,one);
  const s=A.s,N=JJ([K(1),s]),d=jb(A.p,q),ell=DJ(d,e),inc=DJ([K(1),s],JJ(e));
  if(record)record[b.k]={p:A.p.map(x=>x.a),s:s.a};
  R[b.k]=DJ(d,JJ(e));
  const xp=jdiv(jplus(DJ(v,JJ(e)),jmul(ell,om)),inc);
  if(H)H.push([ell,i%2===0?jneg(inc):inc,xp,A.xp]);
  if(track)track[b.k]=div(xp.a,A.xp.a);
  D=jsub(D,ell);q=A.p;v=[xp,jmul(xp,s)];
  om=jsub(jscale(jmul(jdiv(A.ga,A.xp),xp),2),om);
  e=jb(e,jm(N,jdiv(jscale(DJ(N,e),2),SQJ(N))));
 }
 const B=jb(q,FsFold[j].map(con)),L=jplus(D,DJ(B,e)),rho=jdiv(jsub(jsq(D),SQJ(B)),jscale(L,2)),
 p=ja(q,jm(e,rho)),N=ja(B,jm(e,D)),M=DJ(v,JJ(e)),W=jplus(M,jmul(rho,om)),C=jplus(M,jmul(D,om)),
 xp=jdiv(jneg(jmul(N[1],W)),L),ga=jdiv(jmul(L,C),SQJ(N)),s=jneg(jdiv(N[0],N[1]));
 if(H){
  const orient=a=>j%2===1?a:jneg(a);
  H.push([orient(jneg(p[1])),N[0],orient(jneg(N[1])),orient(W),orient(jneg(C)),xp,rho,jsub(D,rho),L]);
 }
 return {p,N,xp,ga,s};
}
function inverse(A){
 const n=A.length,Z=A.map((r,i)=>[...r,...Array.from({length:n},(_,k)=>+(k===i))]);
 for(let k=0;k<n;k++){
  let m=k;for(let i=k+1;i<n;i++)if(Math.abs(Z[i][k])>Math.abs(Z[m][k]))m=i;
  [Z[k],Z[m]]=[Z[m],Z[k]];
  const b=Z[k][k];if(Math.abs(b)<1e-11)throw Error('singular point preconditioner');
  Z[k]=Z[k].map(x=>x/b);
  for(let i=0;i<n;i++)if(i!==k){const p=Z[i][k]; Z[i]=Z[i].map((v,j)=>v-p*Z[k][j]);}
 }
 return Z.map(x=>x.slice(n));
}
function trial(T,j,fac=30){
 const C=imid(T),h=[T[0]-C,T[1]-C],F=describe(fmt(C),j),n=F.xs.length;
 NV=n+1;ENVS=Array(NV).fill(z);
 const Xs=F.xs.map(cqq),ds=F.ds.map(cqq);
 function make(box=false, width=0n,B0=null){
  ENVS=box?[h,...Array(n).fill([-width,width])]:Array(NV).fill(z);
  let T0=point(C),d=Array(NV).fill(z);d[0]=one;
  const t=tight(T0,d,box?T:T0);
  const U=Xs.map((s,i)=>{const d=Array(NV).fill(z);
   d[0]=point(ds[i]);if(B0){for(let j=0;j<n;j++)d[j+1]=B0[i][j];}else d[i+1]=one;
   const m=point(s); let a=m;if(box){a=add(a,mul(d[0],h));for(let j=0;j<n;j++)a=add(a,mul(d[j+1],ENVS[j+1]));}
   return tight(m,d,a);
  });
  const R=Array(n),H=[];
  const a=jeval(t,j,F.tree,U,R,H);
  return {R,H,U,a};
 }
 const E=make(),P=inverse(E.R.map(x=>x.d.slice(1).map(nmid))).map(r=>r.map(x=>I(x.toFixed(23))));
 if(T[0]===T[1]) for(let i=0;i<n;i++)Xs[i]-=imid(P[i].map((v,k)=>mul(v,E.R[k].m)).reduce(add,z));
 const w=q(fac.toFixed(24));
 const Z=make(true,w,P); const Zp=make(true,0n,P);
 const PA=(row,fn)=>row.map((v,k)=>mul(v,fn(Z.R[k],k))).reduce(add,z);
 let norm0=0n,minIncl=S;
 for(let i=0;i<n;i++){
  let big=neg(Zp.R[i].a);
  let sum=0n;
  for(let h=0;h<n;h++){
   const b=sub(i===h?one:z,Z.R[i].d[h+1]);sum+=abs(b)[1];big=add(big,mul(b,[-w,w]));
  }
  norm0=max(norm0,sum);
  const mar=w-abs(big)[1];minIncl=min(minIncl,mar);
 }
 const vals=Z.H.flat().map(t=>t.a[0]);let minGeo=vals.reduce(min,100n*S);
 const physical=Z.U.every((u,i)=>u.a[1]<BOX[F.js[i]]&&(u.a[0]>=0n||T[0]===0n));
 return {pass:minIncl>0n&&norm0<S&&minGeo>0n&&physical,n,norm0:fmt(norm0),minIncl:fmt(minIncl),minGeo:fmt(minGeo),physical,w:fmt(w),a:Z.a,U:Z.U.map(u=>u.a),hits:F.js};
}

const FsFold=Fs;
const imid=x=>(x[0]+x[1])/2n,nmid=x=>fmt(imid(x)),cqq=x=>q(x.toFixed(24));
const ecache=Array.from({length:5},()=>new Map());
function fullpoint(X,j){
 const tt=point(X),k=X.toString(),m=ecache[j];
 if(m.has(k))return m.get(k);
 if(X===0n)return Array((2**j)-1).fill(z);
 for(const R of [1e-21,1e-19,1e-17,1e-15,1e-13]){
  try{const P=trial(tt,j,R);if(P.pass){m.set(k,P.U);return P.U;}}
  catch(e){}
 }
 return null;
}
function tube(T,j,dwidth=.02){
 const left=fullpoint(T[0],j);if(!left)return null;
 const n=left.length,sz=T[1]-T[0],t0=point(T[0]),F=describe(fmt(T[0]),j),tree=F.tree;
 function scan(ds,start=false){
  NV=start?0:1;ENVS=start?[]:[[0n,sz]];
  const U=left.map((x,i)=>start?con(x):tight(x,[ds[i]],add(x,mul(ds[i],ENVS[0]))));
  const t=start?con(t0):tight(t0,[one],T),R=Array(n),H=[];
  if(U.some((u,i)=>u.a[0]<0n||u.a[1]>=BOX[F.js[i]]))return null;
  track=Array(n).fill(one);const L=jeval(t,j,tree,U,R,H);
  const local=track;track=null;let deriv=[];
  function unfold(bs,s){for(const b of bs){deriv[b.k]=mul(s,local[b.k]);unfold(b.sub,deriv[b.k]);}}
  unfold(tree,one);
  const margin=deriv.map((x,i)=>min(x[0]-ds[i][0],ds[i][1]-x[1])).reduce(min,100n*S);
  const minGeo=H.flat().map(x=>x.a[0]).reduce(min,100n*S);
  return {margin,minGeo,deriv,out:H.at(-1).map(x=>x.a[0]),upper:U.map(x=>x.a[1])};
 }
 const delta=q(dwidth.toFixed(8)),Ds=F.ds.map(v=>{const x=q(v.toFixed(16));return[x-delta,x+delta];});
 if(Ds.some(x=>x[0]<=0n))return null;
 const a=scan(Ds,true);if(!a||a.margin<=0n||a.minGeo<=0n)return null;
 const r=scan(Ds);return r;
}


const picked=[];const t=I('.1');
for(let j=1;j<=4;j++){
 const seed=describe(.1,j),ci=fullpoint(t[0],j);
 if(!ci)throw Error('validated main endpoint');
 NV=0;ENVS=[];record={};
 const O=jeval(con(t),j,seed.tree,ci.map(con),[],[]);
 for(const b of seed.tree){
  const p=record[b.k];picked.push({d:j,k:b.i+1,p:p.p,s:p.s,slot:b.k});
 }
 picked.push({d:j,k:j+1,p:O.p.map(x=>x.a),s:O.s.a,slot:'terminal'});
}
const winner=[];
for(let k=1;k<=5;k++){
 const r=picked.filter(x=>x.k===k).sort((a,b)=>a.p[0][0]>b.p[0][0]?-1:1);
 for(const p of r.slice(1))pos(sub(r[0].p[0],p.p[0]),'strict rightmost true physical bank endpoint');
 const v=r[0],sign=(k%2===1?1:-1),N=[sign===1?neg(v.s):v.s,I(sign)];
 winner.push({...v,N});
}
const jout=x=>({d:x.d,k:x.k,p:x.p.map(a=>a.map(fmt)),s:x.s.map(fmt),slot:x.slot});
console.log(JSON.stringify({time:.1,all:picked.map(jout),max:winner.map(x=>({...jout(x),N:x.N.map(a=>a.map(fmt)),exactP:x.p.map(a=>a.map(String)),exactN:x.N.map(a=>a.map(String))}))}));
{
const XS=(a,b)=>mul(a,I(b));

const K2=picked.filter(p=>p.k===2&&p.d>=2);
const a=K2[0],b=K2[1],c=K2[2];
const dx=sub(b.p[0],a.p[0]),dy=sub(b.p[1],a.p[1]);
const quad=sub(XS(dy,2),mul(dx,add(a.s,b.s)));
// Shift origin to a; map x=a+h t. Cubic Hermite unit coefficients from a,b.
const unitS0=mul(dx,a.s),unitS1=mul(dx,b.s),H2=sub(XS(dy,3),add(XS(unitS0,2),unitS1)),
 H3=sub(add(unitS0,unitS1),XS(dy,2)),tC=div(sub(c.p[0],a.p[0]),dx);
const fC=add(add(a.p[1],mul(unitS0,tC)),mul(sq(tC),add(H2,mul(H3,tC))));
const dfC=div(add(unitS0,mul(tC,add(XS(H2,2),mul(XS(H3,3),tC)))),dx);
const erY=sub(c.p[1],fC),erS=sub(c.s,dfC);
// Quartic difference from cubic Hermite interpolant is κ t^2(t−1)^2.
const R=mul(sq(tC),sq(sub(tC,one))),Rp=mul(mul(XS(tC,2),sub(tC,one)),sub(XS(tC,2),one));
const quartic=sub(mul(mul(dx,erS),R),mul(erY,Rp));
pos(neg(add(quad,I('.000000000266'))),'quadratic Hermite residual below -2.66e-10');
pos(neg(add(erY,I('.0000000000000259'))),'cubic distance residual below -2.59e-14');
pos(sub(quartic,I('.00000000000000000178')),'quartic elimination residual above 1.78e-18');
pos(dx,'strict first two physical anchor x order');
pos(sub(c.p[0],b.p[0]),'strict last anchor x order');
console.log(JSON.stringify({K2:K2.map(p=>({j:p.d,p:p.p.map(x=>x.map(String)),s:p.s.map(String)})),quad:quad.map(fmt),cubicY:erY.map(fmt),cubicS:erS.map(fmt),quartic:quartic.map(fmt),tC:tC.map(fmt)}));

}