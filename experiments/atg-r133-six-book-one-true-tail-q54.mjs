// R133c: exact outward checks for a genuine one-tail extension of the fixed book.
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


function iceDerivative(c) {
 const r=cert(c),sn=R(M(o,Q(c))), ap=M(ca,D(X(sa,c),sn)),am=P(ca,D(X(sa,c),sn)), con= X(sh(a),sh(b)),
  Lp=neg(D(X(con,ap),sh(r.L))),Mp=neg(D(X(con,am),sh(r.M0))),
  vp=D(M(X(r.M0,Mp),X(r.L,Lp)),X(two,u)),
  f1=P(r.p,r.q),f2=P(r.p,r.h),diff=M(f1,f2),up=D(P(X(r.L,Lp),X(M(u,r.v),vp)),f1),um=neg(D(X(r.v,vp),f2));
 return X(two,X(diff,M(up,um)));
}
const eL=q('-.885'),eR=q('-.88'), sN=128n, signBounds=[];
for(let j=0n;j<sN;j++){
 const p=eL+(eR-eL)*j/sN,r=eL+(eR-eL)*(j+1n)/sN, der=iceDerivative([p,r]);
 require(neg(der),'.019','unique original five root');
 signBounds.push(der);
}
const clo=q('-.88275928097'),chi=q('-.88275928095'),CB=[clo,chi],lo=cert([clo,clo]),hi=cert([chi,chi]),book=cert(CB);
require(lo.E,'0','tight IVT positive');require(neg(hi.E),'0','tight IVT negative');
require(book.p,'.98','true B/C heights');require(book.h,'.8','positive A center');require(book.q,'1.07','positive short A heights');
function candidate(s){
 const Q0=M(book.q,book.h),P0=neg(P(book.p,book.h)); 
 const Xq=M(s,Q0),Xp=M(s,P0), Lq=H(s,a,ca),Lp=H(s,b,CB);
 const tfn=(L,V0,Z)=>{const d=X(two,M(L,V0));require(d,'.02','unsquared denominator');
   return D(M(M(Q(L),Q(Z)),Q(V0)),d);};
 const tq=tfn(Lq,Xq,book.u),tp=tfn(Lp,Xp,book.v);
 return {tq,tp,Lq,Lp,g:M(tq,tp), gate:P(book.h,M(s,tq))};
}
const loS=q('.7752'),hiS=q('.77525'),loY=candidate([loS,loS]),hiY=candidate([hiS,hiS]),whole=candidate([loS,hiS]);
require(loY.g,'.0000033','S left strict');require(neg(hiY.g),'.0000062','S right strict');
for(const T of [whole.tq,whole.tp]){require(T,'.056','external true positive tail');require(M(I('.062'),T),'0','bounded tail size');}
require(M(whole.Lq,whole.tq),'.46','Q unsquared required target');require(M(whole.Lp,whole.tp),'2.66','P unsquared required target');
require(M(whole.gate,book.h),'.71','positive physical O to gate');
require(M(whole.gate,book.q),'.44','physical gate above old A pair');
const data={slopeCount:128,originalDerv:show([signBounds.reduce((a,x)=>a<x[0]?a:x[0],0n),signBounds.reduce((a,x)=>a>x[1]?a:x[1],-S)]),betaCos:show(CB),oldRootSigns:[show(lo.E),show(hi.E)],Sinterval:show([loS,hiS]),SrootSigns:[show(loY.g),show(hiY.g)],tails:[show(whole.tq),show(whole.tp)],gate:show(whole.gate)};
console.log(JSON.stringify(data,null,2));
