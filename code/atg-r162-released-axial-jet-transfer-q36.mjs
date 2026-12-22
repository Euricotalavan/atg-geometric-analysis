// R158: exact detached closed middle band with C2 owner continuations; simultaneous retained center.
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
const Fs=Array.from({length:5},(_,i)=>[neg(Log(ch(I(i)))),z]);
const H=j=>div(ch(I(j)),sh(I(j)));

const r=I('.05'),m=I('.16'),curv=I('.12'),den=add(one,sq(m));
let E=[neg(div(mul(two,m),den)),neg(div(sub(one,sq(m)),den))];
const lambda=[null,...[1,2,3,4].map(i=>H(i))],st=[null,...lambda.slice(1).map(h=>{
 let W=sub(mul(r,h),one);
 return [neg(W),sub(mul(neg(div(mul(two,curv),den)),W),h)];
})];
let previous=undefined;
let rows=[];
for(let i=1;i<=4;i++){
 const Q=i===1?[z,r]:Fs[i-1],D=i===1?sub(one,r):one,d=minus(Q,Fs[i]),N=plus(d,sc(E,D)),L=pos(dot(N,E),'L');
 const rho=pos(div(sub(sq(D),dot(d,d)),mul(two,L)),'rho'),R=pos(sub(D,rho),'R');
 const P=plus(Q,sc(E,rho)),eps=i%2===1?1:-1,oriented=x=>eps===1?x:neg(x);
 pos(sub(N[0],I('.0074')),'Nx lower bound');pos(oriented(neg(N[1])),'Ny');pos(oriented(neg(P[1])),'py');
 for(let j=i;j<=4;j++) pos(oriented(add(st[j][0],mul(rho,st[j][1]))),'higher visit W');
 const w0=st[i][1],W=add(st[i][0],mul(rho,w0)),C=add(W,mul(R,w0)),beta=dv(C,mul(R,W)),w=div(W,R);
 pos(oriented(neg(C)),'owner C');
 let adjacent=null;
 if(previous){adjacent=pos(sub(sub(lambda[i-1],lambda[i]),abs(mul(w,previous))),'adjacent product');pos(sub(adjacent,I(['0','0','.052','.00375','.00120'][i])),'strict declared gap bound');}
 for(let j=i;j<=4;j++){
  const oldomega=st[j][1],ww=add(st[j][0],mul(rho,oldomega)), newomega=sub(mul(beta,ww),oldomega);
  st[j]=[add(neg(ww),mul(R,newomega)),newomega];
  const defect=sub(st[j][0],dv(sub(lambda[j],lambda[i]),w));
  if(defect[0]>0n||defect[1]<0n)throw Error('transverse identity mismatch');
 }
 E=unit(minus(Fs[i],P));previous=w;
 rows.push({i,rho:rho.map(fmt),N:N.map(x=>x.map(fmt)),w:w.map(fmt),gap:adjacent?.map(fmt),C:C.map(fmt)});
}
console.log(JSON.stringify(rows));