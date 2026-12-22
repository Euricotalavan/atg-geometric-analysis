
const S=10n**54n;
function f(s){s=String(s);if(s.startsWith('-'))return-f(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=x=>[f(x),f(x)],Z=I(0),O=I(1),T=I(2);
const D=(a,b)=>(a-(a<0n?b-1n:0n))/b, U=(a,b)=>-D(-a,b);
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a],sub=(a,b)=>add(a,neg(b));
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return [D(p[0],S),U(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('positive divisor');return[D(a*S,a<0n?c:d),U(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return mul([a,b],[a,b]);if(b<=0n)return mul([-b,-a],[-b,-a]);return[0n,U(a*a>b*b?a*a:b*b,S)];}
function isqrt(n){if(n<0n)throw Error('square root');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const sqrt=([a,b])=>[isqrt(a*S),isqrt(b*S)+1n];
const atoi=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,(-a>b?-a:b)];
function exp([a,b]){
 if(b<0n)return div(O,exp([-b,-a]));
 if(a<0n)return [exp([a,a])[0],exp([b,b])[1]];
 if(b>30n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=180;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(181));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}



const seed=["-2.27329279505703852","0.83879972577067463","-7.60675432615037028","2.53891605976358026","-13.66364241708940419","4.03456077457118933","0.71047824092691036","1.05323391901049712","0.57767228911878854","0.57563226816973567","-0.56696023453184796","-0.51146694984388907","0.00005376525065385","1.11798904691530021"];
const S0=x=>[x,x],mid=([a,b])=>S0((a+b)/2n),out=x=>x.map(a=>Number(a)/1e54);
const amax=([a,b])=>a<0n&&-a>b?-a:b;
const mr=A=>A.reduce((acc,r)=>{const s=r.reduce((v,x)=>v+amax(x),0n);return s>acc?s:acc},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((acc,x,i)=>add(acc,mul(x,B[i][j])),Z)));
const sinh=x=>div(sub(exp(x),exp(neg(x))),T);
const K=x=>[I(x),Z],A=([x,a],[y,b])=>[add(x,y),add(a,b)],N=([x,a])=>[neg(x),neg(a)], B=(a,b)=>A(a,N(b)),
 M=([x,a],[y,b])=>[mul(x,y),add(mul(x,b),mul(y,a))], Sqr=([x,a])=>[sq(x),mul(T,mul(x,a))],
 P=([x,a],[y,b])=>[div(x,y),div(sub(mul(a,y),mul(x,b)),sq(y))],
 R=([x,a])=>{let y=sqrt(x);return[y,div(a,mul(T,y))]},
 C=([x,d])=>[cosh(x),mul(sinh(x),d)],Sh=([x,d])=>[sinh(x),mul(cosh(x),d)],E=([x,d])=>{let y=exp(x);return[y,mul(y,d)]};
function model(X,i0=-1){
 const z=X.map((a,i)=>[a,i===i0?O:Z]),[hx,hv,hl]=z.slice(11);
 const Q=[[K(-1),K('1.7'),K(0)],[z[0],z[1],z[6]],[z[10],K('.25'),z[7]],[z[2],z[3],z[8]],[z[4],z[5],z[9]]],
 page=[0,1,2,3,2],F=[];
 function pair(i,j){
  const [x,h,v]=Q[i],[y,k,w]=Q[j],s=B(x,y),g=page[i]===page[j]?B(h,k):A(h,k),r=B(v,w),
  D=R(A(Sqr(s),Sqr(g))),q=E(N(A(x,y))),Bh=M(K('.5'),M(q,Sqr(r))),phi=P(Sh(D),D);
  return {s,g,r,D,q,Bh,phi};
 }
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  const {s,D,Bh}=pair(i,j);F.push(B(B(C(D),C(s)),Bh))
 }
 function row(j){const {s,g,r,q,Bh,phi}=pair(3,j);return A(B(M(phi,A(s,M(g,hx))),M(M(q,r),hv)),M(B(Bh,Sh(s)),hl)); }
 for(let j=0;j<3;j++)F.push(row(j));
 F.push(M(K('.5'),B(B(A(K(1),Sqr(hx)),Sqr(hl)),M(E(M(K(-2),Q[3][0])),Sqr(hv)))));
 return {F,lossDerivative:row(4)[0],spineDerivative:B(hl,K(1))[0],Q};
}
const val=X=>model(X).F.map(a=>[a[0]]),jac=X=>{const col=X.map((_,i)=>model(X,i).F.map(r=>r[1]));return col[0].map((_,i)=>col.map(c=>c[i]));};
function inverse(A){
 const n=A.length,B=A.map((r,i)=>[...r.map(x=>out(mid(x))[0]),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<n;j++){
  let k=j;for(let z=j+1;z<n;z++)if(Math.abs(B[z][j])>Math.abs(B[k][j]))k=z;
  [B[k],B[j]]=[B[j],B[k]];
  const p=B[j][j];if(Math.abs(p)<1e-10)throw Error('numeric pivot');
  B[j]=B[j].map(x=>x/p);
  for(let i=0;i<n;i++)if(i!==j){let v=B[i][j];B[i]=B[i].map((x,k)=>x-v*B[j][k]);}
 }
 return B.map(r=>r.slice(n).map(x=>I(x.toFixed(15))));
}
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
let X=seed.map(I);const M0=inverse(jac(X));
for(let j=0;j<5;j++){const step=mm(M0,val(X));X=X.map((x,i)=>mid(sub(x,step[i][0])));}
const rad=f('.000000000000000000000001'),Box=X.map(([a])=>[a-rad,a+rad]),W=model(Box),
 error=mr(mm(M0,jac(Box)).map((r,i)=>r.map((x,j)=>sub(I(i===j?1:0),x)))),shift=mr(mm(M0,val(X)));
if(error>=f('.00000002701')||shift>=8013n*10n**4n||shift>=rad/4n)throw Error('contraction '+out([error,shift]));
if(W.lossDerivative[0]<f('4740.92')||W.spineDerivative[0]<f('.11798'))throw Error('strict loss derivatives '+JSON.stringify([out(W.lossDerivative),out(W.spineDerivative)]));
console.log(JSON.stringify({intervalRadius:dc(rad),center:X.map(x=>dc(x[0])),error:out(S0(error)),shift:out(S0(shift)),lossDerivative:out(W.lossDerivative),spineLimit:out(W.spineDerivative)}));
