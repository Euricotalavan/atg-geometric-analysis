// R123: exact seven-site unit cross with two distinct symmetric off-axis rays.
// Outward BigInt replay of all real branches and edge-interior contact gates.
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




const r=I('.2'),sP=I('.96'),sM=I('.99'),halfWidth=I('.35'), half=x=>D(x,two);
const L=hi(o,o),k=M(two,L), C1=ch(o),CR=ch(r),
  Base=X(C1,CR), Rel=D(X(R(M(Q(C1),o)),R(M(Q(CR),o))),R(two));
const ahI=t=>[ah(t[0])[0],ah(t[1])[1]], hp=ahI(M(Base,Rel)),hm=ahI(P(Base,Rel)),
  bp=M(P(o,r),hp),bm=M(P(o,r),hm),B=P(bp,bm),C=P(Q(bp),Q(bm));
const J=half(hi(r,r)),lambda=M(M(r,bm),J),BB=X(bp,bm);
const positive=(v,msg)=>{if(v[0]<=0n)throw Error(msg+': '+v.map(k=>Number(k)/1e54));};
const smaller=(a,b,msg)=>positive(M(b,a),msg);
positive(lambda,'positive quadratic leading coefficient'); positive(bp,'positive near deficit');positive(bm,'positive far deficit');
const U=P(X(lambda,B),BB),Disc=P(Q(U),X(I(4),X(lambda,X(BB,M(bm,bp)))));
positive(Disc,'nondegenerate quadratic');
const t=D(P(U,R(Disc)),X(I(4),lambda));
positive(t,'positive X gate'); smaller(t,o,'positive X tails');
const rho=D(M(X(t,B),half(C)),M(X(two,t),B));
positive(rho,'positive diagonal gate'); smaller(rho,r,'positive diagonal tails');
const x=P(M(M(rho,bm),D(X(rho,bm),t)),D(Q(bm),X(two,t)));
positive(x,'positive x-coordinate');
const rad=M(Q(rho),Q(x));positive(rad,'positive y-radicand');
const y=R(rad);
for(const b of [bp,bm]) positive(M(P(t,rho),b),'unsquared old chord target positive');
const Vp=(a,b)=>[P(a[0],b[0]),P(a[1],b[1])], Vm=(a,b)=>[M(a[0],b[0]),M(a[1],b[1])],
   mul=(a,s)=>[X(a[0],s),X(a[1],s)],perp=a=>[neg(a[1]),a[0]],
   sq=a=>P(Q(a[0]),Q(a[1])),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1]));
function fold(s,side){
  const Q0=[x,side?neg(y):y], X0=[t,z], delta=M(rho,side?bp:bm),D_Q=P(s,delta),D_X=M(P(s,t),k);
  positive(D_Q,'positive Q target');positive(D_X,'positive X target');
  const d=Vm(Q0,X0),ell=R(sq(d)),e=mul(d,D(o,ell)),a=D(P(M(Q(D_X),Q(D_Q)),Q(ell)),X(two,ell));
  const rad=M(Q(D_X),Q(a));positive(rad,'circle radicand');
  const V=Vp(Vp(X0,mul(e,a)),mul(perp(e),R(rad))),p=neg(V[0]),qy=neg(V[1]);
  positive(p,'positive p');positive(qy,'positive q');positive(M(s,qy),'center denominator');
  const d0=D(M(M(Q(s),Q(p)),Q(qy)),X(two,M(s,qy)));
  positive(d0,'positive apex radius');smaller(d0,s,'nonzero apex-to-gate arm');
  const m=D(p,M(P(s,qy),X(two,d0)));positive(m,'positive edge slope');
  const A=[z,neg(d0)],Z=[z,M(s,X(two,d0))],normal=[m,o],height=F=>dot(normal,Vm(F,A));
  const hZ=height(Z), hv=height(V);
  positive(hZ,'Z on exterior side');smaller(hv,z,'V on interior side');
  const cut=F=>{
    const hF=height(F);positive(hF,'F exterior');
    const weight=D(neg(hv),M(hF,hv));positive(weight,'crossing after V');smaller(weight,o,'crossing before F');
    const E=Vp(V,mul(Vm(F,V),weight));
    positive(E[0],'crossing on positive right edge');smaller(E[0],halfWidth,'crossing before right edge endpoint');
    positive(sq(Vm(E,Z)),'new arm');positive(sq(Vm(E,F)),'old arm');
    return E[0];
  };
  const xGate=cut(X0),qGate=cut(Q0);
  smaller(s,o,'positive outer Y tail');
  return {s,p,q:qy,d:d0,m,xGate,qGate,centerGap:M(s,qy),tail:M(o,s),apexArm:M(s,d0)};
}
const fp=fold(sP,true),fm=fold(sM,false);
const fmt=v=>{const sign=v<0n?'-':'',n=String(v<0n?-v:v).padStart(19,'0');return sign+n.slice(0,-18)+'.'+n.slice(-18);};
const out=([a,b])=>[fmt(fl(a,10n**36n)),fmt(ce(b,10n**36n))];
const kv=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,out(v)]));
console.log({core:kv({r,t,rho,x,y,tail:M(r,rho),halfDiagonalDistance:J,bp,bm,lambda}),upper:kv(fp),lower:kv(fm)});
console.log('PASS: same planar core, two genuine triangular folds, opposing planar axial arms, all tails positive.');
