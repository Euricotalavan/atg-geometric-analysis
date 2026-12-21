// R118 named asymmetric two-direct one-portal subfixture obstruction (not a general six-site no-go).
// Exact asymmetric direct-pair subfixture; does not select a common K or prove the six-site target.
// Diagnostic only: R117 distal K3 at R=4.225; not a realization due to K4 support.
// R113 Q54: X radii 1,2,3,4,5 and Y radii 1,2,3,4,4.20.
// Actual K3 line carries endpoint u=.15; original K2 interval and all prior row supports stay fixed.
// Closer but strictly exterior K2 traces: 2e-5 replaces an earlier optional 1e-4 height buffer.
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

const c1=ch(o),cr=ch(I('.25')),sqrt2=R(two),a=D(I('.25'),sqrt2),
 L=hi(o,o),t=D(M(two,L),M(two,sqrt2)),tail=M(o,t),
 hprod=X(c1,cr), sh=X(R(M(Q(c1),o)),R(M(Q(cr),o))),m=D(sh,sqrt2);
const hplus=[ah(M(hprod,m)[0])[0],ah(M(hprod,m)[1])[1]],hminus=[ah(P(hprod,m)[0])[0],ah(P(hprod,m)[1])[1]];
const dplus=R(P(Q(M(t,a)),Q(a))),dminus=R(P(Q(P(t,a)),Q(a)));
const eplus=M(M(hplus,tail),dplus),eminus=M(M(hminus,tail),dminus);

const r=I('.25'), k=M(two,L), lo=I('.85440497517'), hi_=I('.85440497518'), st=[lo[0],hi_[1]];
const dp=M(hplus,o),dm=M(hminus,o),
  tY=x=>D(X(k,M(x,D(k,two))),M(x,k)),
  C=x=>P(D(neg(dp),r),D(M(Q(r),Q(dp)),X(two,X(r,x)))),
  Y=x=>M(D(dm,r),D(M(Q(r),Q(dm)),X(two,X(r,x)))),
  G=x=>M(P(Q(C(x)),Q(Y(tY(x)))),o);
if(G(lo)[0]<=0n||G(hi_)[1]>=0n||C(st)[0]<=0n||Y(tY(st))[0]<=0n||M(Q(r),Q(dp))[0]<=0n||M(Q(r),Q(dm))[0]<=0n)throw Error("asymmetric direct root");
const zy=X(r,Y(tY(st))),zx=X(r,C(st)), xNeg=R(P(Q(P(st,zx)),Q(zy))),
 yPos=R(P(Q(M(tY(st),zy)),Q(zx))), exPos=M(P(tY(st),dp),yPos);
// The X-minus core target uses tX, not tY.
const exX=M(P(st,dm),xNeg),exY=exPos;
if(exX[0]<=0n||exY[0]<=0n||st[1]>=S||tY(st)[1]>=S)throw Error("remaining targets not above Euclidean chords");

const Z=[zx,zy],tx=st,ty=tY(st),Fminus=[neg(tx),z],Fplus=[z,ty],Dminus=P(tx,dm),Dplus=P(ty,dp);
const va=(a,b)=>a.map((x,i)=>P(x,b[i])),vsu=(a,b)=>a.map((x,i)=>M(x,b[i])),sc=(a,v)=>a.map(x=>X(x,v)),
 dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),Perp=a=>[neg(a[1]),a[0]],
 sq=x=>x[0]<=0n&&x[1]>=0n?[0n,(Q([x[0],x[0]])[1]>Q([x[1],x[1]])[1]?Q([x[0],x[0]])[1]:Q([x[1],x[1]])[1])]:Q(x);
const ell=(F,Dg)=>{let v=vsu(Z,F),d2=dot(v,v),e=sc(v,D(o,R(d2))),mid=sc(va(F,Z),D(o,two)),a=D(Dg,two),b=D(R(M(Q(Dg),d2)),two);
 return n=>P(dot(n,mid),R(P(sq(X(a,dot(n,e))),sq(X(b,dot(n,Perp(e)))))));};
const H1=ell(Fminus,Dminus), H2=ell(Fplus,Dplus);
if(neg(D(zy,M(tx,zx)))[0]<=-q('.27')||D(zy,zx)[1]>=q('1.03'))throw Error("normal window");
let floor=S,kept=0,rejected=0,exO=0,exA=0,exB=0;
for(let i=-2700;i<10300;i++){
 const w=[D(I(i),I(10000))[0],D(I(i+1),I(10000))[1]],n=[w,neg(o)],h=H1(n),Xgate=X(w,tx),Ygate=ty;
 if(h[0]>0n){exO++;rejected++;continue}
 if(h[0]>Xgate[1]){exA++;rejected++;continue}
 if(h[0]>Ygate[1]){exB++;rejected++;continue}
 const gap=M(h,H2(n));
 if(gap[0]<=q('.001'))throw Error("support deficit at "+i+":"+gap);
 if(gap[0]<floor)floor=gap[0];
 kept++;
}
const f=x=>Number(x)/1e54;
console.log({kept,rejected,exO,exA,exB,minimumRetainedGap:f(floor)});
