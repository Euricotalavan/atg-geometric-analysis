// R118 exact centered-fold obstruction on equal-tail right-angle five-site host. No general six-site no-go.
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
const tanh1=D(R(M(Q(c1),o)),c1);
if(t[0]<=tanh1[1]||a[1]>=t[0])throw Error("wrong small-radius or geometry premise");
const cap=D(eplus,M(o,D(a,dplus))),coef=M(two,D(P(t,X(two,a)),dminus)),
 upper=P(X(coef,cap),D(Q(cap),dminus)),lower=X(two,eminus);
if(eplus[0]<=0n||eminus[0]<=0n||coef[0]<=0n||upper[1]>=lower[0])throw Error("no strict obstruction");
const f=x=>x.map(v=>Number(v)/1e54);
console.log({t:f(t),tanh1:f(tanh1),eplus:f(eplus),eminus:f(eminus),cap:f(cap),coef:f(coef),upper:f(upper),lower:f(lower),gap:f(M(lower,upper))});