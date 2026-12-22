// R175 mirror obstruction and alternative origin lens, directed Q36.
// R175 actual initial source release and true regenerated F1/F2/F3; no preserved unused old charts.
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
const r=I('0.24101414'),m=I('0.30118637'),P0=[z,r],eta=add(one,sq(m)),g=div(I('0.32064740'),eta);
const E0=[neg(div(mul(two,m),eta)),neg(div(sub(one,sq(m)),eta))];
const old=[null];
let mg=100n*S;
function check(x,tag){pos(x,tag);mg=min(mg,x[0]);return x;}
for(let j=1;j<=4;j++){
 const sg=j%2===1?1:-1;
 const oriented=(v,s=sg)=>s>0?v:neg(v);
 let Q=P0,e=E0,base=r;
 const qp=check(sub(one,mul(r,H(j))),'first axial entrance velocity');
 let vel=[qp,neg(mul(m,qp))],omega=sub(mul(two,mul(g,qp)),H(j));
 for(let i=1;i<j;i++){
  const A=old[i],ell=check(norm(minus(A.p,Q)),'true earlier positive arm');
  const tr=sub(mul(A.slope,e[0]),e[1]);
  check(oriented(tr,i%2===1?1:-1),'correct inward entry at old graph');
  const xp=check(dv(add(dot(vel,J(e)),mul(ell,omega)),tr),'positive earlier hit velocity');
  vel=[xp,mul(A.slope,xp)];
  omega=sub(mul(two,mul(A.gam,div(xp,A.xp))),omega);
  Q=A.p;e=unit(minus(Fs[i],Q));base=add(base,ell);
 }
 const D=check(sub(I(j),base),'positive remaining budget'),d=minus(Q,Fs[j]);
 const L=check(add(D,dot(d,e)),'positive final denominator');
 const numerator=check(sub(sq(D),dot(d,d)),'positive final numerator');
 const rho=check(div(numerator,mul(two,L)),'positive final hit arm');
 const rem=check(sub(D,rho),'positive unsquared final arm');
 const p=plus(Q,sc(e,rho)),N=plus(d,sc(e,D)),M=dot(vel,J(e));
 const W=add(M,mul(rho,omega)),C=add(M,mul(D,omega));
 check(oriented(neg(p[1])),'matching central and tail height sign');
 check(N[0],'central inward normal strictly rightward');
 check(oriented(neg(N[1])),'matching central and tail normal orientation');
 check(oriented(W),'strict forward graph derivative');
 check(oriented(neg(C)),'strict correct curvature sign');
 const xp=check(dv(neg(mul(N[1],W)),L),'strict increasing terminal abscissa');
 const gam=div(mul(L,C),dot(N,N)),slope=neg(dv(N[0],N[1]));
 if(j>1)check(sub(rho,norm(minus(Fs[j-1],Q))),'new interface contact beyond preceding X focus');
 old[j]={p,N,W,C,xp,gam,slope,rem};
}
void(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0","0","0","0","0","0"],["0","0","0","-.17",".018","0","0"],["0","0","0",".49","-.325","0"],["0","0","0","-.03","0","0"]];
const chart=spec.map(r=>r.map(I)),six=I(6);

const fc=["0.24101414","-0.30118637","0.32064740","-0.53144000","1.17447238","-2.08690347","1.83139070","-2.38990373"].map(I),hz=[["0.37","0.02084775"],["0.62","0.16417705"],["0.85","0.18589593"],["1.00","0.00923905"]].map(([a,b])=>[I(a),I(b)]), fac=[1,1,2,6,24,120,720,5040].map(I);
const oldFn=(x,j)=>{let y=0;const k=["0.24101414","-0.30118637","0.32064740","-0.53144000","1.17447238","-2.08690347","1.83139070","-2.38990373"].map(Number),h=[["0.37","0.02084775"],["0.62","0.16417705"],["0.85","0.18589593"],["1.00","0.00923905"]].map(v=>v.map(Number)),a=[1,1,2,6,24,120,720,5040];for(let i=k.length-1;i>=j;i--)y=y*x+k[i]/a[i-j]; for(const [v,w] of h)if(x>v)y+=w*(x-v)**(4-j)/a[4-j];return y;};
function oldFirst(X,j){
 let y=z;for(let i=fc.length-1;i>=j;i--)y=add(mul(y,X),div(fc[i],fac[i-j]));
 for(const [a,c] of hz) {
  const u=sub(X,a);if(u[1]<=0n)break;
  const h=[max(0n,u[0]),u[1]],p=j===0?sq(sq(h)):j===1?mul(sq(h),h):j===2?sq(h):h;
  y=add(y,div(mul(c,p),fac[4-j]));
 }
 return y;
}


const xCut=I('1.047'),xEnd=I('1.41');
const Qsrc=[oldFirst(xCut,0),oldFirst(xCut,1),oldFirst(xCut,2),I('-.0805'),I('.055'),I('-.02')];
const Fsrc=[oldFn(1.047,0),oldFn(1.047,1),oldFn(1.047,2),-.0805,.055,-.02];
function fn(x,j){
 if(x<=1.047)return oldFn(x,j);
 const a=[1,1,2,6,24,120],h=x-1.047;let v=0;
 for(let k=Fsrc.length-1;k>=j;k--)v=v*h+Fsrc[k]/a[k-j];return v;
}
function pFirst(X,j){
 const c=xCut[0];if(X[1]<=c)return oldFirst(X,j);
 const U=sub([max(c,X[0]),X[1]],xCut);let v=z;
 for(let k=Qsrc.length-1;k>=j;k--)v=add(mul(v,U),div(Qsrc[k],fac[k-j]));
 if(X[0]>=c)return v;
 const u=oldFirst([X[0],c],j);return [min(u[0],v[0]),max(u[1],v[1])];
}
const xx=(a,X)=>sub(X,a[0]);
const rate=I('1.12'),eprofile=X=>div(I('.24'),add(ch(mul(rate,X)),sh(mul(rate,X))));

function yval(a,X){
 if(a===chart[0])return pFirst(X,0);
 const U=xx(a,X),S0=sq(U),p4=sq(S0);
 return add(add(add(add(add(a[1],mul(a[2],U)),div(mul(a[3],S0),two)),div(mul(mul(a[4],S0),U),six)),
   div(mul(a[5]??z,p4),I(24))),div(mul(a[6]??z,mul(p4,U)),I(120)));
}
const slopeF=(a,X)=>{if(a===chart[0])return pFirst(X,1);const U=xx(a,X),S0=sq(U);
 return add(add(add(add(a[2],mul(a[3],U)),div(mul(a[4],S0),two)),div(mul(mul(a[5]??z,S0),U),six)),div(mul(a[6]??z,sq(S0)),I(24)));};
const curv=(a,X)=>{if(a===chart[0])return pFirst(X,2);const U=xx(a,X),S0=sq(U);return add(add(add(a[3],mul(a[4],U)),div(mul(a[5]??z,S0),two)),div(mul(a[6]??z,mul(S0,U)),six));};
const third=(a,X)=>a===chart[0]?pFirst(X,3):add(add(a[4],mul(a[5]??z,xx(a,X))),div(mul(a[6]??z,sq(xx(a,X))),two));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=z,tb=I('1.35'),firstX=range(z,I('1.27'));
const HB=[tb,I('1.35'),I('1.35'),I('1.35')],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);

const capL=[z,I('.33'),I('.15'),I('.17')];
const thalf=sh(HMax);
pos(yval(chart[0],xEnd),'positive physical first graph endpoint');

const a0=chart[0];
let fmin=100n*S;for(let l=0n;l<xEnd[0];l+=S/1000n){const r=min(l+S/1000n,xEnd[0]);fmin=min(fmin,pos(curv(a0,[l,r]),'exact spatial first curvature grid')[0]);}void(JSON.stringify({sourceCurvatureStrict:fmt(fmin),sourceCells:1410}));
pos(neg(slopeF(a0,xEnd)),'strict whole physical first graph decreasing and inward normal correct');
const rangeSlope=range(slopeF(a0,z),slopeF(a0,HMax));

for(let j=1;j<=4;j++){
 const aMax=div(thalf,kj[j]);
 pos(add(one,mul(rangeSlope,[0n,aMax[1]])),'strict scaled first contact residual derivative');
 pos(sub(one,div(mul(r,ch(HMax)),kj[j])),'first owner axial residual signed at x=0 for all t>0');
}
const cache=new Map();

function first(t,j){
 if(t===0n)return z;
 const key=j+':'+t;if(cache.has(key))return cache.get(key);
 const T=[t,t],kinv=div(sh(T),kj[j]),R=X=>sub(add(X,mul(yval(chart[0],X),kinv)),T);

 let a=0n,b=t;pos(neg(R(z)),'left spline root sign');pos(R(T),'right spline root sign');
 const tt=fmt(t),kk=Math.sinh(tt)/Math.tanh(j),f=x=>fn(x,0),f1=x=>fn(x,1);
 let x=tt-kk*f(tt);
 for(let ii=0;ii<6;ii++)x-=(x+kk*f(x)-tt)/(1+kk*f1(x));
 const LL=q((x-2e-14).toFixed(18)),UU=q((x+2e-14).toFixed(18));
 if(LL>0n&&UU<t&&R([LL,LL])[1]<0n&&R([UU,UU])[0]>0n){const v=[LL,UU];cache.set(key,v);return v;}

 for(let i=0;i<75;i++){const m=(a+b)/2n,u=R([m,m]);if(u[1]<0n)a=m;else if(u[0]>0n)b=m;else break;}
 const out=[a,b];cache.set(key,out);return out;
}

const C1=ch(one),S1=sh(one),F=Fs[1];
function oldMirrorAt(T){
 const t=I(T),x=first(t[0],1),y=pFirst(x,0),s=pFirst(x,1),P=[x,y],h=mul(C1,ch(t)),shH=sqrt(pos(sub(sq(h),one),'positive sh H')),
       e=[neg(div(mul(C1,sh(t)),shH)),div(S1,shH)],n=[neg(s),one],D=pos(sub(acosh(h),pos(div(y,e[1]),'positive first arm')),'positive remain'),
       eplus=rRef(e,n),v=minus(P,F),N=plus(v,sc(eplus,D));
 pos(dot(n,e),'true first positive incidence');pos(N[0],'true terminal rightward inward normal');
 pos(neg(N[1]),'true terminal negative inward vertical normal');
 const L=pos(add(D,dot(v,eplus)),'true terminal denominator'),rho=pos(div(sub(sq(D),dot(v,v)),mul(two,L)),'true positive second arm');
 pos(sub(D,rho),'true positive last arm');
 return {p:plus(P,sc(eplus,rho)),N,virtual:plus(F,N)};
}
const fixed=[
 ['origin axial',{p:old[1].p,N:old[1].N,virtual:plus(F,old[1].N)},['1.65','4'],'.0027'],
 ['old physical .60',oldMirrorAt('.60'),['1.54','7.5'],'.00638'],
 ['released-source physical 1.35',oldMirrorAt('1.35'),['1.445','12'],'.0004898']
 ];
const gaps=fixed.map(([description,A,ends,floor])=>{
 const vals=ends.map(tt=>{
  const T=I(tt),H=acosh(mul(C1,ch(T))),v=minus([T,z],A.virtual), G=sub(sq(H),dot(v,v));
  pos(sub(neg(G),I(floor)),'negative reflected-focus obstruction at '+tt);
  return {t:tt,squaredGap:G}; });
 return {description,...A,vals}; });

const R175newAxial=(()=>{
const r=I('.1'),m=I('.1'),P0=[z,r],eta=add(one,sq(m)),g=div(I('.12'),eta);
const E0=[neg(div(mul(two,m),eta)),neg(div(sub(one,sq(m)),eta))];
const old=[null];
let mg=100n*S;
function check(x,tag){pos(x,tag);mg=min(mg,x[0]);return x;}
for(let j=1;j<=4;j++){
 const sg=j%2===1?1:-1;
 const oriented=(v,s=sg)=>s>0?v:neg(v);
 let Q=P0,e=E0,base=r;
 const qp=check(sub(one,mul(r,H(j))),'first axial entrance velocity');
 let vel=[qp,neg(mul(m,qp))],omega=sub(mul(two,mul(g,qp)),H(j));
 for(let i=1;i<j;i++){
  const A=old[i],ell=check(norm(minus(A.p,Q)),'true earlier positive arm');
  const tr=sub(mul(A.slope,e[0]),e[1]);
  check(oriented(tr,i%2===1?1:-1),'correct inward entry at old graph');
  const xp=check(dv(add(dot(vel,J(e)),mul(ell,omega)),tr),'positive earlier hit velocity');
  vel=[xp,mul(A.slope,xp)];
  omega=sub(mul(two,mul(A.gam,div(xp,A.xp))),omega);
  Q=A.p;e=unit(minus(Fs[i],Q));base=add(base,ell);
 }
 const D=check(sub(I(j),base),'positive remaining budget'),d=minus(Q,Fs[j]);
 const L=check(add(D,dot(d,e)),'positive final denominator');
 const numerator=check(sub(sq(D),dot(d,d)),'positive final numerator');
 const rho=check(div(numerator,mul(two,L)),'positive final hit arm');
 const rem=check(sub(D,rho),'positive unsquared final arm');
 const p=plus(Q,sc(e,rho)),N=plus(d,sc(e,D)),M=dot(vel,J(e));
 const W=add(M,mul(rho,omega)),C=add(M,mul(D,omega));
 check(oriented(neg(p[1])),'matching central and tail height sign');
 check(N[0],'central inward normal strictly rightward');
 check(oriented(neg(N[1])),'matching central and tail normal orientation');
 check(oriented(W),'strict forward graph derivative');
 check(oriented(neg(C)),'strict correct curvature sign');
 const xp=check(dv(neg(mul(N[1],W)),L),'strict increasing terminal abscissa');
 const gam=div(mul(L,C),dot(N,N)),slope=neg(dv(N[0],N[1]));
 if(j>1)check(sub(rho,norm(minus(Fs[j-1],Q))),'new interface contact beyond preceding X focus');
 old[j]={p,N,W,C,xp,gam,slope,rem};
}

 pos(sub([mg,mg],I('.00351598794')),'all real alternative axial signs and lengths');
 const lens=[];
 for(let j=1;j<=4;j++){
  const c=neg(Fs[j][0]),radius=I(j),t0=div(sub(sq(radius),sq(c)),mul(two,c)),
        Fvirtual=plus(P0,sc(E0,sub(radius,r))),[b,y]=Fvirtual;
  pos(neg(b),'lens center lies left of origin');pos(add(b,c),'lens center lies right of asymptotic endpoint');
  const spare=sub(add(sq(radius),mul(two,mul(b,t0))),add(sq(b),sq(y)));
  pos(sub(spare,I(['.02289','.11518','.23664','.36238'][j-1])),'global axial mirror lens sufficient reserve j='+j);
  lens.push({j,Fvirtual,t0,spare});
 }
 const src=x=>add(sub(I('.1'),mul(I('.1'),x)),mul(I('.06'),sq(x)));
 const a=I('.01'),B=I('6.5'),ell=sub(B,a),fa=src(a),sa=add(I('-.1'),mul(I('.12'),a));
 pos(fa,'first retained source remains positive');pos(neg(sa),'first retained source decreases');
 const yb=eprofile(B),sb=neg(mul(rate,yb)),m0=I('.00001'),M0=I('20'),R=sub(M0,m0);
 const P=sub(sub(sb,sa),mul(m0,ell)),A=sub(sub(sub(yb,fa),mul(sa,ell)),div(mul(m0,sq(ell)),two)),W=div(sq(P),mul(two,R));
 pos(P,'nonzero high-curvature pulse mass');
 const pair=[pos(sub(A,W),'strict connector left moment'),pos(sub(sub(mul(ell,P),W),A),'strict connector right moment')];
 const width=div(P,R); pos(sub(ell,width),'pulse fits between source endpoints');
 return {axialChecksMin:mg,zeroRows:old.slice(1),lens,connector:{pair,isExponentialStart:B}};
})();
console.log(JSON.stringify({Q36:S,gaps,R175newAxial},(_,v)=>typeof v==='bigint'?v.toString():v));
