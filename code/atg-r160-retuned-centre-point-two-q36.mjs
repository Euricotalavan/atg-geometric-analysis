// R158: exact detached closed middle band with C2 owner continuations; simultaneous retained center.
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
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0",".04","-.18",".123888","-.11","0"],["0","0","0","-.17",".25","0"],["0","0","0",".49","-.5","0"],["0","0","0","-.03","0","0"]];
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
const ta=I('.1'),tb=I('.2'),firstX=range(I('.095'),I('.211'));
const HB=[tb,I('.203'),I('.2'),I('.2')],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);
for(let j=1;j<=4;j++){
 const D=div(kj[j],sh(allT));
 good(add(D,slopeF(chart[0],firstX)),'first quartic line derivative strictly negative');
 good(sub([firstX[0],firstX[0]],sub(HMax,div(sh(HMax),ch(HMax)))),'first cubic time monotonicity via upper endpoint of t-tanh(t)');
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
function jetAt(QP,QPP,V,E,ell,om,omp,s,k,b,xp){
 const je=J(E),basis=[one,s],ellp=dot(minus(V,QP),E),
  kappav=mul(k,sq(xp)),c0=mul(add(mul(two,ellp),z),om),
  xpp=dv(sub(add(add(dot(QPP,je),c0),mul(ell,omp)),mul(kappav,je[1])),dot(basis,je)),
  VP=[xpp,add(mul(s,xpp),kappav)],eta=add(one,sq(s));
 const a=div(mul(k,xp),eta),
  ap=add(div(mul(k,xpp),eta),div(mul(sq(xp),sub(mul(b,eta),mul(mul(two,s),sq(k)))),sq(eta)));
 return {VP,a,ap,xpp,ellp};
}
function tracePath(T,j,center=null){
 const t0=T[0],t1=T[1],a=chart[0],Delta=center?sub(T,center.t):z,
  X=range(first(t0,j),first(t1,j)),Y=yval(a,X),s=slopeF(a,X),curv0=curv(a,X);
 const h=mul(ch(I(j)),ch(T)),B=acosh(h),shB=sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=[neg(div(mul(ch(I(j)),sh(T)),shB)),div(sh(I(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=div(mul(h,sh(I(j))),sq(shB));
 let ell=good(div(Y,E[1]),'true first arm'),xp=good(dv(add(dot([one,z],J(E)),mul(ell,om)),dot(basis,J(E))),'increasing first contact x');
 let D=sub(B,ell),V=sc(basis,xp);
 let CS=mul(sh(I(j)),div(sub(mul(B,h),shB),sq(shB)));
 const hp=neg(E[0]);
 let omp=neg(div(mul(mul(sh(I(j)),hp),add(one,sq(h))),mul(shB,sq(shB)))),
   CSP=div(mul(mul(sh(I(j)),hp),sub(mul(mul(two,shB),h),mul(B,add(one,sq(h))))),mul(shB,sq(shB))),
   JV=jetAt([one,z],[z,z],V,E,ell,om,omp,s,curv0,chart[0][4],xp),VP=JV.VP;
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
  
  const Q=P,V0=V,VP0=VP,g=chart[i];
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
for(const i of active) {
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
function realHorizon(i,Q,E){
 if(i===3)return fastK4(Q,E);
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
   owner={ell,P:P.P,s,c,b:A.terminal.KB,side:'inside'};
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




const KW=owners[3];
const kernel=KW.nodes.map(t=>{const A=ownerAt(3,t),P=ownerPoint(A);return {t,P:P.P,s:slopeN(P.N),k:A.terminal.K,xp:A.XP};});
const tab=KW.cells.map((W,i)=>({...W,A:kernel[i],B:kernel[i+1],K:sg(div(mul(add(one,sq(W.S)),W.SG),W.XP),3)}));
let insidePieces=0,outOnly=0,joinedRegimes=0,stationQueries=0;
function fastK4(Q,E){
 const W=owners[3], i=3, Jv=J(E), res=P=>sg(dot(minus(P,Q),Jv),i);
 const values=kernel.map(A=>res(A.P)),gl=values[0],gr=values.at(-1);
 pos(gl,'K4 exact phase begins strictly after initial true owner probe');
 pos(neg(sg(dot([one,W.chartSlope],Jv),i)),'monotone physical K4 signed line score on the whole inside owner');
 const cand=[];
 if(gr[0]<=0n){
  for(let j=0;j<tab.length;j++){
   if(values[j][1]<0n||values[j+1][0]>0n)continue;
   const H=tab[j],A=H.A,B=H.B;
   const plot=X=>{
    const d=sub(X,A.P[0]),d2=sq(d);
    const y=add(add(add(A.P[1],mul(A.s,d)),div(mul(A.k,d2),two)),div(mul(mul(H.KB,d2),d),I(6))),
     s=join(H.S,add(add(A.s,mul(A.k,d)),div(mul(H.KB,d2),two)),'K4 actual owner Taylor slope'),
     c=join(H.K,add(A.k,mul(H.KB,d)),'K4 actual owner Taylor curvature');
    return {y,s,c};
   };
   let X=[A.P[0][0],B.P[0][1]];
   for(let k=0;k<12;k++){
    const m=(X[0]+X[1])/2n;
    if(m<A.P[0][1]||m>B.P[0][0])break;
    const M=[m,m],G=res([M,plot(M).y]),s=plot(X).s,
     d=pos(neg(sg(dot([one,s],Jv),i)),'strict local K4 owner line derivative');
    const N=add(M,div(G,d)),a=max(X[0],N[0]),b=min(X[1],N[1]);
    if(a>b){X=null;break;}
    const old=X[1]-X[0];X=[a,b];if(old-(b-a)<=max(2n,(b-a)/100n))break;
   }
   if(!X)continue;
   // Invert the actual monotone phase using certified X'(s), then an anchored
   // Taylor enclosure in the original phase. No nested phase-search is needed.
   const p0=add([H.a,H.a],div(sub(X,A.P[0]),H.XP)),
         p1=add([H.b,H.b],div(sub(X,B.P[0]),H.XP));
   let S=[max(H.a,max(p0[0],p1[0])),min(H.b,min(p0[1],p1[1]))];
   if(S[0]>S[1])continue;
   for(let k=0;k<8;k++){
    const m=(S[0]+S[1])/2n,delta=[m-H.a,m-H.a],
     Xm=add(add(A.P[0],mul(A.xp,delta)),div(mul(H.XPP,sq(delta)),two)),
     N=add([m,m],div(sub(X,Xm),H.XP)),a=max(S[0],N[0]),b=min(S[1],N[1]);
    if(a>b){S=null;break;}
    const old=S[1]-S[0];S=[a,b];if(old-(b-a)<=max(2n,(b-a)/100n))break;
   }
   if(!S)continue;
   const f=plot(X),mid=(S[0]+S[1])/2n;stationQueries++;
   const actual=tracePath(S,3,ownerAt(3,mid)),Aci=ownerPoint(actual);
   const px=join(X,Aci.P[0],'K4 actual owner abscissa independent enclosure'),
    py=join(f.y,Aci.P[1],'K4 actual owner ordinate independent enclosure'),
    slope=join(f.s,slopeN(Aci.N),'K4 actual slope independent direct bound'),
    c=join(f.c,actual.terminal.K,'K4 actual curvature independent direct bound'),
    b=join(H.KB,actual.terminal.KB,'K4 actual third derivative independent direct bound');
   const P=[px,py],
    ell=join(dot(minus(P,Q),E),dv(sub(px,Q[0]),E[0]),'K4 inside actual forward projected arm');
   cand.push({ell,P,s:slope,c,b,side:'inside'});insidePieces++;
  }
 }
 if(gr[1]>=0n){
  let tail=polyHit(W.tail,Q,E,i);tail.side='exterior';
  const A=hullv(W.B.P[0],tail.P[0]);
  pos(sg(sub(E[1],mul(slopeF(W.tail,A),E[0])),i),'K4 exterior is the true forward curve continuation');
  cand.push(tail);outOnly++;
 }
 if(cand.length===0)throw Error('no physically admissible K4 inside or outside owner piece');
 if(cand.length===1)return cand[0];
 joinedRegimes++;
 return cand.reduce((A,B)=>({ell:hullv(A.ell,B.ell),P:A.P.map((x,j)=>hullv(x,B.P[j])),
    s:hullv(A.s,B.s),c:hullv(A.c,B.c),b:hullv(A.b,B.b),side:A.side===B.side?A.side:'both'}));
}

const left=I('.1'),right=I('.2');
const un=new Map();
for(let j=1;j<=4;j++)for(const t of [left,right]){
 const r=tracePath(t,j);un.set(j+':'+t[0],r);
}

let continuationMin=100n*S;
const endTable=[];
for(let i=1;i<=3;i++){
 const W=owners[i],a=W.B.P[0],g=W.tail;
 const activeEnd=[];
 for(let j=i+1;j<=4;j++){
  const row=un.get(j+':'+right[0]).out[i],rightX=row.P[0];
  activeEnd.push({j,side:row.side,offset:sub(rightX,a).map(fmt)});
  const k=pos(sg(curv(g,hullv(a,rightX)),i),'whole retained occupied continuation curvature');
  continuationMin=min(continuationMin,k[0]);
 }
 endTable.push({controller:i+1,ownerPhase:fmt(W.Hi[1]),anchor:a.map(fmt),activeEnd});
}
if(continuationMin<=q('.005'))throw Error('named full-continuation floor');
console.log(JSON.stringify({wholeOccupiedContinuations:fmt(continuationMin),endTable,realNewHorizon:'.2'}));
const bc=un.get('4:'+left[0]);
for(let i=0;i<5;i++){
 const M=bc.out[i];
 for(let k=0;k<2;k++)join(M.P[k],cen[i].P[k],'actual old .1 true main contact exact sanity');
 join(slopeN(M.N),slopeN(cen[i].N),'actual old .1 tangent exact sanity');
}
console.log(JSON.stringify({actualCentralBoundaryOverlap:5,upperBoundary:fmt(right[0]),actualOwners:owners.slice(1).map(o=>o.cells.length)}));
let visits=0,leaves=0,depthmax=0,minOpt=1000n*S,splits={};
const accepted=[];
const stack=[[left[0],right[1],0]];
while(stack.length){
 const [a,b,d]=stack.pop(),m=(a+b)/2n;visits++;global=1000n*S;
 try{
  verifyCell([a,b]);leaves++;depthmax=Math.max(depthmax,d);minOpt=min(minOpt,global);
  accepted.push([a,b,global]);}
 catch(e){const k=e.message.split(':')[0];splits[k]=(splits[k]??0)+1;
  if(d===20)throw Error('R160 exact retuned chart leaf limit '+[fmt(a),fmt(b),e.message].join(' '));
  stack.push([m,b,d+1],[a,m,d+1]);}
 if(visits%64===0)console.log(JSON.stringify({visits,leaves,depthmax,minOpt:fmt(minOpt),current:fmt(a),stationQueries}));
}
if(visits!==2*leaves-1||accepted[0][0]!==left[0]||accepted.at(-1)[1]!==right[1]||accepted.some((x,i)=>i>0&&x[0]!==accepted[i-1][1]))throw Error('gap in exact cover');
if(minOpt<=q('.00001')||coversXP<=q('.008')||coversSG<=q('.001'))throw Error('named strict closed-cover floors');
console.log(JSON.stringify({visits,leaves,depthmax,counts,minOpt:fmt(minOpt),minXP:fmt(coversXP),minGamma:fmt(coversSG),insidePieces,outOnly,joinedRegimes,stationQueries,splits,closedRetunedCenterThroughTwoTenths:true}));
if(typeof finishR160==='function')finishR160(JSON.stringify(accepted,(_,x)=>typeof x==='bigint'?x.toString():x));
