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
  return {r:rr,x:v(x),y:v(y),rho:v(rho),ux:v(ux),uy:v(uy),tail:v(tail),onlyError:v(gap),loG:v(setup(lo).G),hiG:v(setup(hi_).G)};
};
console.log(ecomp('.01','.8002412972','.8002412973','.0000045810','.0000045821'));
console.log(ecomp('.25','.7910005881','.7910005882','.0031830910','.0031830930'));
