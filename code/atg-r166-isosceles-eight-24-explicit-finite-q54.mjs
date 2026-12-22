// R166: non-split isosceles anchor chart with 24 actual matches in a four-page book, exact b^2 boundary contraction.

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
 if(b>32n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=200;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(201));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}

const dim=6, V=(x,i=-1)=>[x,Array.from({length:dim},(_,j)=>i===j?O:Z)], C=x=>V(I(x));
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


const One=C(1),C2=C(2),C4=C(4),b=C('.001'),bb=squared(b);
function dotH(P,Q){return minus(minus(times(P[0],Q[0]),times(P[1],Q[1])),times(P[2],Q[2]));}
function csd(x,y){return csh(sroot(plus(squared(x),squared(y))));}
function model(X){
 const [a,x,Y,Z,L,K]=X.map(V),ca=csh(a),sa=over(minus(exponential(a),exponential(invsg(a))),C2);
 function axial(y,plusSig){
  const c=over(csd(a,times(b,y)),ca);
  const s=sroot(minus(squared(c),One));
  return [c,C(0),plusSig?s:invsg(s)];
 }
 const Cc=axial(One,true), Ee=axial(K,false);
 function S(z,y,ps){
  const e=csd(plus(a,z),times(b,y)),f=csd(minus(a,z),times(b,y)),
   w=over(plus(e,f),times(C2,ca)),v=over(minus(e,f),times(C2,sa)),
   u=sroot(minus(minus(squared(w),squared(v)),One));
  return [w,v,ps?u:invsg(u)];
 }
 const P=S(C4,Y,true), Q=S(x,Z,false);
 const norm=(v,w)=>over(minus(v,w),bb);
 const bl=times(C2,L),YZ=minus(plus(Y,Z),bl),Y0=minus(plus(K,Y),bl),Z0=minus(plus(K,Z),bl);
 const F=[
   norm(dotH(Cc,Ee),csh(times(b,minus(K,One)))),
   norm(dotH(Cc,P),csd(C4,times(b,minus(Y,One)))),
   norm(dotH(Cc,Q),csd(x,times(b,minus(Z,One)))),
   norm(dotH(Ee,P),csd(C4,times(b,Y0))),
   norm(dotH(Ee,Q),csd(x,times(b,Z0))),
   norm(dotH(P,Q),csd(minus(C4,x),times(b,YZ)))
 ];
 const mm=A=>[A[0],invsg(A[1]),A[2]];
 const err=[
  norm(dotH(P,mm(Q)),csd(plus(C4,x),times(b,YZ))),
  norm(dotH(P,mm(P)),csh(times(C2,C4))),
  norm(dotH(Q,mm(Q)),csh(times(C2,x)))
 ];
 const depths=[L,minus(L,One),minus(K,L),minus(Y,L),minus(Z,L)];
 return {C:F.map(v=>[v[0]]),J:F.map(v=>v[1]),P,Q,Cc,Ee,err,depths};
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


const seed=['7.013120207959034761','10.230135990187162718','2.824777442776926268','5.148657537744309569','1.292657563030121165','2.213421572327588'];
let P=seed.map(I),M=inverse(model(P).J);
for(let k=0;k<9;k++){
 const step=mat(M,model(P).C);
 P=P.map((x,i)=>mid(sub(x,step[i][0])));
}
const rad=f('.00000000000000000000000001'),B=P.map(([x])=>[x-rad,x+rad]),K=model(B);
const normerr=norm(mat(M,K.J).map((row,i)=>row.map((x,j)=>sub(I(i===j?1:0),x))));
const shift=norm(mat(M,model(P).C));
if(normerr>=f('.000117')||shift>=f('0.'+'0'.repeat(42)+'1524')||shift>=rad/4n)throw Error('contraction '+out([normerr,shift]));
if(K.depths.some(r=>r[0][0]<=f('.292'))||K.err.some((r,i)=>r[0][0]<=f([83960,1078,590900000][i])))throw Error('strict physical and mismatch guards');
if(B[0][0]<=f('7.01')||B[0][1]>=f('7.02')||B[1][0]<=f('10.22')||B[1][1]>=f('10.24'))throw Error('distinct axial coordinates');
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
console.log(JSON.stringify({b:.001,rad:dc(rad),center:P.map(([p])=>dc(p)),norm:out(dI(normerr)),shift:out(dI(shift)),
 depths:K.depths.map(r=>out(r[0])),om:K.err.map(r=>out(r[0]))}));
