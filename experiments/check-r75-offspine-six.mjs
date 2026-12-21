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
const c=S(D(sq(L),two),one),E=S(J,two),d0=M(two,S(E,c)),B0=S(one,sq(E));
function calc(k){
const t=D(S(one,sq(S(L,one))),M(two,S(S(L,one),k)));
const en=A(S(J,three),t),y=D(S(sq(t),sq(en)),M(two,S(en,M(k,t))));
const B=D(S(M(d0,y),B0),S(y,one)),b=D(B,four),r=D(A(c,k),M(two,b)),z=A(one,r);
const m=S(A(one,sq(z)),M(M(two,k),z)),n0=A(S(S(one,sq(k)),M(two,b)),M(M(M(two,k),z),b));
const disc=S(sq(n0),M(four,M(m,sq(b)))),w=D(A(n0,R(disc)),M(two,m)),h=R(w),U=A(h,D(b,h)),V=M(z,h);
const Cx=M(four,M(r,w)),x=D(S(B0,Cx),S(d0,Cx)),K=S(M(U,V),k);
const dsq=A(S(A(sq(x),sq(y)),M(M(M(two,k),x),y)),M(M(four,S(M(x,U),h)),S(M(y,V),h)));
return {t,en,y,B,b,r,z,m,n0,disc,w,h,U,V,Cx,x,K,dsq,diff:S(A(S(S(four,x),y),R(dsq)),H)};
}
function show(obj){return Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,v.map(t=>Number(t)/Number(Q))]))}
const left=n('.1295'),right=n('.1301'),step=n('.0000001'),lo=calc([left,left]),hi=calc([right,right]);
if(!(lo.diff[1]<0n&&hi.diff[0]>0n))throw Error('residual sign');
let totals={},count=0;
for(let a=left;a<right;a+=step){
let z=calc([a,a+step]);
if(!(z.t[0]>0n&&z.t[1]<Q&&z.x[0]>Q&&z.x[1]<2n*Q&&z.y[0]>Q&&z.y[1]<2n*Q&&z.h[0]>0n&&z.U[0]>z.h[1]&&z.U[1]<Q&&z.V[0]>z.h[1]&&z.V[1]<Q&&z.K[0]>0n&&z.B[0]>0n&&z.disc[0]>0n))throw Error('geometry '+JSON.stringify(show(z)));
if(!(z.en[0]>0n&&A(I(0),A(E,[z.x[0],z.x[0]]))[0]>0n&&A(E,[z.y[0],z.y[0]])[0]>0n))throw Error('sign in square comparison');
for(const [k,v] of Object.entries(z)){if(!totals[k])totals[k]=v;else totals[k]=[mm([totals[k][0],v[0]])[0],mm([totals[k][1],v[1]])[1]]}count++;
}
console.log(({count,left:show({diff:lo.diff}),right:show({diff:hi.diff}),whole:show({t:totals.t,x:totals.x,y:totals.y,h:totals.h,U:totals.U,V:totals.V})}));
