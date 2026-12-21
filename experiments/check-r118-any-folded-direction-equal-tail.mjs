// R118 rational screen for one equal-cap planar common-portal model.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>81n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=3n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}

const one=I(1), root2=R(I(2)), u0=D(one,root2), L=h(1,1), t=D(M(I(2),L),M(I(2),root2)), e=I('.01');
const sh=x=>R(M(Q(ch(x)),one)), ac=x=>[ah(x[0])[0],ah(x[1])[1]];
const B0=X(ch(one),ch(e)), B1=X(X(sh(one),sh(e)),u0),
 hp=ac(M(B0,B1)), hm=ac(P(B0,B1)), Dp=M(P(hp,t),one), Dm=M(P(hm,t),one);
const A=g=>D(M(M(Q(g),Q(t)),Q(e)),X(X(I(2),t),e)), a=neg(A(Dp)), b=A(Dm), 
 gap=M(P(Q(a),Q(b)),one);
if(a[0]<=0n||b[0]<=0n||b[1]>=S||gap[0]<=0n||M(t,Dp)[0]<=0n||M(P(t,e),Dm)[0]<=0n)throw Error('positive gates');
const geomD=M(one,D(e,M(t,e))), sCap=D(e,geomD),
 ratioGeo=D(P(M(one,u0),D(sCap,X(I(2),M(t,sCap)))),geomD),
 ratioTarget=X(D(a,R(M(one,Q(a)))),D(M(t,e),P(t,e)));
if(ratioGeo[1]>=q('.31')||ratioTarget[0]<=q('.97'))throw Error('no strict separation');
const view=A=>A.map(v=>Number(v)/Number(S));
console.log({t:view(t), a:view(a), b:view(b), gap:view(gap), Dp:view(Dp), Dm:view(Dm), sCap:view(sCap), ratioGeoUpper:view(ratioGeo), ratioTargetLower:view(ratioTarget)});
