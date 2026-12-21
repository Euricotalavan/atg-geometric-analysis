// R153: exact four-variable no-go for arbitrary convex corridor completions at Y_0.15.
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
(function(){})(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const spec=[
 ['.21','.00470886769','-.15707663487','.1063790326','-.2'],
 ['-.0522286686','-.39287783551','.09275640629','-.17934831287','0'],
 ['-.46768298492','.13873494428','-.36770288828','.35823056443','0'],
 ['-1.636656781','-.08392262862','.02694890582','-.03522160288','0']
];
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
const allT=range(ta,tb);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:5},(_,j)=>j?div(sh(I(j)),ch(I(j))):z);
good(curv(chart[0],firstX),'first chart globally strictly convex');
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
 const lo=I((x-2e-13).toFixed(17)),hi=I((x+2e-13).toFixed(17)),ti=[t,t],L=div(kj[j],sh(ti));
 const g=X=>sub(mul(sub(ti,X),L),yval(chart[0],X));
 if(lo[0]<firstX[0]||hi[1]>firstX[1])throw Error('searched root left monotone window');
 pos(g(lo),'first root left sign at exact t');pos(neg(g(hi)),'first root right sign at exact t');
 const ans=range(lo,hi);cache.set(key,ans);return ans;
}
function path(T,j){
 const t0=T[0],t1=T[1],a=chart[0],
  X=range(first(t0,j),first(t1,j)),Y=yval(a,X),s=slopeF(a,X),curv0=curv(a,X);
 const h=mul(ch(I(j)),ch(T)),B=acosh(h),shB=sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=[neg(div(mul(ch(I(j)),sh(T)),shB)),div(sh(I(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=div(mul(h,sh(I(j))),sq(shB));
 let ell=good(div(Y,E[1]),'true first arm'),xp=good(dv(add(dot([one,z],J(E)),mul(ell,om)),dot(basis,J(E))),'increasing first contact x');
 let D=sub(B,ell),V=sc(basis,xp);
 const out=[];
 const push=(i,P,N,K)=>{
  good(sg(P[1],i),'correct moved height');good(N[0],'rightward moved normal');
  good(sg(N[1],i),'normal correct side');good(sg(K,i),'correct moving graph curvature');
  out.push({i,j,P,N});
 };
 good(dot(N,E),'positive first incidence');push(0,P,N,curv0);
 om=sub(div(mul(mul(two,curv0),xp),add(one,sq(s))),om);E=rRef(E,N);
 for(let i=1;i<j;i++){
  const g=chart[i],f0=yval(g,P[0]),s0=slopeF(g,P[0]),c=g[3];
  const d=sub(f0,P[1]),v=sub(E[1],mul(s0,E[0])),a=mul(c,sq(E[0]));
  const discr=pos(sub(sq(v),mul(mul(two,a),d)),'strict relay discriminant');
  ell=good(dv(mul(two,d),add(v,sg(sqrt(discr),i))),'strict forward relay arm');
  P=plus(P,sc(E,ell));const s=slopeF(g,P[0]);N=[sg(neg(s),i),sg(one,i)];
  good(dot(N,E),'true relay inward');push(i,P,N,c);
  basis=[one,s];xp=good(dv(add(dot(V,J(E)),mul(ell,om)),dot(basis,J(E))),'increasing old relay x');
  V=sc(basis,xp);om=sub(div(mul(mul(two,c),xp),add(one,sq(s))),om);E=rRef(E,N);D=sub(D,ell);
 }
 const v=minus(P,Fs[j]),L=good(add(D,dot(v,E)),'strict final inward');
 const R=good(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 N=plus(v,sc(E,D));const p=plus(P,sc(E,R)),M=dot(V,J(E)),
      W=add(M,mul(R,om)),C=add(M,mul(D,om));
 xp=good(div(neg(mul(N[1],W)),L),'increasing terminal contact x');
 const gamma=div(mul(L,C),dot(N,N)),K=div(mul(gamma,add(one,sq(dv(N[0],N[1])))),xp);
 push(j,p,N,K);
 return out;
}
function verifyCell(T){for(let j=1;j<=4;j++)path(T,j);}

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
(function(){})(JSON.stringify({support:fmt(bm),xsep:fmt(bx),slope:fmt(bs),endpoints:groups.map(A=>A.map(({a,b,tag})=>[tag,a.P.map(x=>fmt(x[0])),b.P.map(x=>fmt(x[1]))]))}));

let EXT1;
function smallOld(){
function buildShell(t,b,m,K,jet3,jet4){
const makePatch=(b,s,c)=>({p:[z,b],N:[neg(s),one],c});
const charts=[makePatch(b,neg(m),K[0])];
const hits=Array.from({length:5},()=>[]), jetOut=[];
let armMin=S*100n,discMin=S*100n,inMin=S*100n,heightMin=S*100n,rightMin=S*100n,crossMin=S*100n,ownMin=S*100n,derivativeMin=S*100n;
const small=(x,a,label)=>{pos(sub(x,I(a)),label);return x[0];};
function verifyArm(x,tag){armMin=min(armMin,small(x,'.001',tag));}
function orient(x,i){return i%2===0?x:neg(x);}
function addHit(i,p,N,j) {
 const on=origin[i];
 pos(sub(I(3),norm(p)),'shell contact bounded by 3');
 pos(sub(I(3),norm(on.p)),'origin contact bounded by 3');
 pos(sub(I(2),norm(N)),'shell normal bounded by 2');
 pos(sub(I(2),norm(on.N)),'origin normal bounded by 2');
 heightMin=min(heightMin,small(orient(p[1],i),'.001','alternating nonzero ordinate'));
 pos(orient(N[1],i),'correct inward normal');
 rightMin=min(rightMin,small(N[0],'.002','rightward inward normal'));
 crossMin=min(crossMin,
   small(dot(on.N,minus(p,on.p)),'.0000001','origin supports shell hit'));
 crossMin=min(crossMin,
   small(dot(N,minus(on.p,p)),'.0000001','shell hit supports origin'));
 hits[i].push({p,N,j,i});
}
for(let j=1;j<=4;j++){
 const cj=ch(I(j)),sj=sh(I(j)),Hj=acosh(mul(cj,ch(t))),sinH=sqrt(sub(sq(mul(cj,ch(t))),one));
 let Q=[t,z],e=[neg(div(mul(cj,sh(t)),sinH)),div(sj,sinH)],D=Hj;
 let V=[one,z],omega=div(mul(mul(cj,ch(t)),sj),sq(sinH));
 for(let i=0;i<j;i++){
  const a=charts[i],X=sub(Q[0],a.p[0]),s=neg(dv(a.N[0],a.N[1])),c=K[i];
  const d=sub(add(add(a.p[1],mul(s,X)),div(mul(c,sq(X)),two)),Q[1]);
  const g0=sub(e[1],mul(add(s,mul(c,X)),e[0]));
  const aa=mul(c,sq(e[0])),disc=sub(sq(g0),mul(mul(two,aa),d));
  discMin=min(discMin,small(disc,'.001','quadratic optical discriminant'));
  const gv=orient(sqrt(disc),i),ell=dv(mul(two,d),add(g0,gv));
  verifyArm(ell,'strict forward relay to shell patch');
  const P=plus(Q,sc(e,ell)),s0=add(s,mul(c,sub(P[0],a.p[0]))),N=[orient(neg(s0),i),orient(one,i)];
  inMin=min(inMin,small(dot(N,e),'.03','true inward hit'));
  const tangent=[one,s0],xp=dv(add(dot(V,J(e)),mul(ell,omega)),dot(tangent,J(e)));
  // True analytic neighborhoods can use different second jets at their distinct hits.
  const jet=i===0&&j===3?jet3:i===0&&j===4?jet4:c;
  V=sc(tangent,xp);
  omega=sub(div(mul(mul(two,jet),xp),add(one,sq(s0))),omega);
  addHit(i,P,N,j);Q=P;D=sub(D,ell);
  e=minus(e,sc(N,div(mul(two,dot(N,e)),dot(N,N))));
 }
 const v=minus(Q,Fs[j]),L=add(D,dot(v,e));
 inMin=min(inMin,small(L,'.004','strict inward final contact'));
 const numerator=sub(sq(D),dot(v,v));
 const rho=div(numerator,mul(two,L));
 verifyArm(rho,'positive terminal incidence arm'); verifyArm(sub(D,rho),'positive terminal outgoing arm');
 const p=plus(Q,sc(e,rho)),N=plus(v,sc(e,D)),Mm=dot(V,J(e)),W=add(Mm,mul(rho,omega)),C=add(Mm,mul(D,omega));
 const XP=div(neg(mul(N[1],W)),L),G=div(mul(L,C),dot(N,N));
 derivativeMin=min(derivativeMin,min(small(XP,'.02','terminal contact advances in x'),small(orient(G,j),'.02','correct terminal curvature')));
 jetOut.push([XP,G].map(a=>a.map(fmt)));
 addHit(j,p,N,j);
 charts.push({p,N});
}
for(const hh of hits) for(let j=0;j<hh.length;j++)for(let k=0;k<hh.length;k++){
 if(j===k)continue;
 ownMin=min(ownMin,small(dot(hh[j].N,minus(hh[k].p,hh[j].p)),'.00000000000001','strict separated shell normals support all own hits'));
}

for(const [x,b,label] of [
 [armMin,'.00245','uniform printed arm bound'],
 [inMin,'.01013','uniform printed inward bound'],
 [heightMin,'.00239','uniform printed height bound'],
 [rightMin,'.00584','uniform printed right normal bound'],
 [crossMin,'.00000565','uniform origin-shell support bound'],
 [ownMin,'.0000000000003103','uniform within-shell support bound'],
 [derivativeMin,'.02328','uniform terminal graph jet bound']
])if(x<=q(b))throw Error(label);
return {hits,
 summary:{forwardArm:fmt(armMin),discriminant:fmt(discMin),inward:fmt(inMin),height:fmt(heightMin),rightNormal:fmt(rightMin),centerToShell:fmt(crossMin),separatedShell:fmt(ownMin),derivative:fmt(derivativeMin),terminalJets:jetOut,
 counts:hits.map(h=>h.length)}};
}
const specs=[
 ['.1','.040065','.17788025','.083409','-.191345','.491299','-.036477','.1072','.11055'],
 ['.2','.03999','.17922','.10397','-.17946','.45359','-.04230','.093','.097'],
 ['.225','.04009356','.1798194','.10573485','-.17527266','.44719275','-.03148385','.0915','.094825']
];
const shells=specs.map(([t,b,m,c1,c2,c3,c4,j3,j4])=>buildShell(I(t),I(b),I(m),[I(c1),I(c2),I(c3),I(c4)],I(j3),I(j4)));

function band(spec,shell,eta,offset=z){
const [ts,b,m,c1,c2,c3,c4,j3,j4]=spec, Tc=add(I(ts),offset), T=[sub(Tc,eta)[0],add(Tc,eta)[1]];
const C=[c1,c2,c3,c4].map(I), saved=Array.from({length:5},()=>[]);
function keep(node,X,N,xp,K2){
 const i=node.i;
 pos(orient2(N[1],i),'uniform normal orientation over band');
 pos(N[0],'uniform right normal over band');
 pos(orient2(X[1],i),'uniform signed height over band');
 pos(orient2(K2,i),'uniform correct graph curvature over band');
 saved[i].push({node,h:mul(abs(xp),eta),K:abs(K2),xRange:X,normalRange:N,xp});
}
const node=(i,j)=>shell.hits[i].find(a=>a.j===j);
for(let j=1;j<=4;j++){
 const cj=ch(I(j)),sj=sh(I(j)),Hj=acosh(mul(cj,ch(T))),sinH=sqrt(pos(sub(sq(mul(cj,ch(T))),one),'positive sinh² target'));
 let Q=[T,z],e=[neg(div(mul(cj,sh(T)),sinH)),div(sj,sinH)],D=Hj;
 let V=[one,z],omega=div(mul(mul(cj,ch(T)),sj),sq(sinH));
 for(let i=0;i<j;i++){
  const a=node(i,j),X=sub(Q[0],a.p[0]),s=neg(dv(a.N[0],a.N[1]));
  const c=spec[0]==='.225'?(i===2&&j===3?I('.35'):i===2&&j===4?I('.365'):C[i]):i===0&&j===3?I(j3):i===0&&j===4?I(j4):C[i];
  const d=sub(add(add(a.p[1],mul(s,X)),div(mul(c,sq(X)),two)),Q[1]);
  const g0=sub(e[1],mul(add(s,mul(c,X)),e[0]));
  const aa=mul(c,sq(e[0])),disc=pos(sub(sq(g0),mul(mul(two,aa),d)),'positive moved quadratic discriminant');
  const gv=orient2(sqrt(disc),i),ell=pos(dv(mul(two,d),add(g0,gv)),'strict forward moved relay');
  const P=plus(Q,sc(e,ell)),s0=add(s,mul(c,sub(P[0],a.p[0]))),N=[orient2(neg(s0),i),orient2(one,i)];
  pos(dot(N,e),'strict inward moved relay');
  const tangent=[one,s0],xp=dv(add(dot(V,J(e)),mul(ell,omega)),dot(tangent,J(e)));
  V=sc(tangent,xp);
  omega=sub(div(mul(mul(two,c),xp),add(one,sq(s0))),omega);
  keep(a,P,N,xp,c);
  Q=P;D=sub(D,ell);e=minus(e,sc(N,div(mul(two,dot(N,e)),dot(N,N))));
 }
 const v=minus(Q,Fs[j]),L=pos(add(D,dot(v,e)),'strict inward moved final contact');
 const rho=pos(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive moved terminal incidence arm');
 pos(sub(D,rho),'positive moved terminal outgoing arm');
 const p=plus(Q,sc(e,rho)),N=plus(v,sc(e,D)),Mm=dot(V,J(e)),W=add(Mm,mul(rho,omega)),C1=add(Mm,mul(D,omega));
 const XP=pos(div(neg(mul(N[1],W)),L),'strict moved terminal graph xp'),G=div(mul(L,C1),dot(N,N));
 const s2=sq(dv(N[0],N[1])),K2=div(mul(add(one,s2),G),XP);
 keep(node(j,j),p,N,XP,K2);
}
return saved;
}
const orient2=(x,i)=>i%2===0?x:neg(x);
const cover2=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];

const id=0,eps=I('.0000011'), sp=specs[id],s=shells[id],A=band(sp,s,eps),L=band(sp,s,z,neg(eps)),R=band(sp,s,z,eps);
EXT1=[L,R];
for(let i=0;i<5;i++)for(const p of A[i]){
 const dir=p.xp[0]>0n?1:p.xp[1]<0n?-1:0;if(!dir)throw Error('old .1 branch derivative sign unclear');
 const get=(end)=>end[i].find(q=>q.node.j===p.node.j);
 const a=get(dir>0?L:R),b=get(dir>0?R:L);
 const Z={a:{i,P:a.xRange,N:a.normalRange},b:{i,P:b.xRange,N:b.normalRange}};
 for(const c of groups[i].slice(1))separate(Z,c,'old .1 class '+i+','+p.node.j+': '+c.tag);
}
}
smallOld();
(function(){})(JSON.stringify({withRetainedPointOne:fmt(bm),xsep:fmt(bx),slope:fmt(bs)}));

for(const [m,b,tag] of [[bm,'.0000014519','inter-zone optical support'],[bx,'.00375989','inter-zone x'],[bs,'.00046594','inter-zone signed slope']]){
 if(m<=q(b))throw Error('R152 printed '+tag+' floor');
}

const pair=(n)=>({P:n.xRange,N:n.normalRange,j:n.node.j});
const tGap=I('.15'),yGap=[tGap,z],HHGap=j=>acosh(mul(ch(I(j)),ch(tGap)));
function sl(a){return neg(dv(a.N[0],a.N[1]));}
function duf(x,y){return y[1]<0n?div(neg(x),neg(y)):div(x,y);}
const records=Array.from({length:5},(_,i)=>{
 const O={P:origin[i].p,N:origin[i].N};
 const old=[...EXT1[0][i].map(pair),...EXT1[1][i].map(pair)];
 const late=[...firstEnds[i],...lastEnds[i]];
 const A=extrem(old,-1),B=extrem(firstEnds[i],1),sA=sl(A),sB=sl(B);
 pos(sub(B.P[0],A.P[0]),'true positive corridor width');
 pos(dot(A.N,minus(B.P,A.P)),'left boundary supports right endpoint');
 pos(dot(B.N,minus(A.P,B.P)),'right boundary supports left endpoint');
 const eX=duf(add(sub(B.P[1],A.P[1]),sub(mul(sA,A.P[0]),mul(sB,B.P[0]))),sub(sA,sB));
 pos(sub(eX,A.P[0]),'tangent intersection to right of old block');
 pos(sub(B.P[0],eX),'tangent intersection to left of new block');
 const E=[eX,add(A.P[1],mul(sA,sub(eX,A.P[0])))];
 pos(sg(E[1],i),'admissible detector signed height');
 const q0=EXT1[0][i].map(pair),q1=EXT1[1][i].map(pair);
 const curves=q0.map(x=>{
  const y=q1.find(z=>z.j===x.j);
  if(x.P[0][1]<y.P[0][0])return [x,y];
  pos(sub(x.P[0],y.P[0]),'strict correct old piece endpoint order');return [y,x];
 });
 for(const a of groups[i].slice(1))curves.push([a.a,a.b]);
 return {O,E,curves,V:[O,...old,...late,{P:E}]};
});
function lBound(a,b,c){
 const x0=a.P[0],x1=b.P[0],l=dot(c,a.P),r=dot(c,b.P),dx=sub(x1,x0);
 const slope=p=>add(c[0],mul(c[1],sl(p))),d0=slope(a),d1=slope(b);
 if(d0[0]>=0n)return l[0];
 if(d1[1]<=0n)return r[0];
 if(d0[1]<0n&&d1[0]>0n){
  const meet=duf(add(sub(r,l),sub(mul(d0,x0),mul(d1,x1))),sub(d0,d1));
  return add(l,mul(d0,sub(meet,x0)))[0];
 }
 const left=add(l,mul(d0,[0n,dx[1]])),right=add(r,mul(d1,[-dx[1],0n]));
 return max(left[0],right[0]);
}

const U=[["-.14608147677547",".98927256109886"],["-.46086598632916","-.88746974069252"],["-.61823591957999",".78599258631433"],["-.98126293275563","-.19267344082622"],["-.99124314806533",".13204930675146"]].map(x=>x.map(I));
for(const u of U)pos(sub(one,dot(u,u)),'strict unit-ball dual');
const csx=U.slice(1).map((u,i)=>minus(U[i],u));
const hats=csx.map((c,i)=>{const r=records[i];pos(c[0],'rightward coeff');pos(sg(c[1],i),'oriented coeff');
 return [dot(c,r.E)[0],dot(c,r.O.P)[0],...r.curves.map(a=>lBound(a[0],a[1],c))].reduce(min,100n*S);
});
for(let i=0;i<4;i++)pos(sub(dot(csx[i],records[i].O.P),[hats[i]+q('.000001'),hats[i]+q('.000001')]),'origin strictly above dual support lower');
const C3=add(dot(U[4],Fs[3]),[hats[2]+hats[3],hats[2]+hats[3]]),H3=HHGap(3),H1=HHGap(1);
const mx=csx.slice(0,2).map((c,i)=>sub(add(sub(H3,C3),dot(U[0],yGap)),[hats[1-i],hats[1-i]]));
const Z=records.slice(0,2).map((r,i)=>{
 const A=extrem([...EXT1[0][i].map(pair),...EXT1[1][i].map(pair)],-1), s=sl(A);
 const B=extrem(firstEnds[i],1), supp=[r.O,...r.curves.flat()];
 return {A,s,B,supp};
});
function point(B,i){const{x,y}=B[i],{A,s}=Z[i];return [x,add(add(A.P[1],mul(s,sub(x,A.P[0]))),sg(y,i))];}
const root=[{x:[q('.105'),q('.161')],y:[0n,q('.000120')]},{x:[q('-.103'),q('-.020')],y:[0n,q('.000470')]}];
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
const Va=records.slice(0,2).map(r=>r.V.slice(0,-1).map(a=>a.P)),Vf=Va.map(v=>v.map(inear));
const yf=inear(yGap),f1=inear(Fs[1]);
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
 const V1=[...Vf[0],p],V2=[...Vf[1],q],K=V1.length;
 const R=[hullF(V1),hullF(V2)];
 let x=p,y=q,L;
 for(let j=0;j<80;j++){
  const a=optimal(R[0],yf,y),b=optimal(R[1],a.X,f1),d=Math.max(dsf(x,a.X),dsf(y,b.X));
  x=a.X;y=b.X;L=[a.E,b.E];if(d<1e-10)break;
 }
 const val=dsf(yf,x)+dsf(x,y)+dsf(y,f1);
 return {val,L:L.map(([a,b,t],i)=>{const V=i?V2:V1;return [V.indexOf(a),V.indexOf(b),I(t.toFixed(15))];})};
}
function affine(c,B,i){
 const {A,s}=Z[i], dx=add(c[0],mul(c[1],s));
 return add(add(dot(c,A.P),mul(dx,sub(B[i].x,A.P[0]))),mul(sg(c[1],i),B[i].y));
}
function pn(p){const v=mf(p,(1-3e-14)/nf(p));return v.map(x=>I(x.toFixed(15)));}
function rmid(x){const a=(x[0]+x[1])/2n;return[a,a]}
function midBox(B){return B.map(z=>({x:rmid(z.x),y:rmid(z.y)}));}
function fixedF(row,P,i){const[a,b,t]=row,V=[...Va[i],P];if(a<0||b<0||a>=V.length||b>=V.length||t[0]<0n||t[1]>S)throw Error('non-barycentric witness');return plus(sc(V[a],sub(one,t)),sc(V[b],t));}
const boxCorr=(B,corner)=>B.map((v,i)=>({x:Array(2).fill(v.x[(corner>>(2*i))&1]),y:Array(2).fill(v.y[(corner>>(2*i+1))&1])}));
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
 const e=pn(bf(p,yf)),f=pn(bf(q0,p));
 if(dot(e,e)[1]>S||dot(f,f)[1]>S)throw Error('proposed positive norm normalization');
 const Lo=sub(add(add(sub(C3,dot(e,yGap)),affine(minus(e,f),B,0)),affine(minus(f,U[2]),B,1)),H3);
 if(Lo[0]>0n){counts[1]++;minLong=min(minLong,Lo[0]);return;}
 const P=propose(p,q0);
 if(P.val<inear([H1])[0]){
   let worst=-100n*S, ok=true;
   for(let j=0;j<16;j++){
    const W=boxCorr(B,j),a=fixedF(P.L[0],point(W,0),0),b=fixedF(P.L[1],point(W,1),1);
    const L=[norm(minus(a,yGap)),norm(minus(b,a)),norm(minus(Fs[1],b))].reduce(add,z);
    worst=max(worst,sub(L,H1)[1]);if(worst>=0n){ok=false;break;}
   }
   if(ok){counts[2]++;minShort=min(minShort,-worst);return;}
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
if(visited!==2*counts.reduce((l,r)=>l+r,0)-1)throw Error('non-closed recursion');
if(minLong<=q('.0000001258')||minShort<=q('.0000000366'))throw Error('printed exact margins not maintained');
console.log(JSON.stringify({visited,counts,md,minLong:fmt(minLong),minShort:fmt(minShort)}));
