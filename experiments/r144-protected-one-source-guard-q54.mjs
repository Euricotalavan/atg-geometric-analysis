// R144: protected one-source slope and secant exclusion, exact signed Q54.
const S=10n**54n;
function q(s){s=String(s);if(s[0]==='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=3n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}

const sh=a=>R(M(Q(ch(a)),o)), ac=a=>[ah(a[0])[0],ah(a[1])[1]], H=(a,t)=>ac(X(ch(a),ch(t)));
function log1(x){
  const w=D(M(x,o),P(x,o)),w2=Q(w);
  if(w[0]<0n||w[1]>=S)throw Error('log arguments');
  let p=w,v=z;
  for(let k=0;k<48;k++){v=P(v,D(p,I(2*k+1)));p=X(p,w2);}
  const body=X(two,v),tail=D(X(two,p),X(I(97),M(o,w2)));
  return [body[0],body[1]+tail[1]];
}
const a=o,t=I('.5'),b=I('1.06'),rho=I('.001');
const c=log1(ch(a)),r=D(M(Q(a),Q(c)),X(two,a)),ht=H(a,t),L=P(t,c),ka=D(X(ch(a),sh(t)),sh(ht)),sa=R(M(o,Q(ka)));
const rT=D(M(Q(ht),Q(L)),X(two,M(ht,X(L,ka))));
const px=M(t,X(rT,ka)),py=X(rT,sa),l=M(ht,rT);
const g=D(P(X(c,P(c,px)),X(r,py)),X(M(a,r),l));
const pD=R(P(M(Q(l),X(two,X(rho,X(g,l)))),Q(rho)));
const secant=D(M(X(two,X(g,l)),rho),P(l,pD));
const target=D(M(H(b,t),ht),M(b,a));
const m=M(secant,target), margin=M(g,target);
for(const [name,v,v0] of [['r0',r,'.4'],['old terminal arm',M(a,r),'.59'],['short arm',rT,'.36'],['long arm',l,'.78'],['g',g,'.93'],['secant gap',m,'.00020'],['derivative gap',margin,'.00029']]){
 if(v[0]<=q(v0))throw Error(name+' fails');
}
function show(double){return double.map(a=>Number(a)/1e54);}
console.log(JSON.stringify({c:show(c),r0:show(r),short_arm:show(rT),long_arm:show(l),old_germ:show(g),guard_secant:show(secant),target_endpoint_secant:show(target),exact_secant_gap:show(m),exact_germ_gap:show(margin)}));
