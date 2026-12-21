// R157: exact endpoint-lock propagation from R151f to the R156e first-guard collision.
(()=>{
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



function PHYS(t,j){
 const u=I(t),F=describe(Number(t),j),root=fullpoint(u[0],j);
 if(!root)throw Error('certified point root missing '+t+','+j);
 NV=0;ENVS=[];record={};
 const out=jeval(con(u),j,F.tree,root.map(con),[],[]);
 const hits=F.tree.map(b=>({i:b.i,Q:root[b.k],p:record[b.k].p,s:record[b.k].s}));
 record=null;return {hits,out};
}
const phase=(p,i)=>p.hits[i].Q;
const xv=(p,i)=>p.hits[i].p[0];
const endpoints={
 c:PHYS('.1',4),
 a:PHYS('.132',1),
 b:PHYS('.123',2),
 d:PHYS('.157',1),
 e:PHYS('.119',3),
 f:PHYS('.142',2),
 g:PHYS('.1745',1)
};

const check=[
 ['old K2 visible through .132',sub(phase(endpoints.c,1),I('.132'))],
 ['old K3 visible through .123',sub(phase(endpoints.c,2),I('.123'))],
 ['old K4 visible through .119',sub(phase(endpoints.c,3),I('.119'))],
 ['first K1 lock reaches X2 relay',sub(phase(endpoints.a,0),phase(endpoints.b,0))],
 ['X2 locks K2 beyond .157',sub(phase(endpoints.b,1),I('.157'))],
 ['second K1 lock reaches X3 first relay',sub(phase(endpoints.d,0),phase(endpoints.e,0))],
 ['K2 lock reaches X3 second relay',sub(I('.157'),phase(endpoints.e,1))],
 ['X3 locks K3 beyond .142',sub(phase(endpoints.e,2),I('.142'))],
 ['K1 lock reaches next X2 first relay',sub(phase(endpoints.d,0),phase(endpoints.f,0))],
 ['X2 locks K2 beyond .1745',sub(phase(endpoints.f,1),I('.1745'))],
 ['last X1 locks K1 beyond x=.172',sub(phase(endpoints.g,0),I('.172'))]
];
for(const [name,b] of check){pos(sub(b,I('.00001832')),name);console.log(JSON.stringify({name,margin:b.map(fmt)}));}

})();
(quiet=>{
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
quiet(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0.210000000000","0.004760483294","-0.157296002621","0.103868859023","-0.171448263004","-4.547892560173"],["-0.044242143209","-0.392114474995","0.091218809148","-0.159769132022","0.312770646502","0.000000000000"],["-0.470213591765","0.139631471306","-0.367658651978","0.492390893788","0.249648872357","0.000000000000"],["-1.627618030770","-0.083544738116","0.030860106282","-0.028779314475","-0.324067551855","0.000000000000"]];
const chart=spec.map(r=>r.map(I)),six=I(6);
const xx=(a,X)=>sub(X,a[0]);
function yval(a,X){
 const U=xx(a,X),S0=sq(U);
 return add(add(add(add(a[1],mul(a[2],U)),div(mul(a[3],S0),two)),div(mul(mul(a[4],S0),U),six)),div(mul(a[5]??z,sq(S0)),I(24)));
}
const slopeF=(a,X)=>{const U=xx(a,X);return add(add(add(a[2],mul(a[3],U)),div(mul(a[4],sq(U)),two)),div(mul(mul(a[5]??z,sq(U)),U),six));};
const curv=(a,X)=>add(add(a[3],mul(a[4],xx(a,X))),div(mul(a[5]??z,sq(xx(a,X))),two));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=I('.175'),tb=I('.21'),firstX=range(I('.166'),I('.227'));
const HB=[tb,I('0.226383299379'),I('0.211804442091'),I('0.210004489425')],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);
for(let j=1;j<=4;j++){
 const D=div(kj[j],sh(allT));
 good(add(D,slopeF(chart[0],firstX)),'first quartic line derivative strictly negative');
 good(sub(sh(allT),mul(sub(allT,firstX),ch(allT))),'first quartic line derivative w.r.t. t strictly positive');
}
const cache=new Map();
function first(t,j){
 const key=j+':'+t.toString();if(cache.has(key))return cache.get(key);
 const rt=fmt(t),k=Math.tanh(j),line=k/Math.sinh(rt),an=spec[0].map(Number);
 let x=rt-an[1]/line;
 for(let c=0;c<5;c++){
  const u=x-an[0],y=an[1]+an[2]*u+an[3]*u*u/2+an[4]*u*u*u/6+(an[5]??0)*u**4/24,s=an[2]+an[3]*u+an[4]*u*u/2+(an[5]??0)*u**3/6;
  x+=((rt-x)*line-y)/(line+s);
 }
 const lo=I((x-2e-15).toFixed(17)),hi=I((x+2e-15).toFixed(17)),ti=[t,t],L=div(kj[j],sh(ti));
 const g=X=>sub(mul(sub(ti,X),L),yval(chart[0],X));
 if(lo[0]<firstX[0]||hi[1]>firstX[1])throw Error('searched root left monotone window');
 pos(g(lo),'first root left sign at exact t');pos(neg(g(hi)),'first root right sign at exact t');
 const ans=range(lo,hi);cache.set(key,ans);return ans;
}

function join(a,b,tag){
 const out=[max(a[0],b[0]),min(a[1],b[1])];
 if(out[0]>out[1])throw Error('inconsistent midpoint enclosure '+tag);
 return out;
}
function tracePath(T,j,center=null){
 const t0=T[0],t1=T[1],a=chart[0],Delta=center?sub(T,center.t):z,
  X=range(first(t0,j),first(t1,j)),Y=yval(a,X),s=slopeF(a,X),curv0=curv(a,X);
 const h=mul(ch(I(j)),ch(T)),B=acosh(h),shB=sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=[neg(div(mul(ch(I(j)),sh(T)),shB)),div(sh(I(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=div(mul(h,sh(I(j))),sq(shB));
 let ell=good(div(Y,E[1]),'true first arm'),xp=good(dv(add(dot([one,z],J(E)),mul(ell,om)),dot(basis,J(E))),'increasing first contact x');
 let D=sub(B,ell),V=sc(basis,xp);
 const out=[],trace=[];
 function jvec(A,Ac,Ap,label){
  if(!center)return A;
  return A.map((v,k)=>join(v,add(Ac[k],mul(Delta,Ap[k])),label+'['+k+']'));
 }
 function after(i){
   if(center){
     const c=center.trace[i];
     E=jvec(E,c.E,sc(J(E),om),'unit reflected direction');
     D=join(D,add(c.D,mul(Delta,neg(dot(V,E)))),'physical remaining budget');
   }
   trace.push({P,E,D});
 }
 const push=(i,P,N,K)=>{
  good(sg(P[1],i),'correct moved height');good(N[0],'rightward moved normal');
  good(sg(N[1],i),'normal correct side');good(sg(K,i),'correct moving graph curvature');
  out.push({i,j,P,N});
 };
 good(dot(N,E),'positive first incidence');push(0,P,N,curv0);
 om=sub(div(mul(mul(two,curv0),xp),add(one,sq(s))),om);E=rRef(E,N);
 if(center)P=jvec(P,center.trace[0].P,V,'first positive hit');
 after(0);
 for(let i=1;i<j;i++){
  
  const Q=P,V0=V,g=chart[i];
  const B=isShared(i)?realHorizon(i,Q,E):polyHit(g,Q,E,i);
  ell=good(B.ell,'strict forward relay arm');P=B.P;
  let s=B.s;const c=B.c;

  basis=[one,s];xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));
  V=sc(basis,xp);
  if(center){
   P=jvec(P,center.trace[i].P,V,'physical relay hit');
   // The second arm enclosure is projection of the same exact unit ray leg.
   ell=join(ell,dot(minus(P,Q),E),'physical relay projected arm');
   s=isShared(i)?s:slopeF(g,P[0]);basis=[one,s];
   xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));V=sc(basis,xp);
  }
  good(xp,'increasing old relay x');
  N=[sg(neg(s),i),sg(one,i)];good(dot(N,E),'true relay inward');push(i,P,N,c);if(isShared(i))out.at(-1).side=B.side;
  om=sub(div(mul(mul(two,c),xp),add(one,sq(s))),om);E=rRef(E,N);D=sub(D,ell);
  after(i);
 }
 const v=minus(P,Fs[j]),L=good(add(D,dot(v,E)),'strict final inward');
 const R=good(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 N=plus(v,sc(E,D));const p=plus(P,sc(E,R)),M=dot(V,J(E)),
      W=add(M,mul(R,om)),C=add(M,mul(D,om));
 xp=good(div(neg(mul(N[1],W)),L),'increasing terminal contact x');
 const gamma=div(mul(L,C),dot(N,N)),K=div(mul(gamma,add(one,sq(dv(N[0],N[1])))),xp);
 push(j,p,N,K);
 return {out,trace,t:T,XP:xp,SG:sg(gamma,j)};
}

function path(T,j){return tracePath(T,j).out;}
const hullv=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];
function quadHit(g,Q,E,i){
 const f0=yval(g,Q[0]),s0=slopeF(g,Q[0]),c=g[3],d=sub(f0,Q[1]),v=sub(E[1],mul(s0,E[0])),a=mul(c,sq(E[0]));
 const dis=pos(sub(sq(v),mul(mul(two,a),d)),'strict relay quadratic discriminant');
 const ell=dv(mul(two,d),add(v,sg(sqrt(dis),i))),P=plus(Q,sc(E,ell));
 return {ell,P,s:slopeF(g,P[0]),c};
}


function polyHit(g,Q,E,i){
 let [a,b,s,c,h,V]=g.map(x=>fmt((x[0]+x[1])/2n));V=V??0;
 const Qx=fmt((Q[0][0]+Q[0][1])/2n),Qy=fmt((Q[1][0]+Q[1][1])/2n),
       ex=fmt((E[0][0]+E[0][1])/2n),ey=fmt((E[1][0]+E[1][1])/2n);
 let ell=0;
 for(let j=0;j<12;j++){
   let x=Qx+ell*ex-a,
    G=Qy+ell*ey-(b+s*x+c*x*x/2+h*x**3/6+V*x**4/24),
    D=ey-(s+c*x+h*x*x/2+V*x**3/6)*ex;
   if(!isFinite(D)||Math.abs(D)<1e-12)break;
   ell-=G/D;if(Math.abs(G)<5e-15)break;
 }
 if(!isFinite(ell)||ell<=0)throw Error('no useful positive polynomial proposal');
 const G=r=>sg(sub(add(Q[1],mul(r,E[1])),yval(g,add(Q[0],mul(r,E[0])))),i),
       der=r=>sg(sub(E[1],mul(slopeF(g,add(Q[0],mul(r,E[0]))),E[0])),i);
 let w=3e-14,box;
 const rawmax=Math.max(fmt(Q[0][1]-Q[0][0]),fmt(Q[1][1]-Q[1][0]),fmt(E[0][1]-E[0][0]),fmt(E[1][1]-E[1][0]));
 w=Math.max(w,rawmax*2);
 for(let k=0;k<20;k++,w*=2){
   if(w>=ell)break;
   const L=I((ell-w).toFixed(18)),R=I((ell+w).toFixed(18));
   if(G(L)[1]<0n&&G(R)[0]>0n){box=range(L,R);break;}
 }
 if(!box)throw Error('polynomial directed arm signs unresolved');
 let d0=pos(der(box),'strict polynomial inward root derivative');
 for(let k=0;k<8;k++){
   const m=(box[0]+box[1])/2n, M=[m,m],tr=sub(M,div(G(M),d0));
   const n=join(box,tr,'directed polynomial arm inclusion');
   if(n[1]-n[0]>=box[1]-box[0]-2n)break;
   box=n;d0=pos(der(box),'contracted polynomial root derivative');
 }
 const P=plus(Q,sc(E,box)),s0=slopeF(g,P[0]),c0=curv(g,P[0]);
 return {ell:box,P,s:s0,c:c0};
}
const owners=Array.from({length:4},()=>({cache:new Map(),cells:[]}));
const ownerPoint=A=>A.out.at(-1),slopeN=N=>neg(dv(N[0],N[1]));
function ownerAt(i,v){const M=owners[i].cache,k=v.toString();if(!M.has(k))M.set(k,tracePath([v,v],i));return M.get(k);}
for(const i of active) {
 const W=owners[i],Hi=HB[i],A=ownerPoint(ownerAt(i,ta[0])),B=ownerPoint(ownerAt(i,Hi[1])),d=slopeN(B.N);
 W.A=A;W.B=B;W.Hi=Hi;W.chartSlope=hullv(slopeN(A.N),d);
 W.tail=[B.P[0],B.P[1],d,chart[i][3],chart[i][4],z];pos(sg(W.tail[3],i),'correct horizon continuation curvature');
 const stack=[[ta[0],Hi[1],0]];
 while(stack.length){
  const [a,b,depth]=stack.pop(),m=(a+b)/2n;
  if(depth<4){stack.push([m,b,depth+1],[a,m,depth+1]);continue;}
  try{
   const r=tracePath([a,b],i,ownerAt(i,m));
   pos(sub(r.XP,I('.04')),'owner sensitivity floor');
   W.cells.push({a,b,XP:r.XP,S:slopeN(ownerPoint(r).N)});
  }catch(e){
   if(depth===12)throw Error('owner '+i+' cover incomplete '+e.message);
   stack.push([m,b,depth+1],[a,m,depth+1]);
  }
 }
 W.cells.sort((a,b)=>a.a<b.a?-1:1);
 W.nodes=[W.cells[0].a,...W.cells.map(x=>x.b)];
 W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);
}
const ownCells=active.map(i=>owners[i].cells.length);
function realHorizon(i,Q,E){
 const W=owners[i], jv=J(E), res=P=>sg(dot(minus(P,Q),jv),i),gl=res(W.A.P),gr=res(W.B.P);
 pos(neg(sg(dot([one,W.chartSlope],jv),i)),'owner graph root uniformly strictly decreasing');
 pos(gl,'actual owner branch starts after retained left');
 let owner=null,tail=null;
 if(gr[0]<=0n){
  let l=0,r=W.nodes.length-1;
  while(r-l>1){
    const m=(l+r)>>1,val=res(W.nodePs[m]);
    if(val[0]>0n)l=m;else if(val[1]<0n)r=m;else break;
  }
  let I0=[W.nodes[l],W.nodes[r]];
  for(let k=0;k<20;k++){
   const m=(I0[0]+I0[1])/2n, gap=res(ownerPoint(ownerAt(i,m)).P);
   let D=null;
   for(const v of W.cells)if(v.a<=I0[1]&&v.b>=I0[0]){
    const deriv=mul(v.XP,sg(dot([one,v.S],jv),i));
    D=D?hullv(D,deriv):deriv;
   }
   if(!D)throw Error('owner derivative cover did not intersect');
   const trial=add([m,m],div(gap,pos(neg(D),'negative owner derivative coefficient')));
   const next=[max(I0[0],trial[0]),min(I0[1],trial[1])];
   if(next[0]>next[1]){I0=null;break;}
   const shrink=(I0[1]-I0[0])-(next[1]-next[0]);
   I0=next;if(shrink<=max(2n,(I0[1]-I0[0])/200n))break;
  }
  if(I0){
   const mid=(I0[0]+I0[1])/2n,A=tracePath(I0,i,ownerAt(i,mid)),P=ownerPoint(A);
   const s=slopeN(P.N),c=sg(div(mul(add(one,sq(s)),A.SG),A.XP),i),ell=dot(minus(P.P,Q),E);
   owner={ell,P:P.P,s,c,side:'inside'};
  }
 }
 if(gr[1]>=0n){
   tail=polyHit(W.tail,Q,E,i);tail.side='exterior';
   const A=hullv(W.B.P[0],tail.P[0]);
   pos(sg(sub(E[1],mul(slopeF(W.tail,A),E[0])),i),'directed outside root beyond C1 endpoint');
 }
 if(!tail&&!owner)throw Error('no possible active horizon branch');
 if(!tail)return owner;if(!owner)return tail;
 return {ell:hullv(owner.ell,tail.ell),P:owner.P.map((x,j)=>hullv(x,tail.P[j])),s:hullv(owner.s,tail.s),c:hullv(owner.c,tail.c),side:'both'};
}
let coversXP=100n*S,coversSG=100n*S,counts={inside:0,exterior:0,both:0};
function verifyCell(T){
 let xGate=100n*S,gGate=100n*S,cc={inside:0,exterior:0,both:0};
 const mid=(T[0]+T[1])/2n;
 for(let j=1;j<=4;j++){
  const a=tracePath(T,j,tracePath([mid,mid],j));
  xGate=min(xGate,a.XP[0]);gGate=min(gGate,a.SG[0]);
  for(const x of a.out)if(x.side)cc[x.side]++;
 }
 if(xGate<=q('.008')||gGate<=q('.001'))throw Error('target terminal sensitivity floor');
 for(const k in cc)counts[k]+=cc[k];
 coversXP=min(coversXP,xGate);coversSG=min(coversSG,gGate);
}
const firstEnds=Array.from({length:5},()=>[]),lastEnds=Array.from({length:5},()=>[]);
for(let j=1;j<=4;j++)for(const [t,R] of [[ta,firstEnds],[tb,lastEnds]])for(const node of path(t,j))R[node.i].push(node);
function extrem(L,dir){
 const X=L.slice().sort((a,b)=>a.P[0][0]<b.P[0][0]?-dir:a.P[0][0]>b.P[0][0]?dir:0),p=X[0];
 for(const q of X.slice(1))if((dir===1?sub(q.P[0],p.P[0]):sub(p.P[0],q.P[0]))[0]<=0n)throw Error('endpoint extremum unresolved');
 return p;
}
let bm=100n*S,bx=100n*S,bs=100n*S;
function separate(A,B,tag){
 const p=A.b,q=B.a,
   sd=sg(sub(neg(dv(q.N[0],q.N[1])),neg(dv(p.N[0],p.N[1]))),p.i);
 bx=min(bx,pos(sub(q.P[0],p.P[0]),'actual strict graph zone order '+tag)[0]);
 bs=min(bs,pos(sd,'actual strict signed slope order '+tag)[0]);
 bm=min(bm,pos(div(dot(p.N,minus(q.P,p.P)),abs(p.N[1])),'then right chart supports '+tag)[0]);
 bm=min(bm,pos(div(dot(q.N,minus(p.P,q.P)),abs(q.N[1])),'then left chart supports '+tag)[0]);
}
const groups=Array.from({length:5},()=>[]);
for(let i=0;i<5;i++){
 const O={i,P:origin[i].p,N:origin[i].N};
 groups[i].push({a:O,b:O,tag:'origin'});
 if(i>0&&!isShared(i))groups[i].push({a:firstEnds[i].find(x=>x.j===i),b:lastEnds[i].find(x=>x.j===i),tag:'own terminal'});
 if(i<4&&!isShared(i)){
  groups[i].push({a:extrem(firstEnds[i].filter(x=>x.j>i),1),b:extrem(lastEnds[i].filter(x=>x.j>i),-1),tag:'relay'});
 }
 if(isShared(i))groups[i].push({a:extrem(firstEnds[i],1),b:extrem(lastEnds[i],-1),tag:'shared owner and continuation'});
 const A=groups[i];
 for(let p=0;p<A.length;p++)for(let q=p+1;q<A.length;q++)separate(A[p],A[q],i+':'+A[p].tag+':'+A[q].tag);
}
quiet(JSON.stringify({support:fmt(bm),xsep:fmt(bx),slope:fmt(bs),endpoints:groups.map(A=>A.map(({a,b,tag})=>[tag,a.P.map(x=>fmt(x[0])),b.P.map(x=>fmt(x[1]))]))}));

const cen=[[[["97695731615304013899299751215951485","97695731615304013901344287943903531"],["22988895125707070577141299036061282","22988895125707070577535134616844875"]],[["168421616280314939498377092932985767","168421616280314939498652358175397972"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-96864237785372949023954916196546244","-96864237785372948980786164692188609"],["-397227306839100891940656962954158368","-397227306839100891893415539843042535"]],[["102092032525688595082319946957097118","102092032525688595131737432688200066"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-503465234875870997701237757908473290","-503465234875870991181960575939135300"],["152209972492568819792718558082133042","152209972492568827872385887834915690"]],[["383770803381275696882273715447484898","383770803381275701021446549288860150"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-1667710704223727181168021759544671134","-1667710704223654658797099282591742420"],["-84800175306579502545560616102089551","-84800175306564669774744509009408706"]],[["31867994248768043222583171055837467","31867994248773192524678163190379464"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-2447647059850056398803189619654353875","-2447647059818774018510355771398999977"],["22816322951138288657108884538845048","22816322955467310357388344907054814"]],[["55344801307238589104232055634069476","55344801308318715248707752519846622"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]]].map(([P,N],i)=>({i,P:P.map(x=>x.map(k=>BigInt(k)*10n**18n)),N:N.map(x=>x.map(k=>BigInt(k)*10n**18n))}));
for(let i=0;i<5;i++) for(const A of groups[i].slice(1))separate({a:cen[i],b:cen[i]},A,'real full cubic with redesigned bridge '+i+' '+A.tag);
quiet(JSON.stringify({jointSupport:fmt(bm),jointSlope:fmt(bs),jointx:fmt(bx)}));

for(let i=1;i<=3;i++){
 if(isShared(i)){const W=owners[i],v=groups[i].at(-1).b.P[0];pos(sg(curv(W.tail,hullv(W.B.P[0],v)),i),'whole shared continuation curvature');}
 else {const r=groups[i].at(-1);pos(sg(curv(chart[i],hullv(r.a.P[0],r.b.P[0])),i),'whole separate relay curvature');}
}

for(const [m,b,tag] of [[bm,'.0000044579','inter-zone support'],[bx,'.01907684','inter-zone x'],[bs,'.00055711','inter-zone slope']]){
 if(m<=q(b))throw Error('R156 conservative '+tag+' floor');
}

const X=I('.172'), F=add(I('.04'),add(neg(mul(I('.18'),X)),sub(div(mul(I('.123888'),sq(X)),two),div(mul(I('.11'),mul(sq(X),X)),I(6)))));
const P=firstEnds[0].find(p=>p.j===1);
if(!P)throw Error('actual R156 first-bank .175 X1 contact missing');
pos(P.N[1],'new guard upward');pos(sub(P.P[0],X),'strictly inside forced first-bank cubic arc');
const margin=div(dot(P.N,minus([X,F],P.P)),P.N[1]);
pos(sub(neg(margin),I('.00003461')),'actual R156 first-bank tangent cuts newly forced cubic point');
console.log(JSON.stringify({P:P.P.map(x=>x.map(fmt)),s:neg(dv(P.N[0],P.N[1])).map(fmt),forced:[X,F].map(x=>x.map(fmt)),margin:margin.map(fmt)}));

})(()=>{});
