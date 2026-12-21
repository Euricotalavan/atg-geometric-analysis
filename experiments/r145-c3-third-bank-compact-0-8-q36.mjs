// R145: outward Q36 centered Taylor jet cover for the fixed three-bank c=3 compact interval [0,8].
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
 for(let k=1;k<=26;k++){
  a=div(mul(a,xx),I((2*k-1)*2*k));b=div(mul(b,xx),I(2*k*(2*k+1)));
  A=add(A,a);B=add(B,b);
 }
 A=[A[0],A[1]+2n*div(mul(a,xx),I(53*54))[1]];
 B=[B[0],B[1]+2n*div(mul(b,xx),I(54*55))[1]];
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
const a=I(1), b=I(2), ca=Log(ch(a)), cb=Log(ch(b)), FA=[neg(ca),z], FB=[neg(cb),z];
const chA=ch(a),shA=sh(a),chB=ch(b),shB=sh(b);

const wc=t=>{const [c,s]=coshsinh(t);return div(one,add(c,s));};
const ta=div(shA,chA),tb=div(shB,chB), ia2=div(one,sq(chA)),ib2=div(one,sq(chB));
function logc(x){
 // 2/(2+x) * (atanh(v)/v), v=x/(2+x).
 if(x[0]<0n||x[1]>S)throw Error('logc range '+x.map(fmt));
 const d=add(two,x),v=div(x,d),q=sq(v);let p=one,y=one;
 for(let i=1;i<=22;i++){p=mul(p,q);y=add(y,div(p,I(2*i+1)));}
 const tail=div(mul(p,q),I(47));y=[y[0],y[1]+2n*tail[1]];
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
const pars=(j)=>j===2?[cb,tb,ib2]:[cc,tc,ic2];
const cs=new Map();
function ep(T,j){
 const t=T[0],k=j+':'+t;if(cs.has(k))return cs.get(k);
 let l=0n,r=S;if(t===0n)return z;
 const u=sq(wc(T)),G=AProfile(T,u,...pars(j));
 const F=d=>{const nu=wc(d),H=AProfile(add(T,d),mul(u,sq(nu)),ca,ta,ia2),Y=mul(nu,mul(H.R,H.Q));
  return sub(mul(Y,G.Cos),mul(sub(mul(H.R,H.Cos),d),G.Q));};
 
 const d0=q(fast1(fmt(t),j).d.toFixed(13)),slack=q('.00000000000035'),loP=max(0n,d0-slack),hiP=min(S,d0+slack);
 if(F([loP,loP])[1]<0n&&F([hiP,hiP])[0]>0n){const res=[t+loP,t+hiP];cs.set(k,res);return res;}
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
 return {w,u,G,H,Y,ell,delta,qx,D,dx,aa,Ex,Ey,ex,m,nu};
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
function fast2(t){
 const {w,u,D,dx,aa,Y,ex,Ey,Ex,qx}=fast1(t,2);
 const R=(aa*(D+dx)-Y*Y)/(2*(aa+dx*ex+Y*Ey));
 return {px:qx+R*Ex,py:Y+R*Ey,w};
}
function seed2(t){
 if(t===0)return 0;
 const g=fast1(t,3);let a=t,b=t+4;
 for(let j=0;j<48;j++){
  const s=(a+b)/2,H=fast2(s),F=Math.exp(t-s)*H.py-g.Y-(H.px-g.qx)*g.Ey/g.Ex;
  if(F>0)a=s;else b=s;
 }
 return (a+b)/2;
}

function derivative1(g){
 const {G,H,ell,m,nu,Ex,Ey}=g,beta=neg(div(mul(G.Q,add(one,g.u)),G.s));
 const qp=div(add(G.Q,mul(ell,beta)),sub(G.Q,mul(m,G.Cos)));
 const om=add(beta,mul(two,mul(nu,mul(H.gam,div(qp,H.Xp)))));
 const M=neg(mul(qp,add(Ey,mul(m,Ex))));
 return {qp,om,M};
}
const row20=row2(z);
function G2(r,g){
 return sub(sub(mul(div(r.w,g.w),r.py),g.Y),mul(dv(sub(r.px,g.qx),g.Ex),g.Ey));
}
function liBox(T,g,d){
 if(T[1]===0n)return z;
 
const mid=(T[0]+T[1])/2n, t=fmt(mid),m=q(seed2(t).toFixed(13)),width=T[1]-T[0],gMid=hit1([mid,mid],3);
const Gp=(A)=>add(mul(d.qp,add(g.m,dv(g.Ey,g.Ex))),neg(div(mul(sub(A.px,g.qx),d.om),sq(g.Ex))));
const test=(A)=>add(G2(A,gMid),mul([T[0]-mid,T[1]-mid],add(G2(A,g),Gp(A))));

 let rad=(18n*width)/25n+q('.000000003');
 for(let n=0;n<9;n++){
  const a=max(0n,m-rad),b=m+rad;
  if(b>11n*S)return null;
  const A=a===0n?row20:row2([a,a]),B=row2([b,b]);
  let left;
  if(a===0n&&T[0]===0n){
   // Exact G(0,0)=0 from coincident old axial ray; strict positive t derivative suffices.
   const Gp=add(mul(d.qp,add(g.m,dv(g.Ey,g.Ex))),
       neg(div(mul(sub(A.px,g.qx),d.om),sq(g.Ex))));
   left=Gp[0]>0n;
  }else left=test(A)[0]>0n;
  if(left&&test(B)[1]<0n)return [a,b];
  rad=rad*3n/2n+1n;
 }
 return null;
}
function signs3(T){
 const g=hit1(T,3),d=derivative1(g),rhoBox=liBox(T,g,d);if(!rhoBox)return null;
 const q2=row2(rhoBox),f=derivative1(q2.g),wb=div(q2.w,g.w),{u,w,G,Y,ell,qx,Ex,Ey,ex}=g;
 const l2=pos(dv(sub(q2.px,qx),Ex),'positive middle arm');
 const S2=neg(dv(mul(wb,q2.Nx),q2.Ny)),J=add(one,mul(u,sq(S2)));
 const tr=pos(sub(mul(S2,Ex),Ey),'positive K2 transversality');
 const Ex2=div(add(mul(sub(one,mul(u,sq(S2))),Ex),mul(two,mul(u,mul(S2,Ey)))),J);
 const Ey2=div(sub(mul(two,mul(S2,Ex)),mul(sub(one,mul(u,sq(S2))),Ey)),J);
 const ex2=div(sq(Ey2),sub(one,Ex2)),Y2=mul(wb,q2.py);
 const D=sub(sub(G.H,ell),l2),dx=add(q2.px,cc),aa=sub(sub(G.dP,mul(ell,G.Vp)),mul(l2,ex));
 const L=pos(add(aa,add(mul(dx,ex2),mul(Y2,Ey2))),'K3 ellipse deflated denominator');
 const rho=div(pos(sub(mul(aa,add(D,dx)),sq(Y2)),'K3 ellipse numerator'),mul(two,L));
 const arm=pos(sub(D,rho),'K3 remaining arm');
 const Lb=pos(add(q2.g.aa,add(mul(q2.g.dx,q2.g.ex),mul(q2.g.Y,q2.g.Ey))),'K2 ellipse denominator');
 const MbR=add(f.M,mul(q2.R,f.om)),MxB=add(f.M,mul(q2.g.D,f.om));
 const xBp=div(neg(mul(q2.Ny,MbR)),Lb);
 const gammaB=div(mul(Lb,MxB),add(mul(q2.u,sq(q2.Nx)),sq(q2.Ny)));
 const AX=sub(d.qp,mul(l2,mul(u,mul(d.om,Ey)))),BY=add(neg(mul(g.m,d.qp)),mul(l2,mul(d.om,Ex)));
 const ellp=dv(sub(mul(S2,AX),BY),sub(Ey,mul(S2,Ex)));
 const xp=add(AX,mul(ellp,Ex));
 const om=sub(mul(two,mul(wb,mul(gammaB,div(xp,xBp)))),d.om);
 const M=mul(xp,sub(mul(S2,Ex2),Ey2));
 return [add(Y2,mul(D,Ey2)),neg(add(M,mul(rho,om))),add(M,mul(D,om)),rho,arm,l2,tr,xp,xBp,L];
}

const Cx=(e=[],d=z,v=e)=>({m:e,d,a:v});
let DD=z;
function Jet(m,d,a){const b=add(m,mul(d,DD)),r=intervals(a,b);if(r[0]>r[1])throw Error('jet inconsistent');return Cx(m,d,r);}
const jc=a=>Cx(I(a)), ji=a=>Cx(a);
function jp(x,y){return Jet(add(x.m,y.m),add(x.d,y.d),add(x.a,y.a))}
function jn(x){return Cx(neg(x.m),neg(x.d),neg(x.a))}
function jb(x,y){return jp(x,jn(y))}
function jm(x,y){return Jet(mul(x.m,y.m),add(mul(x.d,y.a),mul(x.a,y.d)),mul(x.a,y.a))}
function jd(x,y){
 const a=dv(x.a,y.a),m=dv(x.m,y.m);
 return Jet(m,dv(sub(x.d,mul(a,y.d)),y.a),a);
}
const jt=(x,k)=>jm(x,jc(k));
function js(x){return Jet(sq(x.m),mul(two,mul(x.a,x.d)),sq(x.a))}
function jr(x){const a=sqrt(x.a);return Jet(sqrt(x.m),div(x.d,mul(two,a)),a)}
function jw(x){const a=wc(x.a);return Jet(wc(x.m),neg(mul(a,x.d)),a)}
function jlogc(x){const a=logc(x.a);return Jet(logc(x.m),mul(x.d,div(sub(div(one,add(one,x.a)),a),x.a)),a)}
function jprofile(t,u,c,k,i2){
 const a=jp(t,ji(c)),B=jb(jc(1),u),k2=ji(sq(k)),s=jr(jp(js(B),jt(jm(u,k2),4))),
 e0=jd(jt(k2,2),jp(B,s)),f=jm(u,e0),E=jp(jc(1),f),X=jd(jm(u,ji(i2)),E),
 dP=jm(e0,jlogc(f)),H=jp(a,jm(u,dP)),Cos=jd(B,s),Q=jd(jt(ji(k),2),jb(E,X)),Vp=jd(js(Q),jp(jc(1),Cos)),
 g=jp(dP,jm(a,Vp)),R=jd(jm(dP,jp(jt(a,2),jm(u,dP))),jt(g,2)),m=jd(jb(jm(H,Vp),dP),jm(H,Q)),
 hv=jd(jp(E,X),jb(E,X)),Xp=jd(jm(jm(js(Q),H),jb(jc(1),jm(R,hv))),g),
 gam=jd(jm(jd(g,H),jb(jp(E,X),jd(jb(E,X),H))),jm(jt(ji(k),2),jp(jc(1),jm(u,js(m)))));
 return {a,H,Cos,Q,Vp,R,m,Xp,gam,s,dP};
}
function jfirst(T,V,j){
 const delta=jb(V,T),w=jw(T),u=js(w),nu=jw(delta),G=jprofile(T,u,...pars(j)),H=jprofile(V,jm(u,js(nu)),ca,ta,ia2),
 Y=jm(nu,jm(H.R,H.Q)),ell=jd(Y,G.Q),m=jm(nu,H.m),J0=jp(jc(1),jm(u,js(m))),
 Ex=jd(jn(jp(jm(jb(jc(1),jm(u,js(m))),G.Cos),jt(jm(u,jm(m,G.Q)),2))),J0),
 Ey=jd(jb(jt(jm(m,G.Cos),2),jm(jb(jc(1),jm(u,js(m))),G.Q)),J0),
 ex=jd(js(Ey),jb(jc(1),Ex)),qx=jb(T,jm(ell,G.Cos)),D=jb(G.H,ell),dx=jb(G.a,jm(ell,G.Cos)),aa=jb(G.dP,jm(ell,G.Vp));
 const beta=jn(jd(jm(G.Q,jp(jc(1),u)),G.s)),qp=jd(jp(G.Q,jm(ell,beta)),jb(G.Q,jm(m,G.Cos))),
 om=jp(beta,jt(jm(nu,jm(H.gam,jd(qp,H.Xp))),2)),
 M=jn(jm(qp,jp(Ey,jm(m,Ex))));
 return {w,u,G,H,nu,Y,ell,qx,D,dx,aa,Ex,Ey,ex,m,qp,om,M};
}
function centered3(T,g,d,S2box,gM,S2mid){
 const mid=(T[0]+T[1])/2n,va=t=>ep([t,t],3),vb=t=>ep([t,t],2),vt=[va(T[0])[0],va(T[1])[1]],
 vS=[vb(S2box[0])[0],vb(S2box[1])[1]];
 const R=row2(S2box),dp=derivative1(R.g),wratio=div(R.w,g.w),sl=neg(dv(mul(wratio,R.Nx),R.Ny)),
 ell2=dv(sub(R.px,g.qx),g.Ex),tr=pos(sub(mul(sl,g.Ex),g.Ey),'jet old transversality'),
 q2xp=div(add(d.M,mul(ell2,d.om)),tr),Lb=pos(add(R.g.aa,add(mul(R.g.dx,R.g.ex),mul(R.g.Y,R.g.Ey))),'jet old Lb'),
 xBp=div(neg(mul(R.Ny,add(dp.M,mul(R.R,dp.om)))),Lb),sPrime=div(q2xp,xBp);
 DD=[T[0]-mid,T[1]-mid];
 const JT=Cx([mid,mid],one,T),JS=Jet(S2mid,sPrime,S2box),jva=Jet(va(mid),div(d.qp,g.H.Xp),vt),
  jvb=Jet([vb(S2mid[0])[0],vb(S2mid[1])[1]],mul(sPrime,div(dp.qp,R.g.H.Xp)),vS);
 const F=jfirst(JT,jva,3),B=jfirst(JS,jvb,2),W=jd(B.w,F.w),Lb1=jp(B.aa,jp(jm(B.dx,B.ex),jm(B.Y,B.Ey))),
 Rb=jd(jb(jm(B.aa,jp(B.D,B.dx)),js(B.Y)),jt(Lb1,2)),Xb=jp(B.qx,jm(Rb,B.Ex)),Yb=jp(B.Y,jm(Rb,B.Ey)),
 Nx=jb(jm(B.D,B.ex),B.aa),Ny=jp(B.Y,jm(B.D,B.Ey)),shape=jn(jd(jm(W,Nx),Ny)),K=jp(jc(1),jm(F.u,js(shape)));
 const middle=jd(jb(Xb,F.qx),F.Ex),tr1=jb(jm(shape,F.Ex),F.Ey),
 Ex=jd(jp(jm(jb(jc(1),jm(F.u,js(shape))),F.Ex),jt(jm(F.u,jm(shape,F.Ey)),2)),K),
 Ey=jd(jb(jt(jm(shape,F.Ex),2),jm(jb(jc(1),jm(F.u,js(shape))),F.Ey)),K),
 ExPlus=jd(js(Ey),jb(jc(1),Ex)),Y2=jm(W,Yb);
 const D=jb(jb(F.G.H,F.ell),middle),dx=jp(Xb,ji(cc)),aa=jb(jb(F.G.dP,jm(F.ell,F.G.Vp)),jm(middle,F.ex)),
  L=jp(aa,jp(jm(dx,ExPlus),jm(Y2,Ey))),R3=jd(jb(jm(aa,jp(D,dx)),js(Y2)),jt(L,2));
 const x2p=jd(jp(F.M,jm(middle,F.om)),tr1),xBp1=jd(jn(jm(Ny,jp(B.M,jm(Rb,B.om)))),Lb1),
  gamma=jd(jm(Lb1,jp(B.M,jm(B.D,B.om))),jp(jm(B.u,js(Nx)),js(Ny))),
  om=jb(jt(jm(W,jm(gamma,jd(x2p,xBp1))),2),F.om),M=jm(x2p,jb(jm(shape,Ex),Ey));
 return [jp(Y2,jm(D,Ey)),jn(jp(M,jm(R3,om))),jp(M,jm(D,om)),R3,jb(D,R3),middle,tr1,x2p,xBp1,L].map(x=>x.a);
}

function strategic(T){
 const mid=(T[0]+T[1])/2n,g=hit1(T,3),d=derivative1(g),SM=liBox(T,g,d);
 if(!SM)return null;
 const gM=hit1([mid,mid],3),m=liBox([mid,mid],gM,derivative1(gM));
 if(!m)return null;
 return centered3(T,g,d,SM,gM,m);
}
const rr=8n*S,stack=[[0n,rr]],mins=Array(10).fill(100n*S);
let n=0,ls=0;
while(stack.length){
 if(++n>50000)throw Error('jet-curvature budget');
 const T=stack.pop();let f;
 try{f=strategic(T);}catch(err){f=null;}
 if(f&&f.every(v=>v[0]>0n)){ls++;for(let i=0;i<10;i++)mins[i]=min(mins[i],f[i][0]);continue;}
 const m=(T[0]+T[1])/2n;
 if(T[1]-T[0]<S/1000000n)throw Error('unresolved jet box '+T.map(fmt)+' '+f?.map(v=>v.map(fmt)));
 stack.push([m,T[1]],[T[0],m]);
 if(n%1500<2) console.log(JSON.stringify({progress:n,leaves:ls,current:T.map(fmt),rootCache:cs.size}));
}
console.log(JSON.stringify({closedLeaves:ls,n,lower:mins.map(fmt),endpointEvals:cs.size}));
