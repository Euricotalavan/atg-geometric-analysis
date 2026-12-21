// R120 outward Q54: one planar convex portal may omit O, r=1/4; actual center-versus-folded defect.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>81n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=9n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}


const r=I('.25'),sqrt2=R(two);
const sh=x=>R(M(Q(ch(x)),o)), ar=x=>[ah(x[0])[0],ah(x[1])[1]];
const cp=X(ch(r),ch(o)),sn=D(X(sh(r),sh(o)),sqrt2);
const Hp=ar(M(cp,sn)),Hm=ar(P(cp,sn)),L=h(1,1),k=M(two,L);
const a=M(M(Hp,o),r),b=M(M(Hm,o),r),d=M(b,a),c=P(o,a);
const Mold=P(k,D(Q(k),X(two,M(o,k)))), Smin=P(o,D(o,Mold));
const A=w=>D(X(a,P(X(two,w),a)),two), B=w=>D(X(b,P(X(two,w),b)),two),
  G=w=>P(w,D(P(a,b),two)),m0=w=>M(M(neg(a),D(Q(a),two)),X(c,w));
const lowXY=neg(P(r,a)),w0=D(neg(a),P(o,D(o,sqrt2)));
const dom0=[w0[0],r[1]],Eupper=D(M(Q(r),X(two,Q(lowXY))),two);
if(lowXY[0]<=0n||w0[0]<=0n||M(r,w0)[0]<=0n||c[0]<=0n||d[0]<=0n||
   M(o,k)[0]<=0n||Mold[0]<=0n||G(dom0)[0]<=0n||Eupper[0]<=0n)throw Error("initial domain");
const AplusE=P(A(dom0),Eupper), BplusE=P(B(dom0),Eupper),
  mLo=M(m0(r),Eupper), mHi=m0(w0),xyTop=P(r,b);
if(AplusE[1]>=0n||BplusE[1]>=0n||mLo[0]<=0n||mHi[1]>=q('.2')||M(Mold,xyTop)[0]<=0n)throw Error("complete uniform coordinate domain");
const z0=I('.246'), gapAt246=M(Q(z0),X(two,Q(m0(z0))));
if(gapAt246[1]>=0n||M(z0,w0)[0]<=0n)throw Error("cannot exclude rho<=.246");
const dom=[z0[0],r[1]], mstar=w=>D(M(o,R(P(M(o,X(I(4),m0(w))),X(two,Q(w))))),two);
const mu=mstar(dom);
if(mu[0]<=0n||mu[1]>=q('.2'))throw Error("endpoint branch");
const Mon0=M(X(I(4),w0),X(d,P(sqrt2,X(Smin,D(r,sqrt2)))));
const Mon1a=M(X(d,P(two,X(G(dom),Smin))),X(I(4),mu));
const Mon1b=M(X(two,dom),X(X(d,Smin),mu));
if(Mon0[0]<=0n||Mon1a[0]<=0n||Mon1b[0]<=0n)throw Error("endpoint derivative signs");
const f0=w=>{const m=m0(w);return M(X(d,P(P(m,R(M(Q(w),Q(m)))),X(X(G(w),m),Smin))),X(two,Q(w)));};
const f1=w=>{const m=mstar(w);return M(X(X(d,m),P(two,X(G(w),Smin))),P(Q(w),X(two,Q(m))));};
const F0=f0(r),F1=f1(r);
if(F0[0]<=q('.0002169')||F1[0]<=q('.0002178'))throw Error("strict endpoint gap");
const out=x=>Array.isArray(x)?x.map(out):Number(x)/1e54;
console.log({lowXY:out(lowXY),rho0:out(w0),Eupper:out(Eupper),AplusE:out(AplusE),BplusE:out(BplusE),
  mLo:out(mLo),mHi:out(mHi),xyTop:out(xyTop),gapAt246:out(gapAt246),mu:out(mu),
  Mon0:out(Mon0),Mon1a:out(Mon1a),Mon1b:out(Mon1b),F0:out(F0),F1:out(F1)});
