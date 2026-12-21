// R122: a two-parameter box of exact six-site hyperbolic distance tables.
// Standalone BigInt replay. The output decimals are outward display bounds.
// There is no sampling of r, c, or t.
const rl='.2498',ru='.2502',cl='.7069',cu='.7073',tl='.79082',tu='.79119';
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




const iv=(l,u)=>[I(l)[0],I(u)[1]], min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const int=(a,b)=>{const c=[max(a[0],b[0]),min(a[1],b[1])]; if(c[0]>c[1])throw Error('intersect');return c};
const pos=(a,s)=>{if(a[0]<=0n)throw Error(s+' '+a.map(k=>Number(k)/1e54));return a};
const r=iv(rl,ru),c=iv(cl,cu),t=iv(tl,tu);
const T=[r,c,t], centers=[I('.25'),I('.707106781186547525'),I('.79100058815')], pr=T.map((x,i)=>M(x,centers[i]));
for (let i=0;i<T.length;i++) if (T[i][0]>centers[i][0]||T[i][1]<centers[i][1]) throw Error('jet center outside the box');
const hh=R(D(o,two)); if(c[0]>=hh[0]||c[1]<=hh[1])throw Error('the box omits the bisector');
// Jet invariants: v encloses the value over the whole box; d[i] encloses
// its i-th partial derivative there; b encloses the value at the center.
// The fundamental theorem of calculus along the center-to-input segment
// gives the second enclosure in fn. It is safe to intersect it with v.

const fn=(v,d,b)=>({v:int(v,d.reduce((y,z,i)=>P(y,X(z,pr[i])),b)),d,b});
const C=x=>({v:x,d:[z,z,z],b:x}); const cn=x=>C(I(x)), one=cn(1), zero=cn(0), tt=cn(2);
const Var=(a,i)=>fn(a,centers.map((_,j)=>i===j?o:z), centers[i]);
const JA=(a,b)=>fn(P(a.v,b.v),a.d.map((x,i)=>P(x,b.d[i])),P(a.b,b.b)),
 JS=(a,b)=>fn(M(a.v,b.v),a.d.map((x,i)=>M(x,b.d[i])),M(a.b,b.b)),
 JM=(a,b)=>fn(X(a.v,b.v),a.d.map((x,i)=>P(X(x,b.v),X(a.v,b.d[i]))),X(a.b,b.b)),
 JD=(a,b)=>fn(D(a.v,b.v),a.d.map((x,i)=>D(M(X(x,b.v),X(a.v,b.d[i])),Q(b.v))),D(a.b,b.b));
const JR=a=>fn(R(a.v),a.d.map(x=>D(x,X(two,R(a.v)))),R(a.b));
const JSQ=a=>JM(a,a);
const JN=a=>JS(zero,a);
const JCh=a=>{let v=ch(a.v);return fn(v,a.d.map(k=>X(k,R(M(Q(v),o)))),ch(a.b));};
const AR=t=>[ah(t[0])[0],ah(t[1])[1]];
const JAh=a=>{const v=AR(a.v);return fn(v,a.d.map(k=>D(k,R(M(Q(a.v),o)))),AR(a.b));};
const mul=(a,s)=>a.map(x=>JM(x,s)), sub=(a,b)=>a.map((x,i)=>JS(x,b[i])), add=(a,b)=>a.map((x,i)=>JA(x,b[i])), dot=(a,b)=>JA(JM(a[0],b[0]),JM(a[1],b[1])), sq=a=>dot(a,a), perk=a=>[JN(a[1]),a[0]];
const rr=Var(r,0), cc=Var(c,1), t0=Var(t,2), sn=JR(JS(one,JSQ(cc))), k=JS(tt,C(hi(o,o)));
const c1=JCh(one), cr=JCh(rr), base=JM(c1,cr), f=JM(JR(JS(JSQ(c1),one)),JR(JS(JSQ(cr),one)));
const bb=(d,sg)=>JS(JA(one,rr), JAh(sg===1?JS(base,JM(f,d)):JA(base,JM(f,d))));
const bP=bb(cc,1),bM=bb(cc,-1),bYP=bb(sn,1),bYM=bb(sn,-1),
  BS=JA(bP,bM),CS=JA(JSQ(bP),JSQ(bM));
const divide=(a)=>JD(a,tt);
const Ap=(b,cap,rad)=>JA(JS(JS(one,JD(b,rad)),JD(b,cap)),JD(JSQ(b),JM(tt,JM(cap,rad))));
function config(t){
 const u=JD(JM(k,JS(t,divide(k))),JS(t,k));
 const rho=JD(JS(JM(t,BS),divide(CS)),JS(JM(tt,t),BS));
 const xi=Ap(bM,t,rho),eta=JN(Ap(bYP,u,rho));
 const G=JS(JA(JSQ(xi),JSQ(eta)),one);
 return {t,u,rho,xi,eta,G};
}
const {u,rho,xi,eta,G}=config(t0);
pos(G.d[2],'G increasing in t');
const varyAt0=pr.slice(0,2).reduce((acc,del,i)=>P(acc,X(G.d[i],del)),G.b);
const loG=P(varyAt0,X(G.d[2],M(I(tl),centers[2]))),hiG=P(varyAt0,X(G.d[2],M(I(tu),centers[2])));
pos(M(z,loG),'G negative at t left'); pos(hiG,'G positive at t right');
const cert=(v,j)=>pos(v.v,j),lt=(v,w,j)=>cert(JS(w,v),j);
[JS(rr,zero),JS(cc,zero),JS(one,cc),JS(t0,k),JS(u,k),rho,xi,eta,bP,bM,bYP,bYM].forEach((v,i)=>cert(v,'positive old '+i));
lt(t0,one,'X tails');lt(u,one,'Y+ tail'); lt(rho,rr,'D tail');
for(const [cap,b] of [[t0,bP],[t0,bM],[u,bYP]]) cert(JS(JA(cap,rho),b),'old chord unsquared positivity');
const s=cn('.99'),size=cn('.25'),X0=[t0,zero],Q0=mul([xi,eta],rho),delta=JS(rho,bYM),DX=JS(JA(s,t0),k),DQ=JA(s,delta);
[delta,DX,DQ].forEach(a=>cert(a,'positive targets'));
const df=sub(Q0,X0),len=JR(sq(df)),e=mul(df,JD(one,len)),B0=JD(JA(JS(JSQ(DX),JSQ(DQ)),JSQ(len)),JM(tt,len));
const rad=JS(JSQ(DX),JSQ(B0));cert(rad,'circle radicand');
const V=add(add(X0,mul(e,B0)),mul(perk(e),JR(rad))),p=JN(V[0]),qy=JN(V[1]);
cert(p,'p');cert(qy,'q');
const centerDiff=JS(s,qy);cert(centerDiff,'center formula denominator');
const d=JD(JS(JS(JSQ(s),JSQ(p)),JSQ(qy)),JM(tt,centerDiff));
cert(d,'d positive');lt(d,s,'Z above apex');
const m=JD(p,JS(JA(s,qy),JM(tt,d)));cert(m,'positive slope');
const A=[zero,JN(d)],Z=[zero,JS(s,JM(tt,d))],n=[m,one];
const height=P=>dot(n,sub(P,A));
cert(height(Z),'Z right exterior');lt(height(V),zero,'V right interior');
const contact=F=>{
  cert(height(F),'old focus right exterior');
  const a=JD(JN(height(V)),JS(height(F),height(V)));cert(a,'cross after V');lt(a,one,'before focus');
  const U=add(V,mul(sub(F,V),a));
  cert(U[0],'strict positive crossing');lt(U[0],size,'strict before right vertex');
  cert(sq(sub(U,F)),'focus arm');cert(sq(sub(U,Z)),'new arm');
  return U[0]; 
};
const portX=contact(X0),portQ=contact(Q0);
const fmt=n=>{
 const sign=n<0n?'-':'', raw=String(n<0n?-n:n).padStart(19,'0');
 return sign+raw.slice(0,-18)+'.'+raw.slice(-18);
};
const vf=([a,b])=>[fmt(fl(a,10n**36n)),fmt(ce(b,10n**36n))];
console.log(Object.fromEntries(Object.entries({loG,hiG,r,c,tG:G.d[2],dG_r:G.d[0],dG_c:G.d[1],t,u:u.v,rho:rho.v,tailD:JS(rr,rho).v,centerDiff:centerDiff.v,d:d.v,m:m.v,portX:portX.v,portQ:portQ.v}).map(([k,v])=>[k,vf(v)])));
console.log('PASS: all parameter and geometric gates on the entire box; one exact root per fiber.');
