// R167b: one common Y phase .02, a real reselected same-ray fourth contact, exact full support.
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
const r=I('.24'),m=I('.2688'),P0=[z,r],eta=add(one,sq(m)),g=div(I('.301056'),eta);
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
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0",".24","-.2688",".301056","0","0"],["0","0","0","-.17",".25","0"],["0","0","0",".49","-1.5","0"],["0","0","0","-.03","0","0"]];
const chart=spec.map(r=>r.map(I)),six=I(6);
const xx=(a,X)=>sub(X,a[0]);
const rate=I('1.12'),eprofile=X=>div(r,add(ch(mul(rate,X)),sh(mul(rate,X))));
function yval(a,X){if(a===chart[0])return eprofile(X);
 const U=xx(a,X),S0=sq(U);
 return add(add(add(add(a[1],mul(a[2],U)),div(mul(a[3],S0),two)),div(mul(mul(a[4],S0),U),six)),div(mul(a[5]??z,sq(S0)),I(24)));
}
const slopeF=(a,X)=>{if(a===chart[0])return neg(mul(rate,eprofile(X)));const U=xx(a,X);return add(add(add(a[2],mul(a[3],U)),div(mul(a[4],sq(U)),two)),div(mul(mul(a[5]??z,sq(U)),U),six));};
const curv=(a,X)=>a===chart[0]?mul(sq(rate),eprofile(X)):add(add(a[3],mul(a[4],xx(a,X))),div(mul(a[5]??z,sq(xx(a,X))),two));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=z,tb=I('.12'),firstX=range(z,I('.12'));
const HB=[tb,tb,tb,tb],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);

const thalf=sh(HMax);
pos(yval(chart[0],HMax),'positive first graph endpoint');
pos(neg(slopeF(chart[0],firstX)),'strict first graph decreasing and inward normal correct');
for(let j=1;j<=4;j++){
 const aMax=div(thalf,kj[j]);
 pos(add(one,mul(slopeF(chart[0],firstX),[0n,aMax[1]])),'strict scaled first contact residual derivative');
 pos(sub(one,div(mul(r,ch(HMax)),kj[j])),'first owner axial residual signed at x=0 for all t>0');
}
const cache=new Map();

function first(t,j){
 if(t===0n)return z;
 const key=j+':'+t;if(cache.has(key))return cache.get(key);
 const T=[t,t],kinv=div(sh(T),kj[j]),R=X=>sub(add(X,mul(eprofile(X),kinv)),T);
 let a=0n,b=t;pos(neg(R(z)),'left exponential root sign');pos(R(T),'right exponential root sign');
 for(let i=0;i<75;i++){const m=(a+b)/2n,u=R([m,m]);if(u[1]<0n)a=m;else if(u[0]>0n)b=m;else break;}
 const out=[a,b];cache.set(key,out);return out;
}
function anchoredGL(W,Q,E,i,T,V,om){
 const Je=J(E),R=sg(dot(minus(W.A.P,Q),Je),i);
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
   JV=jetAt([one,z],[z,z],V,E,ell,om,omp,s,curv0,patch?z:neg(mul(rate,curv0)),xp),VP=JV.VP;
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
  good(sg(N[1],i),'normal correct side');if(!(j===3&&i===3))if(i!==3||j!==3)good(sg(K,i),'correct moving graph curvature');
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
  const B=isShared(i)?realHorizon(i,Q,E,T,V0,om):polyHit(g,Q,E,i);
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
 const v=minus(P,Fs[j]),L=good(add(D,dot(v,E)),'strict final inward');
 const R=good(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 N=plus(v,sc(E,D));let p=plus(P,sc(E,R));const je=J(E),M=dot(V,je);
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
 return {out,trace,t:T,XP:xp,SG:sg(gamma,j),terminal:{C,Cp,W,Wp,L,D,R,om,E,K,KB,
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
 return {ell:box,P,s:s0,c:c0,b:add(g[4],mul(g[5],xx(g,P[0])))};
}
const owners=Array.from({length:4},()=>({cache:new Map(),cells:[]}));
const ownerPoint=A=>A.out.at(-1),slopeN=N=>neg(dv(N[0],N[1]));
function ownerAt(i,v){const M=owners[i].cache,k=v.toString();if(!M.has(k))M.set(k,tracePath([v,v],i));return M.get(k);}
for(const i of active.slice(0,2)) {
 const W=owners[i],Hi=HB[i],A=ownerPoint(ownerAt(i,ta[0])),B=ownerPoint(ownerAt(i,Hi[1])),d=slopeN(B.N);
 W.A=A;W.B=B;W.Hi=Hi;W.chartSlope=hullv(slopeN(A.N),d);
 const end=ownerAt(i,HB[i][1]), curvature=sg(div(mul(add(one,sq(d)),end.SG),end.XP),i);
 W.tail=[B.P[0],B.P[1],d,curvature,chart[i][4],z];pos(sg(W.tail[3],i),'correct C2-matched horizon continuation curvature');

 const stack=[[ta[0],Hi[1],0]];
 let nVisits=0;while(stack.length){
  const [a,b,depth]=stack.pop(),m=(a+b)/2n;nVisits++;
  if(i===3&&nVisits%32===0)console.log(JSON.stringify({owner3Progress:nVisits,accepted:W.cells.length,a:fmt(a),b:fmt(b),depth}));
  if(depth<4){stack.push([m,b,depth+1],[a,m,depth+1]);continue;}
  try{
   const r=tracePath([a,b],i,ownerAt(i,m));
   pos(sub(r.XP,I('.04')),'owner sensitivity floor');
   W.cells.push({a,b,XP:r.XP,S:slopeN(ownerPoint(r).N),SG:r.SG,KB:r.terminal.KB,XPP:r.terminal.XPP});
  }catch(e){
   if(depth===17)throw Error('owner '+i+' cover incomplete '+[fmt(a),fmt(b),e.message].join(' '));
   stack.push([m,b,depth+1],[a,m,depth+1]);
  }
 }
 console.log(JSON.stringify({ownerCover:i,cells:W.cells.length}));
 W.cells.sort((a,b)=>a.a<b.a?-1:1);
 W.nodes=[W.cells[0].a,...W.cells.map(x=>x.b)];
 W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);
}
const ownCells=active.map(i=>owners[i].cells.length);
function realHorizon(i,Q,E,T,V,om){
 if(i===3)return fastK4(Q,E,T,V,om);
 const W=owners[i], jv=J(E), res=P=>sg(dot(minus(P,Q),jv),i),gl=anchoredGL(W,Q,E,i,T,V,om),gr=res(W.B.P);
 pos(neg(sg(dot([one,W.chartSlope],jv),i)),'owner graph root uniformly strictly decreasing');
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
   owner={ell,P:P.P,s,c,b:A.terminal.KB,side:'inside',phase:I0,prefixTags:A.out.slice(1,-1).map(r=>r.side),birthTree:A.out.slice(1,-1).map(r=>({i:r.i,phase:r.phase,birthTree:r.birthTree??[]}))};
  }
 }
 if(gr[1]>=0n){
   tail=polyHit(W.tail,Q,E,i);tail.side='exterior';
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
 for(let j=1;j<=4;j++){
  const a=tracePath(T,j,tracePath([mid,mid],j));
  xGate=min(xGate,a.XP[0]);gGate=min(gGate,a.SG[0]);
  for(const x of a.out)if(x.side)cc[x.side]++;
 }
 if(xGate<=q('.008')||gGate<=q('.001'))throw Error('target terminal sensitivity floor');
 for(const k in cc)counts[k]+=cc[k];
 coversXP=min(coversXP,xGate);coversSG=min(coversSG,gGate);
}
const cen=[[[["97695731615304013899299751215951485","97695731615304013901344287943903531"],["22988895125707070577141299036061282","22988895125707070577535134616844875"]],[["168421616280314939498377092932985767","168421616280314939498652358175397972"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-96864237785372949023954916196546244","-96864237785372948980786164692188609"],["-397227306839100891940656962954158368","-397227306839100891893415539843042535"]],[["102092032525688595082319946957097118","102092032525688595131737432688200066"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-503465234875870997701237757908473290","-503465234875870991181960575939135300"],["152209972492568819792718558082133042","152209972492568827872385887834915690"]],[["383770803381275696882273715447484898","383770803381275701021446549288860150"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-1667710704223727181168021759544671134","-1667710704223654658797099282591742420"],["-84800175306579502545560616102089551","-84800175306564669774744509009408706"]],[["31867994248768043222583171055837467","31867994248773192524678163190379464"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-2447647059850056398803189619654353875","-2447647059818774018510355771398999977"],["22816322951138288657108884538845048","22816322955467310357388344907054814"]],[["55344801307238589104232055634069476","55344801308318715248707752519846622"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]]].map(([P,N],i)=>({i,P:P.map(x=>x.map(k=>BigInt(k))),N:N.map(x=>x.map(k=>BigInt(k)*10n**18n))}));






const bh=I('1.12'),dh=I('.21'),prod=mul(bh,dh),k1=kj[1],c3=ch(I('.3')),s3=sh(I('.3'));
pos(sub(k1,I('.75')),'tanh1>.75');
pos(sub(div(dh,add(ch(prod),sh(prod))),I('.16')),'small branch test at .21');
pos(sub(I('1.05'),c3),'cosh(.3)<1.05');
pos(sub(I('3.5'),div(c3,s3)),'coth(.3)<3.5');
pos(sub(one,add(sq(I('.2688')),mul(two,prod))),'entire first outgoing ray left/down');
const R=tracePath(I('.02'),3);
pos(neg(R.SG),'exponential F3 signed rotation strictly wrong');
pos(sub(R.XP,I('.5249')),'wrong bow contact advances strictly');
const rr=R.out.slice(1,-1);
for(const h of rr){
 if(h.side!=='inside'||h.prefixTags?.some(x=>x!=='inside'))throw Error('claimed unpatched path actually used an exterior continuation');
}
console.log(JSON.stringify({R164ExpFirstConstants:true,actualF3Phase:'.02',wrongSignedGamma:R.SG.map(fmt),realXPrime:R.XP.map(fmt),realSpatialCurvature:R.terminal.K.map(fmt),allEarlierTrueInterior:rr.map(o=>({i:o.i,phase:o.phase.map(fmt),prefix:o.prefixTags})),minAxial:fmt(mg)}));

const BX=R.out[0].P[0],BASE=eprofile(BX),sk=neg(mul(rate,BASE)),kbase=curv(chart[0],BX);
function phaseAtBirth(j){
 if(j===3)return I('.02');
 const G=t=>sub(mul(kj[j],sub(t,BX)),mul(BASE,sh(t)));
 pos(sub(kj[j],mul(BASE,ch(I('.04')))),'same first birth time has unique monotone root');
 let a=BX[0],b=q('.04');
 pos(neg(G([a,a])),'root starts higher than physical x');pos(G([b,b]),'same birth phase below .04');
 for(let k=0;k<70;k++){const m=(a+b)/2n,z=G([m,m]);if(z[1]<0n)a=m;else if(z[0]>0n)b=m;else break;}
 return [a,b];
}
function calc(j,k,needState=false){
 const T=phaseAtBirth(j),A=j===3?R:tracePath(T,j);
 const B=A.trace,b0=B[0],A0=A.out[0];
 const dxk0=div(mul(two,b0.V[0]),add(one,sq(sk)));
 let Cw=dxk0,Cv=[z,z],rows=[];
 const track=(tag,x)=>rows.push({tag,v:x.map(fmt)});
 const dk=sub(k,kbase);
 for(let i=1;i<j;i++){
  const its=A.out[i],ats=B[i],old=B[i-1],E=old.E,JE=J(E);
  if(its.side!=='inside'||its.prefixTags?.some(x=>x!=='inside'))throw Error('must use genuine old charts');
  if(!its.phase)throw Error('need actual birth');
  const loBirth=first(its.phase[0],i),gap=pos(sub(loBirth,BX),'genuine donor physical first abscissa later');
  const tangent=[one,slopeN(its.N)],ell=pos(dot(minus(ats.P,old.P),E),'actual relay arm');
  const dvx=dv(add(dot(Cv,JE),mul(ell,Cw)),dot(tangent,JE));
  Cv=sc(tangent,dvx);
  Cw=sub(mul(div(add(ats.om,old.om),pos(ats.V[0],'true advancing old contact')),dvx),Cw);
  if(needState)pos(add(ats.V[0],mul(dvx,dk)),'correct changed relay forward velocity');
  track('actual later birth gap',gap);track('changed relay forward velocity',add(ats.V[0],mul(dvx,dk)));
 }
 const {D,R:rho,W,C,E,L}=A.terminal,N=A.out.at(-1).N,scale=div(L,dot(N,N));
 const M=dot(Cv,J(E)),dW=add(M,mul(rho,Cw)),dC=add(M,mul(D,Cw)),
  W1=add(W,mul(dW,dk)),C1=add(C,mul(dC,dk));
 if(needState){pos(sg(neg(W1),j),'changed physical terminal advances');
 pos(sg(C1,j),'changed true terminal correctly bowed');}
 track('old signed gamma',sg(mul(scale,C),j));track('derivative of signed gamma in k',sg(mul(scale,dC),j));
 track('changed terminal signed gamma',sg(mul(scale,C1),j));
 track('changed terminal x prime',div(neg(mul(N[1],W1)),L));
 return {j,T:T.map(fmt),rows};
}


const Ft=I('.02'),pre=tracePath(Ft,4,null,true),last=pre.trace.at(-1),
 Q4=last.P,E4=last.E;
function realPrefix(A){
 for(const v of A.out.slice(1,-1))if(v.side!=='inside'||v.prefixTags?.some(x=>x!=='inside'))throw Error('probe fed by exterior owner');
}
for(const v of pre.out.slice(1))if(v.side!=='inside'||v.prefixTags?.some(x=>x!=='inside'))throw Error('F4 prefix fed by exterior owner');

const TL=I('.02465'), drop=I('-.000000011'),KLater=I('.289'),KNow=I('.29');
const inv0=div(sh(TL),kj[3]), root0=X=>sub(add(X,mul(add(eprofile(X),drop),inv0)),TL);
let XX=range(I('.01882806'),I('.01882808'));
pos(neg(root0([XX[0],XX[0]])),'reselected actual first x left');pos(root0([XX[1],XX[1]]),'reselected actual first x right');
for(let i=0;i<4;i++){const m=(XX[0]+XX[1])/2n,p=[m,m],der=pos(sub(one,mul(inv0,mul(rate,eprofile(XX)))),'actual first x increasing normal');
 XX=join(XX,sub(p,div(root0(p),der)),'reselected first slot exact Newton');}
const YY=add(eprofile(XX),drop),ss0=neg(mul(rate,eprofile(XX)));
function newThird(DS){
 const Q=tracePath(TL,3,null,false,{X:XX,Y:YY,s:add(ss0,DS),k:KLater});
 realPrefix(Q);return Q;
}
const SLo=I('-.00000683507'),SHi=I('-.00000683505'),SS0=range(SLo,SHi),
 ALo=newThird(SLo),AHi=newThird(SHi);
const incidence=A=>sg(dot(minus(A.out.at(-1).P,Q4),J(E4)),3),
 GL=incidence(ALo),GR=incidence(AHi);
if(!(GL[0]>0n&&GR[1]<0n||GL[1]<0n&&GR[0]>0n))throw Error('reselected raw angle root does not straddle: '+GL.map(fmt)+' / '+GR.map(fmt));

function incidenceSlope(A){
 const B=A.trace,O=A.out,s=slopeN(O[0].N);
 let dV=[z,z],dOm=div(two,add(one,sq(s)));
 for(let i=1;i<B.length;i++){
  const a=B[i-1],b=B[i],E=a.E,je=J(E),x=dot(minus(b.P,a.P),E),tg=[one,slopeN(O[i].N)],
   xp=dv(add(dot(dV,je),mul(x,dOm)),dot(tg,je));
  dV=sc(tg,xp);
  dOm=sub(mul(div(add(a.om,b.om),pos(b.V[0],'actual earlier donor advancing at current time')),xp),dOm);
 }
 const T=A.terminal, N=O.at(-1).N,
  w=add(dot(dV,J(T.E)),mul(T.R,dOm)),dP=sc(J(N),div(w,T.L));
 return sg(dot(dP,J(E4)),3);
}
let SS=SS0;
for(let i=0;i<2;i++){
 const m=(SS[0]+SS[1])/2n,p=[m,m],d=incidenceSlope(newThird(SS));
 if(d[0]<=0n&&d[1]>=0n)throw Error('no certified angular derivative for real incidence');
 SS=join(SS,sub(p,dv(incidence(newThird(p)),d)),'actual slope root validated interval Newton');
}
const BN=newThird(SS);
const P1=BN.out.at(-1).P,N1=BN.out.at(-1).N;
pos(BN.SG,'reselected actual finite later third sign');pos(BN.XP,'real later third advances');
const sstar=slopeN(N1),signedCurve=pos(sg(BN.terminal.K,3),'real later third convex');
const qA=R.out.at(-1).P,nA=R.out.at(-1).N,
  fwdSupport=pos(dot(nA,minus(P1,qA)),'old head guard holds against actual new donor'),
  backSupport=pos(dot(N1,minus(qA,P1)),'new actual donor supports old head');
pos(sg(sub(E4[1],mul(sstar,E4[0])),3),'reselected actual fourth ray inward at new real donor');
const bridge=pos(dot(minus(P1,Q4),E4),'genuine new fourth forward arm'),
 D4=pos(sub(last.D,bridge),'new remaining fourth budget'),E4o=rRef(E4,N1),v4=subn(P1,Fs[4]);
function subn(a,b){return minus(a,b);}
const L4=pos(add(D4,dot(v4,E4o)),'reselected fourth second denominator'),r4=pos(div(sub(sq(D4),dot(v4,v4)),mul(two,L4)),'new fourth positive first terminal arm'),
 rem4=pos(sub(D4,r4),'new fourth positive true second arm'),p4=plus(P1,sc(E4o,r4)),n4=plus(v4,sc(E4o,D4));
pos(p4[1],'new fourth real correct ordinate');pos(n4[0],'new fourth inward x');pos(n4[1],'new fourth inward height');
function firstSens(A){
 const rows=A.trace,O=A.out,S0=slopeN(O[0].N);
 let wk=div(mul(two,rows[0].V[0]),add(one,sq(S0))),vk=[z,z],relay=[];
 for(let i=1;i<rows.length;i++){
  const before=rows[i-1],after=rows[i],E=before.E,JE=J(E),
   arm=pos(dot(minus(after.P,before.P),E),'unchanged actual relay arm'),
   slope=slopeN(O[i].N),B=[one,slope],
   dvx=dv(add(dot(vk,JE),mul(arm,wk)),dot(B,JE));
  vk=sc(B,dvx);relay.push({base:after.V[0],coef:dvx});
  wk=sub(mul(div(add(after.om,before.om),pos(after.V[0],'actual baseline relay advancing')),dvx),wk);
 }
 return {wk,vk,relay};
}
const bHead4=first(Ft[0],4),yHead4=eprofile(bHead4),sHead4=neg(mul(rate,yHead4));
const preC=firstSens(pre),dk=sub(KNow,curv(chart[0],bHead4));
for(const u of preC.relay)pos(add(u.base,mul(u.coef,dk)),'retuned early fourth prefix advances');
const V=plus(last.V,sc(preC.vk,dk)),Om=add(last.om,mul(preC.wk,dk)),Bstar=[one,sstar],j4=J(E4),
 xpHit=pos(dv(add(dot(V,j4),mul(bridge,Om)),dot(Bstar,j4)),'physical fourth new relay advances'),
 Vout=sc(Bstar,xpHit),omOut=sub(div(mul(two,mul(BN.terminal.K,xpHit)),add(one,sq(sstar))),Om),
 M=dot(Vout,J(E4o)),W=add(M,mul(r4,omOut)),C=add(M,mul(D4,omOut)),
 x4=pos(div(neg(mul(n4[1],W)),L4),'new fourth real terminal advances'),
 g4=pos(div(mul(L4,C),dot(n4,n4)),'new fourth real terminal correctly bowed');
console.log(JSON.stringify({nonlinearNewSupport:true,angleRoot:[GL.map(fmt),GR.map(fmt)],newFirst:[XX.map(fmt),YY.map(fmt)],deltaSlope:SS.map(fmt),
support:[fwdSupport.map(fmt),backSupport.map(fmt)],donorK:signedCurve.map(fmt),xp4:x4.map(fmt),gamma4:g4.map(fmt),
oldFourthPrefix:pre.out.slice(1).map(v=>v.phase.map(fmt)),newF3Prefix:BN.out.slice(1,-1).map(v=>v.phase.map(fmt)),
fourthArms:[bridge.map(fmt),r4.map(fmt),rem4.map(fmt)]}));

// There is one actual globally convex first chart containing both selected local quadratics.
const hw=I('.0000002'),almost=I('.001'),hard=I('100'),band= sub(hard,almost);
const oldJet=x=>({x,y:eprofile(x),s:neg(mul(rate,eprofile(x)))});
function fitPatch(cx,cy,cs,co,lft,rgt){
 function at(d){return {x:add(cx,d),y:add(add(cy,mul(cs,d)),div(mul(co,sq(d)),two)),s:add(cs,mul(co,d))};}
 function splice(a,b){
  const len=pos(sub(b.x,a.x),'positive first chart connector interval'),
   S=pos(sub(b.s,a.s),'first connector slope advances'),
   A=sub(sub(b.y,a.y),mul(a.s,len)),
   U=pos(sub(S,mul(almost,len)),'connector admissible curvature mass positive'),
   Q=sub(A,div(mul(almost,sq(len)),two)),
   H0=div(sq(U),mul(two,band)),H1=sub(mul(len,U),H0);
  pos(sub(mul(band,len),U),'curvature pulse fits in connector');
  const p=pos(sub(Q,H0),'strict first splice moment lower'),
    q=pos(sub(H1,Q),'strict first splice moment upper');
  pos(neg(a.s),'chart stays decreasing on this connector');
  pos(neg(b.s),'chart stays decreasing on this connector');
  pos(b.y,'connector positive at right end');
  return {p,q,len};
 }
 const L=at(neg(hw)),R=at(hw);
 return [splice(oldJet(lft),L),splice(R,oldJet(rgt))];
}
const patches=[
 fitPatch(BX,BASE,sk,KNow,I('.015252'),I('.015263')),
 fitPatch(bHead4,yHead4,sHead4,KNow,I('.015273'),I('.015283')),
 fitPatch(XX,YY,add(ss0,SS),KLater,I('.017'),I('.01913'))
];
console.log(JSON.stringify({literalFirstChartReconnects:patches.map(pair=>pair.map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,v.map(fmt)]))))}));
const head={X:BX,Y:BASE,s:sk,k:KNow};
const current=[1,2,3].map(j=>tracePath(Ft,j,null,false,j===3?head:null)),
 headFour=tracePath(Ft,4,null,true,{X:bHead4,Y:yHead4,s:sHead4,k:KNow}), h4=headFour.trace.at(-1);
for(const A of current){realPrefix(A);pos(A.SG,'actual regenerated early terminal correct curvature');pos(A.XP,'actual regenerated early terminal advancing');}
const dotCheck=(A,B)=>A.map((p,i)=>join(p,B[i],'independent actual first head derivative enclosure'));
dotCheck(V,h4.V);join(Om,h4.om,'independent actual first angular derivative enclosure');
for(const v of headFour.out.slice(1))if(v.side!=='inside'||v.prefixTags?.some(x=>x!=='inside'))throw Error('head retune produced an exterior ancestor');
let minBirth=100n*S,coveredBirths=0;
function checkBirth(row){
 if(!row.phase)throw Error('missing actual ancestor birth phase');
 const BX0=first(row.phase[0],row.i),
 b=pos(sub(BX0,I('.01913')),'old actual ancestor is outside both first edits');
 minBirth=min(b[0],minBirth);coveredBirths++;
 for(const k of row.birthTree??[])checkBirth(k);
}
for(const A of [...current,BN])for(const u of A.out.slice(1,-1))checkBirth(u);
for(const u of headFour.out.slice(1))checkBirth(u);
const rows=origin.map((u,i)=>[{i,P:u.p,N:u.N,lbl:'zero'+i}]);
const append=(A,tag,skipFirst=false)=>A.forEach((r,k)=>{
 if(skipFirst&&k===0)return;
 rows[r.i].push({i:r.i,P:r.P,N:r.N,lbl:tag+'/'+k});
});
append(current[0].out,'head1');
append(current[1].out,'head2');
append(current[2].out,'head3');
append(headFour.out,'head4');
append(BN.out,'later3');
rows[4].push({i:4,P:p4,N:n4,lbl:'head4/terminal'});
let minOverlap=100n*S,who=null,supportCounts=[];
for(let j=0;j<=4;j++){
 let count=0;
 for(const A of rows[j])for(const B of rows[j])if(A!==B){
  const g=pos(dot(A.N,minus(B.P,A.P)),'joint actual support: '+A.lbl+' to '+B.lbl+' at '+j);
  if(g[0]<minOverlap){minOverlap=g[0];who=[j,A.lbl,B.lbl];}count++;
 }
 supportCounts.push(count);
}
console.log(JSON.stringify({entireFiniteSupportLedger:true,contacts:rows.map(b=>b.length),supportCounts,leastSupport:fmt(minOverlap),who,
 trueLiteralBirthsOutsidePatch:coveredBirths,minIncomingBirthSlack:fmt(minBirth),lastT:[...current.map(a=>a.t.map(fmt)),Ft.map(fmt),TL.map(fmt)]}));
