// R166: six-variable exact 26 germ, leading Gram and cross exceptions for sharpness/rigidity.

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
 if(b>82n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=349;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(350));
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

const One=C(1),C2=C(2),C4=C(4),C8=C(8);
const absV=a=>{if(a[0][0]>0n)return a;if(a[0][1]<0n)return invsg(a);throw Error('zero in sign');};
const signedOver=(a,b)=>b[0][0]>0n?over(a,b):invsg(over(a,invsg(b)));
function sc(x){const y=absV(x),e=exponential(y);return over(minus(e,over(One,e)),times(C2,y));}
function tgh(x){
 const y=absV(x),r=exponential(invsg(times(C2,y)));
 const u=over(minus(One,r),plus(One,r));
 return x[0][0]>0n?u:invsg(u);
}
function xct(x){const y=absV(x);return over(y,tgh(y));}
function model(B){
 const [a,x,Y,Z,L,x0]=B.map(V),beta=sroot(over(tgh(a),a)),K=over(plus(One,beta),minus(One,beta));
 function mode(x,Y,sign){
  const s=plus(x,a),d=over(times(sc(minus(x,a)),sc(s)),sc(times(C2,a)));
  const U=times(over(minus(signedOver(One,s),signedOver(d,tgh(s))),C2),squared(Y));
  const V=times(sign?sroot(d):invsg(sroot(d)),Y);
  return [U,V];
 }
 const [u,p]=mode(x0,Y,true),[v,q]=mode(x,Z,false),B0=invsg(times(beta,K));
 function R(x,u,p,q){
  return minus(plus(times(C2,times(x,u)),times(xct(x),plus(squared(p),squared(q)))),over(times(C2,times(p,q)),sc(x)));
 }
 const YZ=minus(plus(Y,Z),times(C2,L));
 const opp=minus(R(plus(x0,x),plus(u,v),p,q),squared(YZ));
 const N=[
  minus(R(x0,u,p,beta),squared(minus(Y,One))),
  minus(R(x,v,q,beta),squared(minus(Z,One))),
  minus(R(x0,u,p,B0),squared(minus(plus(Y,K),times(C2,L)))),
  minus(R(x,v,q,B0),squared(minus(plus(Z,K),times(C2,L)))),
  minus(R(minus(x0,x),minus(u,v),p,q),squared(YZ)),opp
 ];
 const own=(x,u,p)=>plus(times(C8,times(x,u)),times(C4,times(x,times(tgh(x),squared(p)))));
 const depths=[L,minus(L,One),minus(K,L),minus(Y,L),minus(Z,L)];
 return {C:N.map(r=>[r[0]]),J:N.map(r=>r[1]),depths,K,gap:minus(x,x0),own1:own(x0,u,p),own2:own(x,v,q), state:[a,x,Y,Z,L,x0]};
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

const seed=['19.921121836498617','19.0646655645661','3.8923881924698125','3.8923998203862955','1.1704576127833173','19.064575080570012'];
let P=seed.map(I),M=inverse(model(P).J);
for(let k=0;k<6;k++){
 const step=mat(M,model(P).C);
 P=P.map((x,i)=>mid(sub(x,step[i][0])));
}
const rad=f('.00000000000000000001'),B=P.map(([x])=>[x-rad,x+rad]),K=model(B);
const error=norm(mat(M,K.J).map((row,i)=>row.map((x,j)=>sub(I(i===j?1:0),x))));
const shift=norm(mat(M,model(P).C));
if(error>=f('.000000000193')||shift>=f('0.'+'0'.repeat(47)+'6996')||shift>=rad/4n)throw Error('contraction '+out([error,shift]));
if(K.depths.some(r=>r[0][0]<=f('.170'))||K.gap[0][0]<=f('.0000904')||
 K.own1[0][0]<=f('29.63')||K.own2[0][0]<=f('29.63'))throw Error('physical heights or strict omissions');

const [aa,xx,YY,ZZ,LL,xP]=K.state.map(w=>w[0]),kappa=K.K[0];
const SX=[neg(xP),neg(xx),neg(aa),Z,aa,xx,xP,Z], SY=[YY,ZZ,Z,kappa,Z,ZZ,YY,O];
const pg0=[1,2,0,3,0,2,1,0], bad0=new Set([6,15]);
function dep(i,j){
 if(i>j)return dep(j,i);if(i===j)return Z;
 if(i===0&&j===6)return K.own1[0];
 if(i===1&&j===5)return K.own2[0];
 if(pg0[i]===0||pg0[j]===0||pg0[i]===pg0[j])return sq(sub(SY[i],SY[j]));
 return sq(sub(add(SY[i],SY[j]),mul(T,LL)));
}
function det(A){
 const [[a,b,c],[d,e,g],[h,i,j]]=A;
 return add(sub(mul(a,sub(mul(e,j),mul(g,i))),mul(b,sub(mul(d,j),mul(g,h)))),mul(c,sub(mul(d,i),mul(e,h))));
}
const am=([a,b])=>a>0n?a:b<0n?-b:0n;
function lead(i,j,k,l){
 const B=[j,k,l], X=B.map(q=>sub(SX[q],SX[i]));
 const G=B.map(q=>B.map(r=>div(sub(add(dep(i,q),dep(i,r)),dep(q,r)),T)));
 const Top=G.map((r,j)=>r.map((a,k)=>add(a,mul(X[j],X[k]))));
 return sub(det(Top),det(G));
}
let proofCount=0, zeros=[],marg=null;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const q=lead(i,j,k,l), m=am(q);
 if(m){
  proofCount++;
  if(marg===null||m<marg)marg=m;
 }else zeros.push([i,j,k,l].map(x=>x+1).join(''));
}
const fsets=[0,1,3,5,6];
const area=(i,j,k)=>sub(mul(sub(SX[j],SX[i]),sub(SY[k],SY[i])),mul(sub(SX[k],SX[i]),sub(SY[j],SY[i])));
let amin=null;
for(let q=0;q<5;q++)for(let r=q+1;r<5;r++)for(let s=r+1;s<5;s++){
 const a=am(area(fsets[q],fsets[r],fsets[s])); if(amin===null||a<amin)amin=a;
}
const rs=[[0,6],[1,5]].map(([i,j])=>div(dep(i,j),mul(I(4),sq(sub(SY[i],LL)))));

const dr=rs.map(r=>sub(r,O));
if(proofCount!==65||JSON.stringify(zeros)!=='["1358","2358","3458","3568","3578"]'||
 marg<=f('17.15')||amin<=f('.0000122')||
 dr[0][0]<=f('.0000000719')||dr[0][1]>=f('.0000000721')||
 dr[1][1]>=f('-.0000000719')||dr[1][0]<=f('-.0000000721'))throw Error('strict Gram/area/cross gates');
console.log(JSON.stringify({proofCount,zeros,minGramLead:Number(marg)/1e54,areaMin:Number(amin)/1e54,ratios:rs.map(out),ratioDiff:rs.map(r=>out(sub(r,O)))}));
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
console.log(JSON.stringify({rad:dc(rad),center:P.map(([p])=>dc(p)),norm:out(dI(error)),shift:out(dI(shift)),
 K:out(K.K[0]),depths:K.depths.map(r=>out(r[0])),gap:out(K.gap[0]),om:[K.own1,K.own2].map(r=>out(r[0]))}));
