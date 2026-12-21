// R145: exact three real planar-bank optical certificate, X=1,2,3 and Y=0,.5,...,8.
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
const pars=(j)=>j===2?[cb,tb,ib2]:[cc,tc,ic2];
const cs=new Map();
function ep(T,j){
 const t=T[0],k=j+':'+t;if(cs.has(k))return cs.get(k);
 let l=0n,r=S;if(t===0n)return z;
 const u=sq(wc(T)),G=AProfile(T,u,...pars(j));
 const F=d=>{const nu=wc(d),H=AProfile(add(T,d),mul(u,sq(nu)),ca,ta,ia2),Y=mul(nu,mul(H.R,H.Q));
  return sub(mul(Y,G.Cos),mul(sub(mul(H.R,H.Cos),d),G.Q));};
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
function secondHit(T,g){
 if(T[0]===0n&&T[1]===0n)return row2(z);
 const t=fmt(T[0]),m=q(seed2(t).toFixed(13)),ss=q('.0000000000008');
 const A=row2([m-ss,m-ss]),B=row2([m+ss,m+ss]);
 const M=(r)=>sub(sub(mul(div(r.w,g.w),r.py),g.Y),mul(dv(sub(r.px,g.qx),g.Ex),g.Ey));
 pos(M(A),'K2 first bracket positive');pos(neg(M(B)),'K2 first bracket negative');
 return row2([m-ss,m+ss]);
}
function row3(T){
 const g=hit1(T,3),r=secondHit(T,g),{w,u,G,Y,ell,qx,Ex,Ey,ex}=g;
 const l2=pos(dv(sub(r.px,qx),Ex),'forward actual q1-q2 leg');
 const S2=neg(dv(mul(div(r.w,w),r.Nx),r.Ny)),J=add(one,mul(u,sq(S2)));
 pos(sub(mul(S2,Ex),Ey),'K2 first entrance transversality scaled');
 const Ex2=div(add(mul(sub(one,mul(u,sq(S2))),Ex),mul(two,mul(u,mul(S2,Ey)))),J);
 const Ey2=div(sub(mul(two,mul(S2,Ex)),mul(sub(one,mul(u,sq(S2))),Ey)),J);
 const ex2=div(sq(Ey2),sub(one,Ex2)),Y2=mul(div(r.w,w),r.py);
 const D=sub(sub(G.H,ell),l2),dx=add(r.px,cc),aa=sub(sub(G.dP,mul(ell,G.Vp)),mul(l2,ex));
 const L=pos(add(aa,add(mul(dx,ex2),mul(Y2,Ey2))),'K3 positive ellipse denom');
 const R=div(pos(sub(mul(aa,add(D,dx)),sq(Y2)),'K3 radius numerator'),mul(two,L));
 const rem=pos(sub(D,R),'K3 remaining arm'),p=[add(r.px,mul(R,Ex2)),mul(w,add(Y2,mul(R,Ey2)))];
 const n=[mul(w,sub(mul(D,ex2),aa)),add(Y2,mul(D,Ey2))];
 pos(n[1],'K3 lower graph normal');
 return {p,n,R,rem,l2,q2:r,oldLen:norm(minus(F2,[r.px,mul(r.w,r.py)]))};
}
const rows=Array.from({length:17},(_,i)=>row3(I(i/2)));
let ms=S,ma=S,ar=S;
for(let i=0;i<rows.length;i++){
 ma=min(ma,min(rows[i].R[0],rows[i].rem[0]));ar=min(ar,rows[i].l2[0]);
 for(let j=0;j<rows.length;j++)if(i!==j)ms=min(ms,pos(dot(rows[i].n,minus(rows[j].p,rows[i].p)),'K3 support '+i+','+j)[0]);
}
const gap=pos(sub(rows[0].R,rows[0].oldLen),'strict F2 ahead of q2 before p3');
console.log(JSON.stringify({count:rows.length,minSupportNormalized:fmt(ms),minThirdArm:fmt(ma),minMiddleArm:fmt(ar),axisExtra:gap.map(fmt),first:rows[0].p.map(x=>x.map(fmt)),last:rows.at(-1).p.map(x=>x.map(fmt))}));
