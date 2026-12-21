// R144: exact compactified t≥8 tail signs for the two-priced-bank second X magnitude.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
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
const fmt=a=>Number(a)/1e54;
function pos(x,msg){if(x[0]<=0n)throw Error(msg+': '+x.map(fmt));return x;}
function coshsinh(x){
 const p=abs(x);
 if(p[1]>12n*S)throw Error('cosh/sinh range');
 const xx=sq(p);let a=one,b=p,A=a,B=b;
 for(let k=1;k<=52;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(105*106))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(106*107))[1]];
 if(x[1]<0n)B=neg(B);else if(x[0]<0n)B=[-B[1],B[1]];
 return [A,B];
}
const ch=x=>coshsinh(x)[0],sh=x=>coshsinh(x)[1];
function logNear(x){
 if(x[0]<S-1n||x[1]>2n*S+1n)throw Error('atanh log range');
 let w=div(sub(x,one),add(x,one)), w2=sq(w),p=w,t=w;
 for(let k=1;k<=62;k++){p=mul(p,w2);t=add(t,div(p,I(2*k+1)));}
 let r=div(mul(p,w2),I(127));return [2n*t[0]-4n*abs(r)[1],2n*t[1]+4n*abs(r)[1]];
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
const a=I(1), b=I(2), ca=Log(ch(a)), cb=Log(ch(b)), FA=[neg(ca),z], FB=[neg(cb),z];
const chA=ch(a),shA=sh(a),chB=ch(b),shB=sh(b);

const wc=t=>{const [c,s]=coshsinh(t);return div(one,add(c,s));};
const ta=div(shA,chA),tb=div(shB,chB), ia2=div(one,sq(chA)),ib2=div(one,sq(chB));
function logc(x){
 // 2/(2+x) * (atanh(v)/v), v=x/(2+x).
 if(x[0]<0n||x[1]>S)throw Error('logc range '+x.map(fmt));
 const d=add(two,x),v=div(x,d),q=sq(v);let p=one,y=one;
 for(let i=1;i<=45;i++){p=mul(p,q);y=add(y,div(p,I(2*i+1)));}
 const tail=div(mul(p,q),I(93));y=[y[0],y[1]+2n*tail[1]];
 return mul(div(two,d),y);
}

function scaled(T,delta,u,c,k,i2){
 const A=add(one,mul(T,sub(add(delta,c),one))),B=sub(one,u),k2=sq(k);
 const S0=pos(sqrt(add(sq(B),mul(I(4),mul(u,k2)))),'scale cosine');
 const e0=div(mul(two,k2),add(B,S0)),f=mul(u,e0),E=add(one,f),X=div(mul(u,i2),E);
 const Ds=mul(e0,logc(f)),H=add(A,mul(T,mul(u,Ds)));
 const Cos=div(B,S0),Q=div(mul(two,k),sub(E,X)),Vp=div(sq(Q),add(one,Cos));
 const G=add(mul(T,Ds),mul(A,Vp));
 const R=div(mul(Ds,add(mul(two,A),mul(T,mul(u,Ds)))),mul(two,G));
 const m=div(sub(mul(H,Vp),mul(T,Ds)),mul(H,Q));
 const hv=div(add(E,X),sub(E,X)),Xp=div(mul(mul(sq(Q),H),sub(one,mul(R,hv))),G);
 const gam=div(mul(div(G,H),sub(add(E,X),div(mul(T,sub(E,X)),H))),mul(mul(two,k),add(one,mul(u,sq(m)))));
 return {A,H,Cos,Q,Vp,R,m,Xp,gam,S0,Ds};
}
const u=[0n,q('.000000113')];
if(sq(wc(I(8)))[1]>=u[1])throw Error('tail exponential threshold');
function calc(T,d){
 const nu=wc(d),A=scaled(T,d,mul(u,sq(nu)),ca,ta,ia2), B=scaled(T,z,u,cb,tb,ib2);
 const Y=mul(nu,mul(A.R,A.Q));
 return {v:sub(mul(Y,B.Cos),mul(sub(mul(A.R,A.Cos),d),B.Q)),nu,A,B,Y};
}
// Find a common certified bracket by (monotone at true data) endpoint sign checks.
// Floating point is optional for seed selection only; every use is independently checked.
function probeFloat(T,d){
 const c=Math.log(Math.cosh(1)),k=Math.tanh(1),qa=2*k,qb=2*Math.tanh(2),
   aa=1+T*(d+c-1),r=k*k*aa/(T*k*k+2*aa*k*k),y=Math.exp(-d)*r*qa;
 return y+(d-r)*qb;
}
function bracket(T) {
 const t=fmt((T[0]+T[1])/2n);
 let a=0,b=1;
 for(let k=0;k<40;k++){const m=(a+b)/2;if(probeFloat(t,m)>0)b=m;else a=m}
 const m=q(((a+b)/2).toFixed(12));
 let rad=q('.00001');
 for(let k=0;k<15;k++){
  const l=max(0n,m-rad),u=min(S,m+rad);
  if(calc(T,[l,l]).v[1]<0n&&calc(T,[u,u]).v[0]>0n)return [l,u];
  rad=rad*3n/2n+1n;
 }
 return null;
}
function cert(T){
 const D0=bracket(T);if(!D0)return null;
 const {nu,A,B,Y}=calc(T,D0),ell=div(Y,B.Q),beta=neg(div(mul(B.Q,add(one,u)),B.S0)),m=mul(nu,A.m);
 const qx=div(add(B.Q,mul(ell,beta)),sub(B.Q,mul(m,B.Cos)));
 const omega=add(beta,mul(two,mul(nu,mul(A.gam,div(qx,A.Xp)))));
 const J=add(one,mul(u,sq(m)));
 const Ex=div(neg(add(mul(sub(one,mul(u,sq(m))),B.Cos),mul(two,mul(u,mul(m,B.Q))))),J);
 const Ey=div(sub(mul(two,mul(m,B.Cos)),mul(sub(one,mul(u,sq(m))),B.Q)),J);
 const ex=div(sq(Ey),sub(one,Ex));
 const D=sub(B.H,mul(T,ell)),dx=sub(B.A,mul(T,mul(ell,B.Cos))),aa=sub(B.Ds,mul(ell,B.Vp));
 const L=add(mul(T,aa),add(mul(dx,ex),mul(T,mul(Y,Ey))));
 const rho=div(sub(mul(aa,add(D,dx)),mul(T,sq(Y))),mul(two,L));
 const M=neg(mul(qx,add(Ey,mul(m,Ex))));
 return [neg(add(mul(T,Y),mul(D,Ey))),add(M,mul(rho,omega)),neg(add(mul(T,M),mul(D,omega))),rho,sub(D,mul(T,rho)),qx,L,D0];
}
const r=div(one,I(9))[1],stack=[[0n,r]],minima=Array(7).fill(S*100n);
let leaves=0,total=0,maxd=0n,mind=S;
while(stack.length){
 if(++total>8000)throw Error('tail budget');
 const T=stack.pop();let v;try{v=cert(T)}catch(err){v=null;}
 if(v&&v.slice(0,7).every(x=>x[0]>0n)){
  leaves++;for(let i=0;i<7;i++)minima[i]=min(minima[i],v[i][0]);
  mind=min(mind,v[7][0]);maxd=max(maxd,v[7][1]);continue;
 }
 const m=(T[0]+T[1])/2n;if(T[1]-T[0]<S/10000000n)throw Error('unresolved tail '+T.map(fmt)+' '+v?.map(x=>x.map(fmt)));
 stack.push([T[0],m],[m,T[1]]);
}
if(minima[0]<=q('.6172')||minima[1]<=q('.2278')||minima[2]<=q('.5292'))throw Error('designated margin');
console.log(JSON.stringify({tailLo:8,leaves,total,lower:minima.map(fmt),deltaHull:[mind,maxd].map(fmt),tauMax:fmt(r),uMax:fmt(u[1])}));
