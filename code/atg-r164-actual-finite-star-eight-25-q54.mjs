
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
 if(b>26n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=168;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(169));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}

const dim=12, V=(x,i=-1)=>[x,Array.from({length:dim},(_,j)=>i===j?O:Z)], C=x=>V(I(x));
const plus=([a,p],[b,q])=>[add(a,b),p.map((r,i)=>add(r,q[i]))];
const minus=([a,p],[b,q])=>[sub(a,b),p.map((r,i)=>sub(r,q[i]))];
const invsg=([a,p])=>[neg(a),p.map(neg)];
const times=([a,p],[b,q])=>[mul(a,b),p.map((r,i)=>add(mul(r,b),mul(a,q[i])))];
const over=([a,p],[b,q])=>{const v=div(a,b);return [v,p.map((r,i)=>div(sub(r,mul(v,q[i])),b))];};
const squared=([a,p])=>[sq(a),p.map(r=>mul(mul(T,a),r))];
const sroot=([a,p])=>{const r=sqrt(a);return [r,p.map(d=>div(d,mul(T,r)))];};
const exponential=([a,p])=>{const v=exp(a);return [v,p.map(q=>mul(v,q))];};
const sh=x=>div(sub(exp(x),exp(neg(x))),T);
const csh=([a,p])=>[cosh(a),p.map(d=>mul(d,sh(a)))];
const CE=C(1),CC2=C(2),lambda=C(50),R=V(sq(sq(sq(sq(exp(I('-6.25')))))));
const pg=[0,1,2,3,2,1,0], hub=2;
// Actual omitted wire mask: 17, 26, 47 (one-based); all six hub spokes are retained.
const omit=[[0,6],[1,5],[3,6]];
const omitKey=new Set(omit.map(([i,j])=>10*i+j)), W=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(i!==hub&&j!==hub&&!omitKey.has(10*i+j))W.push([i,j]);
if(W.length!==12)throw Error("wire count");
const diff=(A,B,i,j)=>pg[i]===pg[j]?minus(A,B):plus(A,B);
function coshBook(P,i,j){
 const dx=minus(P[i][0],P[j][0]),g=diff(P[i][1],P[j][1],i,j);
 return csh(sroot(plus(squared(dx),squared(g))));
}
function bookState(B){
 const F=B.map(V);
 return [[C(-1),F[0]],[F[1],F[2]],[F[3],F[4]],[F[5],F[6]],[F[7],F[8]],[F[9],F[10]],[C('-.84'),F[11]]];
}
function model(B){
 const P=bookState(B);
 const ell=P.map(([x,h])=>{
  const d=minus(lambda,x), L=sroot(plus(squared(d),squared(h)));
  return minus(over(squared(h),plus(L,d)),x);
 });
 const ya=exponential(invsg(ell[hub]));
 const Y=P.map((p,i)=>{
  if(i===hub)return [C(0),ya];
  const cosD=coshBook(P,i,hub), w=exponential(ell[i]);
  const den=minus(plus(w,over(R,w)),times(CC2,times(R,times(ya,cosD))));
  const y=over(minus(CE,times(R,squared(ya))),den);
  const rad=minus(times(CC2,times(ya,times(y,minus(cosD,CE)))),squared(minus(y,ya)));
  return [invsg(sroot(rad)),y];
 });
 function row([i,j]){
  const [v,y]=Y[i],[w,z]=Y[j],D=coshBook(P,i,j);
  const H=plus(CE,over(plus(squared(minus(v,w)),squared(minus(y,z))),times(CC2,times(y,z))));
  return minus(D,H);
 }
 const F=W.map(row);
 return {C:F.map(r=>[r[0]]),J:F.map(r=>r[1]),P,Y,missing:omit.map(row).map(r=>r[0])};
}
const dI=x=>[x,x],mid=([a,b])=>dI((a+b)/2n),out=a=>a.map(v=>Number(v)/1e54);
const abs=([a,b])=>a<0n&&-a>b?-a:b;
const norm=M=>M.reduce((u,r)=>{const z=r.reduce((v,p)=>v+abs(p),0n);return u>z?u:z;},0n);
const mat=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((v,u,i)=>add(v,mul(u,B[i][j])),Z)));
function inverse(A){
 const n=A.length,B=A.map((r,i)=>[...r.map(x=>out(mid(x))[0]),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<n;j++){
  let k=j;for(let z=j+1;z<n;z++)if(Math.abs(B[z][j])>Math.abs(B[k][j]))k=z;
  [B[k],B[j]]=[B[j],B[k]];
  const p=B[j][j];if(Math.abs(p)<1e-15)throw Error('numeric proposal pivot');
  B[j]=B[j].map(x=>x/p);
  for(let i=0;i<n;i++)if(i!==j){let v=B[i][j];B[i]=B[i].map((x,k)=>x-v*B[j][k]);}
 }
 return B.map(r=>r.slice(n).map(x=>I(x.toFixed(15))));
}
const seed=['3.121481253053093','-3.709809355018836','.8051660933817846','-2.3583749846377486','.1254968077440684','-9.335019636683485','3.100037768128951','-12.385589691574529','4.1442111048146115','-9.792257902713418','3.258040635390487','3.2348385849339216'];
let P=seed.map(I),M=inverse(model(P).J);
for(let k=0;k<6;k++){
 const step=mat(M,model(P).C);
 P=P.map((x,i)=>mid(sub(x,step[i][0])));
}
const rad=f('.00000000000000000001'),B=P.map(([x])=>[x-rad,x+rad]),K=model(B);
const error=norm(mat(M,K.J).map((row,i)=>row.map((x,j)=>sub(I(i===j?1:0),x))));
const shift=norm(mat(M,model(P).C));
if(error>=f('.000000001915')||shift>=f('0.'+'0'.repeat(43)+'1724')||shift>=rad/4n)throw Error('contraction '+out([error,shift]));
for(const p of K.P){
 if(p[1][0][0]<=f('.125'))throw Error('positive depth');
}
const orderX=[4,5,3,1,2,0,6], orderV=[6,0,5,4,3,1,2];
function sep(ii,Y,j,min){
 for(let i=1;i<ii.length;i++){
  if(sub(Y[ii[i]][j][0],Y[ii[i-1]][j][0])[0]<=f(min))throw Error('separation');
 }
}
sep(orderX,K.P,0,'.159');
sep(orderV,K.Y,0,'.00068');
const [A,Bb,G]=K.missing;
if(A[1]>=f('-.10530')||Bb[1]>=f('-442.90')||G[0]<=f('8.775'))throw Error('omitted wire sign');
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
console.log(JSON.stringify({lambda:50,offstar:W.map(p=>p.map(i=>i+1)),rad:dc(rad),center:P.map(([p])=>dc(p)),norm:out(dI(error)),shift:out(dI(shift)),
  xh:K.P.map(p=>p.map(v=>out(v[0]))),hyper:K.Y.map(p=>p.map(v=>out(v[0]))),omitted:K.missing.map(out)}));
