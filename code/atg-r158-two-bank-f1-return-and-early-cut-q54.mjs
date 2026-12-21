// R158: a genuine two-bank F1 return to old .21, and obstruction to .2 return.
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

const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const J=([x,y])=>[neg(y),x];
const Fs=Array.from({length:5},(_,i)=>[neg(Log(ch(I(i)))),z]);
const H=j=>div(ch(I(j)),sh(I(j)));
const r=I('.04'),m=I('.18'),g=I('.12'),P0=[z,r],eta=add(one,sq(m));
const E0=[neg(div(mul(two,m),eta)),neg(div(sub(one,sq(m)),eta))];
const old=[null];
let mg=100n*S;
function check(x,tag){pos(sub(x,I('.00702')),tag);mg=min(mg,x[0]);return x;}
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
console.log(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const active=[1,2,3],isShared=i=>active.includes(i),spec=[["0.210000000000","0.004760483294","-0.157296002621","0.103868859023","-0.171448263004","-4.547892560173"],["-0.044242143209","-0.392114474995","0.091218809148","-0.159769132022","0.312770646502","0.000000000000"],["-0.470213591765","0.139631471306","-0.367658651978","0.492390893788","0.249648872357","0.000000000000"],["-1.627618030770","-0.083544738116","0.030860106282","-0.028779314475","-0.324067551855","0.000000000000"]];
const chart=spec.map(r=>r.map(I)),six=I(6);
const xx=(a,X)=>sub(X,a[0]);
function yval(a,X){
 const U=xx(a,X),S0=sq(U);
 return add(add(add(add(a[1],mul(a[2],U)),div(mul(a[3],S0),two)),div(mul(mul(a[4],S0),U),six)),div(mul(a[5]??z,sq(S0)),I(24)));
}
const slopeF=(a,X)=>{const U=xx(a,X);return add(add(add(a[2],mul(a[3],U)),div(mul(a[4],sq(U)),two)),div(mul(mul(a[5]??z,sq(U)),U),six));};
const curv=(a,X)=>add(add(a[3],mul(a[4],xx(a,X))),div(mul(a[5]??z,sq(xx(a,X))),two));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=I('.175'),tb=I('.21'),firstX=range(I('.166'),I('.227'));
const HB=[tb,I('0.226383299379'),I('0.211804442091'),I('0.210004489425')],HMax=HB.reduce((b,a)=>a[1]>b[1]?a:b,tb);const allT=range(ta,HMax);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);
for(let j=1;j<=4;j++){
 const D=div(kj[j],sh(allT));
 good(add(D,slopeF(chart[0],firstX)),'first quartic line derivative strictly negative');
 good(sub(sh(allT),mul(sub(allT,firstX),ch(allT))),'first quartic line derivative w.r.t. t strictly positive');
}
const cache=new Map();
function first(t,j){
 const key=j+':'+t.toString();if(cache.has(key))return cache.get(key);
 const rt=fmt(t),k=Math.tanh(j),line=k/Math.sinh(rt),an=spec[0].map(Number);
 let x=rt-an[1]/line;
 for(let c=0;c<5;c++){
  const u=x-an[0],y=an[1]+an[2]*u+an[3]*u*u/2+an[4]*u*u*u/6+(an[5]??0)*u**4/24,s=an[2]+an[3]*u+an[4]*u*u/2+(an[5]??0)*u**3/6;
  x+=((rt-x)*line-y)/(line+s);
 }
 const lo=I((x-2e-15).toFixed(17)),hi=I((x+2e-15).toFixed(17)),ti=[t,t],L=div(kj[j],sh(ti));
 const g=X=>sub(mul(sub(ti,X),L),yval(chart[0],X));
 if(lo[0]<firstX[0]||hi[1]>firstX[1])throw Error('searched root left monotone window');
 pos(g(lo),'first root left sign at exact t');pos(neg(g(hi)),'first root right sign at exact t');
 const ans=range(lo,hi);cache.set(key,ans);return ans;
}

function join(a,b,tag){
 const out=[max(a[0],b[0]),min(a[1],b[1])];
 if(out[0]>out[1])throw Error('inconsistent midpoint enclosure '+tag);
 return out;
}



{
const shape=['0','.04','-.18','.123888','-.11','0'].map(I),b=I('.172'),yb=yval(shape,b),sb=slopeF(shape,b),tEnd=I('.21');
const a=first(tEnd[0],1),ya=yval(chart[0],a),sa=slopeF(chart[0],a);
const L=sub(a,b),S1=sub(sa,sb),A=sub(sub(ya,yb),mul(sb,L)),B=sub(mul(S1,L),A),cm=I('.025'),cM=I('.135'),Del=sub(cM,cm);
const E=pos(sub(S1,mul(cm,L)),'positive pulse mass'),Bm=sub(B,div(mul(cm,sq(L)),two)),width=div(E,Del);
const U=pos(sub(div(Bm,E),div(width,two)),'pulse starts right of b'),V=add(U,width);
pos(sub(L,V),'pulse finishes before preserved quartic');
const hpos=x=>[max(0n,x[0]),max(0n,x[1])];
const ff=w=>add(add(yb,mul(sb,w)),div(add(mul(cm,sq(w)),mul(Del,sub(sq(hpos(sub(w,U))),sq(hpos(sub(w,V)))))),two));
const rr=w=>add(add(sb,mul(cm,w)),mul(Del,sub(hpos(sub(w,U)),hpos(sub(w,V)))));
const cc=w=>(w[1]<U[0]||w[0]>V[1])?cm:(w[0]>U[1]&&w[1]<V[0])?cM:[cm[0],cM[1]];
function F(g,t,w){return sub(mul(div(kj[1],sh(t)),sub(sub(t,b),w)),g(w));}
const Floor=q('.174'),Ceil=q('.211');
pos(neg(F(ff,[Floor,Floor],z)),'outer physical time below connector');
pos(F(ff,[Ceil,Ceil],[L[1],L[1]]),'outer physical time above connector');
pos(sub(div(kj[1],sh([Ceil,Ceil])),I('.17')),'connector abscissa-word inward');
pos(sub(div(sh([Floor,Floor]),ch([Floor,Floor])),sub([Ceil,Ceil],b)),'time derivative positive uniformly');
const cacheT=new Map();
function tAt(w){
 const k=String(w);if(cacheT.has(k))return cacheT.get(k);
 let l=Floor,r=Ceil;
 for(let i=0;i<50;i++){
  const d=(l+r)/2n,g=F(ff,[d,d],[w,w]);
  if(g[1]<0n)l=d;else if(g[0]>0n)r=d;else break;
 }
 const t=[l,r];cacheT.set(k,t);return t;
}
function at(w){
 const T=[tAt(w[0])[0],tAt(w[1])[1]],x=add(b,w),y=ff(w),s=rr(w),c=cc(w);
 const H0=mul(ch(I(1)),ch(T)),S0=sqrt(pos(sub(sq(H0),one),'H0 sh'));
 const d=[neg(div(mul(ch(I(1)),sh(T)),S0)),div(sh(I(1)),S0)],o0=div(mul(H0,sh(I(1))),sq(S0));
 const NN=[neg(s),one],P=[x,y],ell=div(y,d[1]);
 const x1=dv(add(dot([one,z],J(d)),mul(ell,o0)),dot([one,s],J(d)));
 const VV=sc([one,s],x1),o=sub(div(mul(mul(two,c),x1),add(one,sq(s))),o0);
 const e=rRef(d,NN),D1=sub(acosh(H0),ell),v=minus(P,Fs[1]),LL=pos(add(D1,dot(v,e)),'remaining denominator');
 const arm=div(sub(sq(D1),dot(v,v)),mul(two,LL)),rem=sub(D1,arm);
 const p=plus(P,sc(e,arm)),N=plus(v,sc(e,D1)),MM=dot(VV,J(e)),W=add(MM,mul(arm,o)),C=add(MM,mul(D1,o));
 const px=dv(neg(mul(N[1],W)),LL),gamma=div(mul(LL,C),dot(N,N));
 return {T, y,s,c,inc:dot(NN,d),ell,x1,LL,arm,rem,px,gamma,N,p};
}
let n=0,maxD=0,mins=new Map();
const Wstack=[[0n,L[1],0]];
while(Wstack.length){
 const [l,r,h]=Wstack.pop();
 try{
  const O=at([l,r]);
  const row={inc:O.inc,ell:O.ell,first:O.x1,terminal:O.px,signedGamma:neg(O.gamma),arm:O.arm,rem:O.rem,Nx:O.N[0],minusNy:neg(O.N[1]),minusY:neg(O.p[1])};
  for(const [k,v] of Object.entries(row))pos(v,'owned F1 switch heat '+k);
  for(const [k,v] of Object.entries(row))mins.set(k,min(mins.get(k)??100n*S,v[0]));
  n++;maxD=Math.max(h,maxD);
 }catch(e){
  if(h>=16)throw Error('connector cover failed '+[fmt(l),fmt(r),e.message]);
  const d=(l+r)/2n;Wstack.push([d,r,h+1],[l,d,h+1]);
 }
}
if(mins.get('signedGamma')<=q('.00114710')||mins.get('terminal')<=q('.38135309'))throw Error('missing strict F1 two-bank floors');

const BB=(x,l,u,j)=>{pos(sub(x,I(l)),j+' lower');pos(sub(I(u),x),j+' upper');};
BB(a,'.208617244653886','.208617244653892','exact right quartic anchor');
BB(U,'.0009620795300','.0009620795308','first switch');
BB(V,'.0188090171749','.0188090171757','second switch');
BB(tAt(0n),'.17448209102557','.17448209102558','left connecting F1 phase');
if(n!==3||maxD!==2)throw Error('closed cover counts');
const oldX=first(q('.175'),1),oldS=slopeF(chart[0],oldX),oldSlopeLoss=sub(sb,oldS);
BB(oldSlopeLoss,'.00095093211546','.00095093211547','frozen .175 slope loss');

console.log(JSON.stringify({a:a.map(fmt),L:L.map(fmt),U:U.map(fmt),V:V.map(fmt),leftT:tAt(0n).map(fmt),rightT:tAt(L[1]).map(fmt),n,maxD,mins:Object.fromEntries([...mins].map(([k,v])=>[k,fmt(v)]))}));

}
{
const b=I('.172'),x=[q('.172'),q('.198252')],y=[q('.00661'),q('.01078')],s=[q('-.160319'),q('-.158526')],T=[q('.17448'),q('.2')],K=I('.19');
const H0=mul(ch(I(1)),ch(T)),S0=sqrt(pos(sub(sq(H0),one),'H0 sh'));
const d=[neg(div(mul(ch(I(1)),sh(T)),S0)),div(sh(I(1)),S0)],o0=div(mul(H0,sh(I(1))),sq(S0));
const NN=[neg(s),one],P=[x,y],ell=div(y,d[1]);
const x1=dv(add(dot([one,z],J(d)),mul(ell,o0)),dot([one,s],J(d)));
const VV=sc([one,s],x1),o=sub(div(mul(mul(two,K),x1),add(one,sq(s))),o0);
const e=rRef(d,NN),D1=sub(acosh(H0),ell),v=minus(P,Fs[1]),LL=pos(add(D1,dot(v,e)),'remaining denominator');
const arm=div(sub(sq(D1),dot(v,v)),mul(two,LL)),rem=sub(D1,arm);
const p=plus(P,sc(e,arm)),N=plus(v,sc(e,D1)),MM=dot(VV,J(e)),W=add(MM,mul(arm,o)),C=add(MM,mul(D1,o));


const shape=['0','.04','-.18','.123888','-.11','0'].map(I),
 ya0=yval(shape,b),sa0=slopeF(shape,b),xe=first(q('.2'),1),ye=yval(chart[0],xe),se=slopeF(chart[0],xe),w=sub(xe,b),
 SB=sub(se,sa0),AB=sub(sub(ye,ya0),mul(sa0,w)),BC=sub(mul(SB,w),AB),Cap=div(sq(SB),mul(two,BC));
pos(sub(xe,b),'right anchor after b');
pos(sub([x[1],x[1]],xe),'right anchor inside rectangle');
pos(sub(ye,[y[0],y[0]]),'monotone connector y lower');
pos(sub([y[1],y[1]],ya0),'monotone connector y upper');
pos(sub(sa0,[s[0],s[0]]),'monotone connector slope lower');
pos(sub([s[1],s[1]],se),'monotone connector slope upper');
pos(neg(s),'negative connector slope');
pos(BC,'forward guard soft positive at .2');
pos(sub(Cap,I('.79982')),'forced curvature cap is too high');
for(const [name,a,bound] of [['X first speed',x1,'1.01426'],['W',W,'.46131'],['C',C,'.010402'],['negative Y normal',neg(N[1]),'.82647'],['outward arm',arm,'.4378'],['remaining arm',rem,'.4926'],['unspent length',D1,'1']])pos(sub(a,I(bound)),'universal F1 cap '+name);
const x195=first(q('.195'),1),s195=slopeF(chart[0],x195),y195=yval(chart[0],x195),bad195=sub(ya0,add(y195,mul(s195,sub(b,x195))));
pos(sub(neg(bad195),I('.00001093779')),'frozen .195 tangent still excludes b');
const obj={Cap,C,W,BC,oldDifferentGuardAt195:bad195};
console.log(JSON.stringify({universalF1NoReturnAtTwo:true,...Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,v.map(fmt)]))}));

}