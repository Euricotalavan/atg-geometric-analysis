// Exact Q54 signs for the clipped Euclidean one-portal diagonal obstruction.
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

const r=I('.25');
const sh=x=>R(M(Q(ch(x)),o));
const ahI=x=>[ah(x[0])[0],ah(x[1])[1]];
const c=X(ch(r),ch(o));
const s=D(X(sh(r),sh(o)),R(two));
const dP=ahI(M(c,s)),dM=ahI(P(c,s)),ell=h(1,1),gap0=M(two,ell);
const a=M(M(dP,o),r),b=M(M(dM,o),r);
const A=D(X(a,P(X(two,r),a)),two);
const B=D(X(b,P(X(two,r),b)),two);
const tm=P(gap0,D(Q(gap0),X(two,M(o,gap0))));
const xmin=M(neg(P(r,a)),A);
const xmax=P(P(r,b),B);
const shift=P(r,D(P(a,b),two));
const slope=M(b,a);
if([xmin,M(r,xmax),M(tm,xmax),shift,slope,M(xmax,xmin)].some(v=>v[0]<=0n)||A[1]>=0n||B[1]>=0n)throw Error('domain');
const xy=P(xmin,R(M(Q(r),Q(xmin))));
const oneS=P(o,D(o,tm)),v0=D(neg(a),P(o,D(o,R(two))));
const monotoneGuard=M(X(I(4),v0),X(slope,P(R(two),X(oneS,D(r,R(two))))));
const feasibleZero=M(D(r,R(two)),xmin);
if([v0,M(r,v0),P(X(two,v0),a),P(X(two,v0),b),P(v0,D(P(a,b),two)),P(o,a),P(o,b),P(neg(a),neg(D(Q(a),two))),monotoneGuard,feasibleZero].some(v=>v[0]<=0n))throw Error('radius monotonicity domain or derivative bound');

const inv=X(xmin,oneS);
const rhs=X(slope,P(xy,X(shift,inv)));
const gap=M(rhs,X(two,Q(r)));
if(gap[0]<=0n)throw Error('inequality');

const cot=D(ch(o),sh(o)),coefficient=M(M(P(D(X(cot,oneS),I(4)),D(o,I(6))),D(Q(cot),two)),D(Q(M(o,cot)),I(8)));
if(coefficient[0]<=q('.07'))throw Error('asymptotic coefficient');
const out=x=>Array.isArray(x)?x.map(out):Number(x)/1e54;
console.log({xmin:out(xmin),xmax:out(xmax),tm:out(tm),xy:out(xy),inv:out(inv),rhs:out(rhs),gap:out(gap),v0:out(v0),negativeDerivativeGap:out(monotoneGuard),smallRLeading:out(coefficient)});
