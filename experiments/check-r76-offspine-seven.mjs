// Outward-rounded fixed-point certificate for the six-mark off-spine witness.
// All decisions use BigInt; decimal conversion is only for the final report.
const Q=10n**28n;
function n(s){s=String(s);let sign=1n;if(s[0]=='-'){sign=-1n;s=s.slice(1)}let [a,b='']=s.split('.');return sign*(BigInt(a||'0')*Q+BigInt(b.padEnd(28,'0')))}
function I(a,b=a){return [n(a),n(b)]}
const A=(x,y)=>[x[0]+y[0],x[1]+y[1]],S=(x,y)=>[x[0]-y[1],x[1]-y[0]];
function F(x,y){if(y<0n)return F(-x,-y);let t=x/y;if(x<0n&&x%y)t--;return t}
const C=(x,y)=>-F(-x,y),mm=(xs)=>[xs.reduce((a,b)=>a<b?a:b),xs.reduce((a,b)=>a>b?a:b)];
const M=(x,y)=>{const t=mm(x.flatMap(a=>y.map(b=>a*b)));return [F(t[0],Q),C(t[1],Q)]};
const D=(x,y)=>{if(y[0]<=0n&&y[1]>=0n)throw Error('zero denominator');return [mm(x.flatMap(a=>y.map(b=>F(a*Q,b))))[0],mm(x.flatMap(a=>y.map(b=>C(a*Q,b))))[1]]};
function si(x){if(x<0n)throw Error('negative sqrt '+x);if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let b=(a+x/a)/2n;if(b>=a)return a;a=b}}
const R=(x)=>{let a=si(x[0]*Q),b=si(x[1]*Q);return [a,b*b===x[1]*Q?b:b+1n]};
const sq=(x)=>M(x,x),one=I(1),two=I(2),three=I(3),four=I(4);
function cosh(x){let t=one,w=one;for(let j=1;j<=30;j++){t=D(M(t,sq(x)),I((2*j)*(2*j-1)));w=A(w,t)}return [w[0],w[1]+t[1]]} // for x<=4 the remaining positive tail is smaller than term 30
const L=I('1.51337400659650','1.51337400659651'),J=I('2.44442894986105','2.44442894986106'),H=I('3.34190244818927','3.34190244818928');
const ts=[sq(cosh(one)),M(cosh(one),cosh(two)),sq(cosh(two))];
for(let j=0;j<3;j++){let v=[L,J,H][j],l=cosh([v[0],v[0]]),u=cosh([v[1],v[1]]);if(!(l[1]<ts[j][0]&&ts[j][1]<u[0]))throw Error('h enclosure')}
const c=S(D(sq(L),two),one);
const k=I('0.04549','0.04550');
const phi=(r)=>D(M(two,sq(A(one,r))),S(one,r));
if(!(phi([k[0],k[0]])[1]<sq(L)[0]&&sq(L)[1]<phi([k[1],k[1]])[0]))throw Error('k bracket');
const t=D(S(one,sq(S(L,one))),M(two,S(S(L,one),k)));
const U=R(D(A(one,k),two)), h=S(U,R(D(A(c,k),two)));
const e=A(S(J,three),t),u=D(S(sq(t),sq(e)),M(two,S(e,M(k,t))));
const rr=A(S(A(sq(u),one),M(M(two,k),u)),M(M(four,S(M(u,U),h)),S(U,h)));
const Jpred=A(S(two,u),R(rr));
if(!(Jpred[0]>J[1]))throw Error('unproved off-spine mismatch');
function show(x){return x.map(t=>Number(t)/Number(Q))}
console.log({t:show(t),u:show(u),Jpred:show(Jpred),J:show(J)});
