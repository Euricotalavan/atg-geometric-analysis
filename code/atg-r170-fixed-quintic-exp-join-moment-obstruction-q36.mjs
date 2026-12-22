// R168c feasibility runner: reselected quintic, all inside genuine owners; prospective [0,.30].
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
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=35;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(73));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
}
const LN2=logNear(two);
function logAt(x){
 if(x<S)throw Error('non-positive log branch');
 let X=[x,x],k=0;
 while(X[1]>2n*S){X=div(X,two);k++;}
 return add(logNear(X),mul(I(k),LN2));
}
const Log=x=>[logAt(x[0])[0],logAt(x[1])[1]];
const acosh=x=>Log(add(x,sqrt(sub(sq(x),one))));

const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const J=([x,y])=>[neg(y),x];

const t=I('.71'), L=I('1.09'), V=I('-.30182'),Q=I('.31750'),W=I('-.53144'),F=I('1.18513'),G=I('-1.89660');
const r=I('.24'), rate=I('1.12'), z1=mul(rate,I('1.8')),
 y1=div(r,add(ch(z1),sh(z1))), s1=neg(mul(rate,y1));
const coeff=[V,Q,W,F,G],factY=[1,2,6,24,120],factS=[1,1,2,6,24];
let y0=r,s0=z,pw=one;
for(let j=0;j<coeff.length;j++){
 s0=add(s0,div(mul(coeff[j],pw),I(factS[j])));pw=mul(pw,t);
 y0=add(y0,div(mul(coeff[j],pw),I(factY[j])));
}
const change=pos(sub(s1,s0),'positive change slope'),A=pos(sub(sub(y1,y0),mul(s0,L)),'target moment'),loss=sub(mul(L,change),A);
pos(sub(I('.15'),change),'mass fits before .30 with half cap');
const gap=pos(sub(sq(change),loss),'weighted moment impossible under initial half cap');
pos(sub(I('.084'),y0),'left maximum height');pos(sub(I('.16'),neg(s0)),'left maximum slope magnitude');
pos(y1,'positive right prescribed height');pos(neg(s1),'negative endpoint slope');

const HOne=ch(one),SOne=sh(one),th=div(SOne,HOne),maxT=I('1.21'),Hmax=I('1.75');
pos(sub(th,I('.75')),'tanh 1>.75');
pos(sub(I('1.53'),sh(maxT)),'sinh t<1.53');
pos(sub(I('1.83'),ch(maxT)),'cosh t<1.83');
pos(sub(ch(Hmax),mul(ch(maxT),HOne)),'h_1(t)<1.75');
pos(sub(I('.20'),div(mul(I('.084'),I('1.53')),I('.75'))),'positive root right sign');
pos(sub(div(I('.75'),I('1.53')),I('.16')),'first inward transversality bound');
const xFloor=sub(one,div(mul(I('.084'),I('1.83')),I('.75')));
pos(sub(xFloor,I('.795')),'first advancing bound');
pos(sub(sq(I('.22')),add(sq(I('.084')),sq(I('.2')))),'first physical arm below .22');
pos(sub(one,mul(I('.22'),div(I(4),I(3)))),'positive reflected M guard');
let mC=0n;
for(let j=0;j<12;j++){
 const lo=add(one,div(I(j),I(16))),hi=add(one,div(I(j+1),I(16)));
 const up=div(mul(SOne,sub(mul(hi,ch(hi)),sh(hi))),sq(sh(lo)));
 pos(sub(I('.42'),up),'directed C0 cap cell '+j);mC=max(mC,up[1]);
}
const K=div(mul(I('.42'),add(one,sq(I('.16')))),mul(two,mul(I('.78'),I('.795'))));
pos(sub(I('.35'),K),'intrinsic regular downward F1 cap below .35');
const p0=neg(s0),width=I('.3'),M=I('.35');
const momentLower=sub(mul(width,change),div(mul(M,sq(width)),two));
const strongGap=pos(sub(momentLower,loss),'strong partial-span weighted moment separation');
function necessary(B){
 const q=mul(rate,B),v=div(I('.24'),add(ch(q),sh(q)));
 const J=sub(y0,mul(v,add(one,mul(rate,sub(B,t)))));
 const mass=sub(p0,mul(rate,v));
 return sub(J,sub(mul(width,mass),div(mul(M,sq(width)),two)));
}
const left=necessary(I('2.07348')),right=necessary(I('2.07349'));
pos(neg(left),'necessary cutoff still fails at 2.07348');pos(right,'sign crosses before 2.07349');
console.log(JSON.stringify({strongGap:strongGap.map(fmt),necessaryB:['2.07348','2.07349'],brackets:[left.map(fmt),right.map(fmt)]}));
console.log(JSON.stringify({R170FrozenJetMomentObstruction:true,left:[y0.map(fmt),s0.map(fmt)],right:[y1.map(fmt),s1.map(fmt)],S:change.map(fmt),A:A.map(fmt),
weightedMinimum:sq(change).map(fmt),weightedRequired:loss.map(fmt),separation:gap.map(fmt),C0Upper:fmt(mC),kUpper:K.map(fmt)}));
