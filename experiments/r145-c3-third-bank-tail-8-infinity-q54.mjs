// R145c c=3 explicit two-reflection tail derivative replay, t>=8 (Q54).
// All decisions on geometry are outward integer bounds; Float proposes root brackets only.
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
 for(let i=1;i<=10;i++){p=mul(p,q);y=add(y,div(p,I(2*i+1)));}
 const tail=div(mul(p,q),I(23));y=[y[0],y[1]+2n*tail[1]];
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
const k1=Math.tanh(1),c1=Math.log(Math.cosh(1)),k2=Math.tanh(2),c2=Math.log(Math.cosh(2)),k3=Math.tanh(3),c3=Math.log(Math.cosh(3));
function fF(T,k,c){
 const ab=1+T*(c-1);
 const ds=k*k;
 const profile=d=>{const A=1+T*(c1+d-1),r=A/(T+2*A),Y=Math.exp(-d)*r*2*k1;return {F:Y+(d-r)*2*k,Y,r,m:Math.exp(-d)*k1*(1-T/(2*A))};};
 let l=0,r=1;for(let i=0;i<44;i++){const m=(l+r)/2;if(profile(m).F>0)r=m;else l=m;}
 const {Y,m}=profile((l+r)/2), ell=Y/(2*k),qx=-ell,Ey=2*m-2*k,Ex=-1,ex=Ey*Ey/2,D=ab-T*ell,dx=D,B=ds*(1-2*ell);
 return {Y,m,ell,qx,Ey,Ex,ex,D,dx,B};
}
function fP(T){
 const {Y,Ey,D,dx,B,ex,qx}=fF(T,k2,c2);
 const L=T*B+dx*ex+T*Y*Ey;
 const R=(B*(D+dx)-T*Y*Y)/(2*L);
 return {px:qx-R,py:Y+R*Ey};
}
function fHit2(T){
 const g=fF(T,k3,c3), rr=d=>{let v=fP(T/(1+T*d));return Math.exp(-d)*v.py-g.Y-(d+v.px-g.qx)*g.Ey/g.Ex;};
 let l=0,r=2;for(let i=0;i<44;i++){const d=(l+r)/2;if(rr(d)>0)l=d;else r=d;}
 return {r0:rr(0),r2:rr(2),d:(l+r)/2};
}

const U=[0n,q('.000000113')],cC=Log(ch(three)),kC=div(sh(three),ch(three)),ic=div(one,sq(ch(three)));
const P2=[cb,tb,ib2],P3=[cC,kC,ic],dv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
if(sq(wc(I(8)))[1]>=U[1])throw Error('tail exponential bound');
function ffirst(T,u,d,par,B){
 const nu=wc(d),A=scaled(T,d,mul(u,sq(nu)),ca,ta,ia2);
 return {nu,A,B,Y:mul(nu,mul(A.R,A.Q))};
}
function exactHit1(T,u,par,K){
 const B=scaled(T,z,u,...par);
 const F=d=>{const {A,Y}=ffirst(T,u,d,par,B);return sub(mul(Y,B.Cos),mul(sub(mul(A.R,A.Cos),d),B.Q));};
 const T0=fmt((T[0]+T[1])/2n), k=Math.tanh(K);
 let l0=0,r0=1;for(let i=0;i<40;i++){const d=(l0+r0)/2,A=1+T0*(d+c1-1),R=A/(T0+2*A),y=Math.exp(-d)*R*2*k1;if(y+(d-R)*2*k>0)r0=d;else l0=d;}
 const mid=q(((l0+r0)/2).toFixed(13));let rad=q('.0000002')+(T[1]-T[0])/10n+2n*(u[1]-u[0]),di;
 for(let i=0;i<32;i++){
  const l=max(0n,mid-rad),r=min(S,mid+rad);
  if(F([l,l])[1]<0n&&F([r,r])[0]>0n){di=[l,r];break;}
  rad=rad*3n/2n+1n;
 }
 if(!di)throw Error('first bracket');
 const {nu,A,Y}=ffirst(T,u,di,par,B);
 const ell=div(Y,B.Q),m=mul(nu,A.m),beta=neg(div(mul(B.Q,add(one,u)),B.S0));
 const inc=pos(sub(B.Q,mul(m,B.Cos)),'K1 inward');
 const qxV=div(add(B.Q,mul(ell,beta)),inc);
 const omega=add(beta,mul(two,mul(nu,mul(A.gam,div(qxV,A.Xp)))));
 const J=add(one,mul(u,sq(m)));
 const Ex=neg(div(add(mul(sub(one,mul(u,sq(m))),B.Cos),mul(two,mul(u,mul(m,B.Q)))),J));
 const Ey=div(sub(mul(two,mul(m,B.Cos)),mul(sub(one,mul(u,sq(m))),B.Q)),J);
 const ex=div(sq(Ey),sub(one,Ex)),qx=neg(mul(ell,B.Cos));
 const D=sub(B.H,mul(T,ell)),dx=sub(B.A,mul(T,mul(ell,B.Cos))),aa=sub(B.Ds,mul(ell,B.Vp));
 const M=neg(mul(qxV,add(Ey,mul(m,Ex))));
 return {Y,ell,m,qxV,omega,Ex,Ey,ex,qx,D,dx,aa,M,B,di};
}
function graph2(T,u){
 const g=exactHit1(T,u,P2,2),{Y,Ey,D,dx,aa,ex,qx,Ex,omega,M}=g;
 const L=pos(add(mul(T,aa),add(mul(dx,ex),mul(T,mul(Y,Ey)))),'R144 L');
 const R=div(pos(sub(mul(aa,add(D,dx)),mul(T,sq(Y))),'R144 numerator'),mul(two,L));
 pos(sub(D,mul(T,R)),'R144 remaining arm');
 const nx=sub(mul(D,ex),mul(T,aa)),ny=add(mul(T,Y),mul(D,Ey));
 const sl=div(nx,pos(neg(ny),'R144 downward normal'));
 const xbV=pos(div(mul(neg(ny),add(M,mul(R,omega))),L),'R144 increasing x');
 const gamma=div(mul(L,add(mul(T,M),mul(D,omega))),add(sq(ny),mul(u,sq(nx))));
 return {x:add(qx,mul(R,Ex)),y:add(Y,mul(R,Ey)),sl,xbV,gamma};
}
function cert(T,u){
 const g=exactHit1(T,u,P3,3);
 const bOld=ee=>{
  const F=wc(ee),J=add(one,mul(T,ee));
  const B=graph2(div(T,J),mul(u,sq(F)));
  return {x:add(ee,B.x),Y:mul(F,B.y),sl:mul(F,B.sl),xbV:B.xbV,gamma:mul(F,B.gamma)};
 };
 const residual=d=>{
  const b=bOld(d);
  return sub(sub(b.Y,g.Y),mul(dv(sub(b.x,g.qx),g.Ex),g.Ey));
 };
 const mid=q(fHit2(fmt((T[0]+T[1])/2n)).d.toFixed(13));let rad=q('.0000004')+2n*(T[1]-T[0])+20n*(u[1]-u[0]),di;
 for(let i=0;i<34;i++){
  const l=max(0n,mid-rad),r=min(2n*S,mid+rad);
  if(residual([l,l])[0]>0n&&residual([r,r])[1]<0n){di=[l,r];break;}
  rad=rad*3n/2n+1n;
 }
 if(!di)throw Error('K2 bracket');
 const b=bOld(di),ell2=pos(dv(sub(b.x,g.qx),g.Ex),'real forward middle leg');
 const inc=pos(sub(mul(b.sl,g.Ex),g.Ey),'K2 positive inward incidence');
 const qx2=pos(div(add(g.M,mul(ell2,g.omega)),inc),'positive q2 velocity');
 const omega2=sub(mul(two,mul(b.gamma,div(qx2,b.xbV))),g.omega);
 const den=add(one,mul(u,sq(b.sl))),a=sub(one,mul(u,sq(b.sl)));
 const Ex2=div(add(mul(a,g.Ex),mul(two,mul(u,mul(b.sl,g.Ey)))),den);
 const Ey2=div(sub(mul(two,mul(b.sl,g.Ex)),mul(a,g.Ey)),den);
 const ex2=div(sq(Ey2),sub(one,Ex2));
 const M2=mul(qx2,sub(mul(b.sl,Ex2),Ey2)),D=sub(g.D,mul(T,ell2)),dx=add(g.B.A,mul(T,b.x)),aa=sub(g.aa,mul(ell2,g.ex));
 const L=pos(add(mul(T,aa),add(mul(dx,ex2),mul(T,mul(b.Y,Ey2)))),'third ellipse denominator');
 const R=div(pos(sub(mul(aa,add(D,dx)),mul(T,sq(b.Y))),'third positive radius numerator'),mul(two,L));
 const N=add(mul(T,b.Y),mul(D,Ey2));
 return [N,neg(add(M2,mul(R,omega2))),add(mul(T,M2),mul(D,omega2)),R,sub(D,mul(T,R)),ell2,inc,L,qx2,di];
}
const stack=[[0n,div(one,I(9))[1]]],minima=Array(9).fill(100n*S);let visits=0,leaves=0,maxShift=0n,minShift=2n*S;
while(stack.length){
 const T=stack.pop();let vals,err;try{vals=cert(T,U)}catch(e){err=e.message;vals=null;}
 if(visits%64===0)console.log(JSON.stringify({checkpoint:visits,leaves,range:T.map(fmt),err,pass:vals?.slice(0,9).every(x=>x[0]>0n)}));
 if(++visits>8000)throw Error('budget '+T.map(fmt)+' '+err);
 if(vals&&vals.slice(0,9).every(x=>x[0]>0n)){
  for(let i=0;i<9;i++)minima[i]=min(minima[i],vals[i][0]);
  minShift=min(minShift,vals[9][0]);maxShift=max(maxShift,vals[9][1]);leaves++;continue;
 }
 if(T[1]-T[0]<S/10000000n)throw Error('unresolved '+T.map(fmt)+' '+err+' '+vals?.map(x=>x.map(fmt)));
 const m=(T[0]+T[1])/2n;stack.push([T[0],m],[m,T[1]]);
}
console.log(JSON.stringify({visits,leaves,minima:minima.map(fmt),shift:[fmt(minShift),fmt(maxShift)]}));
