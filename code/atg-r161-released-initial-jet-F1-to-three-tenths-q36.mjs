// R161: positive reselected two-bank F1 family, through t=.3.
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

const c=I('.06'),aa=I('.05'),m=I('.16'),kapInv0=div(ch(one),sh(one)),F=[neg(Log(ch(one))),z];
const at=(a,b)=>[a[0],b[1]];
const f=x=>add(sub(aa,mul(m,x)),mul(c,sq(x)));
const slope=x=>sub(mul(mul(two,c),x),m);
const assertLT=(a,b,label)=>pos(sub(b,a),label);
const chart=at(z,I('.3'));
assertLT(slope(chart),z,'first actual profile decreasing');
pos(f(I('.3')),'first actual profile strictly positive to endpoint');
assertLT(mul(mul(aa,ch(I('.3'))),kapInv0),one,'true first residual at x=0 is negative for t>0');
assertLT(mul(mul(m,sh(I('.3'))),kapInv0),one,'unique true first root and positive x denominator');
function first(T){
 const kInv=mul(sh(T),kapInv0), A=mul(c,kInv),B=sub(one,mul(m,kInv)),D=sub(mul(aa,kInv),T);
 return div(neg(mul(two,D)),add(B,sqrt(pos(sub(sq(B),mul(I(4),mul(A,D))),'strict first root discriminant'))));
}
let glo=1000n*S;
const cert=(a,tag)=>{const b=pos(a,tag);glo=min(glo,b[0]);return b};
function row(T){
 const H=acosh(mul(ch(one),ch(T))),S0=sh(H),K0=mul(sh(T),kapInv0),
  X=at(first([T[0],T[0]]),first([T[1],T[1]])),Y=f(X),g=slope(X),Q=[X,Y],
  Ein=[neg(div(mul(ch(one),sh(T)),S0)),div(sh(one),S0)],N1=[neg(g),one],
  E=minus(Ein,sc(N1,div(mul(two,cert(dot(N1,Ein),'true first inward incidence')),dot(N1,N1)))),
  ell=cert(div(Y,Ein[1]),'positive true first arm'), D=cert(sub(H,ell),'positive remaining budget'),
  xPrime=cert(div(sub(one,mul(mul(ch(T),Y),kapInv0)),add(one,mul(g,K0))),'positive velocity of true first hit'),
  V=[xPrime,mul(g,xPrime)], v=minus(Q,F),
  L=cert(add(D,dot(v,E)),'positive terminal inward score'),
  rho=cert(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive reflected arm'),
  rem=cert(sub(D,rho),'positive true last arm'),
  P=plus(Q,sc(E,rho)), N=plus(v,sc(E,D));
 cert(N[0],'rightward true terminal normal');cert(neg(N[1]),'downside true terminal normal');cert(neg(P[1]),'negative true terminal ordinate');
 const angIn=div(mul(sh(one),ch(H)),sq(S0)),aRate=div(mul(I('.12'),xPrime),add(one,sq(g))),
  w=sub(mul(two,aRate),angIn),
  C0=div(mul(sh(one),sub(mul(H,ch(H)),S0)),sq(S0)),
  C=joinC(add(dot(V,J(E)),mul(D,w)),sub(mul(mul(two,D),aRate),C0)),
  W=cert(sub(C,mul(rem,w)),'positive terminal forward variation'),
  XP=cert(div(neg(mul(N[1],W)),L),'positive terminal abscissa velocity'),
  SG=cert(neg(div(mul(L,C),dot(N,N))),'correct signed K2 terminal angular derivative');
 return {X,Y,P,N,L,ell,rho,rem,XP,SG};
}
function joinC(U,V){const C=[max(U[0],V[0]),min(U[1],V[1])];if(C[0]>C[1])throw Error('empty invariant intersection');return C;}
const list=[[q('0'),q('.3'),0]], got=[];
let visits=0,minAll=1000n*S,minXP=1000n*S,minSG=1000n*S,maxDepth=0;
while(list.length){
 const [l,r,d]=list.pop(),h=(l+r)/2n;glo=1000n*S;visits++;
 try{const R=row([l,r]);minAll=min(minAll,glo);minXP=min(minXP,R.XP[0]);minSG=min(minSG,R.SG[0]);maxDepth=Math.max(maxDepth,d);got.push([l,r,glo]);}
 catch(e){if(d>=15)throw Error('closed F1 cover failed '+[l,r].map(fmt)+' '+e.message);list.push([h,r,d+1],[l,h,d+1]);}
}
if(visits!==2*got.length-1||got[0][0]!==0n||got.at(-1)[1]!==q('.3')||got.some((c,i)=>i>0&&c[0]!==got[i-1][1]))throw Error('cover mismatch');
console.log(JSON.stringify({scopedF1ActualTwoBankClosed:true,visits,leaves:got.length,maxDepth,minAll:fmt(minAll),minXP:fmt(minXP),minSG:fmt(minSG),
 endpoints:[z,I('.3')].map(t=>{const p=row(t);return{t:fmt(t[0]),Q:[p.X,p.Y].map(a=>a.map(fmt)),P:p.P.map(a=>a.map(fmt))};})}));
