// R118 Q54: angle-screen and strict midpoint margins for diagonal radius 1/4.
const S=10n**54n;
function q(s){const [a,b='']=String(s).split('.');return BigInt(a)*S+BigInt(b.padEnd(54,'0'));}
const I=s=>[q(s),q(s)],P=([a,b],[c,d])=>[a+c,b+d],M=([a,b],[c,d])=>[a-d,b-c];
function fl(x,d){return (x-(x<0n?d-1n:0n))/d} function ce(x,d){return -fl(-x,d)}
function X([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(p[0],S),ce(p[3],S)]}
function D([a,b],[c,d]){if(c<=0n)throw Error('denom');return[fl(a*S,a<0n?c:d),ce(b*S,b<0n?d:c)]}
function rt(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const R=([a,b])=>[rt(a*S),rt(b*S)+1n],Q=x=>X(x,x),z=I(0),o=I(1),two=I(2),neg=x=>M(z,x);
function ch(a){const xx=Q(a);if(xx[1]>121n*S)throw Error('cosh');let p=o,v=o;for(let j=1;j<=65;j++){p=D(X(p,xx),I(2*j*(2*j-1)));v=P(v,p)}return [v[0],v[1]+2n*D(X(p,xx),I(131*132))[1]]}
function ah(t){let l=S,r=11n*S;if(ch([l,l])[1]>=t||ch([r,r])[0]<=t)throw Error('inverse endpoints');while(r-l>10n**10n){let m=(r+l)/2n,z=ch([m,m]);if(z[1]<t)l=m;else if(z[0]>t)r=m;else throw Error('inverse unresolved');}return[l,r]}
function h(a,b){return hi(I(a),I(b))}
function hi(a,b){let z=X(ch(a),ch(b));return [ah(z[0])[0],ah(z[1])[1]]}

const quarter=I('.25'), C=ch(o), S1=R(M(Q(C),o)), cr=ch(quarter),sr=R(M(Q(cr),o)), invR2=D(o,R(two));
const coshA=M(X(C,cr),X(invR2,X(S1,sr))),coshB=P(X(C,cr),X(invR2,X(S1,sr)));
const alo=I('.8480137990'),ahi=I('.8480137991'), blo=I('1.1938940586'),bhi=I('1.1938940587'), Llo=I('1.5133740065'), Lhi=I('1.5133740067');
const bracket=(u,x,v)=>ch(u)[1]<x[0]&&x[1]<ch(v)[0];
if(!bracket(alo,coshA,ahi)||!bracket(blo,coshB,bhi)||!bracket(Llo,Q(C),Lhi))throw Error('hyperbolic cosh brackets');
const A=[alo[0],ahi[1]], B=[blo[0],bhi[1]], L=[Llo[0],Lhi[1]], comp=d=>D(M(P(o,Q(quarter)),Q(d)),X(two,quarter)),
      cos2A=M(X(two,Q(comp(A))),o),oldCos=M(o,D(Q(L),two)),
      gap=M(cos2A,oldCos), midgap=M(P(Q(A),Q(B)),X(two,P(o,Q(quarter))));
if(gap[0]<=q('.087')||midgap[0]<=q('.019'))throw Error('strict comparison margins');
const view=a=>a.map(x=>Number(x)/1e54);
console.log({A:view(A),B:view(B),L:view(L),cosineGap:view(gap),midpointSquareGap:view(midgap)});