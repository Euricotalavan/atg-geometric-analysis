// R121 independent exact Q54 replay: all 15 quarter-diagonal distances, reverse order, 5 positive point tails.
// R118 exact 14 of 15 wires via one true Euclidean chart and five positive point tails.
// One old cross is exact, both signed X and positive Y diagonal wires exact; Y- under by bounded amount.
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


const sqrt2=R(two),h0=hi(o,o),k=M(two,h0);
const ecomp=(rr,lo0,hi0,errLo,errHi)=>{
  const r=I(rr),c1=ch(o),cr=ch(r),prod=X(c1,cr),mix=D(X(R(M(Q(c1),o)),R(M(Q(cr),o))),sqrt2);
  const ar=x=>[ah(x[0])[0],ah(x[1])[1]],Hp=ar(M(prod,mix)),Hm=ar(P(prod,mix));
  const bp=M(P(r,o),Hp), bm=M(P(r,o),Hm), B=P(bp,bm), C=P(Q(bp),Q(bm));
  function setup(x){
    const y=D(X(k,M(x,D(k,two))),M(x,k)), rho=D(M(X(x,B),D(C,two)),M(X(two,x),B));
    const A=(b,t)=>P(M(M(o,D(b,rho)),D(b,t)),D(Q(b),X(two,X(t,rho))));
    const ux=A(bm,x), uy=neg(A(bp,y));
    return {x,y,rho,ux,uy,G:M(P(Q(ux),Q(uy)),o)};
  }
  const lo=I(lo0),hi_=I(hi0);
  if(setup(lo).G[1]>=0n||setup(hi_).G[0]<=0n)throw Error("root bracket: "+JSON.stringify([Number(setup(lo).G[1])/1e54,Number(setup(hi_).G[0])/1e54]));
  const t=setup([lo[0],hi_[1]]),{x,y,rho,ux,uy}=t;
  if(x[0]<=k[1]||y[0]<=0n||x[1]>=S||y[1]>=S||rho[0]<=0n||rho[1]>=r[0]||ux[0]<=0n||uy[0]<=0n)throw Error("positive arms");
  if([M(P(x,rho),bp),M(P(x,rho),bm),M(P(y,rho),bp)].some(a=>a[0]<=0n))throw Error("square root branch");
  const pred=P(P(M(o,y),M(r,rho)),R(P(P(Q(y),Q(rho)),X(two,X(X(y,rho),uy))))),
        gap=M(Hm,pred),tail=M(r,rho);
  if(gap[0]<=q(errLo)||gap[1]>=q(errHi))throw Error("remaining wire gap: "+JSON.stringify(gap.map(k=>Number(k)/1e54)));
  const v=x=>x.map(k=>Number(k)/1e54);
  return {x,y,rho,ux,uy,tail,Hp,Hm,bm,k};
};

const r=I('.25'),s=I('.99'),tape=ecomp('.25','.7910005881','.7910005882','.0031830910','.0031830930'),
    t=tape.x,u=tape.y,Qd=[X(tape.rho,tape.ux),X(tape.rho,tape.uy)],A=[t,z],B=[neg(t),z],O=[z,z],Y=[z,u],dx=M(P(s,t),k),dq=P(s,M(tape.rho,tape.bm));
const add=(a,b)=>a.map((x,i)=>P(x,b[i])),sub=(a,b)=>a.map((x,i)=>M(x,b[i])),sc=(a,c)=>a.map(x=>X(x,c)),dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),norm=a=>R(dot(a,a)),J=a=>[neg(a[1]),a[0]],unit=a=>sc(a,D(o,norm(a)));
const vv=sub(Qd,A),l=norm(vv),e=unit(vv),a=D(P(M(Q(dx),Q(dq)),Q(l)),X(two,l)),b=R(M(Q(dx),Q(a)));
const variants=[1,-1].map(sg=>add(A,add(sc(e,a),sc(J(e),sg===1?b:neg(b)))));
const V=variants.find(v=>v[0][1]<0n&&v[1][1]<0n);
if(!V)throw Error("circle branch");
const p=neg(V[0]),q_=neg(V[1]),c=M(s,q_),d=D(M(M(Q(s),Q(p)),Q(q_)),X(two,c)),
 m=D(p,M(P(s,q_),X(two,d))),S0=[z,neg(d)],Z=[z,M(s,X(two,d))],Z0=[z,neg(s)],
 H=[I('.25'),neg(P(d,X(I('.25'),m)))],Hmirror=[neg(H[0]),H[1]];
const nR=[neg(m),neg(o)],nL=[m,neg(o)],n0=[z,neg(o)];
if(c[0]<=0n||d[0]<=0n||M(s,d)[0]<=0n||m[0]<=0n)throw Error("triangle nondegenerate");
const ns=[nR,nL,n0],cs=[S0,H,Hmirror];
const dot0=(x,n)=>dot(n,sub(x,S0));
const pfoot=(f,v,n,sg)=>{
  const d0=dot0(f,n),d1=dot0(v,n);
  if(d0[1]>=0n||d1[0]<=0n||dot0(Z,n)[1]>=0n)throw Error("exterior");
  const λ=D(neg(d0),M(d1,d0));
  const pos=add(f,sc(sub(v,f),λ)), xx=sg===1?pos[0]:neg(pos[0]);
  if(λ[0]<=0n||λ[1]>=S||xx[0]<=0n||xx[1]>=q('.25'))throw Error("real edge");
  return pos;
};
const Cx=pfoot(A,V,nR,1),Cq=pfoot(Qd,V,nR,1),Cxminus=pfoot(B,[p,V[1]],nL,-1);
if(dot0(Hmirror,nR)[0]<=0n||dot0(H,nL)[0]<=0n||dot0(H,n0)[0]<=0n||dot0(Hmirror,n0)[0]<=0n)throw Error("controller strict off-face support");
// Incident equalities are exact: A lies on all faces, (-m,-1).(a,-ma)=0, and its reflected copy likewise.
if([dot0(H,nR),dot0(Hmirror,nL)].some(a=>a[0]>0n||a[1]<0n))throw Error("controller face residual");
function refl(z,n){return sub(z,sc(n,D(X(two,dot0(z,n)),dot(n,n))));}
const sure=x=>x[0]<=0n&&x[1]>=0n;
if([...sub(refl(Z,nR),V),...sub(refl(Z,nL),[p,V[1]]),...sub(refl(Z,n0),Z0)].some(x=>!sure(x)))throw Error("reflection identity");
const ports=[[A,Cx,dx],[B,Cxminus,dx],[Qd,Cq,dq],[O,S0,s],[Y,S0,P(u,s)]];
if(ports.some(([f,c,Dg])=>!sure(M(P(norm(sub(f,c)),norm(sub(c,Z))),Dg))||norm(sub(f,c))[0]<=0n||norm(sub(c,Z))[0]<=0n))throw Error("real route or zero arm");
const f=x=>Array.isArray(x)?x.map(f):Number(x)/1e54;
console.log({V:f(V),d:f(d),m:f(m),Cx:f(Cx),Cxminus:f(Cxminus),Cq:f(Cq),Z:f(Z),tail:f(M(o,s)),minArm:f(ports.reduce((mm,[f,c])=>[norm(sub(f,c))[0],norm(sub(c,Z))[0],mm].reduce((l,h)=>l<h?l:h),S))});
