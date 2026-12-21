// R146 four-bank exact finite stencil plus frozen canonical quarter-radius failure.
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
const AProfile=(t,u,c,k,i2)=>{
 const a=add(t,c),B=sub(one,u),k2=sq(k),s=pos(sqrt(add(sq(B),mul(I(4),mul(u,k2)))),'cosh law scale');
 const e0=div(mul(two,k2),add(B,s)), f=mul(u,e0),E=add(one,f),X=div(mul(u,i2),E);
 const dP=mul(e0,logc(f)),H=add(a,mul(u,dP));
 const Cos=div(B,s),Q=div(mul(two,k),sub(E,X)),Vp=div(sq(Q),add(one,Cos));
 const g=add(dP,mul(a,Vp)),R=div(mul(dP,add(mul(two,a),mul(u,dP))),mul(two,g));
 const m=div(sub(mul(H,Vp),dP),mul(H,Q));
 const hv=div(add(E,X),sub(E,X));
 const Xp=div(mul(mul(sq(Q),H),sub(one,mul(R,hv))),g);
 const gam=div(mul(div(g,H),sub(add(E,X),div(sub(E,X),H))),mul(mul(two,k),add(one,mul(u,sq(m)))));
 return {a,H,Cos,Q,Vp,R,m,Xp,gam,s,dP};
};
const intervals=(a,b)=>[a[0]>b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1]];

const dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
const cc=Log(ch(I(3))),tc=div(sh(I(3)),ch(I(3))),ic2=div(one,sq(ch(I(3))));
const F2=[neg(cb),z];
const cd=Log(ch(I(4))),td=div(sh(I(4)),ch(I(4))),id2=div(one,sq(ch(I(4))));
const pars=(j)=>j===2?[cb,tb,ib2]:j===3?[cc,tc,ic2]:[cd,td,id2];
const tz=x=>[x,x];
const cs=new Map();
function ep(T,j){
 const t=T[0],k=j+':'+t;if(cs.has(k))return cs.get(k);
 let l=0n,r=S;if(t===0n)return z;
 const u=sq(wc(T)),G=AProfile(T,u,...pars(j));
 const F=d=>{const nu=wc(d),H=AProfile(add(T,d),mul(u,sq(nu)),ca,ta,ia2),Y=mul(nu,mul(H.R,H.Q));
  return sub(mul(Y,G.Cos),mul(sub(mul(H.R,H.Cos),d),G.Q));};
 const seed=q(fast1(fmt(t),j).d.toFixed(13)); let m=seed;
 const e0=q('.000000002');
 for(let i=0;i<4&&m>0n&&m+e0<S;i++){
  const h=F(tz(m)),h1=F(tz(m+e0)),df=sub(h1,h);
  if(df[0]<=0n)break;
  const e=div(mul(tz(e0),h),df),p=(e[0]+e[1])/2n;
  if(p>q('.00001')||p< -q('.00001')||m-p<=0n)break;
  m-=p;
 }
 for(let i=0,rr=q('.0000000000000000000000000003');i<15;i++,rr*=2n){
  const l0=max(0n,m-rr),r0=min(S,m+rr);
  if(r0>l0&&F(tz(l0))[1]<0n&&F(tz(r0))[0]>0n){const L=[t+l0,t+r0];cs.set(k,L);return L;}
 }
 pos(neg(F(z)),'first-root left');pos(F(one),'first-root right');
 for(let n=0;n<95;n++){
  const p=(l+r)/2n,h=F([p,p]);
  if(h[0]>0n)r=p;else if(h[1]<0n)l=p;else throw Error('first endpoint sign uncertain');
 }
 const B=[t+l,t+r];cs.set(k,B);return B;
}
function hit1(T,j){
 const v0=ep([T[0],T[0]],j),v1=ep([T[1],T[1]],j);
 const delta=intervals(sub([v0[0],v1[1]],T),[0n,S]),w=wc(T),u=sq(w),G=AProfile(T,u,...pars(j)),nu=wc(delta),H=AProfile(add(T,delta),mul(u,sq(nu)),ca,ta,ia2);
 const Y=mul(nu,mul(H.R,H.Q)),ell=div(Y,G.Q),m=mul(nu,H.m),J=add(one,mul(u,sq(m)));
 const Ex=div(neg(add(mul(sub(one,mul(u,sq(m))),G.Cos),mul(two,mul(u,mul(m,G.Q))))),J);
 const Ey=div(sub(mul(two,mul(m,G.Cos)),mul(sub(one,mul(u,sq(m))),G.Q)),J);
 const ex=div(sq(Ey),sub(one,Ex)),qx=sub(T,mul(ell,G.Cos)),D=sub(G.H,ell),dx=sub(G.a,mul(ell,G.Cos)),aa=sub(G.dP,mul(ell,G.Vp));
 return {w,u,G,H,Y,ell,delta,qx,D,dx,aa,Ex,Ey,ex,m};
}
function row2(T){
 const g=hit1(T,2),{u,w,D,dx,aa,Y,ex,Ey,Ex}=g;
 const L=pos(add(aa,add(mul(dx,ex),mul(Y,Ey))),'K2 positive denominator scale');
 const R=div(pos(sub(mul(aa,add(D,dx)),sq(Y)),'K2 positive radius numerator'),mul(two,L));
 const py=add(Y,mul(R,Ey)),px=add(g.qx,mul(R,Ex)),Ny=add(Y,mul(D,Ey)),Nx=sub(mul(D,ex),aa);
 pos(neg(Ny),'K2 graph normal');
 return {px,py,Ny,Nx,w,u,R,g};
}
function fastProf(t,r){
 const C=Math.cosh(r),cr=Math.log(C),k=Math.tanh(r),w=Math.exp(-t),u=w*w,B=1-u,S=Math.hypot(B,2*w*k),
  e0=2*k*k/(B+S),f=u*e0,E=1+f,X=u/(C*C*E),Dstar=e0*Math.log1p(f)/f,
  d=B/S,Q=2*k/(E-X),V=Q*Q/(1+d),l=t+cr,hh=l+u*Dstar,R=Dstar*(2*l+u*Dstar)/(2*(Dstar+l*V)),m=(hh*V-Dstar)/(hh*Q);
 return {Q,d,R,m,Dstar,V,l,hh,cr};
}
function fast1(t,r){
 const G=fastProf(t,r),w=Math.exp(-t),u=w*w;
 let a=0,b=t===0?0:1;for(let j=0;j<48;j++){const d=(a+b)/2,H=fastProf(t+d,1),F=Math.exp(-d)*H.R*H.Q*G.d+(d-H.R*H.d)*G.Q;
  if(F>0)b=d;else a=d;}
 let d=(a+b)/2,nu=Math.exp(-d),H=fastProf(t+d,1),Y=nu*H.R*H.Q,ell=Y/G.Q,m=nu*H.m,J=1+u*m*m,
  Ex=(-(1-u*m*m)*G.d-2*u*m*G.Q)/J,Ey=(2*m*G.d-(1-u*m*m)*G.Q)/J,
  ex=Ey*Ey/(1-Ex),qx=t-ell*G.d,D=G.hh-ell,dx=G.l-ell*G.d,aa=G.Dstar-ell*G.V;
 return {w,u,G,H,d,Y,ell,m,Ex,Ey,ex,qx,D,dx,aa};
}
function ap(t,d,k){const g=fast1(t,d);let {w,u,G,Y,ell,qx,Ex,Ey,ex}=g;
 let qy=Y,D=G.hh-ell,aa=G.Dstar-ell*G.V;
 const hits=[];for(let j=2;j<=k;j++){
  const o=roof(t,j,{w,qx,qy,Ex,Ey}); if(!o) return {failure:{t,d,j,w,qx,qy,Ex,Ey,hits}};
  const s=o.t,scale=o.w/w, S=-scale*o.Nx/o.Ny, l=(o.x-qx)/Ex, tr=S*Ex-Ey;
  const oX=Ex,oY=Ey,J=1+u*S*S;
  Ex=((1-u*S*S)*oX+2*u*S*oY)/J;Ey=(2*S*oX-(1-u*S*S)*oY)/J;
  hits.push({l,s,tr,qx:o.x,qy:o.y*scale,S,Ex,Ey});D-=l;aa-=l*ex;
  ex=Ey*Ey/(1-Ex);qx=o.x;qy=o.y*scale;
 }
 let dx=qx+G.cr,L=aa+dx*ex+qy*Ey,r=(aa*(D+dx)-qy*qy)/(2*L),rem=D-r,x=qx+r*Ex,y=qy+r*Ey,Nx=D*ex-aa,Ny=qy+D*Ey;
 return {t,w,x,y,Nx,Ny,r,rem,L,qx,qy,Ex,Ey,hits};
}
function roof(t,j,h){
 const f=o=>(o.w/h.w)*o.y-h.qy-(o.x-h.qx)*h.Ey/h.Ex;
 if(t===0)return bank(0,j);
 const orientation=j%2===0?1:-1;
 let l,r; const start=t+1; for(let i=0;i<=60;i++){const s=Math.max(0,start-i*.04),v=orientation*f(bank(s,j)); if(v<0){r=s;} if(v>0 && r!==undefined){l=s;break;} if(s===0)break;} if(l===undefined)return null;
 for(let k=0;k<36;k++){
  const m=(l+r)/2;
  if(orientation*f(bank(m,j))>0)l=m;else r=m;
 }
 return bank((l+r)/2,j);
}
const caches=[null,null,new Map(),new Map()];
function bank(t,j){
 let C=caches[j];if(C.has(t))return C.get(t);
 let a=ap(t,j,j-1);C.set(t,a);return a;
}

const F3=[neg(cc),z], F4=[neg(cd),z];
const cache=[null,null,new Map(),new Map()];
function checkedOld(j,T){
  const c=cache[j],key=T.join(':');
  if(c.has(key))return c.get(key);
  const v=j===2?row2(T):exactRow(T,j);
  if(j===2){const r={px:v.px,py:v.py,Ny:v.Ny,Nx:v.Nx,w:v.w,u:v.u,R:v.R};c.set(key,r);return r;}
  c.set(key,v);return v;
}
function exactHit(T,d,j,g){
 if(T[1]===0n)return checkedOld(j,z);
 const t=fmt((T[0]+T[1])/2n),f=ap(t,d,d-1);
 if(f.failure)throw Error('no approximate seed '+[t,d,j]);
 const m=q(f.hits[j-2].s.toFixed(13)),base=T[1]-T[0];
 const G=P=>sub(sub(mul(div(P.w,g.w),P.py),g.qy),mul(dv(sub(P.px,g.qx),g.Ex),g.Ey));

 const sign=j===2?1:-1;
 // Secant proposals only; the final outward endpoint signs certify the real root.
 let M=m;
 const D0=q('.000000002');
 for(let k=0;k<3;k++){
  const g0=G(checkedOld(j,tz(M))),g1=G(checkedOld(j,tz(M+D0)));
  const delta=sub(g1,g0);
  if(delta[0]<=0n&&delta[1]>=0n)break;
  const v=dv(mul(tz(D0),g0),delta),p=(v[0]+v[1])/2n;
  if(p>q('.00001')||p< -q('.00001')||M-p<=0n)break;
  M-=p;
 }
 for(let k=0,rad=q('.000000000000000000003')+4n*base;k<25;k++,rad*=2n){
   const a=max(0n,M-rad),b=M+rad;
   const Ga=G(checkedOld(j,tz(a))),Gb=G(checkedOld(j,tz(b)));
   if((sign>0?Ga[0]>0n&&Gb[1]<0n:Ga[1]<0n&&Gb[0]>0n))return checkedOld(j,[a,b]);
 }
 throw Error('no directed hit '+[t,d,j,T.map(fmt)]);
}
function exactRow(T,d){
 const f=hit1(T,d),g={...f,qy:f.Y},l1=f.ell;
 pos(neg(g.Ex),'first ray goes left');
 const tr=[],leg=[];
 for(let j=2;j<d;j++){
  const P=exactHit(T,d,j,g),{w,u,Ex,Ey,ex}=g,scale=div(P.w,w);
  const S2=neg(dv(mul(scale,P.Nx),P.Ny)),J=add(one,mul(u,sq(S2)));
  const l=pos(dv(sub(P.px,g.qx),Ex),'genuine positive forward length '+j);
  const dT=sub(mul(S2,Ex),Ey);tr.push(pos(j===2?dT:neg(dT),'inward first entrance '+j));
  const Ex2=div(add(mul(sub(one,mul(u,sq(S2))),Ex),mul(two,mul(u,mul(S2,Ey)))),J);
  const Ey2=div(sub(mul(two,mul(S2,Ex)),mul(sub(one,mul(u,sq(S2))),Ey)),J);
  pos(neg(Ex2),'next ray left '+j);
  g.qx=P.px;g.qy=mul(scale,P.py);g.D=sub(g.D,l);g.aa=sub(g.aa,mul(l,ex));
  g.Ex=Ex2;g.Ey=Ey2;g.ex=div(sq(Ey2),sub(one,Ex2));
  leg.push(l);
 }
 const {w,u,D,aa,qx,qy,Ex,Ey,ex}=g, dx=add(qx,pars(d)[0]);
 const L=pos(add(aa,add(mul(dx,ex),mul(qy,Ey))),'positive deflated denominator '+d);
 const R=div(pos(sub(mul(aa,add(D,dx)),sq(qy)),'positive numerator '+d),mul(two,L));
 const rem=pos(sub(D,R),'remaining arm '+d);
 const py=add(qy,mul(R,Ey)),px=add(qx,mul(R,Ex)),Ny=add(qy,mul(D,Ey)),Nx=sub(mul(D,ex),aa);
 pos(d===4?neg(Ny):Ny,'final normal orientation '+d);
 return {px,py,w,u,Ny,Nx,R,rem,tr,leg,g};
}
const rows=Array.from({length:17},(_,i)=>exactRow(I(i/2),4)),P=r=>[r.px,mul(r.w,r.py)],N=r=>[mul(r.w,r.Nx),r.Ny];
let ms=S,arms=S,ls=S,trs=S;
for(let i=0;i<rows.length;i++){
 const A=rows[i];
 arms=min(arms,min(A.R[0],A.rem[0]));
 for(let j=0;j<2;j++){ls=min(ls,A.leg[j][0]);trs=min(trs,A.tr[j][0]);}
 for(let j=0;j<rows.length;j++)if(j!==i)ms=min(ms,pos(dot(N(A),minus(P(rows[j]),P(A))),'real fourth support '+i+','+j)[0]);
}
const Ax=rows[0],gap=pos(sub(Ax.R,norm(minus([Ax.g.qx,mul(Ax.g.w,Ax.g.qy)],F3))),'contact past old F3');
const Quarter=exactRow(I(.25),4);
const violation=dot(N(Ax),minus(P(Quarter),P(Ax)));
pos(neg(violation),'strict frozen fourth support failure at t=1/4');
console.log(JSON.stringify({count:rows.length,minSupportNormalized:fmt(ms),minFourthArm:fmt(arms),minRelayLeg:fmt(ls),minEarlierIncidenceScaled:fmt(trs),axisExtra:gap.map(fmt),quarterViolation:violation.map(fmt),first:P(Ax).map(x=>x.map(fmt)),last:P(rows.at(-1)).map(x=>x.map(fmt))}));
