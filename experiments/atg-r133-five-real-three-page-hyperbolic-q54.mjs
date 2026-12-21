// R133b: exact outward interval verification of a five-mark off-spine origin.
const S=10n**54n;
function q(s){s=String(s);if(s[0]==='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=([a,b])=>a<0n&&b>0n?[0n,ce(a*a>b*b?a*a:b*b,S)]:X([a,b],[a,b]),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=0n,r=5n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}

const show=v=>v.map(x=>Number(x)/1e54), require=(a,b,name)=>{if(a[0]<=q(b))throw Error(name+' '+show(a));}, a=I('.3'),b=I(2),ca=I('.9'),sa=R(M(o,Q(ca)));
const sh=x=>R(M(Q(ch(x)),o));
function H(r,s,c){const t=M(X(ch(r),ch(s)),X(X(sh(r),sh(s)),c));return [ah(t[0])[0],ah(t[1])[1]];}
const u=D(H(a,a,M(X(two,Q(ca)),o)),two);
function cert(c){
 const sn=R(M(o,Q(c))), w=D(H(b,b,M(X(two,Q(c)),o)),two),L=H(a,b,P(X(ca,c),X(sa,sn))),M0=H(a,b,M(X(ca,c),X(sa,sn))),
 v=D(M(Q(M0),Q(L)),X(I(4),u)), pp=M(Q(w),Q(v)), HH=M(Q(b),Q(v)), QQ=M(Q(L),Q(M(u,v)));
 require(pp,'0','positive p²');require(HH,'0','positive height root²');require(QQ,'0','positive q+p squared');
 const p=R(pp),h=M(R(HH),p),q0=M(R(QQ),p),E=M(P(Q(u),Q(M(R(QQ),R(HH)))),Q(a));
 return {u,v,w,L,M0,p,h,q:q0,E};
}
const lo=cert(I('-.885')),hi=cert(I('-.88')), k=cert([q('-.885'),q('-.88')]);
require(lo.E,'.0000465','positive endpoint');require(neg(hi.E),'.00005738','negative endpoint');
require(k.p,'.95','B,C heights');require(k.h,'.74','A center height');require(k.q,'1.01','A other labels heights');
require(k.v,'.79','P separation');require(k.u,'.13','Q separation');require(M(k.w,k.v),'.44','not Euclidean');
console.log(JSON.stringify({Elo:show(lo.E),Ehi:show(hi.E),whole:Object.fromEntries(Object.entries(k).map(([k,v])=>[k,show(v)]))},null,2));
