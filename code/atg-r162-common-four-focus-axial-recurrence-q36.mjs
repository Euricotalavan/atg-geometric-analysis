// R162: exact common four-focus axial one-parameter recurrence.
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


const r=I('.05'),m=I('.16'),eNorm=add(one,sq(m));let Q=[z,r],E=[neg(div(mul(two,m),eNorm)),neg(div(sub(one,sq(m)),eNorm))],base=r;
const geom=[null],hj=[null];
for(let i=1;i<=4;i++){
 const h=div(ch(I(i)),sh(I(i))), V=minus(Q,[neg(Log(ch(I(i)))),z]),D=pos(sub(I(i),base),'actual length budget');
 const L=pos(add(D,dot(V,E)),'actual normal incoming incidence'),rho=pos(div(sub(sq(D),dot(V,V)),mul(two,L)),'positive axial reflected arm'),R=pos(sub(D,rho),'positive axial terminal arm');
 if(i>1)pos(sub(rho,geom[i-1].R),'axial continuation beyond previous marked tip');
 const P=plus(Q,sc(E,rho)),N=plus(V,sc(E,D)),sg=i%2===1?neg:x=>x;
 pos(sg(P[1]),'terminal graph has correct nonzero ordinate');
 pos(sg(N[1]),'correct vertical sign of normal');pos(N[0],'terminal normal points right');
 geom[i]={L,rho,R,N,P,D};
 hj[i]=h;Q=P;E=sc(minus([neg(Log(ch(I(i)))),z],P),div(one,R));base=add(base,rho);
}
function check(G){
 let state=[null];const fs=[];let margin=1000n*S;
 const test=(p,s)=>{pos(p,s);margin=min(margin,p[0]);};
 for(let j=1;j<=4;j++){
  const M=sub(one,mul(r,hj[j]));test(M,'positive first hub speed');
  state[j]=[M,sub(mul(mul(two,G),M),hj[j])];
 }
 for(let i=1;i<=4;i++){
  const X=geom[i],w=[null,null,null,null,null],Sgn=i%2===1?x=>x:neg,CSgn=i%2===1?neg:x=>x;
  for(let j=i;j<=4;j++)w[j]=add(state[j][0],mul(X.rho,state[j][1]));
  test(Sgn(w[i]),'owner W polarity '+i);test(Sgn(w[4]),'last source W polarity among advancing phase rays '+i);
  const C=add(w[i],mul(X.R,state[i][1]));test(CSgn(C),'strict terminal angular curvature sign '+i);
  fs.push({w:w[i].map(fmt),c:C.map(fmt)});
  for(let j=i+1;j<=4;j++){
   const diff=sub(hj[i],hj[j]);
   state[j]=[neg(w[j]),sub(div(w[j],X.R),dv(diff,w[i]))];
  }
 }
 return {fs,margin};
}

const low=q('.111'),high=q('.122'),width=q('.00025');let cells=0,mg=1000n*S;
for(let x=low;x<high;x+=width) {
 const y=min(x+width,high),out=check([x,y]);mg=min(mg,out.margin);cells++;
}
if(cells!==44||mg<=q('.00090069'))throw Error('missing complete signed axial γ band');
const edge=[];
for(const [g,owner] of [['.109','4'],['.124','3']]){
 let err=null;try{check(I(g));}catch(e){err=e.message;}
 if(!err||!err.startsWith('strict terminal angular curvature sign '+owner+':'))throw Error('unexpected edge diagnostic sign '+[g,owner,err]);
 edge.push({gamma:g,owner,failed:err});
}
console.log(JSON.stringify({gamma:['.111','.122'],cells,minSignedMargin:fmt(mg),
 nominal:check(div(I('.12'),eNorm)).fs,edges:edge,
 geometry:geom.slice(1).map(x=>({rho:x.rho.map(fmt),R:x.R.map(fmt),x:x.P[0].map(fmt),y:x.P[1].map(fmt)}))}));
