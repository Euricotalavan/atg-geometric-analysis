// R124: asymmetric two-off-axis seven-site benchmark, both folds trapezoidal.
// Standalone outward BigInt replay. Exact targets are defined by the equations.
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





const L=hi(o,o),k=M(two,L),C1=ch(o), ahI=t=>[ah(t[0])[0],ah(t[1])[1]],
 half=x=>D(x,two),shFrom=x=>R(M(Q(x),o));
const positive=(v,msg)=>{if(v[0]<=0n)throw Error(msg+': '+v.map(k=>Number(k)/1e54));};
const smaller=(a,b,msg)=>positive(M(b,a),msg);
const r1=I('.198'),r2=I('.202'),c1=I('.706'),c2=I('.708');
smaller(r1,r2,'unequal radii'); smaller(c1,c2,'nonmirror directions');
const Vp=(a,b)=>[P(a[0],b[0]),P(a[1],b[1])],Vm=(a,b)=>[M(a[0],b[0]),M(a[1],b[1])],
  mul=(a,s)=>[X(a[0],s),X(a[1],s)],perp=a=>[neg(a[1]),a[0]],
  sq=a=>P(Q(a[0]),Q(a[1])),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1]));
function setup(r,c){
  const sp=R(M(o,Q(c))),CR=ch(r),SR=shFrom(CR),C0=X(C1,CR),K0=X(shFrom(C1),SR);
  const b=(c,near)=>M(P(o,r),ahI((near?M:P)(C0,X(K0,c))));
  const bp=b(c,true),bm=b(c,false),byp=b(sp,true),bym=b(sp,false),
     B=P(bp,bm),C=P(Q(bp),Q(bm));
  [r,c,sp,bp,bm,byp,bym].forEach(v=>positive(v,'old physical input'));
  return {r,c,sp,CR,SR,bp,bm,byp,bym,B,C};
}
const S1=setup(r1,c1),S2=setup(r2,c2);
const d12=ahI(M(X(S1.CR,S2.CR),X(X(S1.SR,S2.SR),M(X(S1.sp,S2.sp),X(c1,c2)))));
function mark(t,S){
 const {r,bm,B,C}=S, den=M(X(two,t),B),rho=D(M(X(t,B),half(C)),den),
    x=P(M(M(rho,bm),D(X(rho,bm),t)),D(Q(bm),X(two,t))),y=R(M(Q(rho),Q(x)));
 return {...S,t,rho,x,y,tail:M(r,rho)};
}
function test(t){
 const R1=mark(t,S1),R2=mark(t,S2),
   g=M(P(R(Q2(P(R1.x,R2.x),M(R1.y,R2.y))),P(R1.tail,R2.tail)),d12);
 return {R1,R2,g};
}
function Q2(x,y){return P(Q(x),Q(y));}
const tl=I('.76577234055'),tu=I('.76577234058');
smaller(test(tl).g,z,'IVT left');positive(test(tu).g,'IVT right');
const t=[tl[0],tu[1]],{R1,R2}=test(t);
positive(t,'old X gate');smaller(t,o,'positive X tails');
for(const S of [R1,R2]){
 [S.x,S.y,S.rho,S.tail].forEach(a=>positive(a,'positive diagonal gate or true tail'));
 for(const b of [S.bp,S.bm])positive(M(P(t,S.rho),b),'old unsquared target sign');
}
function flank(S,s,d,rectH,upper){
 const Q0=[S.x,upper?neg(S.y):S.y],X0=[t,z],
   targetX=M(P(s,t),k),targetQ=M(P(s,S.rho),upper?S.byp:S.bym);
 positive(targetX,'positive X target');positive(targetQ,'positive Q target');
 const diff=Vm(Q0,X0),ell=R(sq(diff)),e=mul(diff,D(o,ell)),
   alpha=D(P(M(Q(targetX),Q(targetQ)),Q(ell)),X(two,ell)),
   rad=M(Q(targetX),Q(alpha));
 positive(rad,'circle radicand');
 const V=Vp(Vp(X0,mul(e,alpha)),mul(perp(e),R(rad))),p=neg(V[0]),qy=neg(V[1]);
 positive(p,'positive p');positive(qy,'positive q');positive(M(s,qy),'positive s-q');
 const star=D(M(M(Q(s),Q(p)),Q(qy)),X(two,M(s,qy)));
 smaller(d,star,'positive top gap ray');
 const m=D(p,M(P(s,qy),X(two,d))), b=D(X(M(s,qy),M(star,d)),p);
 positive(m,'positive face slope');positive(b,'strict nonzero top intercept');
 const n=[m,o],A0=[b,neg(d)],Z=[z,M(s,X(two,d))],height=F=>dot(n,Vm(F,A0));
 const hz=height(Z),hv=height(V);
 positive(hz,'Z exterior');smaller(hv,z,'V interior');
 const hit=F=>{
   const h=height(F);positive(h,'F exterior');
   const a=D(neg(hv),M(h,hv));
   positive(a,'after V');smaller(a,o,'before F');
   const E=Vp(V,mul(Vm(F,V),a)),depth=M(neg(d),E[1]);
   positive(depth,'below horizontal top');smaller(depth,rectH,'above horizontal bottom');
   positive(M(E[0],b),'inside proper outward side portion');
   positive(sq(Vm(E,F)),'old arm');positive(sq(Vm(E,Z)),'new arm');
   return {x:E[0],depth};
 };
 const xHit=hit(X0),qHit=hit(Q0);
 const bottom=P(b,D(rectH,m));
 positive(M(bottom,b),'actual outward lower vertex');
 return {star,m,b,bottom,xHit,qHit};
}
const pair=(s,d,h,upper)=>{
 positive(d,'positive apex radius');smaller(d,s,'positive axial seam arm');smaller(s,o,'positive Y tail');positive(h,'nonzero trapezoid depth');
 const right=flank(R1,s,d,h,upper),left=flank(R2,s,d,h,upper);
 return {s,d,h,right,left,apexArm:M(s,d),tail:M(o,s)};
};
const upper=pair(I('.96'),I('.735'),I('.025'),true),lower=pair(I('.99'),I('.590'),I('.025'),false);
const fmt=v=>{const sign=v<0n?'-':'',n=String(v<0n?-v:v).padStart(19,'0');return sign+n.slice(0,-18)+'.'+n.slice(-18);};
const out=([a,b])=>[fmt(fl(a,10n**36n)),fmt(ce(b,10n**36n))];
const kv=ob=>Array.isArray(ob)?out(ob):Object.fromEntries(Object.entries(ob).map(([k,v])=>[k,kv(v)]));
console.log(kv({t,d12,leftSign:test(tl).g,rightSign:test(tu).g,tail1:R1.tail,tail2:R2.tail,upper,lower}));
console.log('PASS: unequal radii and nonmirror directions; shared core and two genuine asymmetric trapezoids.');
