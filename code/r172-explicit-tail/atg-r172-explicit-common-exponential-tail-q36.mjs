// Q36 exact eventual optical enclosure. All divisions and elementary functions outward.
// t≥2,000,000 gives τ≤5e−7; u=e^(-2t), z=e^(-.12t)≤1e−30.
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

const box=(a,b)=>[q(a),q(b)];
function ep(x){
 if(x[0]<0n||x[1]>S)throw Error('exp+ range');
 let a=one,T=one;for(let i=1;i<=36;i++){a=div(mul(a,x),I(i));T=add(T,a)}
 return [T[0],T[1]+2n*div(mul(a,x),I(37))[1]]
}
const em=x=>div(one,ep(x));
const half=I('.5'),four=I(4), b=I('1.12'),r=I('.24');
const ts = [null,['.165115093'],['.180515554','.324167878'],['.182518730','.356185388','.301680518']];
function compute(asString, produce=true){
 const tau=box('0',asString),u=box('0','.000000000000000000000000000001'),
        Z=u;
 const guards={};function gt(x,lab){pos(x,lab);guards[lab]=x.map(fmt);return x;}
 const stage=[],hits=[];
 const summarize=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,Array.isArray(v)?v.map(fmt):v]));
 function gnorm(uVert){return sqrt(sub(one,mul(u,sq(uVert))))}
 function trans(XP,YP,e,ex){return sub(mul(YP,ex),mul(XP,e))}
 function flip(s,e,ex){
   const a=div(mul(two,add(ex,mul(mul(u,s),e))),add(one,mul(u,sq(s))));
   const e2=sub(mul(s,a),e),ex2=sub(a,ex);gt(neg(ex2),'reflection still left');
   return [e2,neg(gnorm(e2))];
 }
 for(let j=1;j<=4;j++){
  const jj=I(j),c=Log(ch(jj)), k=div(sh(jj),ch(jj)), C=div(one,sq(ch(jj)));
  const d2=sub(sq(add(one,u)),mul(four,mul(u,C))),d=sqrt(d2);
  let ein=div(mul(two,k),d),exin=neg(div(sub(one,u),d));
  let omegain=div(mul(mul(two,k),add(one,u)),d2);
  // True smaller first hit: delta exp(-b delta)=r z(1-u)/(2k), delta ∈ [0,z].
  gt(sub(em(mul(b,Z)),div(r,mul(two,k))),'first delta endpoint');
  gt(sub(one,mul(b,Z)),'first hit level derivative');
  const delta=Z,xi=neg(delta);
  const eta=div(mul(mul(two,k),delta),sub(one,u));
  const s=neg(mul(b,eta)),curv=mul(sq(b),eta);
  const xp=div(sub(one,div(mul(delta,add(one,u)),sub(one,u))),sub(one,mul(b,delta)));
  const yp=mul(s,xp);
  let [e,ex]=flip(s,ein,exin);
  let om=sub(div(mul(two,mul(curv,xp)),add(one,mul(u,sq(s)))),omegain);
  let P={x:xi,y:eta,xp,yp};
  let cost=div(div(mul(delta,sq(ein)),neg(exin)),sub(one,exin));
  for(let i=1;i<j;i++){
   const old=stage[i], sig=i%2?neg(one):one;
   const get=D=>{
     const x=add(D,old.x), y=mul(em(D),old.y), ss=mul(em(D),old.s), cc=mul(em(D),old.k);
     const score=mul(sig,sub(mul(ex,sub(y,P.y)),mul(e,sub(x,P.x))));
     return {x,y,s:ss,k:cc,score};
   };
   const cc=q(ts[j-1][i-1]);let D=undefined,proof=[];
   for(let step=0;step<=28;step++){
     const rad=q('.000000002')*(2n**BigInt(step));
     if(cc-rad<=0n || cc+rad>=S)break;
     const l=[cc-rad,cc-rad],v=[cc+rad,cc+rad],RL=get(l).score, RR=get(v).score;
     if(RL[0]>0n&&RR[1]<0n){D=[l[0],v[1]];proof=[RL,RR];break;}
   }
   if(!D)throw Error('strict bracket missing '+j+' '+i);
   const hit=get(D);
   const cov=sub(mul(hit.s,ex),e);
   gt(neg(mul(sig,cov)),'inward owner '+j+'/'+i);
   const len=gt(div(sub(P.x,hit.x),neg(ex)),'forward owner '+j+'/'+i);
   const num=add(trans(P.xp,P.yp,e,ex),mul(len,om));
   const xnew=gt(dv(num,cov),'positive station velocity '+j+'/'+i);
   const ynew=mul(hit.s,xnew);
   cost=add(cost,div(mul(len,sq(e)),sub(one,ex)));
   [e,ex]=flip(hit.s,e,ex);
   om=sub(div(mul(two,mul(hit.k,xnew)),add(one,mul(u,sq(hit.s)))),om);
   P={x:hit.x,y:hit.y,xp:xnew,yp:ynew};
   hits.push({j,i,D:D.map(fmt),scoreL:proof[0].map(fmt),scoreR:proof[1].map(fmt),
    cov:cov.map(fmt),len:len.map(fmt),xnew:xnew.map(fmt)});
  }
  // Delta_* = log((1+u+d)/2)/u, without dividing by u.
  const f=mul(half,add(one,div(add(sub(two,mul(four,C)),u),add(one,d))));
  gt(f,'positive logarithmic budget');
  const db=[div(f,add(one,mul(u,f)))[0],f[1]];
  const B=sub(db,cost);
  const AX=add(one,mul(tau,sub(add(c,P.x),one))),AD=add(AX,mul(mul(tau,u),B));
  const v=div(sq(e),sub(one,ex));
  const L=gt(add(add(mul(tau,B),mul(AX,v)),mul(tau,mul(P.y,e))),'positive L '+j);
  const rho=gt(div(sub(mul(B,add(AD,AX)),mul(tau,sq(P.y))),mul(two,L)),'positive rho '+j);
  gt(sub(AD,mul(tau,rho)),'unsquared positive last leg '+j);
  const nx=gt(add(mul(AX,v),mul(mul(tau,B),ex)),'rightward normal '+j);
  const ny=add(mul(tau,P.y),mul(AD,e));
  const sig=j%2?neg(one):one;
  gt(mul(sig,ny),'oriented vertical normal '+j);
  const N2=add(sq(ny),mul(u,sq(nx))), sx=dv(neg(nx),ny);
  const M=trans(P.xp,P.yp,e,ex), W=add(M,mul(rho,om)), O=add(mul(tau,M),mul(AD,om));
  const XP=gt(div(neg(mul(ny,W)),L),'positive terminal station '+j),
        gm=div(mul(L,O),N2);
  gt(mul(sig,gm),'oriented gamma '+j);
  const k2=div(mul(add(one,mul(u,sq(sx))),gm),XP);
  const xx=add(P.x,mul(rho,ex)), yy=add(P.y,mul(rho,e));
  gt(mul(sig,yy),'oriented signed terminal height '+j);
  gt(add(xx,I(5)),'terminal station exceeds t−5 '+j); gt(neg(xx),'terminal station below t '+j);
  gt(sub(two,abs(yy)),'terminal scaled height below 2 '+j); gt(sub(two,abs(sx)),'terminal scaled slope below 2 '+j);
  stage[j]={x:xx,y:yy,s:sx,k:k2,xp:XP,nx,ny,rho,gm};
 }
 const result={box:asString,stages:stage.slice(1).map(summarize),hits,guards};
 if(produce)console.log(JSON.stringify(result));
 return result;
}

compute('.0000005');
