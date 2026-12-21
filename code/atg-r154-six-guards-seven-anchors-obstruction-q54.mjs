// R154: global-support obstruction to extending the R153c serial atlas at t = .15.
const ignore=()=>{}; // inherited predecessor preflight headings are suppressed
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
ignore(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const spec=[["0.210000000000","0.004854336759","-0.156369961542","0.107107976104","-0.232494103475"],["-0.051426896535","-0.392650352268","0.094557108465","-0.172304437558","0.000000000000"],["-0.469855075245","0.139625031922","-0.365002166238","0.371675871430","0.000000000000"],["-1.625244893871","-0.083455068352","0.030205431678","-0.039783371967","0.000000000000"]];
const chart=spec.map(r=>r.map(I)),six=I(6);
const xx=(a,X)=>sub(X,a[0]);
function yval(a,X){
 const U=xx(a,X);
 return add(add(add(a[1],mul(a[2],U)),div(mul(a[3],sq(U)),two)),div(mul(mul(a[4],sq(U)),U),six));
}
const slopeF=(a,X)=>{const U=xx(a,X);return add(add(a[2],mul(a[3],U)),div(mul(a[4],sq(U)),two));};
const curv=(a,X)=>add(a[3],mul(a[4],xx(a,X)));
const sg=(x,i)=>i%2===0?x:neg(x);
const range=(a,b)=>[a[0],b[1]];
const ta=I('.2'),tb=I('.225'),firstX=range(I('.19'),I('.2255'));
const SHa=sh(ta),SHb=sh(tb),allT=range(ta,tb);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);
for(let j=1;j<=4;j++){
 const D=div(kj[j],sh(allT));
 good(add(D,slopeF(chart[0],firstX)),'first cubic line derivative strictly negative');
 good(sub(sh(allT),mul(sub(allT,firstX),ch(allT))),'first cubic line derivative w.r.t. t strictly positive');
}
const cache=new Map();
function first(t,j){
 const key=j+':'+t.toString();if(cache.has(key))return cache.get(key);
 const rt=fmt(t),k=Math.tanh(j),line=k/Math.sinh(rt),an=spec[0].map(Number);
 let x=rt-an[1]/line;
 for(let c=0;c<5;c++){
  const u=x-an[0],y=an[1]+an[2]*u+an[3]*u*u/2+an[4]*u*u*u/6,s=an[2]+an[3]*u+an[4]*u*u/2;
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
function tracePath(T,j,center=null){
 const t0=T[0],t1=T[1],a=chart[0],Delta=center?sub(T,center.t):z,
  X=range(first(t0,j),first(t1,j)),Y=yval(a,X),s=slopeF(a,X),curv0=curv(a,X);
 const h=mul(ch(I(j)),ch(T)),B=acosh(h),shB=sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=[neg(div(mul(ch(I(j)),sh(T)),shB)),div(sh(I(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=div(mul(h,sh(I(j))),sq(shB));
 let ell=good(div(Y,E[1]),'true first arm'),xp=good(dv(add(dot([one,z],J(E)),mul(ell,om)),dot(basis,J(E))),'increasing first contact x');
 let D=sub(B,ell),V=sc(basis,xp);
 const out=[],trace=[];
 function jvec(A,Ac,Ap,label){
  if(!center)return A;
  return A.map((v,k)=>join(v,add(Ac[k],mul(Delta,Ap[k])),label+'['+k+']'));
 }
 function after(i){
   if(center){
     const c=center.trace[i];
     E=jvec(E,c.E,sc(J(E),om),'unit reflected direction');
     D=join(D,add(c.D,mul(Delta,neg(dot(V,E)))),'physical remaining budget');
   }
   trace.push({P,E,D});
 }
 const push=(i,P,N,K)=>{
  good(sg(P[1],i),'correct moved height');good(N[0],'rightward moved normal');
  good(sg(N[1],i),'normal correct side');good(sg(K,i),'correct moving graph curvature');
  out.push({i,j,P,N});
 };
 good(dot(N,E),'positive first incidence');push(0,P,N,curv0);
 om=sub(div(mul(mul(two,curv0),xp),add(one,sq(s))),om);E=rRef(E,N);
 if(center)P=jvec(P,center.trace[0].P,V,'first positive hit');
 after(0);
 for(let i=1;i<j;i++){
  const g=chart[i],Q=P,V0=V,f0=yval(g,Q[0]),s0=slopeF(g,Q[0]),c=g[3];
  const d=sub(f0,Q[1]),v=sub(E[1],mul(s0,E[0])),a=mul(c,sq(E[0]));
  const discr=pos(sub(sq(v),mul(mul(two,a),d)),'strict relay discriminant');
  ell=good(dv(mul(two,d),add(v,sg(sqrt(discr),i))),'strict forward relay arm');
  P=plus(Q,sc(E,ell));let s=slopeF(g,P[0]);
  basis=[one,s];xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));
  V=sc(basis,xp);
  if(center){
   P=jvec(P,center.trace[i].P,V,'physical relay hit');
   // The second arm enclosure is projection of the same exact unit ray leg.
   ell=join(ell,dot(minus(P,Q),E),'physical relay projected arm');
   s=slopeF(g,P[0]);basis=[one,s];
   xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));V=sc(basis,xp);
  }
  good(xp,'increasing old relay x');
  N=[sg(neg(s),i),sg(one,i)];good(dot(N,E),'true relay inward');push(i,P,N,c);
  om=sub(div(mul(mul(two,c),xp),add(one,sq(s))),om);E=rRef(E,N);D=sub(D,ell);
  after(i);
 }
 const v=minus(P,Fs[j]),L=good(add(D,dot(v,E)),'strict final inward');
 const R=good(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 N=plus(v,sc(E,D));const p=plus(P,sc(E,R)),M=dot(V,J(E)),
      W=add(M,mul(R,om)),C=add(M,mul(D,om));
 xp=good(div(neg(mul(N[1],W)),L),'increasing terminal contact x');
 const gamma=div(mul(L,C),dot(N,N)),K=div(mul(gamma,add(one,sq(dv(N[0],N[1])))),xp);
 push(j,p,N,K);
 return {out,trace,t:T,XP:xp,SG:sg(gamma,j)};
}
function path(T,j){return tracePath(T,j).out;}
let coversXP=100n*S,coversSG=100n*S;
function verifyCell(T){
 let xGate=100n*S,gGate=100n*S;
 const mid=(T[0]+T[1])/2n;
 for(let j=1;j<=4;j++){
  const a=tracePath(T,j,tracePath([mid,mid],j));
  xGate=min(xGate,a.XP[0]);gGate=min(gGate,a.SG[0]);
 }
 if(xGate<=q('.02')||gGate<=q('.01'))throw Error('target terminal sensitivity floor');
 coversXP=min(coversXP,xGate);coversSG=min(coversSG,gGate);
}
const firstEnds=Array.from({length:5},()=>[]),lastEnds=Array.from({length:5},()=>[]);
for(let j=1;j<=4;j++)for(const [t,R] of [[ta,firstEnds],[tb,lastEnds]])for(const node of path(t,j))R[node.i].push(node);
function extrem(L,dir){
 const X=L.slice().sort((a,b)=>a.P[0][0]<b.P[0][0]?-dir:a.P[0][0]>b.P[0][0]?dir:0),p=X[0];
 for(const q of X.slice(1))if((dir===1?sub(q.P[0],p.P[0]):sub(p.P[0],q.P[0]))[0]<=0n)throw Error('endpoint extremum unresolved');
 return p;
}
let bm=100n*S,bx=100n*S,bs=100n*S;
function separate(A,B,tag){
 const p=A.b,q=B.a,
   sd=sg(sub(neg(dv(q.N[0],q.N[1])),neg(dv(p.N[0],p.N[1]))),p.i);
 bx=min(bx,pos(sub(q.P[0],p.P[0]),'actual strict graph zone order '+tag)[0]);
 bs=min(bs,pos(sd,'actual strict signed slope order '+tag)[0]);
 bm=min(bm,pos(div(dot(p.N,minus(q.P,p.P)),abs(p.N[1])),'then right chart supports '+tag)[0]);
 bm=min(bm,pos(div(dot(q.N,minus(p.P,q.P)),abs(q.N[1])),'then left chart supports '+tag)[0]);
}
const groups=Array.from({length:5},()=>[]);
for(let i=0;i<5;i++){
 const O={i,P:origin[i].p,N:origin[i].N};
 groups[i].push({a:O,b:O,tag:'origin'});
 if(i>0)groups[i].push({a:firstEnds[i].find(x=>x.j===i),b:lastEnds[i].find(x=>x.j===i),tag:'own terminal'});
 if(i<4){
  groups[i].push({a:extrem(firstEnds[i].filter(x=>x.j>i),1),b:extrem(lastEnds[i].filter(x=>x.j>i),-1),tag:'relay'});
 }
 const A=groups[i];
 for(let p=0;p<A.length;p++)for(let q=p+1;q<A.length;q++)separate(A[p],A[q],i+':'+A[p].tag+':'+A[q].tag);
}
ignore(JSON.stringify({support:fmt(bm),xsep:fmt(bx),slope:fmt(bs),endpoints:groups.map(A=>A.map(({a,b,tag})=>[tag,a.P.map(x=>fmt(x[0])),b.P.map(x=>fmt(x[1]))]))}));

const cen=[[[["97695731615304013899299751215951485","97695731615304013901344287943903531"],["22988895125707070577141299036061282","22988895125707070577535134616844875"]],[["168421616280314939498377092932985767","168421616280314939498652358175397972"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-96864237785372949023954916196546244","-96864237785372948980786164692188609"],["-397227306839100891940656962954158368","-397227306839100891893415539843042535"]],[["102092032525688595082319946957097118","102092032525688595131737432688200066"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-503465234875870997701237757908473290","-503465234875870991181960575939135300"],["152209972492568819792718558082133042","152209972492568827872385887834915690"]],[["383770803381275696882273715447484898","383770803381275701021446549288860150"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-1667710704223727181168021759544671134","-1667710704223654658797099282591742420"],["-84800175306579502545560616102089551","-84800175306564669774744509009408706"]],[["31867994248768043222583171055837467","31867994248773192524678163190379464"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-2447647059850056398803189619654353875","-2447647059818774018510355771398999977"],["22816322951138288657108884538845048","22816322955467310357388344907054814"]],[["55344801307238589104232055634069476","55344801308318715248707752519846622"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]]].map(([P,N],i)=>({i,P:P.map(x=>x.map(k=>BigInt(k)*10n**18n)),N:N.map(x=>x.map(k=>BigInt(k)*10n**18n))}));
for(let i=0;i<5;i++) for(const A of groups[i].slice(1))separate({a:cen[i],b:cen[i]},A,'real full cubic with redesigned bridge '+i+' '+A.tag);
ignore(JSON.stringify({jointSupport:fmt(bm),jointSlope:fmt(bs),jointx:fmt(bx)}));

for(const [m,b,tag] of [[bm,'.0000063686','cubic inter-zone support'],[bx,'.0001','inter-zone x'],[bs,'.00001','inter-zone slope']]){
 if(m<=q(b))throw Error('R152 alternative '+tag+' floor');
}
good(curv(chart[0],firstX),'first chart globally strictly convex');

const sl=a=>neg(dv(a.N[0],a.N[1]));
function cv(a,b){return (a+b)/2n;}
const f=p=>p.map(v=>fmt((v[0]+v[1])/2n));
const records=Array.from({length:5},(_,i)=>{
 const A=cen[i],B=extrem(firstEnds[i],1),sA=sl(A),sB=sl(B);
 pos(sub(B.P[0],A.P[0]),'strict corridor width');
 const eX=dv(add(sub(B.P[1],A.P[1]),sub(mul(sA,A.P[0]),mul(sB,B.P[0]))),sub(sA,sB));
 pos(sub(eX,A.P[0]),'apex > A');pos(sub(B.P[0],eX),'apex < B');
 const E=[eX,add(A.P[1],mul(sA,sub(eX,A.P[0])))];pos(sg(E[1],i),'strict signed height');
 return {A,B,E,curvePairs:groups[i].slice(1).map(x=>[x.a,x.b]),V:[groups[i][0].a,A,...firstEnds[i],...lastEnds[i],{P:E}]};
});

const tGap=I('.15'),yGap=[tGap,z],HHGap=j=>acosh(mul(ch(I(j)),ch(tGap)));
const duf=(a,b)=>b[1]<0n?div(neg(a),neg(b)):div(a,b);
for(let i=0;i<5;i++){
 const r=records[i];
 r.O=groups[i][0].a;
 r.curves=[[r.O,r.A],...r.curvePairs];
}
const U=[["-.2022915616803005",".9793253412786482"],["-.4937679811636135","-.8695936871755738"],["-.6593069057032317",".7518739283209063"]].map(x=>x.map(I));
for(const u of U)pos(sub(one,dot(u,u)),'strict unit-ball dual');
const csx=U.slice(1).map((u,i)=>minus(U[i],u));
const hats=csx.map((c,i)=>{const r=records[i];pos(c[0],'rightward coeff');pos(sg(c[1],i),'oriented coeff');
 pos(neg(add(c[0],mul(c[1],sl(r.A)))),'global left tangential slope negative');
 pos(add(c[0],mul(c[1],sl(r.B))),'global right tangential slope positive');
 return dot(c,r.E)[0];
});
const C1=dot(U[2],Fs[1]),H2=HHGap(2),H1=HHGap(1);
const mx=csx.slice(0,2).map((c,i)=>sub(add(sub(H1,C1),dot(U[0],yGap)),[hats[1-i],hats[1-i]]));
const Z=records.slice(0,2).map((r,i)=>{
 const A=r.A,s=sl(A);
 const B=extrem(firstEnds[i],1), supp=i?[r.O,A,B]:[A,B,extrem(lastEnds[i],-1)];
 return {A,s,B,supp};
});
function point(B,i){const{x,y}=B[i],{A,s}=Z[i];return [x,add(add(A.P[1],mul(s,sub(x,A.P[0]))),sg(y,i))];}
const root=[{x:[q('.133'),q('.230')],y:[0n,q('.00105')]},{x:[q('-.137'),q('-.053')],y:[0n,q('.000060')]}];
for(let i=0;i<2;i++){
 const c=csx[i],{x,y}=root[i],{A,s,supp}=Z[i];
 function exAt(L,t){return dot(c,[[t,t],add(L.P[1],mul(sl(L),sub([t,t],L.P[0])))]);}
 let lo=false,hi=false;
 for(const L of supp){
  const slope=add(c[0],mul(c[1],sl(L)));
  if(slope[1]<0n&&exAt(L,x[0])[0]>mx[i][1])lo=true;
  if(slope[0]>0n&&exAt(L,x[1])[0]>mx[i][1])hi=true;
 }
 if(!lo||!hi)throw Error('root x cover not justified '+i);
 const vx=add(c[0],mul(c[1],s)), base=sub(dot(c,A.P),mul(vx,A.P[0]));
 const yy=add(add(base,mul(vx,x)),mul(abs(c[1]),[y[1],y[1]]));
 if(yy[0]<=mx[i][1])throw Error('root y cover not justified '+i+' '+sub(yy,mx[i]).map(fmt));
}
function inear(p){return p.map(v=>fmt((v[0]+v[1])/2n));}
const Va=records.slice(0,3).map(r=>r.V.slice(0,-1).map(a=>a.P)),Vf=Va.map(v=>v.map(inear));
const yf=inear(yGap),f1=inear(Fs[1]),f2=inear(Fs[2]);
const af=(p,q)=>p.map((a,i)=>a+q[i]),bf=(p,q)=>p.map((a,i)=>a-q[i]),mf=(p,s)=>p.map(a=>a*s);
const df=(p,q)=>p.reduce((s,a,i)=>s+a*q[i],0),rpf=(p,q,f)=>af(p,mf(bf(q,p),f)), nf=x=>Math.hypot(...x),dsf=(p,q)=>nf(bf(p,q));
const cf=(p,q)=>p[0]*q[1]-p[1]*q[0],chf=(p,q,r)=>cf(bf(q,p),bf(r,p)),jf=([x,y])=>[-y,x];
function hullF(L){const V=L.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const fn=V=>{let H=[];for(const a of V){while(H.length>1&&chf(H.at(-2),H.at(-1),a)<=1e-21)H.pop();H.push(a);}return H.slice(0,-1)};return [...fn(V),...fn(V.reverse())];}
function optimal(L,p,q){let best=Infinity,X=L[0],E=[X,X,0];function test(a,b,t){
 const w=rpf(a,b,t), val=dsf(p,w)+dsf(q,w);if(val<best){best=val;X=w;E=[a,b,t];}
 }
 for(let i=0;i<L.length;i++){const x=L[i],y=L[(i+1)%L.length],b=bf(y,x),n=mf(jf(b),1/nf(b)),t=df(n,bf(q,x));test(x,x,0);
 const Q=df(n,bf(p,x))*t>=0?bf(q,mf(n,2*t)):q,v=bf(Q,p),d=cf(b,v);if(Math.abs(d)>1e-15){const z=cf(bf(p,x),v)/d;if(z>0&&z<1)test(x,y,z);}}
 return {X,E};
}

function propose(p,q){
 const V1=[...Vf[0],p],V2=[...Vf[1],q],V3=Vf[2], VS=[V1,V2,V3];
 const R=VS.map(hullF);
 let x=p,y=q,z0=V3[1],L;
 for(let j=0;j<90;j++){
  const a=optimal(R[0],yf,y),b=optimal(R[1],a.X,z0),c=optimal(R[2],b.X,f2),d=Math.max(dsf(x,a.X),dsf(y,b.X),dsf(z0,c.X));
  x=a.X;y=b.X;z0=c.X;L=[a.E,b.E,c.E];if(d<2e-10)break;
 }
 const val=dsf(yf,x)+dsf(x,y)+dsf(y,z0)+dsf(z0,f2);
 return {val,L:L.map(([a,b,t],i)=>{const V=VS[i];return [V.indexOf(a),V.indexOf(b),I(t.toFixed(15))];})};
}
function affine(c,B,i){
 const {A,s}=Z[i], dx=add(c[0],mul(c[1],s));
 return add(add(dot(c,A.P),mul(dx,sub(B[i].x,A.P[0]))),mul(sg(c[1],i),B[i].y));
}
function pn(p){const v=mf(p,(1-3e-14)/nf(p));return v.map(x=>I(x.toFixed(15)));}
function rmid(x){const a=(x[0]+x[1])/2n;return[a,a]}
function midBox(B){return B.map(z=>({x:rmid(z.x),y:rmid(z.y)}));}
function fixedF(row,P,i){const[a,b,t]=row,V=P==null?Va[i]:[...Va[i],P];if(a<0||b<0||a>=V.length||b>=V.length||t[0]<0n||t[1]>S)throw Error('non-barycentric witness');return plus(sc(V[a],sub(one,t)),sc(V[b],t));}
const boxCorr=(B,corner)=>B.map((v,i)=>({x:Array(2).fill(v.x[(corner>>(2*i))&1]),y:Array(2).fill(v.y[(corner>>(2*i+1))&1])}));
const used=[new Set(),new Set(),new Set()];
let visited=0,counts=[0,0,0],minLong=100n*S,minShort=100n*S,md=0;
function checkBox(B,depth=0){
 visited++;md=Math.max(md,depth);
 if(visited%10000===0) console.log(JSON.stringify({visited,counts,depth,md}));
 for(let i=0;i<2;i++){
  if(affine(csx[i],B,i)[0]>mx[i][1]){counts[0]++;return;}
  for(const L of Z[i].supp){
   const v=sl(L),n=i?[v,neg(one)]:[neg(v),one];
   if(sub(affine(n,B,i),dot(n,L.P))[1]<0n){counts[0]++;return;}
  }
 }
 const T=midBox(B), p=inear(point(T,0)),q0=inear(point(T,1));
 const e=pn(bf(p,yf)),f=pn(bf(q0,p)),g=pn(bf(f1,q0));
 if(dot(e,e)[1]>S||dot(f,f)[1]>S||dot(g,g)[1]>S)throw Error('proposed positive norm normalization');
 const Lo=sub(add(add(sub(dot(g,Fs[1]),dot(e,yGap)),affine(minus(e,f),B,0)),affine(minus(f,g),B,1)),H1);
 if(Lo[0]>0n){counts[1]++;minLong=min(minLong,Lo[0]);return;}
 const P=propose(p,q0);
 if(P.val<inear([H2])[0]){
   let worst=-100n*S, ok=true;
   for(let j=0;j<16;j++){
    const W=boxCorr(B,j),a=fixedF(P.L[0],point(W,0),0),b=fixedF(P.L[1],point(W,1),1),c=fixedF(P.L[2],null,2);
    const L=[norm(minus(a,yGap)),norm(minus(b,a)),norm(minus(c,b)),norm(minus(Fs[2],c))].reduce(add,z);
    worst=max(worst,sub(L,H2)[1]);if(worst>=0n){ok=false;break;}
   }
   if(ok){for(let k=0;k<3;k++){const [a,b,t]=P.L[k];if(a<Va[k].length&&t[0]<S)used[k].add(a);if(b<Va[k].length&&t[1]>0n)used[k].add(b);}
counts[2]++;minShort=min(minShort,-worst);return;}
 }
 if(depth>=58)throw Error('candidate unresolved '+JSON.stringify({p,q:q0,Lo:Lo.map(fmt),P:P.val,depth}));
 let best=-1,ax=0,k0='x';
 for(let i=0;i<2;i++)for(const k of ['x','y']){
  const X=B[i][k],v=fmt(X[1]-X[0])*(k==='x'?(i?.25:1):3.5);
  if(v>best){best=v;ax=i;k0=k;}
 }
 const X=B[ax][k0],m=(X[0]+X[1])/2n;
 for(const N of [[X[0],m],[m,X[1]]]){const W=B.map(a=>({...a}));W[ax][k0]=N;checkBox(W,depth+1);}
}
checkBox(root);
if(JSON.stringify(used.map(s=>[...s].sort((a,b)=>a-b)))!=='[[1,2,5],[1,2],[1,2]]')throw Error('different minimum anchor set required');
if(visited!==2*counts.reduce((a,b)=>a+b,0)-1||minLong<=q('.00000000426')||minShort<=q('.00001736'))throw Error('declared full-cover ledger or strict floors failed');
console.log(JSON.stringify({visited,counts,md,minLong:fmt(minLong),minShort:fmt(minShort),used:used.map((s,i)=>[...s].sort((a,b)=>a-b).map(k=>({k,xy:inear(Va[i][k])})))}));
