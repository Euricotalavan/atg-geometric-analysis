// R156 unbounded appended-radius limit on the actual R155h prefix at t=.15.
const quiet=()=>{};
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
const RR=j=>I(j);const Fs=Array.from({length:6},(_,i)=>[neg(Log(ch(RR(i)))),z]);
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
quiet(JSON.stringify({
 minMargin:fmt(mg),
 rows:old.slice(1).map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='p'||k==='N'?v.map(a=>a.map(fmt)):v.map(fmt)])))
}));


const origin=[{p:P0,N:[m,one]},...old.slice(1)];
const active=[2,3,4],isShared=i=>active.includes(i),spec=[["0.210000000000","0.004765439380","-0.155910380702","0.113255089781","-0.223890124696","-2.845365058331"],["-0.080567689163","-0.395580524141","0.097900105105","-0.140486967678","0.230988195564","0.000000000000"],["-0.482177114035","0.144135852762","-0.373213278938","0.519948651576","-1.004166961815","0.000000000000"],["-1.644490067590","-0.084072013413","0.030998007050","-0.034265680476","-0.411677448732","0.000000000000"]];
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
const ta=I('.145'),tb=I('.18'),firstX=range(I('.135'),I('.1855'));
const SHa=sh(ta),SHb=sh(tb),allT=range(ta,tb);
const rRef=(E,N)=>minus(E,sc(N,div(mul(two,dot(N,E)),dot(N,N))));
let global=100n*S;
function good(p,tag){pos(p,tag);global=min(global,p[0]);return p;}
const kj=Array.from({length:6},(_,j)=>j===5?one:j?div(sh(RR(j)),ch(RR(j))):z);
for(let j=1;j<=4;j++){
 const D=div(kj[j],sh(allT));
 good(add(D,slopeF(chart[0],firstX)),'first cubic line derivative strictly negative');
 good(sub(sh(allT),mul(sub(allT,firstX),ch(allT))),'first cubic line derivative w.r.t. t strictly positive');
}
const cache=new Map();
function first(t,j){
 const key=j+':'+t.toString();if(cache.has(key))return cache.get(key);
 const rt=fmt(t),k=j===5?1:Math.tanh(fmt(RR(j)[0])),line=k/Math.sinh(rt),an=spec[0].map(Number);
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
function tracePath(T,j,center=null){
 const t0=T[0],t1=T[1],a=chart[0],Delta=center?sub(T,center.t):z,
  X=range(first(t0,j),first(t1,j)),Y=yval(a,X),s=slopeF(a,X),curv0=curv(a,X);
 const h=j===5?one:mul(ch(RR(j)),ch(T)),B=j===5?Log(ch(T)):acosh(h),shB=j===5?one:sqrt(pos(sub(sq(h),one),'hyperbolic sh²'));
 let E=j===5?[neg(div(sh(T),ch(T))),div(one,ch(T))]:[neg(div(mul(ch(RR(j)),sh(T)),shB)),div(sh(RR(j)),shB)];
 let P=[X,Y],N=[neg(s),one],basis=[one,s],om=j===5?div(one,ch(T)):div(mul(h,sh(RR(j))),sq(shB));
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
  
  const Q=P,V0=V,g=chart[i];
  const B=isShared(i)?realHorizon(i,Q,E):polyHit(g,Q,E,i);
  ell=good(B.ell,'strict forward relay arm');P=B.P;
  let s=B.s;const c=B.c;

  basis=[one,s];xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));
  V=sc(basis,xp);
  if(center){
   P=jvec(P,center.trace[i].P,V,'physical relay hit');
   // The second arm enclosure is projection of the same exact unit ray leg.
   ell=join(ell,dot(minus(P,Q),E),'physical relay projected arm');
   s=isShared(i)?s:slopeF(g,P[0]);basis=[one,s];
   xp=dv(add(dot(V0,J(E)),mul(ell,om)),dot(basis,J(E)));V=sc(basis,xp);
  }
  good(xp,'increasing old relay x');
  N=[sg(neg(s),i),sg(one,i)];good(dot(N,E),'true relay inward');push(i,P,N,c);if(isShared(i))out.at(-1).side=B.side;
  om=sub(div(mul(mul(two,c),xp),add(one,sq(s))),om);E=rRef(E,N);D=sub(D,ell);
  after(i);
 }
 if(j===5)return {P,E,D,V,om,out};
 const v=minus(P,Fs[j]),L=good(add(D,dot(v,E)),'strict final inward');
 const R=good(div(sub(sq(D),dot(v,v)),mul(two,L)),'positive final arm');
 good(sub(D,R),'positive final remaining arm');
 N=plus(v,sc(E,D));const p=plus(P,sc(E,R)),M=dot(V,J(E)),
      W=add(M,mul(R,om)),C=add(M,mul(D,om));
 xp=div(neg(mul(N[1],W)),L);if(j<5)good(xp,'increasing terminal contact x');
 const gamma=div(mul(L,C),dot(N,N)),K=j===5?z:div(mul(gamma,add(one,sq(dv(N[0],N[1])))),xp);
 if(j<5)push(j,p,N,K);else out.push({i:j,j,P:p,N});
 return {out,trace,t:T,XP:xp,SG:sg(gamma,j),W,C};
}

function path(T,j){return tracePath(T,j).out;}
const hullv=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];
function quadHit(g,Q,E,i){
 const f0=yval(g,Q[0]),s0=slopeF(g,Q[0]),c=g[3],d=sub(f0,Q[1]),v=sub(E[1],mul(s0,E[0])),a=mul(c,sq(E[0]));
 const dis=pos(sub(sq(v),mul(mul(two,a),d)),'strict relay quadratic discriminant');
 const ell=dv(mul(two,d),add(v,sg(sqrt(dis),i))),P=plus(Q,sc(E,ell));
 return {ell,P,s:slopeF(g,P[0]),c};
}


function polyHit(g,Q,E,i){
 let [a,b,s,c,h,V]=g.map(x=>fmt((x[0]+x[1])/2n));V=V??0;
 const Qx=fmt((Q[0][0]+Q[0][1])/2n),Qy=fmt((Q[1][0]+Q[1][1])/2n),
       ex=fmt((E[0][0]+E[0][1])/2n),ey=fmt((E[1][0]+E[1][1])/2n);
 let ell=0;
 for(let j=0;j<12;j++){
   let x=Qx+ell*ex-a,
    G=Qy+ell*ey-(b+s*x+c*x*x/2+h*x**3/6+V*x**4/24),
    D=ey-(s+c*x+h*x*x/2+V*x**3/6)*ex;
   if(!isFinite(D)||Math.abs(D)<1e-12)break;
   ell-=G/D;if(Math.abs(G)<5e-15)break;
 }
 if(!isFinite(ell)||ell<=0)throw Error('no useful positive polynomial proposal');
 const G=r=>sg(sub(add(Q[1],mul(r,E[1])),yval(g,add(Q[0],mul(r,E[0])))),i),
       der=r=>sg(sub(E[1],mul(slopeF(g,add(Q[0],mul(r,E[0]))),E[0])),i);
 let w=3e-14,box;
 const rawmax=Math.max(fmt(Q[0][1]-Q[0][0]),fmt(Q[1][1]-Q[1][0]),fmt(E[0][1]-E[0][0]),fmt(E[1][1]-E[1][0]));
 w=Math.max(w,rawmax*2);
 for(let k=0;k<20;k++,w*=2){
   if(w>=ell)break;
   const L=I((ell-w).toFixed(18)),R=I((ell+w).toFixed(18));
   if(G(L)[1]<0n&&G(R)[0]>0n){box=range(L,R);break;}
 }
 if(!box)throw Error('polynomial directed arm signs unresolved');
 let d0=pos(der(box),'strict polynomial inward root derivative');
 for(let k=0;k<8;k++){
   const m=(box[0]+box[1])/2n, M=[m,m],tr=sub(M,div(G(M),d0));
   const n=join(box,tr,'directed polynomial arm inclusion');
   if(n[1]-n[0]>=box[1]-box[0]-2n)break;
   box=n;d0=pos(der(box),'contracted polynomial root derivative');
 }
 const P=plus(Q,sc(E,box)),s0=slopeF(g,P[0]),c0=curv(g,P[0]);
 return {ell:box,P,s:s0,c:c0};
}
const owners=Array.from({length:5},()=>({cache:new Map(),cells:[]}));
const ownerPoint=A=>A.out.at(-1),slopeN=N=>neg(dv(N[0],N[1]));
function ownerAt(i,v){const M=owners[i].cache,k=v.toString();if(!M.has(k))M.set(k,tracePath([v,v],i));return M.get(k);}
for(const i of active) {
 const W=owners[i],A=ownerPoint(ownerAt(i,ta[0])),B=ownerPoint(ownerAt(i,tb[1])),d=slopeN(B.N);
 W.A=A;W.B=B;W.chartSlope=hullv(slopeN(A.N),d);
 if(i!==4){W.tail=[B.P[0],B.P[1],d,chart[i][3],chart[i][4],z];pos(sg(W.tail[3],i),'correct horizon continuation curvature');}
 const stack=[[ta[0],tb[1],0]];
 while(stack.length){
  const [a,b,depth]=stack.pop(),m=(a+b)/2n;
  if(depth<4){stack.push([m,b,depth+1],[a,m,depth+1]);continue;}
  try{
   const r=tracePath([a,b],i,ownerAt(i,m));
   pos(sub(r.XP,I('.04')),'owner sensitivity floor');
   W.cells.push({a,b,XP:r.XP,S:slopeN(ownerPoint(r).N)});
  }catch(e){
   if(depth===12)throw Error('owner '+i+' cover incomplete '+e.message);
   stack.push([m,b,depth+1],[a,m,depth+1]);
  }
 }
 W.cells.sort((a,b)=>a.a<b.a?-1:1);
 W.nodes=[W.cells[0].a,...W.cells.map(x=>x.b)];
 W.nodePs=W.nodes.map(x=>ownerPoint(ownerAt(i,x)).P);
}
const ownCells=active.map(i=>owners[i].cells.length);
function realHorizon(i,Q,E){
 const W=owners[i], jv=J(E), res=P=>sg(dot(minus(P,Q),jv),i),gl=res(W.A.P),gr=res(W.B.P);
 pos(neg(sg(dot([one,W.chartSlope],jv),i)),'owner graph root uniformly strictly decreasing');
 pos(gl,'actual owner branch starts after retained left');
 let owner=null,tail=null;
 if(gr[0]<=0n){
  let l=0,r=W.nodes.length-1;
  while(r-l>1){
    const m=(l+r)>>1,val=res(W.nodePs[m]);
    if(val[0]>0n)l=m;else if(val[1]<0n)r=m;else break;
  }
  let I0=[W.nodes[l],W.nodes[r]];
  for(let k=0;k<20;k++){
   const m=(I0[0]+I0[1])/2n, gap=res(ownerPoint(ownerAt(i,m)).P);
   let D=null;
   for(const v of W.cells)if(v.a<=I0[1]&&v.b>=I0[0]){
    const deriv=mul(v.XP,sg(dot([one,v.S],jv),i));
    D=D?hullv(D,deriv):deriv;
   }
   if(!D)throw Error('owner derivative cover did not intersect');
   const trial=add([m,m],div(gap,pos(neg(D),'negative owner derivative coefficient')));
   const next=[max(I0[0],trial[0]),min(I0[1],trial[1])];
   if(next[0]>next[1]){I0=null;break;}
   const shrink=(I0[1]-I0[0])-(next[1]-next[0]);
   I0=next;if(shrink<=max(2n,(I0[1]-I0[0])/200n))break;
  }
  if(I0){
   const mid=(I0[0]+I0[1])/2n,A=tracePath(I0,i,ownerAt(i,mid)),P=ownerPoint(A);
   const s=slopeN(P.N),c=sg(div(mul(add(one,sq(s)),A.SG),A.XP),i),ell=dot(minus(P.P,Q),E);
   owner={ell,P:P.P,s,c,side:'inside'};
  }
 }
 if(gr[1]>=0n){
   if(i===4)throw Error('X5 beyond real F4 retained owner arc');
   tail=polyHit(W.tail,Q,E,i);tail.side='exterior';
   const A=hullv(W.B.P[0],tail.P[0]);
   pos(sg(sub(E[1],mul(slopeF(W.tail,A),E[0])),i),'directed outside root beyond C1 endpoint');
 }
 if(!tail&&!owner)throw Error('no possible active horizon branch');
 if(!tail)return owner;if(!owner)return tail;
 return {ell:hullv(owner.ell,tail.ell),P:owner.P.map((x,j)=>hullv(x,tail.P[j])),s:hullv(owner.s,tail.s),c:hullv(owner.c,tail.c),side:'both'};
}
let coversXP=100n*S,coversSG=100n*S,counts={inside:0,exterior:0,both:0};
function verifyCell(T){
 let xGate=100n*S,gGate=100n*S,cc={inside:0,exterior:0,both:0};
 const mid=(T[0]+T[1])/2n;
 for(let j=1;j<=4;j++){
  const a=tracePath(T,j,tracePath([mid,mid],j));
  xGate=min(xGate,a.XP[0]);gGate=min(gGate,a.SG[0]);
  for(const x of a.out)if(x.side)cc[x.side]++;
 }
 if(xGate<=q('.008')||gGate<=q('.004'))throw Error('target terminal sensitivity floor');
 for(const k in cc)counts[k]+=cc[k];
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
 if(i>0&&!isShared(i))groups[i].push({a:firstEnds[i].find(x=>x.j===i),b:lastEnds[i].find(x=>x.j===i),tag:'own terminal'});
 if(i<4&&!isShared(i)){
  groups[i].push({a:extrem(firstEnds[i].filter(x=>x.j>i),1),b:extrem(lastEnds[i].filter(x=>x.j>i),-1),tag:'relay'});
 }
 if(isShared(i))groups[i].push({a:extrem(firstEnds[i],1),b:extrem(lastEnds[i],-1),tag:'shared owner and continuation'});
 const A=groups[i];
 for(let p=0;p<A.length;p++)for(let q=p+1;q<A.length;q++)separate(A[p],A[q],i+':'+A[p].tag+':'+A[q].tag);
}
quiet(JSON.stringify({support:fmt(bm),xsep:fmt(bx),slope:fmt(bs),endpoints:groups.map(A=>A.map(({a,b,tag})=>[tag,a.P.map(x=>fmt(x[0])),b.P.map(x=>fmt(x[1]))]))}));

const cen=[[[["97695731615304013899299751215951485","97695731615304013901344287943903531"],["22988895125707070577141299036061282","22988895125707070577535134616844875"]],[["168421616280314939498377092932985767","168421616280314939498652358175397972"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-96864237785372949023954916196546244","-96864237785372948980786164692188609"],["-397227306839100891940656962954158368","-397227306839100891893415539843042535"]],[["102092032525688595082319946957097118","102092032525688595131737432688200066"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-503465234875870997701237757908473290","-503465234875870991181960575939135300"],["152209972492568819792718558082133042","152209972492568827872385887834915690"]],[["383770803381275696882273715447484898","383770803381275701021446549288860150"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]],[[["-1667710704223727181168021759544671134","-1667710704223654658797099282591742420"],["-84800175306579502545560616102089551","-84800175306564669774744509009408706"]],[["31867994248768043222583171055837467","31867994248773192524678163190379464"],["-1000000000000000000000000000000000000","-1000000000000000000000000000000000000"]]],[[["-2447647059850056398803189619654353875","-2447647059818774018510355771398999977"],["22816322951138288657108884538845048","22816322955467310357388344907054814"]],[["55344801307238589104232055634069476","55344801308318715248707752519846622"],["1000000000000000000000000000000000000","1000000000000000000000000000000000000"]]]].map(([P,N],i)=>({i,P:P.map(x=>x.map(k=>BigInt(k)*10n**18n)),N:N.map(x=>x.map(k=>BigInt(k)*10n**18n))}));
for(let i=0;i<5;i++) for(const A of groups[i].slice(1))separate({a:cen[i],b:cen[i]},A,'real full cubic with redesigned bridge '+i+' '+A.tag);
quiet(JSON.stringify({jointSupport:fmt(bm),jointSlope:fmt(bs),jointx:fmt(bx)}));

for(const [m,b,tag] of [[bm,'.00000108861','cubic inter-zone support'],[bx,'.0001','inter-zone x'],[bs,'.00001','inter-zone slope']]){
 if(m<=q(b))throw Error('R152 alternative '+tag+' floor');
}
good(curv(chart[0],firstX),'first chart globally strictly convex');

for(let i=1;i<=3;i++){
 if(isShared(i)){const W=owners[i],v=groups[i].at(-1).b.P[0];pos(sg(curv(W.tail,hullv(W.B.P[0],v)),i),'whole shared continuation curvature');}
 else {const r=groups[i].at(-1);pos(sg(curv(chart[i],hullv(r.a.P[0],r.b.P[0])),i),'whole separate relay curvature');}
}

const Old=[[0,"B1",[["198228093728278290000000000000000000000000000000000000","198228093728282290000000000000000000000000000000000000"],["6702593894837989834660039057132250724374408440518738","6702593894838620422403461832627270486084509214679780"]],[["157646935855693654065190629855096086524186623750000000","157646935855694093444690225195910978272155623750000000"],["1000000000000000000000000000000000000000000000000000000","1000000000000000000000000000000000000000000000000000000"]]],[0,"R1",[["224406807324584350000000000000000000000000000000000000","224406807324588340000000000000000000000000000000000000"],["2612544440351805882920929432663947478615941907170764","2612544440352436052242400568576743005317791864878202"]],[["154851005351722896436389278811150585813927843750000000","154851005351723337161709967709545353762102855000000000"],["1000000000000000000000000000000000000000000000000000000","1000000000000000000000000000000000000000000000000000000"]]],[0,"C1",[["198663446102377320000000000000000000000000000000000000","198663446102381320000000000000000000000000000000000000"],["6633972333388844278978130000803160368460969333726888","6633972333389474675524774497545725470522508994803836"]],[["157599136661123966153959437538551396935007420000000000","157599136661124405128591593231899125814459420000000000"],["1000000000000000000000000000000000000000000000000000000","1000000000000000000000000000000000000000000000000000000"]]],[1,"B2",[["-58865259807603667787430920224558240131720312316611637","-58865259807595190571326372461776211244222661154966461"],["-393368555825674869087100420141672081678908314114121238","-393368555825667692891548959039236683855350451040426882"]],[["81136476524284997751408389123233644614282029944645599","81136476524290234327237545310218383321842941673473764"],["-850527554082286831988044773443821185654831670233393581","-850527554082285180336625207162246307637725948963900320"]]],[2,"B3",[["-475367146234339274269738827870930904684779032758871896","-475367146234301140950208676377298912818242405200006039"],["141665901715787321467436012733668330278369077885748116","141665901715828474930962126947052621839741454782232142"]],[["295340345642529535606356649537513640627340230878441542","295340345642540534885783814253653497625943951941218250"],["800988775698469333320917919104222662448555599035611057","800988775698477808039658082371442854607208654747645258"]]]].map(([i,id,P,N])=>[i,id,P.map(a=>a.map(BigInt)),N.map(a=>a.map(BigInt))]);
const B2=Old.find(g=>g[1]==='B2'),n=path(I('.15'),1).at(-1),
 broken=div(dot(n.N,minus(B2[2],n.P)),abs(n.N[1]));
pos(neg(add(broken,I('.00005722727'))),'R154d B2 required membership incompatible with true new .15 support');
quiet(JSON.stringify({removedGuard:'B2 actual anchor membership',t:'.15',j:1,newSupportOfOldAnchor:broken.map(fmt)}));


const A=tracePath(I('.15'),5);
if(JSON.stringify(A.out.map(x=>x.side??null))!==JSON.stringify([null,null,'exterior','exterior','inside']))throw Error('unexpected limiting branches');
for(let i=0;i<5;i++){
 const Q=A.out[i],a=firstEnds[i].find(p=>p.j===4),b=lastEnds[i].find(p=>p.j===4);
 pos(sub(Q.P[0],a.P[0]),'limiting relay inside actual F4 span lower');
 pos(sub(b.P[0],Q.P[0]),'limiting relay inside actual F4 span upper');
}
const rho=div(add(A.D,sub(LN2,A.P[0])),add(one,A.E[0])),M=dot(A.V,J(A.E)),W=add(M,mul(rho,A.om));
console.log(JSON.stringify({D:A.D.map(fmt),rho:rho.map(fmt),M:M.map(fmt),W:W.map(fmt),om:A.om.map(fmt),E:A.E.map(x=>x.map(fmt)),q:A.P.map(x=>x.map(fmt))}));

pos(sub(rho,I('1.4895')),'strict positive limiting forward arm');
pos(sub(neg(A.om),I('.050096')),'limiting angular derivative strictly negative');
pos(sub(neg(W),I('.03986')),'limiting transverse terminal movement strictly negative');
pos(neg(add(A.P[1],mul(rho,A.E[1]))),'correct negative limiting new contact height');
pos(neg(A.E[1]),'eventually downward new normal');
