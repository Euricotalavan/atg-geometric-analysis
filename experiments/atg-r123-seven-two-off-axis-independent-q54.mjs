// R123 independent replay, symmetric off-axis radius .2 and two sequential genuine triangle folds.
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



const Lo=I('.76577882429'),Hi=I('.76577882431'),r=I('.2'),sqrt2=R(two),k=M(two,hi(o,o));
const c1=ch(o),cr=ch(r),sx=R(M(Q(c1),o)),sr=R(M(Q(cr),o)),ar=x=>[ah(x[0])[0],ah(x[1])[1]],
 mix=D(X(sx,sr),sqrt2),prod=X(c1,cr),Hp=ar(M(prod,mix)),Hm=ar(P(prod,mix)),
 bp=M(P(o,r),Hp),bm=M(P(o,r),Hm), B=P(bp,bm),C=P(Q(bp),Q(bm)),
 dil=ar(R(P(o,D(Q(sr),two)))),γ=M(r,dil);
function core(t){
 const ρ=D(M(X(t,B),D(C,two)),M(X(two,t),B)),x=M(ρ,γ),
       Δ=M(P(t,ρ),bm),g=M(Q(Δ),P(P(Q(t),Q(ρ)),X(two,X(t,x))));
 return{t,ρ,x,g};
}
const l=core(Lo),u=core(Hi);
if(!((l.g[0]>0n&&u.g[1]<0n)||(l.g[1]<0n&&u.g[0]>0n)))throw Error("fresh old IVT");
const {t,ρ,x}=core([Lo[0],Hi[1]]),y=R(M(Q(ρ),Q(x)));
if(t[0]<=0n||t[1]>=S||ρ[0]<=0n||ρ[1]>=r[0]||x[0]<=0n||y[0]<=0n
 ||M(P(t,ρ),bp)[0]<=0n||M(P(t,ρ),bm)[0]<=0n)throw Error("old caps");
const add=(a,b)=>a.map((x,i)=>P(x,b[i])),sub=(a,b)=>a.map((x,i)=>M(x,b[i])),sc=(a,c)=>a.map(x=>X(x,c)),
 dot=(a,b)=>P(X(a[0],b[0]),X(a[1],b[1])),squ=a=>{const b=Q(a);return[a[0]<=0n&&a[1]>=0n?0n:b[0],b[1]]},norm=a=>R(P(squ(a[0]),squ(a[1]))),J=a=>[neg(a[1]),a[0]],unit=a=>sc(a,D(o,norm(a)));
const F=[t,z],Fmirror=[neg(t),z],O=[z,z],base=I('.35'),
 sure=a=>a[0]<=0n&&0n<=a[1];
const show=a=>Array.isArray(a)?a.map(show):Number(a)/1e54;
function fold(ss,sg){
 const s=I(ss),Qd=[x,sg===1?neg(y):y],Qleft=[neg(x),Qd[1]],dX=M(P(s,t),k),dQ=P(s,M(ρ,sg===1?bp:bm));
 const w=sub(Qd,F),nW=norm(w),e=unit(w),a=D(P(M(Q(dX),Q(dQ)),Q(nW)),X(two,nW)),b=R(M(Q(dX),Q(a)));
 const Vs=[add(add(F,sc(e,a)),sc(J(e),b)),add(add(F,sc(e,a)),sc(J(e),neg(b)))],
 V=Vs.find(v=>v[0][1]<0n&&v[1][1]<0n&&M(s,neg(v[1]))[0]>0n);
 if(!V)throw Error("good circle branch");
 const p=neg(V[0]),q_=neg(V[1]),d0=M(s,q_),d=M(D(P(s,q_),two),D(Q(p),X(two,d0))),m=D(d0,p);
 if(d[0]<=0n||M(s,d)[0]<=0n||m[0]<=0n||M(o,s)[0]<=0n)throw Error("triangle depth");
 const A=[z,neg(d)],Z=[z,M(s,X(two,d))],Mir=[p,V[1]],axis=[z,neg(s)],H=[base,neg(P(d,X(m,base)))],Hl=[neg(base),H[1]],
  nr=[neg(m),neg(o)],nl=[m,neg(o)],nh=[z,neg(o)];
 const refl=(w,n)=>sub(w,sc(n,D(X(two,dot(n,sub(w,A))),dot(n,n))));
 if(![...sub(refl(Z,nr),V),...sub(refl(Z,nl),Mir),...sub(refl(Z,nh),axis)].every(sure))throw Error("mirror residual");
 if(dot(nr,sub(Hl,A))[0]<=0n||dot(nl,sub(H,A))[0]<=0n||dot(nh,sub(H,A))[0]<=0n)throw Error("controller supports");
 // The incident face equalities are exact algebra, not a residual test.
 const cut=(F,V,n,sg)=>{
  const H0=dot(n,sub(F,A)),H1=dot(n,sub(V,A)),HZ=dot(n,sub(Z,A));
  if(H0[1]>=0n||H1[0]<=0n||HZ[1]>=0n)throw Error("reflection side");
  const U=add(F,sc(sub(V,F),D(neg(H0),M(H1,H0)))),px=sg===1?U[0]:neg(U[0]);
  if(px[0]<=0n||M(base,px)[0]<=0n)throw Error("reflection contact outside triangle");
  return U;
 };
 const PX=cut(F,V,nr,1),PQ=cut(Qd,V,nr,1),PXl=cut(Fmirror,Mir,nl,-1),PQl=cut(Qleft,Mir,nl,-1);
 const paths=[[O,A,s],[A,A,M(s,d)],[F,PX,dX],[Fmirror,PXl,dX],[Qd,PQ,dQ],[Qleft,PQl,dQ]];
 for(const [f,c,l0] of paths){
   if(!sure(M(P(norm(sub(f,c)),norm(sub(c,Z))),l0))||norm(sub(c,Z))[0]<=0n)throw Error("actual path");
 }
 // Apex is a shared controller site; its distance to the new cap is pure-side |A-Z|=s-d.
 return {s,t,ρ,x,y,V,d,m,PX,PQ,PXl,PQl,tail:M(o,s)};
}
console.log(show(Object.values({gLo:l.g,gHi:u.g,upper:fold('.96',1),lower:fold('.99',-1)}).slice(0,2)));
console.log(Object.fromEntries(Object.entries(fold('.96',1)).map(([k,v])=>[k,show(v)])));
console.log(Object.fromEntries(Object.entries(fold('.99',-1)).map(([k,v])=>[k,show(v)])));
