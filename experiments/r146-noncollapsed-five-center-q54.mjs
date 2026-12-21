// R146: noncollapsed complete five-center spectrum-metric seed and one remaining angle.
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

const sinhc=x=>{
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}
const K=x=>[I(x),z], VV=(x,d)=>[x,d], aa=([x,dx],[y,dy])=>[add(x,y),add(dx,dy)],
 sa=([x,dx],[y,dy])=>[sub(x,y),sub(dx,dy)], na=([a,da])=>[neg(a),neg(da)],
 ma=([x,dx],[y,dy])=>[mul(x,y),add(mul(x,dy),mul(dx,y))],
 da=([x,dx],[y,dy])=>{if(y[1]<0n)return da([neg(x),neg(dx)],[neg(y),neg(dy)]);
   return [div(x,y),div(sub(mul(dx,y),mul(x,dy)),sq(y))]},
 sqD=a=>[sq(a[0]),mul(two,mul(a[0],a[1]))],
 sr=([x,d])=>{const a=sqrt(x);return[a,div(d,mul(two,a))]},
 ca=([x,d])=>[cosh(x),mul(sinh(x),d)], sha=([x,d])=>[sinh(x),mul(cosh(x),d)],
 aca=([x,d])=>[acosh(x),div(d,sqrt(sub(sq(x),one)))];
const Vadd=(a,b)=>a.map((t,i)=>aa(t,b[i])), Vsub=(a,b)=>a.map((t,i)=>sa(t,b[i])),
 Vmul=(a,b)=>a.map(t=>ma(t,b)), sum=a=>a.reduce(aa,K(0)), dot=(a,b)=>sum(a.map((t,i)=>ma(t,b[i]))),
 ln=(a,b)=>sa(dot(a,b),ma(K(2),ma(a[0],b[0]))), norm=a=>sr(sum(a.map(sqD)));

const N0=K(0),N1=K(1),Jcut=a=>[na(a[1]),a[0]];
function geometry(L,R,C,l){
 const CH=ca(L),SH=sha(L),Sn=sr(sa(K(1),sqD(C))),P=[ca(R),ma(sha(R),C),ma(sha(R),Sn)];
function data(U,sign){
 const r=aca(U[0]),q=aca(sa(ma(CH,U[0]),ma(SH,U[1]))),s=sha(r),h=ca(r), cT=da(U[1],s),sT=da(U[2],s);
 const cA=da(sa(aa(sqD(L),sqD(r)),sqD(q)),ma(K(2),ma(L,r))),sA=sr(sa(K(1),sqD(cA)));
 const sq0=sha(q),qr=da(sa(ma(CH,s),ma(SH,ma(h,cT))),sq0),qt=da(ma(SH,ma(s,sT)),sq0);
 const ar=da(sa(ma(K(2),ma(r,ma(q,qr))),sa(aa(sqD(r),sqD(q)),sqD(L))),ma(K(2),ma(L,ma(sqD(r),sA))));
 const at=da(ma(q,qt),ma(L,ma(r,sA)));
 const k=da(sa(da(ma(K(sign),s),r),at),ar),vel=sr(aa(sqD(k),sqD(s)));
 const vx=da(sa(ma(k,cA),ma(K(sign),ma(s,sA))),vel),vy=da(aa(ma(k,sA),ma(K(sign),ma(s,cA))),vel);
 const e0=[s,ma(h,cT),ma(h,sT)],e1=[K(0),na(sT),cT];
 const v=Vmul(Vadd(Vmul(e0,k),Vmul(e1,s)),da(K(1),vel));
 return {v,w:[vx,vy],p:[ma(r,cA),ma(r,sA)],ar};
}

 const dP=data(P,1),vP=Vmul(dP.v,K(-1)),wP=Vmul(dP.w,K(-1));
 const Q=Vadd(Vmul(P,ca(l)),Vmul(vP,sha(l))),dQ=data(Q,-1),Pmu=dP.p,Qmu=dQ.p;
 const Qstar=Vadd(Pmu,Vmul(wP,l)),Nraw=Vsub(Qstar,Qmu),len=norm(Nraw),N=Vmul(Nraw,da(K(1),len));
 const h=ma(K('.5'),dot(N,Vadd(Qstar,Qmu))),gates=[na(h),sa(ma(L,N[0]),h),sa(h,dot(N,Pmu)),sa(h,dot(N,Qmu))];
 const wP_toQ=Vmul(wP,K(-1)),reflected=Vsub(dQ.w,Vmul(N,ma(K(2),dot(N,dQ.w))));
 const vP_toQ=Vmul(Vsub(P,Vmul(Q,ca(l))),da(K(1),sha(l)));
 const e=dot(wP_toQ,reflected),H=ln(vP_toQ,dQ.v);
 return {L,R,C,Sn,CH,SH,P,dP,vP,wP,Q,dQ,N,h,gates,H,fi:sa(e,H),len};
}
function evalD(old,t,r){
 const {L,R,C,Sn,CH,SH,P,dP,vP,wP}=old,BB=[CH,SH,K(0)],BB2=[L,K(0)];
 const Er=[sha(R),ma(ca(R),C),ma(ca(R),Sn)],Et=[K(0),na(Sn),C];
 const Jh=Vadd(Vmul(Er,na(ln(vP,Et))),Vmul(Et,ln(vP,Er))),Je=Jcut(wP);
 const BF=Vsub(BB2,dP.p),rB=norm(BF),Bd=Vmul(BF,da(K(1),rB)),
       BH=Vmul(Vsub(BB,Vmul(P,ca(rB))),da(K(1),sha(rB)));
 const T=sqD(t),U=aa(K(1),T),ncos=da(sa(K(1),T),U),nsin=da(ma(K(2),t),U);
 const vE=Vadd(Vmul(old.N,ncos),Vmul(Jcut(old.N),nsin)),
  cs=dot(vE,Bd),vH=Vsub(Vmul(vP,dot(vE,wP)),Vmul(Jh,dot(vE,Je)));
 const Dstar=Vadd(dP.p,Vmul(vE,r)),ht=sa(dot(old.N,Dstar),old.h),
       D=Vsub(Dstar,Vmul(old.N,ma(K(2),ht))),DH=Vadd(Vmul(P,ca(r)),Vmul(vH,sha(r)));
 const bE=norm(Vsub(D,BB2)),
 fB=sa(sa(ma(ca(rB),ca(r)),ma(ma(sha(rB),sha(r)),cs)),ca(bE)),
 fA=sa(ca(norm(D)),DH[0]),dQ=Vsub(Dstar,old.dQ.p),dQE=norm(dQ),fQ=aa(ca(dQE),ln(old.Q,DH)),
 aQ=sa(ma(da(sha(dQE),dQE),dot(old.dQ.w,dQ)),ln(old.dQ.v,DH));
 return {fi:old.fi,fB,fA,fQ,aQ,ht,BsE:dot(Bd,Je),BsH:ln(BH,Jh),sP:dot(vE,Je),cP:dot(vE,wP)};
}

const Rs=n=>[n,n],ctr=([a,b])=>Rs((a+b)/2n),absN=a=>a<0n?-a:a;
const maxAbs=([a,b])=>absN(a)>absN(b)?absN(a):absN(b),
  sumN=a=>a.reduce(add,z),normM=A=>A.reduce((v,r)=>{const x=r.reduce((a,b)=>a+maxAbs(b),0n);return x>v?x:v},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sumN(r.map((a,i)=>mul(a,B[i][j])))));
function model(P,j=-1){
 const X=P.map((v,i)=>[v,i===j?one:z]),old=geometry(X[0],X[1],K('.6'),X[2]),D=evalD(old,X[3],X[4]);
 return {F:[D.fi,D.fB,D.fA,sa(D.ht,K('.044')),D.fQ],D,old};
}
let C=['1.422977696593265','2.7273627884451557','2.300148908461702','.5608266170897941','1.795964751815747'].map(I);
const jac=X=>{
 const d=X.map((_,i)=>model(X,i).F.map(a=>a[1]));
 return d[0].map((_,i)=>d.map(col=>col[i]));
};
function toInverse(A){
 const D=A.map((r,i)=>[...r.map(x=>out(x).reduce((a,b)=>a+b,0)/2),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<D.length;j++){
   let k=j;for(let i=j+1;i<D.length;i++)if(Math.abs(D[i][j])>Math.abs(D[k][j]))k=i;
   [D[j],D[k]]=[D[k],D[j]];
   const v=D[j][j];if(Math.abs(v)<1e-10)throw Error('preconditioner numeric pivot');
   D[j]=D[j].map(x=>x/v);
   for(let i=0;i<D.length;i++)if(i!==j){const v=D[i][j];D[i]=D[i].map((x,k)=>x-v*D[j][k]);}
 }
 return D.map(r=>r.slice(D.length).map(x=>I(x.toFixed(12))));
}
const M=toInverse(jac(C));
for(let k=0;k<4;k++){
 const F=model(C).F.map(r=>[r[0]]),V=mm(M,F);
 C=C.map((a,i)=>ctr(sub(a,V[i][0])));
}
const rad=q('.00000000000001'),B=C.map(([a,b])=>[a-rad,b+rad]),
 S0=model(C).F.map(r=>[r[0]]),R0=normM(mm(M,S0)), J=jac(B), E=normM(mm(M,J).map((r,i)=>r.map((v,j)=>sub(I(i===j?1:0),v))));
if(E>=S/3n||R0>=rad/4n)throw Error('root contraction check '+[out(Rs(R0)),out(Rs(E))]);
const G=model(B);
for(const g of G.old.gates)pos(sub(g[0],I('.383')),'strict old spine gate');
pos(sub(G.D.ht[0],I('.04399')),'strict actual fourth page height');
pos(sub(na(G.D.aQ)[0],I('.00917')),'remaining Q angle failure');
pos(sub(G.D.aQ[0],I('-.00918')),'remaining Q angle lower');
pos(sub(G.D.sP[0],I('.09')),'strict nonzero affine D transverse leg');
pos(G.D.BsE[0],'B planar transverse positive');
pos(na(G.D.BsH)[0],'B hyperbolic transverse negative');
pos(sub(I('.97'),G.old.H[0]),'strict Q incoming cosine upper');
pos(add(G.old.H[0],I('.97')),'strict Q incoming cosine lower');
console.log(JSON.stringify({coordinateOrder:['L','r','ell','tau','rho'],box:B.map(out),radius:out(Rs(rad)),
 preconditioner:M.map(row=>row.map(v=>out(v)[0])),centerShift:out(Rs(R0)),contraction:out(Rs(E)),
 h:out(G.D.ht[0]),spine:G.old.gates.map(x=>out(x[0])),incoming:out(G.old.H[0]),Qangular:out(G.D.aQ[0]),signedPTransverse:out(G.D.sP[0])}));
