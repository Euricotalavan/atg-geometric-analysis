// R175 actual initial source release and true regenerated F1/F2/F3; no preserved unused old charts.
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
 for(let k=1;k<=28;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(57*58))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(58*59))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=35;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(73));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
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
const r=I('0.24101414'),m=I('0.30118637'),P0=[z,r],eta=add(one,sq(m)),g=div(I('0.32064740'),eta);
const E0=[neg(div(mul(two,m),eta)),neg(div(sub(one,sq(m)),eta))];
const old=[null];
let mg=100n*S;
function check(x,tag){pos(x,tag);mg=min(mg,x[0]);return x;}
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
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0","0","0","0","0","0"],["0","0","0","-.17",".018","0","0"],["0","0","0",".49","-.325","0"],["0","0","0","-.03","0","0"]];
const chart=spec.map(r=>r.map(I)),six=I(6);

const fc=["0.24101414","-0.30118637","0.32064740","-0.53144000","1.17447238","-2.08690347","1.83139070","-2.38990373"].map(I),hz=[["0.37","0.02084775"],["0.62","0.16417705"],["0.85","0.18589593"],["1.00","0.00923905"]].map(([a,b])=>[I(a),I(b)]), fac=[1,1,2,6,24,120,720,5040].map(I);
const oldFn=(x,j)=>{let y=0;const k=["0.24101414","-0.30118637","0.32064740","-0.53144000","1.17447238","-2.08690347","1.83139070","-2.38990373"].map(Number),h=[["0.37","0.02084775"],["0.62","0.16417705"],["0.85","0.18589593"],["1.00","0.00923905"]].map(v=>v.map(Number)),a=[1,1,2,6,24,120,720,5040];for(let i=k.length-1;i>=j;i--)y=y*x+k[i]/a[i-j]; for(const [v,w] of h)if(x>v)y+=w*(x-v)**(4-j)/a[4-j];return y;};
function oldFirst(X,j){
 let y=z;for(let i=fc.length-1;i>=j;i--)y=add(mul(y,X),div(fc[i],fac[i-j]));
 for(const [a,c] of hz) {
  const u=sub(X,a);if(u[1]<=0n)break;
  const h=[max(0n,u[0]),u[1]],p=j===0?sq(sq(h)):j===1?mul(sq(h),h):j===2?sq(h):h;
  y=add(y,div(mul(c,p),fac[4-j]));
 }
 return y;
}


const xCut=I('1.047'),xEnd=I('1.41');
const Qsrc=[oldFirst(xCut,0),oldFirst(xCut,1),oldFirst(xCut,2),I('-.0805'),I('.055'),I('-.02')];
const Fsrc=[oldFn(1.047,0),oldFn(1.047,1),oldFn(1.047,2),-.0805,.055,-.02];
function fn(x,j){
 if(x<=1.047)return oldFn(x,j);
 const a=[1,1,2,6,24,120],h=x-1.047;let v=0;
 for(let k=Fsrc.length-1;k>=j;k--)v=v*h+Fsrc[k]/a[k-j];return v;
}
function pFirst(X,j){
 const c=xCut[0];if(X[1]<=c)return oldFirst(X,j);
 const U=sub([max(c,X[0]),X[1]],xCut);let v=z;
 for(let k=Qsrc.length-1;k>=j;k--)v=add(mul(v,U),div(Qsrc[k],fac[k-j]));
 if(X[0]>=c)return v;
 const u=oldFirst([X[0],c],j);return [min(u[0],v[0]),max(u[1],v[1])];
}
const xx=(a,X)=>sub(X,a[0]);
const rate=I('1.12'),eprofile=X=>div(I('.24'),add(ch(mul(rate,X)),sh(mul(rate,X))));

function yval(a,X){
 if(a===chart[0])return pFirst(X,0);
 const U=xx(a,X),S0=sq(U),p4=sq(S0);
 return add(add(add(add(add(a[1],mul(a[2],U)),div(mul(a[3],S0),two)),div(mul(mul(a[4],S0),U),six)),
   div(mul(a[5]??z,p4),I(24))),div(mul(a[6]??z,mul(p4,U)),I(120)));
}
const slopeF=(a,X)=>{if(a===chart[0])return pFirst(X,1);const U=xx(a,X),S0=sq(U);
 return add(add(add(add(a[2],mul(a[3],U)),div(mul(a[4],S0),two)),div(mul(mul(a[5]??z,S0),U),six)),div(mul(a[6]??z,sq(S0)),I(24)));};
const curv=(a,X)=>{if(a===chart[0])return pFirst(X,2);const U=xx(a,X),S0=sq(U);return add(add(add(a[3],mul(a[4],U)),div(mul(a[5]??z,S0),two)),div(mul(a[6]??z,mul(S0,U)),six));};
const third=(a,X)=>a===chart[0]?pFirst(X,3):add(add(a[4],mul(a[5]??z,xx(a,X))),div(mul(a[6]??z,sq(xx(a,X))),two));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=z,tb=I('1.35'),firstX=range(z,I('1.27'));
const HB=[tb,I('1.35'),I('1.35'),I('1.35')],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);

const capL=[z,I('.33'),I('.15'),I('.17')];
const thalf=sh(HMax);
pos(yval(chart[0],xEnd),'positive physical first graph endpoint');

const a0=chart[0];
let fmin=100n*S;for(let l=0n;l<xEnd[0];l+=S/1000n){const r=min(l+S/1000n,xEnd[0]);fmin=min(fmin,pos(curv(a0,[l,r]),'exact spatial first curvature grid')[0]);}console.log(JSON.stringify({sourceCurvatureStrict:fmt(fmin),sourceCells:1410}));
pos(neg(slopeF(a0,xEnd)),'strict whole physical first graph decreasing and inward normal correct');
const rangeSlope=range(slopeF(a0,z),slopeF(a0,HMax));

for(let j=1;j<=4;j++){
 const aMax=div(thalf,kj[j]);
 pos(add(one,mul(rangeSlope,[0n,aMax[1]])),'strict scaled first contact residual derivative');
 pos(sub(one,div(mul(r,ch(HMax)),kj[j])),'first owner axial residual signed at x=0 for all t>0');
}
const cache=new Map();

function first(t,j){
 if(t===0n)return z;
 const key=j+':'+t;if(cache.has(key))return cache.get(key);
 const T=[t,t],kinv=div(sh(T),kj[j]),R=X=>sub(add(X,mul(yval(chart[0],X),kinv)),T);

 let a=0n,b=t;pos(neg(R(z)),'left spline root sign');pos(R(T),'right spline root sign');
 const tt=fmt(t),kk=Math.sinh(tt)/Math.tanh(j),f=x=>fn(x,0),f1=x=>fn(x,1);
 let x=tt-kk*f(tt);
 for(let ii=0;ii<6;ii++)x-=(x+kk*f(x)-tt)/(1+kk*f1(x));
 const LL=q((x-2e-14).toFixed(18)),UU=q((x+2e-14).toFixed(18));
 if(LL>0n&&UU<t&&R([LL,LL])[1]<0n&&R([UU,UU])[0]>0n){const v=[LL,UU];cache.set(key,v);return v;}

 for(let i=0;i<75;i++){const m=(a+b)/2n,u=R([m,m]);if(u[1]<0n)a=m;else if(u[0]>0n)b=m;else break;}
 const out=[a,b];cache.set(key,out);return out;
}
function anchoredGL(W,Q,E,i,T,V,om,res){
 const Je=J(E),R=res(W.A.P);
 if(R[0]>0n)return R;
 if(T[0]!==0n)throw Error('actual owner branch starts after retained left'+': '+R.map(fmt));
 if(R[1]<0n)throw Error('zero-phase anchor missed');
 // The independently certified actual axial chain gives R(0)=0 exactly,
 // for this same owner anchor and this same prefix, not an overlap inference.
 const rate=sg(neg(add(dot(V,Je),mul(om,dot(minus(W.A.P,Q),E)))),i);
 pos(rate,'strict lifted left anchor distance along true zero-connected ray');
 return [0n,R[1]];
}

function join(a,b,tag){
 const out=[max(a[0],b[0]),min(a[1],b[1])];
 if(out[0]>out[1])throw Error('inconsistent midpoint enclosure '+tag);
 return out;
}
function jetAt(QP,QPP,V,E,ell,om,omp,s,k,b,xp){
 const je=J(E),basis=[one,s],ellp=dot(minus(V,QP),E),
  kappav=mul(k,sq(xp)),c0=mul(add(mul(two,ellp),z),om),
  xpp=dv(sub(add(add(dot(QPP,je),c0),mul(ell,omp)),mul(kappav,je[1])),dot(basis,je)),
  VP=[xpp,add(mul(s,xpp),kappav)],eta=add(one,sq(s));
 const a=div(mul(k,xp),eta),
  ap=add(div(mul(k,xpp),eta),div(mul(sq(xp),sub(mul(b,eta),mul(mul(two,s),sq(k)))),sq(eta)));
 return {VP,a,ap,xpp,ellp};
}
function tracePath(T,j,center=null,stopAtThird=false,patch=null){
 const t0=T[0],t1=T[1],a=chart[0],Delta=center?sub(T,center.t):z,
  X=patch?patch.X:range(first(t0,j),first(t1,j)),Y=patch?patch.Y:yval(a,X),s=patch?patch.s:slopeF(a,X),curv0=patch?patch.k:curv(a,X);
 const h=mul(ch(I(j)),ch(T)),B=acosh(h),shB=sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=[neg(div(mul(ch(I(j)),sh(T)),shB)),div(sh(I(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=div(mul(h,sh(I(j))),sq(shB));
 let ell=good(div(Y,E[1]),'true first arm'),xp=good(dv(add(dot([one,z],J(E)),mul(ell,om)),dot(basis,J(E))),'increasing first contact x');
 let D=sub(B,ell),V=sc(basis,xp);
 let CS=mul(sh(I(j)),div(sub(mul(B,h),shB),sq(shB)));
 const hp=neg(E[0]);
 let omp=neg(div(mul(mul(sh(I(j)),hp),add(one,sq(h))),mul(shB,sq(shB)))),
   CSP=div(mul(mul(sh(I(j)),hp),sub(mul(mul(two,shB),h),mul(B,add(one,sq(h))))),mul(shB,sq(shB))),
   JV=jetAt([one,z],[z,z],V,E,ell,om,omp,s,curv0,patch?z:third(a,X),xp),VP=JV.VP;
 const out=[],trace=[];
 function jvec(A,Ac,Ap,label){
  if(!center)return A;
  return A.map((v,k)=>join(v,add(Ac[k],mul(Delta,Ap[k])),label+'['+k+']'));
 }
 function after(i){
   if(center){
     const c=center.trace[i];
     E=jvec(E,c.E,sc(J(E),om),'unit reflected direction');
     om=join(om,add(c.om,mul(Delta,omp)),'centered angular velocity');
     V=jvec(V,c.V,VP,'centered physical relay velocity');
     D=join(D,add(c.D,mul(Delta,neg(dot(V,E)))),'physical remaining budget');
     CS=join(CS,add(c.CS,mul(Delta,CSP)),'centered invariant C');
   }
   trace.push({P,E,D,V,VP,om,omp,CS,CSP});
 }
 const push=(i,P,N,K)=>{
  good(sg(P[1],i),'correct moved height');good(N[0],'rightward moved normal');
  good(sg(N[1],i),'normal correct side');good(sg(K,i),'correct moving graph curvature');
  out.push({i,j,P,N});
 };
 good(dot(N,E),'positive first incidence');push(0,P,N,curv0);
 const aFirst=JV.a;
 CS=sub(mul(mul(two,D),aFirst),CS);
 om=sub(mul(two,aFirst),om);omp=sub(mul(two,JV.ap),omp);E=rRef(E,N);
 CSP=sub(mul(two,sub(mul(D,JV.ap),mul(dot(V,E),aFirst))),CSP);
 if(center)P=jvec(P,center.trace[0].P,V,'first positive hit');
 after(0);
 for(let i=1;i<j;i++){
  
  if(stopAtThird&&i===3)return {out,trace,t:T};
  const Q=P,V0=V,VP0=VP,g=chart[i];
  const B=isShared(i)?realHorizon(i,Q,E,T,V0,om,center?center.trace[i-1]:null,Delta):polyHit(g,Q,E,i);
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
  N=[sg(neg(s),i),sg(one,i)];good(dot(N,E),'true relay inward');push(i,P,N,c);if(isShared(i)){out.at(-1).side=B.side;out.at(-1).phase=B.phase;out.at(-1).prefixTags=B.prefixTags;out.at(-1).birthTree=B.birthTree;}
  JV=jetAt(V0,VP0,V,E,ell,om,omp,s,c,B.b,xp);VP=JV.VP;
 const aRefl=JV.a;
 om=sub(mul(two,aRefl),om);omp=sub(mul(two,JV.ap),omp);E=rRef(E,N);D=sub(D,ell);
 CS=sub(mul(mul(two,D),aRefl),CS);
 CSP=sub(mul(two,sub(mul(D,JV.ap),mul(dot(V,E),aRefl))),CSP);
  after(i);
 }
 const v=minus(P,Fs[j]),je=J(E),M=dot(V,je);
 N=plus(v,sc(E,D));
 let L=add(D,dot(v,E)),Fnum=sub(sq(D),dot(v,v));
 if(center){
  L=join(L,add(center.terminal.L,mul(Delta,mul(om,dot(v,je)))),'centered true inward scalar');
  Fnum=join(Fnum,add(center.terminal.Fnum,mul(Delta,neg(mul(two,dot(V,N))))),'centered budget-minus-fixed-focus norm square');
 }
 good(L,'strict final inward');
 const R=good(div(Fnum,mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 let p=plus(P,sc(E,R));
 const C=join(CS,add(M,mul(D,om)),'terminal curvature combination invariant');
 const rem=sub(D,R),Dp=neg(dot(V,E)),Lp=mul(om,dot(v,je)),
  Cp=join(CSP,add(sub(dot(VP,je),mul(mul(two,om),dot(V,E))),mul(D,omp)),'derivative of curvature invariant');
 if(center)N=jvec(N,center.out.at(-1).N,sc(je,C),'terminal normal derivative C JE');
 const Rp=neg(div(add(dot(N,V),mul(mul(R,om),dot(v,je))),L)),
   Wp=sub(sub(Cp,mul(sub(Dp,Rp),om)),mul(rem,omp));
 let W=join(sub(C,mul(rem,om)),add(M,mul(R,om)),'same terminal forward combination');
 if(center)W=join(W,add(center.terminal.W,mul(Delta,Wp)),'directly centered terminal W');
 xp=good(div(neg(mul(N[1],W)),L),'increasing terminal contact x');
 if(center)p=jvec(p,center.out.at(-1).P,sc(J(N),div(W,L)),'terminal physical contact derivative (W/L) JN');
 const gamma=div(mul(L,C),dot(N,N)),K=neg(dv(mul(sq(L),C),mul(mul(N[1],sq(N[1])),W))),
  // Differentiate k = -L² C/(N_y³ W) without dividing by C.
  kDen=mul(mul(N[1],sq(N[1])),W),
  kN=neg(add(mul(mul(mul(two,L),Lp),C),mul(sq(L),Cp))),
  kDp=add(mul(mul(mul(three,sq(N[1])),mul(C,je[1])),W),mul(mul(N[1],sq(N[1])),Wp)),
  KB=div(sub(dv(kN,kDen),mul(K,dv(kDp,kDen))),xp);
 push(j,p,N,K);
 return {out,trace,t:T,XP:xp,SG:sg(gamma,j),terminal:{C,Cp,W,Wp,L,D,R,Fnum,om,E,K,KB,
 XPP:neg(div(sub(mul(add(mul(mul(C,je[1]),W),mul(N[1],Wp)),L),mul(mul(N[1],W),Lp)),sq(L)))}};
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
 let [a,b,s,c,h,V,Q5]=g.map(x=>fmt((x[0]+x[1])/2n));V=V??0;Q5=Q5??0;
 const Qx=fmt((Q[0][0]+Q[0][1])/2n),Qy=fmt((Q[1][0]+Q[1][1])/2n),
       ex=fmt((E[0][0]+E[0][1])/2n),ey=fmt((E[1][0]+E[1][1])/2n);
 let ell=0;
 for(let j=0;j<12;j++){
   let x=Qx+ell*ex-a,
    G=Qy+ell*ey-(b+s*x+c*x*x/2+h*x**3/6+V*x**4/24+Q5*x**5/120),
    D=ey-(s+c*x+h*x*x/2+V*x**3/6+Q5*x**4/24)*ex;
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
 return {ell:box,P,s:s0,c:c0,b:third(g,P[0])};
}
const owners=Array.from({length:4},()=>({cache:new Map(),cells:[]}));
const ownerPoint=A=>A.out.at(-1),slopeN=N=>neg(dv(N[0],N[1]));
function ownerAt(i,v){const M=owners[i].cache,k=v.toString();if(!M.has(k))M.set(k,tracePath([v,v],i));return M.get(k);}
for(const i of active) {
 const W=owners[i],Hi=HB[i],A=ownerPoint(ownerAt(i,ta[0])),B=ownerPoint(ownerAt(i,Hi[1])),d=slopeN(B.N);
 W.A=A;W.B=B;W.Hi=Hi;W.chartSlope=hullv(slopeN(A.N),d);
 const end=ownerAt(i,HB[i][1]), curvature=sg(div(mul(add(one,sq(d)),end.SG),end.XP),i);
 W.tail=[B.P[0],B.P[1],d,curvature,chart[i][4],chart[i][5]??z,chart[i][6]??z];pos(sg(W.tail[3],i),'correct C2-matched horizon continuation curvature');

 
 const archive=typeof restoreOwner==='function'?await restoreOwner('owner-'+i):null;
 const restoreThrough=i===3?I('.69')[0]:i===2?I('.805')[0]:I('1.118')[0];
 if(i===1){
   const anchor=first(restoreThrough,1),r=pos(sub(xCut,anchor),'old F1 1.118 actual last first station retained strictly before physical release');
   if(typeof recordOwner==='function')await recordOwner('F1-1118-physical-first-anchor',{visits:0,anchor,strictRoom:r,oldSpatialCut:xCut});
   console.log(JSON.stringify({retainedF1Phase:'1.118',lastFirstStation:anchor.map(fmt),strictPhysicalCutRoom:r.map(fmt)}));
 }
 if(i===2){
   const pinF2=tracePath(I('.805'),2),r=pinF2.out[1];
   if(r.side!=='inside')throw Error('last required archived own F2 .805 is not on same K1 arc');
   const spare=pos(sub(I('1.118'),r.phase),'old F2 complete prefix K1 ancestry retained below 1.118');
   console.log(JSON.stringify({retainedF2Phase:'.805',ownK1Birth:r.phase.map(fmt),strictDonorSpare:spare.map(fmt)}));
   if(typeof recordOwner==='function')await recordOwner('F2-805-last-inherited-K1-birth',{visits:0,phase:r.phase,spare});
 }
 if(i===3){
   const pinF3=tracePath(I('.69'),3),r=pinF3.out[2];
   if(r.side!=='inside')throw Error('last required archived own t=.69 is not on same K2 arc');
   const spare=pos(sub(I('.805'),r.phase),'old F3 complete prefix K2 ancestry retained below .805');
   console.log(JSON.stringify({retainedF3Phase:'.69',ownK2Birth:r.phase.map(fmt),strictDonorSpare:spare.map(fmt)}));
   if(typeof recordOwner==='function')await recordOwner('F3-69-last-inherited-K2-birth',{visits:0,phase:r.phase,spare});
 }
 const restored=archive?archive.filter(a=>a.a<restoreThrough).map(a=>({...a,b:min(a.b,restoreThrough)})):null;
 if(restored) W.cells=restored;
 const stack=restored?(restoreThrough<Hi[1]?[[restoreThrough,Hi[1],0]]:[]):[[ta[0],Hi[1],0]];
 let nVisits=0;while(stack.length){
  const [a,b,depth]=stack.pop(),m=(a+b)/2n;nVisits++;
  if(nVisits%32===0)console.log(JSON.stringify({owner:i,ownerProgress:nVisits,accepted:W.cells.length,a:fmt(a),b:fmt(b),depth}));
  if(depth<4){stack.push([m,b,depth+1],[a,m,depth+1]);continue;}
  try{
   const r=tracePath([a,b],i,ownerAt(i,m));
   pos(sub(r.XP,I('.04')),'owner sensitivity floor');pos(r.SG,'independent true owner gamma floor');
   W.cells.push({a,b,XP:r.XP,S:slopeN(ownerPoint(r).N),SG:r.SG,KB:r.terminal.KB,XPP:r.terminal.XPP});
  }catch(e){
   if(depth===17)throw Error('owner '+i+' cover incomplete '+[fmt(a),fmt(b),e.message].join(' '));
   stack.push([m,b,depth+1],[a,m,depth+1]);
  }
 }
 console.log(JSON.stringify({ownerCover:i,cells:W.cells.length}));
 W.cells.sort((a,b)=>a.a<b.a?-1:1);
 if(W.cells[0].a!==ta[0]||W.cells.at(-1).b!==Hi[1]||W.cells.some((c,k)=>k>0&&c.a!==W.cells[k-1].b))throw Error('noncontiguous earlier physical chart');
 if(typeof recordOwner==='function')await recordOwner('r173-physical-owner-'+i,{visits:nVisits,cells:W.cells,horizon:Hi[1],oldPrefixThrough:restoreThrough});
 W.nodes=[W.cells[0].a,...W.cells.map(x=>x.b)];
 W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);
}
const ownCells=active.map(i=>owners[i].cells.length);

function realHorizon(i,Q,E,T,V,om,Center=null,Delta=z){
 const W=owners[i], jv=J(E), res=P=>{
  let a=sg(dot(minus(P,Q),jv),i);
  if(Center){
   const sec=sg(neg(add(dot(V,jv),mul(om,dot(minus(P,Q),E)))),i),
    r0=sg(dot(minus(P,Center.P),J(Center.E)),i);
   a=join(a,add(r0,mul(Delta,sec)),'centered physical incidence at fixed owner station');
  }
  return a;
 }, gr=res(W.B.P);
 pos(neg(E[0]),'true preceding ray leftgoing so signed incidence score concave in x');
 // All three banks may have a certified true exterior continuation.
 let owner=null,tail=null;
 if(gr[0]<=0n){

  let l=0,r=W.nodes.length-1;
  const R0=res(W.A.P);
  if(T[0]===0n)anchoredGL(W,Q,E,i,T,V,om,res);
  else if(R0[0]<=0n){
   l=-1;
   for(let k=r-1;k>0;k--)if(res(W.nodePs[k])[0]>0n){l=k;break;}
   if(l<0)throw Error('no strict positive station before genuine inward owner crossing');
  }
  while(r-l>1){
    const m=(l+r)>>1,val=res(W.nodePs[m]);
    if(val[0]>0n)l=m;else if(val[1]<0n)r=m;else break;
  }
  let I0=[W.nodes[l],W.nodes[r]];
  for(let k=0;k<8;k++){
   const m=(I0[0]+I0[1])/2n, gap=res(ownerPoint(ownerAt(i,m)).P);
   let D=null;
   for(const v of W.cells)if(v.a<=I0[1]&&v.b>=I0[0]){
    const deriv=mul(v.XP,sg(dot([one,v.S],jv),i));
    D=D?hullv(D,deriv):deriv;
   }
   if(!D)throw Error('owner derivative cover did not intersect');
   if(D[1]>=0n)break; // retain directed bracket, no derivative sign shortcut
   const trial=add([m,m],div(gap,pos(neg(D),'negative local owner derivative coefficient')));
   const next=[max(I0[0],trial[0]),min(I0[1],trial[1])];
   if(next[0]>next[1]){I0=null;break;}
   const shrink=(I0[1]-I0[0])-(next[1]-next[0]);
   I0=next;if(shrink<=max(2n,(I0[1]-I0[0])/200n))break;
  }
  if(I0){
   const mid=(I0[0]+I0[1])/2n,A=tracePath(I0,i,ownerAt(i,mid)),P=ownerPoint(A);
   const s=slopeN(P.N),c=sg(div(mul(add(one,sq(s)),A.SG),A.XP),i),ell=dot(minus(P.P,Q),E);
   owner={ell,P:P.P,s,c,b:A.terminal.KB,side:'inside',phase:I0,prefixTags:A.out.slice(1,-1).map(r=>r.side),birthTree:A.out.slice(1,-1).map(r=>({i:r.i,phase:r.phase,birthTree:r.birthTree??[]}))};
  }
 }
 if(gr[1]>=0n){
   tail=polyHit(W.tail,Q,E,i);tail.side='exterior';
   pos(sub(add(W.tail[0],capL[i]),tail.P[0]),'real exterior hit within its own certified physical cap');
   const A=hullv(W.B.P[0],tail.P[0]);
   pos(sg(sub(E[1],mul(slopeF(W.tail,A),E[0])),i),'directed outside root beyond C1 endpoint');
 }
 if(!tail&&!owner)throw Error('no possible active horizon branch');
 if(!tail)return owner;if(!owner)return tail;
 return {ell:hullv(owner.ell,tail.ell),P:owner.P.map((x,j)=>hullv(x,tail.P[j])),s:hullv(owner.s,tail.s),c:hullv(owner.c,tail.c),b:hullv(owner.b,tail.b),side:'both'};
}
let coversXP=100n*S,coversSG=100n*S,counts={inside:0,exterior:0,both:0};
function verifyCell(T){
 let xGate=100n*S,gGate=100n*S,cc={inside:0,exterior:0,both:0};
 const mid=(T[0]+T[1])/2n;
 for(let j=4;j<=4;j++){ // Earlier modes already certified on larger genuine owner domains.
  const a=tracePath(T,j,tracePath([mid,mid],j));
  xGate=min(xGate,a.XP[0]);gGate=min(gGate,a.SG[0]);
  for(const x of a.out)if(x.side)cc[x.side]++;
 }
 if(xGate<=q('.008')||gGate<=q('.0001'))throw Error('target terminal sensitivity floor');
 for(const k in cc)counts[k]+=cc[k];
 coversXP=min(coversXP,xGate);coversSG=min(coversSG,gGate);
}

const cut=xEnd,rejoin=I('6.5'), f0=yval(chart[0],cut),s0=slopeF(chart[0],cut), v1=eprofile(rejoin),s1=neg(mul(rate,v1)),
 len=pos(sub(rejoin,cut),'spline-to-exponential connector interval'),
 inc=pos(sub(s1,s0),'spline-to-exponential strict slope increase'),
 moment=sub(sub(v1,f0),mul(s0,len)), m0=I('.00001'),M0=I('20'),
 excess=pos(sub(inc,mul(m0,len)),'tail splice curvature mass'),
 B0=sub(moment,div(mul(m0,sq(len)),two)),band0=sub(M0,m0),
 G0=div(sq(excess),mul(two,band0));
pos(sub(mul(band0,len),excess),'tail splice pulse fits');
pos(sub(B0,G0),'tail splice moment lower');
pos(sub(sub(mul(len,excess),G0),B0),'tail splice moment upper');
pos(curv(chart[0],cut),'literal spline entire prefix strictly convex');
console.log(JSON.stringify({changedSourceToSameExponential:true, firstCut:fmt(cut[0]),rightAt:fmt(rejoin[0]),momentLower:sub(B0,G0).map(fmt),momentUpper:sub(sub(mul(len,excess),G0),B0).map(fmt)}));
let visits=0,leaves=0,depth=0,minDistance=1000n*S,accepted=[],splits={};


if(typeof finiteGate==='function'&&finiteGate()){
 const fixtures=['0','.1','.2','.3','.375','.45','.525','.60'];
 const ledger=[],terminals=[];for(const x of fixtures){const t=I(x),v=tracePath(t,4);pos(v.SG,'actual F4 finite curvature');if(v.out.slice(1,-1).some(a=>a.side!=='inside'))throw Error('not interior finite relay');
 const w=v.out.at(-1);terminals.push(w);ledger.push({t:x,xp:v.XP[0].toString(),gamma:v.SG[0].toString(),phases:v.out.slice(1,-1).map(a=>a.phase.map(x=>x.toString())),P:w.P.map(k=>k.map(x=>x.toString())),N:w.N.map(k=>k.map(x=>x.toString()))});}
 let fguard=100n*S;for(const a of terminals)for(const b of terminals)if(a!==b)fguard=min(fguard,pos(dot(a.N,minus(b.P,a.P)),'finite fourth own reciprocal supporting dot')[0]);
 const samTheta=fguard.toString();console.log(JSON.stringify({strictTerminalPairGuards:terminals.length*(terminals.length-1),minimumExactInteger:samTheta,minimumDisplay:fmt(fguard)}));
 console.log(JSON.stringify({finiteGates:ledger,owners:ownCells}));
 if(typeof recordOwner==='function')await recordOwner('finite-directed-gates',{ledger,owners:ownCells,samTheta});
 return;
}



const count=[0,160,75,125],shapeGates=[];
for(let i=1;i<=3;i++){
 const a=owners[i].tail,cap=capL[i][1];let minY=1000n*S,minSlope=minY,minCurv=minY;
 for(let k=0;k<count[i];k++){
  const h=[BigInt(k)*cap/BigInt(count[i]),BigInt(k+1)*cap/BigInt(count[i])],x=add(a[0],h);
  minY=min(minY,pos(sg(yval(a,x),i),'true uniform exterior signed ordinate')[0]);
  minSlope=min(minSlope,pos(sg(neg(slopeF(a,x)),i),'true uniform exterior signed downslope')[0]);
  minCurv=min(minCurv,pos(sg(curv(a,x),i),'true uniform exterior signed convexity')[0]);
 }
 shapeGates.push({i,physicalTail:a,cap:capL[i],bins:count[i],minY,minSlope,minCurv});
}
function flat(a){return a.flatMap(v=>[v,...flat(v.birthTree??[])]);}
const oldRun=tracePath(I('.60'),4),r2=oldRun.out[2],r3=oldRun.out[3],nest=r3.birthTree.find(v=>v.i===2);
if(r2.side!=='inside'||r3.side!=='inside'||!nest?.phase)throw Error('old rightmost actual fourth relay changed');
const oldK1=flat(oldRun.out.slice(1,-1)).filter(v=>v.i===1);
if(oldK1.length!==4)throw Error('incomplete genuine rightmost K1 genealogy');
const roomK1=oldK1.map(v=>pos(sub(I('1.118'),v.phase),'actual retained necessary K1 route before 1.118'));
const roomNested=pos(sub(I('.805'),nest.phase),'last used old nested K2 ancestor retains strict room');
const roomDirect=pos(sub(I('.805'),r2.phase),'last used old direct K2 ancestor retains strict room');
const roomOlderK3=pos(sub(I('.69'),r3.phase),'last used old K3 donor on unchanged .69 arc');
pos(sub(r3.phase,I('.60')),'old simultaneous F3 uses only this earlier own subarc');
const physical={visits:0,horizons:HB.slice(1),oldK1,roomK1,oldDirect:r2.phase,oldK3:r3.phase,oldNested:nest.phase,roomNested,roomDirect,roomOlderK3,shapeGates};
if(typeof recordOwner==='function')await recordOwner('exact-three-release-shapes-and-used-ancestry',physical);
console.log(JSON.stringify({K1K2K3PhysicalRelease:true,oldK1:oldK1.map(x=>x.phase.map(fmt)),olderK3:r3.phase.map(fmt),olderNested:nest.phase.map(fmt),
 shape:shapeGates.map(x=>[x.i,fmt(x.minY),fmt(x.minSlope),fmt(x.minCurv)])}));
const cutMain=typeof compactBounds==='function'?compactBounds():['.60','1.35'];
const mainA=q(cutMain[0]),mainB=q(cutMain[1]);
if(mainA<ta[0]||mainB>tb[1]||mainA>=mainB)throw Error('incorrect compact phase block');
const stack=[[mainA,mainB,0]];
while(stack.length){
 const [a,b,d]=stack.pop(),m=(a+b)/2n;visits++;global=1000n*S;
 try{
  verifyCell([a,b]);leaves++;depth=Math.max(depth,d);minDistance=min(global,minDistance);accepted.push([a,b,global]);
 }catch(e){
  const k=e.message.split(':')[0];splits[k]=(splits[k]??0)+1;
  if(d===20)throw Error('spline central cover failed '+[fmt(a),fmt(b),e.message].join(' '));
  stack.push([m,b,d+1],[a,m,d+1]);
 }
 if(visits%24===0){
  console.log(JSON.stringify({centralVisits:visits,leaves,front:fmt(a),depth,mind:fmt(minDistance),splits}));
  if(typeof recordOwner==='function')await recordOwner('latest-main-progress',{visits,leaves,depth,accepted,stack});
 }
}
if(visits!==2*leaves-1||accepted[0][0]!==mainA||accepted.at(-1)[1]!==mainB||accepted.some((a,i)=>i>0&&a[0]!==accepted[i-1][1]))throw Error('noncontiguous physical main cover');
if(!counts.exterior||!counts.both)throw Error('expected real exterior and a certified C2 mixed cell');
console.log(JSON.stringify({fourFocusSplineVerifiedBlock:cutMain,visits,leaves,depth,owners:ownCells,minOpt:fmt(minDistance),minXP:fmt(coversXP),minGamma:fmt(coversSG),counts,splits}));
if(typeof recordOwner==='function')await recordOwner('closed-main',{mainA,mainB,visits,leaves,depth,owners:ownCells,minDistance,coversXP,coversSG,counts,accepted});
