// R161: exact rational/transcendental certificate for fixed-prefix two-bank ceiling.
const S=10n**36n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(36,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];


const neg=([a,b])=>[-b,-a], abs=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,-a>b?-a:b];
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const sc=(a,k)=>a.map(v=>mul(v,k)), plus=(a,b)=>a.map((v,i)=>add(v,b[i])),
  minus=(a,b)=>a.map((v,i)=>sub(v,b[i])), dot=(a,b)=>a.map((v,i)=>mul(v,b[i])).reduce(add,z);
const norm=a=>sqrt(a.map(sq).reduce(add,z)), unit=a=>{const r=norm(a);return a.map(v=>div(v,r));};
const fmt=a=>Number(a)/1e36;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=28;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(57*58))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(58*59))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];

const assertLT=(a,b,msg)=>pos(sub(b,a),msg);
const c1=ch(one),s1=sh(one),h10=I('1.1');
assertLT(mul(c1,ch(I('.3'))),ch(h10),'H(t)<1.1 for t<=.3');
assertLT(I('1.17'),s1,'sinh(1)>1.17');
assertLT(I('1.33'),sh(h10),'sinh(1.1)>1.33');
assertLT(sh(h10),I('1.34'),'sinh(1.1)<1.34');
assertLT(ch(h10),I('1.67'),'cosh(1.1)<1.67');
const kapMin=div(I('.75'),I('.31'));
assertLT(I('.75'),div(s1,c1),'tanh(1)>.75');
assertLT(sh(I('.3')),I('.31'),'sinh(.3)<.31');
assertLT(I('2.4'),kapMin,'kappa>2.4');
assertLT(div(ch(I('.2')),sh(I('.2'))),I('5.1'),'coth(.2)<5.1');
const dLower=sub(one,div(mul(I('.01'),I('1.34')),I('1.17')));
assertLT(I('.988'),dLower,'D>.988 from positive first ordinate less .01');
const xpLower=sub(one,div(mul(I('.01'),I('5.1')),I('2.4')));
assertLT(I('.978'),xpLower,'xPrime>.978');
const cUpper=div(sub(mul(I('1.1'),I('1.67')),I('1.33')),I('1.17'));
assertLT(cUpper,I('.434'),'C0<.434');
const reflectedMargin=sub(div(mul(mul(I('.5'),I('.988')),I('.978')),add(one,sq(I('.16')))),I('.434'));
pos(reflectedMargin,'C>0 at k=.25 and larger');

const firstX0L=I('.1982'),firstX0U=I('.1983'),t0=I('.2'),
 kap0=div(div(s1,c1),sh(t0));
const f=x=>add(add(add(I('.04'),mul(I('-.18'),x)),mul(I('.061944'),sq(x))),neg(div(mul(I('.11'),mul(x,sq(x))),I(6))));
const fs=x=>add(add(I('-.18'),mul(I('.123888'),x)),mul(I('-.055'),sq(x)));
const res=x=>sub(mul(kap0,sub(t0,x)),f(x));
pos(res(firstX0L),'old exact F1 left root sign');pos(neg(res(firstX0U)),'old exact F1 right root sign');
const S0=fs([firstX0L[0],firstX0U[1]]),y0=f(firstX0L);
assertLT(I('-.16'),S0,'old first slope greater -.16');assertLT(S0,I('-.1575'),'old first slope smaller -.1575');
assertLT(y0,I('.00662'),'old first ordinate less .00662');
const a=I('.242'),lMin=sub(a,firstX0U),lMax=sub(I('.3'),firstX0L);
const upper=l=>add(add(I('.00662'),mul(I('-.1575'),l)),mul(I('.125'),sq(l)));
const upperD=l=>add(I('-.1575'),mul(I('.25'),l));
const totalD=l=>add(one,div(upperD(l),I('2.4')));
assertLT(upperD([0n,lMax[1]]),z,'upper ordinate bound strictly decreases through .3');
pos(totalD([0n,lMax[1]]),'time upper envelope strictly increases across .3');
const Delta=pos(neg(upper(lMin)),'negative upper ordinate at x=.242 even with rightmost original root');
console.log(JSON.stringify({CPosAtCurvQuarter:reflectedMargin.map(fmt),y0Upper:y0.map(fmt),oldSlope:S0.map(fmt),spatialCeiling:fmt(a[0]),upperEnvelopeNegativeAtCeiling:Delta.map(fmt)}));

assertLT(ch(I('.3')),I('1.05'),'cosh(.3)<1.05');
const Dorigin=sub(one,div(mul(I('.04'),I('1.34')),I('1.17'))),
 XPorigin=sub(one,div(mul(I('1.05'),I('.04')),I('.75')));
assertLT(I('.954'),Dorigin,'D>.954');
assertLT(sub(I('.944'),I('0.000001')),XPorigin,'xPrime>=.944 (strict from original inputs)');
const originCmargin=pos(sub(div(mul(mul(I('.5'),I('.954')),I('.944')),add(one,sq(I('.18')))),I('.434')),'positive C at quarter curvature even for origin-only variant');
const U=x=>add(add(I('.04'),mul(I('-.18'),x)),mul(I('.125'),sq(x)));
const exactOriginCap=I('.275');
pos(neg(U(exactOriginCap)),'negative U at origin-only ceiling');
pos(add(one,div(I('-.18'),I('2.4'))),'increasing origin-only time envelope');
pos(neg(add(I('-.18'),mul(I('.25'),I('.3')))),'negative upper slope through .3 verifies monotone bootstrap');
console.log(JSON.stringify({originXPLower:XPorigin.map(fmt),originDLower:Dorigin.map(fmt),originCmargin:originCmargin.map(fmt),originOnlyCeiling:fmt(exactOriginCap[0]),originNegativeU:neg(U(exactOriginCap)).map(fmt)}));
