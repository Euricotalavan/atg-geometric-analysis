// R121: exact 15-wire six-site hyperbolic template via one triangular joint detour.
// This outward interval checker establishes strict geometric side and branch gates.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=3n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}



const twoR=R(two),L=hi(o,o), k=M(two,L), r=I('.25'), s=I('.99'), a=I('.25');
const c1=ch(o),cr=ch(r),C0=X(c1,cr),J=D(X(R(M(Q(c1),o)),R(M(Q(cr),o))),twoR);
const ahI=t=>[ah(t[0])[0],ah(t[1])[1]], hP=ahI(M(C0,J)), hM=ahI(P(C0,J));
const bP=M(P(o,r),hP),bM=M(P(o,r),hM),B=P(bP,bM),C=P(Q(bP),Q(bM));
const avg=x=>D(x,two);
const tlo=I('.7910005881'),thi=I('.7910005882');
const ap=(b,t,p)=>P(M(M(o,D(b,p)),D(b,t)),D(Q(b),X(two,X(t,p))));
function setup(t){
  const u=D(X(k,M(t,avg(k))),M(t,k)), p=D(M(X(t,B),avg(C)),M(X(two,t),B));
  const ux=ap(bM,t,p),uy=neg(ap(bP,u,p));
  return {u,p,ux,uy,fn:M(P(Q(ux),Q(uy)),o)};
}
const gt=(v,msg)=>{if(v[0]<=0n)throw Error(msg+': '+v.map(k=>Number(k)/1e54));};
const less=(v,u,msg)=>gt(M(u,v),msg);
less(setup(tlo).fn,z,'first IVT sign'); gt(setup(thi).fn,'second IVT sign');
const t=[tlo[0],thi[1]],{u,p:rho,ux,uy}=setup(t);
gt(M(t,k),'cap denominator'); gt(M(u,k),'cap cut equation');
[t,u,rho,ux,uy,bP,bM].forEach((v,i)=>gt(v,'positive old parameter '+i));
less(t,o,'nonzero X-tail'); less(u,o,'nonzero old Y+-tail'); less(rho,r,'nonzero diagonal tail');
for(const [cap,b] of [[t,bP],[t,bM],[u,bP]]) gt(M(P(cap,rho),b),'old selected three chord root branch');
const vadd=(a,b)=>[P(a[0],b[0]),P(a[1],b[1])],vsub=(a,b)=>[M(a[0],b[0]),M(a[1],b[1])];
const mul=(a,k)=>[X(a[0],k),X(a[1],k)],perp=a=>[neg(a[1]),a[0]];
const sq=a=>P(Q(a[0]),Q(a[1])), dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1]));
const oldX=[t,z],oldQ=mul([ux,uy],rho),delta=M(rho,bM),dX=M(P(s,t),k),dQ=P(s,delta);
gt(delta,'positive delta'); gt(dX,'positive target X'); gt(dQ,'positive target Q');
const difference=vsub(oldQ,oldX),len=R(sq(difference)),dir=mul(difference,D(o,len));
const mC=D(P(M(Q(dX),Q(dQ)),Q(len)),X(two,len));
const rad=M(Q(dX),Q(mC)); gt(rad,'circle radicand');
const V=vadd(vadd(oldX,mul(dir,mC)),mul(perp(dir),R(rad)));
const pp=neg(V[0]),qq=neg(V[1]);
gt(pp,'negative x virtual focus'); gt(qq,'negative y virtual focus'); gt(M(s,qq),'center gate denominator');
const d=D(M(M(Q(s),Q(pp)),Q(qq)),X(two,M(s,qq)));
gt(d,'center below origin'); less(d,s,'physical Z above apex');
const m=D(pp,M(P(s,qq),X(two,d)));
gt(m,'positive wall slope');
const apex=[z,neg(d)], Z=[z,M(s,X(two,d))], right=[a,neg(P(d,X(m,a)))];
gt(M(o,s),'nonzero new Y- tail');
const n=[m,o], height=F=>dot(n,vsub(F,apex));
gt(height(Z),'physical gate outside right halfplane'); less(height(V),z,'virtual gate inside right halfplane');
for(const F of [oldX,oldQ]){
  gt(height(F),'old terminal outside right halfplane');
}
const cut=F=>{
  const t=D(neg(height(V)),M(height(F),height(V)));
  gt(t,'portal crossing occurs after virtual gate'); less(t,o,'portal crossing occurs before old terminal');
  const P0=vadd(V,mul(vsub(F,V),t));
  gt(P0[0],'portal lies right of apex'); less(P0[0],a,'portal lies before right endpoint');
  gt(R(sq(vsub(F,P0))),'positive old terminal arm'); gt(R(sq(vsub(Z,P0))),'positive new terminal arm');
  return P0[0];
};
gt(R(sq(vsub(Z,apex))),'positive axial new arm');
const portalX=cut(oldX),portalQ=cut(oldQ);
const vf=t=>t.map(v=>Number(v)/1e54);
console.log(Object.fromEntries(Object.entries({L,t,u,rho,qx:oldQ[0],qy:oldQ[1],delta,dX,dQ,p:pp,q:qq,d,m,z_y:Z[1],portalX,portalQ,circleRad:rad,tailY:M(o,s),tailDiagonal:M(r,rho)}).map(([k,v])=>[k,vf(v)])));
console.log('PASS: one common convex triangle achieves five new wires; preceding R118 planar gates and exact point tails supply the ten old wires.');
