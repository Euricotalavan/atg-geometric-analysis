// Independent R124 exact nonsymmetric fixture: r1=.199, r2=.201, c1=.709, c2=-.705.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=3n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}



const r1=I('.199'),r2=I('.201'),c1=I('.709'),c2=neg(I('.705')),K=M(two,hi(o,o)),ar=a=>[ah(a[0])[0],ah(a[1])[1]],
 sh=a=>R(M(Q(ch(a)),o)),sy=c=>R(M(o,Q(c))),AA=ch(o),BB=sh(o);
const hs=(r,c)=>{const prod=X(AA,ch(r)),m=X(X(BB,sh(r)),c);return [ar(M(prod,m)),ar(P(prod,m))];};
const hx1=hs(r1,c1),hx2=hs(r2,c2),hy1=hs(r1,sy(c1)),hy2=hs(r2,sy(c2));
const c12=P(X(c1,c2),X(sy(c1),sy(c2))), Hpair=ar(M(X(ch(r1),ch(r2)),X(X(sh(r1),sh(r2)),c12)));
function diag(r,t,[hp,hm]){
 const b1=M(P(o,r),hp),b2=M(P(o,r),hm),bs=P(b1,b2),cs=P(Q(b1),Q(b2)),rho=D(M(X(t,bs),D(cs,two)),M(X(two,t),bs)),xp=P(M(M(rho,b2),D(X(rho,b2),t)),D(Q(b2),X(two,t))),yp=R(M(Q(rho),Q(xp)));
 if(rho[0]<=0n||M(r,rho)[0]<=0n||yp[0]<=0n||M(P(rho,t),b1)[0]<=0n||M(P(rho,t),b2)[0]<=0n)throw Error("old cap and unsquared");
 return{r,rho,xp,yp,tail:M(r,rho)};
}
const add=(a,b)=>a.map((x,i)=>P(x,b[i])),sub=(a,b)=>a.map((x,i)=>M(x,b[i])),sc=(a,w)=>a.map(x=>X(x,w)),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),
 sqI=a=>{const v=Q(a);return[a[0]<=0n&&a[1]>=0n?0n:v[0],v[1]]},nn=a=>R(P(sqI(a[0]),sqI(a[1]))),J=a=>[neg(a[1]),a[0]],
 unit=a=>sc(a,D(o,nn(a))), sure=x=>x[0]<=0n&&0n<=x[1], mir=a=>[neg(a[0]),a[1]];
const Lo=I('.76577585225'),Hi=I('.76577585228'),root=t=>{
 const q1=diag(r1,t,hx1),q2=diag(r2,t,hx2),
      g=M(P(nn(sub([q1.xp,q1.yp],[q2.xp,q2.yp])),P(q1.tail,q2.tail)),Hpair);
 return{t,q1,q2,g};
};
const gLo=root(Lo).g,gHi=root(Hi).g;
if(!((gLo[0]>0n&&gHi[1]<0n)||(gLo[1]<0n&&gHi[0]>0n)))throw Error("old pair IVT "+gLo+" "+gHi);
const {t,q1,q2}=root([Lo[0],Hi[1]]);
if(q1.xp[0]<=0n||q2.xp[1]>=0n||M(o,t)[0]<=0n)throw Error("old signs");
const Xp=[t,z],Xm=mir(Xp),O=[z,z],W=I('.35');
function fold(ss,dd,sg){
 const s=I(ss),d=I(dd),Z=[z,M(s,X(two,d))],A0=[z,neg(d)],U0=[z,neg(s)],DX=M(P(s,t),K),n0=[z,neg(o)];
 if(M(s,d)[0]<=0n||M(o,s)[0]<=0n)throw Error("axis depth");
 function half(q,H,mirror){
 const Fd=[mirror?neg(q.xp):q.xp,sg===1?neg(q.yp):q.yp],DQ=M(M(H,M(o,s)),q.tail),
    dis=sub(Fd,Xp),l=nn(dis),e=unit(dis),a=D(P(M(Q(DX),Q(DQ)),Q(l)),X(two,l)),b=R(M(Q(DX),Q(a))),
    V=[add(add(Xp,sc(e,a)),sc(J(e),b)),add(add(Xp,sc(e,a)),sc(J(e),neg(b)))].find(v=>v[0][1]<0n&&v[1][1]<0n&&M(s,neg(v[1]))[0]>0n);
 if(!V)throw Error("circle branch");
 const p=neg(V[0]),qy=neg(V[1]),h0=M(s,qy),dstar=M(D(P(s,qy),two),D(Q(p),X(two,h0))),
   bw=D(X(h0,M(dstar,d)),p),m=D(p,M(P(s,qy),X(two,d)));
 if(m[0]<=0n||bw[0]<=0n||M(W,bw)[0]<=0n)throw Error("trapezoid apex gap");
 const H0=[bw,neg(d)],H1=[W,neg(P(d,X(m,M(W,bw))))],n=[neg(m),neg(o)],e0=p=>dot(n,sub(p,H0));
 const vh=sub(Z,sc(n,D(X(two,e0(Z)),dot(n,n))));
 if(!sub(vh,V).every(sure)||e0(Z)[1]>=0n||e0(V)[0]<=0n)throw Error("exact reflect");
 const pro=(F,Dt)=>{
  const hF=e0(F),hV=e0(V),c=D(neg(hF),M(hV,hF)),U=add(F,sc(sub(V,F),c));
  if(hF[1]>=0n||M(U[0],bw)[0]<=0n||M(W,U[0])[0]<=0n||!sure(M(P(nn(sub(F,U)),nn(sub(U,Z))),Dt)))throw Error("actual sloped-edge contact");
  return U;
 };
 const px=pro(Xp,DX),pq=pro(Fd,DQ);
 return {bw,m,H0,H1,n,px,pq,V,dstar};
 }
 const R0=half(q1,hy1[sg===1?0:1],false),L0=half(q2,hy2[sg===1?0:1],true),L={...L0,H0:mir(L0.H0),H1:mir(L0.H1),n:mir(L0.n),px:mir(L0.px),pq:mir(L0.pq)};
 // Each other-side endpoint is strictly inside this halfplane. Incident boundaries exactly zero by definition.
 if([L.H0,L.H1].some(p=>dot(R0.n,sub(p,R0.H0))[0]<=0n)||[R0.H0,R0.H1].some(p=>dot(L.n,sub(p,L.H0))[0]<=0n)
   ||dot(n0,sub(R0.H1,A0))[0]<=0n||dot(n0,sub(L.H1,A0))[0]<=0n)throw Error("common controller support");
 const Za=sub(Z,sc(n0,X(two,dot(n0,sub(Z,A0)))));
 if(!sub(Za,U0).every(sure)||!sure(M(P(d,nn(sub(A0,Z))),s)))throw Error("axis identity");
 return {bL:L.H0[0],bR:R0.H0[0],cx:[L.px[0],R0.px[0]],cq:[L.pq[0],R0.pq[0]],arms:M(s,d)};
}
const vv=a=>Array.isArray(a)?a.map(vv):Number(a)/1e54;
console.log(JSON.stringify({t:vv(t),gLo:vv(gLo),gHi:vv(gHi),old:[q1,q2].map(q=>[q.xp,q.yp,q.tail].map(vv)),Yplus:Object.fromEntries(Object.entries(fold('.96','.745',1)).map(([k,v])=>[k,vv(v)])),Yminus:Object.fromEntries(Object.entries(fold('.99','.600',-1)).map(([k,v])=>[k,vv(v)]))}));
