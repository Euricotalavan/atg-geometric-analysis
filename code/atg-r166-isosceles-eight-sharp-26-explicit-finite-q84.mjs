// R166 direct literal b=.001: 26 wires, plus exact fixed-table Gram/area/cross exceptions for rigidity and sharpness.
// R166: exact positive-scale eight-site 26-wire certificate.

const S=10n**84n;
function f(s){s=String(s);if(s.startsWith('-'))return-f(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(84,'0'))}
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
 for(let j=1;j<=385;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(386));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}

const dim=7, V=(x,i=-1)=>[x,Array.from({length:dim},(_,j)=>i===j?O:Z)], C=x=>V(I(x));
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
 const [a,x,Y,Z,L,K,x0]=X.map(V),ca=csh(a),sa=over(minus(exponential(a),exponential(invsg(a))),C2);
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
 const P=S(x0,Y,true), Q=S(x,Z,false);
 const norm=(v,w)=>over(minus(v,w),times(bb,plus(One,w)));
 const bl=times(C2,L),YZ=minus(plus(Y,Z),bl),Y0=minus(plus(K,Y),bl),Z0=minus(plus(K,Z),bl);
 const mm=A=>[A[0],invsg(A[1]),A[2]];
 const F=[
   norm(dotH(Cc,Ee),csh(times(b,minus(K,One)))),
   norm(dotH(Cc,P),csd(x0,times(b,minus(Y,One)))),
   norm(dotH(Cc,Q),csd(x,times(b,minus(Z,One)))),
   norm(dotH(Ee,P),csd(x0,times(b,Y0))),
   norm(dotH(Ee,Q),csd(x,times(b,Z0))),
   norm(dotH(P,Q),csd(minus(x0,x),times(b,YZ))),
   norm(dotH(P,mm(Q)),csd(plus(x0,x),times(b,YZ)))
 ];
 const err=[
  norm(dotH(P,mm(P)),csh(times(C2,x0))),
  norm(dotH(Q,mm(Q)),csh(times(C2,x)))
 ];
 const depths=[L,minus(L,One),minus(K,L),minus(Y,L),minus(Z,L)];
 return {C:F.map(v=>[v[0]]),J:F.map(v=>v[1]),P,Q,Cc,Ee,err,depths};
}
const dI=x=>[x,x],mid=([a,b])=>dI((a+b)/2n),out=a=>a.map(v=>Number(v)/1e84);
const abs=([a,b])=>a<0n&&-a>b?-a:b;
const norm=M=>M.reduce((u,r)=>{const z=r.reduce((v,p)=>v+abs(p),0n);return u>z?u:z;},0n);
const mat=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((v,u,i)=>add(v,mul(u,B[i][j])),Z)));

function inverse(A){
 const n=A.length,Q=(a,b)=>a*S/b,Abs=a=>a<0n?-a:a;
 const B=A.map((r,i)=>[...r.map(([x,y])=>(x+y)/2n),...A.map((_,j)=>i===j?S:0n)]);
 for(let j=0;j<n;j++){
  let k=j;
  for(let i=j+1;i<n;i++)if(Abs(B[i][j])>Abs(B[k][j]))k=i;
  [B[k],B[j]]=[B[j],B[k]];
  const d=B[j][j];if(!d)throw Error('decimal preconditioner pivot');
  B[j]=B[j].map(q=>Q(q,d));
  for(let i=0;i<n;i++)if(i!==j){
   const z=B[i][j];
   B[i]=B[i].map((v,k)=>v-z*B[j][k]/S);
  }
 }
 return B.map(r=>r.slice(n).map(z=>[z,z]));
}
const seed=['19.9211218365287382159248','19.0646655645941178928368','3.8923881924701098000223','3.8923998203860588368162','1.1704576127832978483406','1.577482502682243','19.0645750806022966373539'];
let P=seed.map(I),M=inverse(model(P).J);
for(let k=0;k<9;k++){
 M=inverse(model(P).J);
 const step=mat(M,model(P).C);
 P=P.map((x,i)=>mid(sub(x,step[i][0])));
}
const rad=f('0.'+'0'.repeat(38)+'1'),B=P.map(([x])=>[x-rad,x+rad]),K=model(B);
const normerr=norm(mat(M,K.J).map((row,i)=>row.map((x,j)=>sub(I(i===j?1:0),x))));
const shift=norm(mat(M,model(P).C));
if(normerr>=f('0.'+'0'.repeat(16)+'565')||shift>=f('0.'+'0'.repeat(62)+'1886')||shift>=rad/4n)throw Error('contraction '+out([normerr,shift]));
if(K.depths.some(r=>r[0][0]<=f('.170'))||K.err.some((r,i)=>r[0][0]<=f('.3886')))throw Error('strict physical and mismatch guards');
if(B[0][0]<=f('19.92')||B[0][1]>=f('19.93')||sub(B[1],B[6])[0]<=f('.0000904'))throw Error('distinct axial coordinates');

function acoshI(v){
 if(v[0]<=O[1]||v[1]>=cosh(I(44))[0])throw Error('acos domain');
 function inv(f){
  let l=0n,r=I(44)[1];
  for(let j=0;j<182;j++){
   const m=(l+r)/2n,p=cosh(dI(m));
   if(p[1]<f)l=m;else if(p[0]>f)r=m;else break;
  }
  if(r-l>=f0('0.'+'0'.repeat(39)+'1'))throw Error('non-sharp inverse');
  return [l,r];
 }
 const f0=f;
 return [inv(v[0])[0],inv(v[1])[1]];
}
const [aa,xx,YY,ZZ,LL2,K0,xP]=B;
const b0=I('.001'), LL=mul(b0,LL2);
const SX=[neg(xP),neg(xx),neg(aa),Z,aa,xx,xP,Z],
  SY=[YY,ZZ,Z,K0,Z,ZZ,YY,O].map(w=>mul(w,b0)),page=[1,2,0,3,0,2,1,0];
const loss=[
 sq(acoshI(add(O,mul(T,sq(K.P[1][0]))))),
 sq(acoshI(add(O,mul(T,sq(K.Q[1][0])))))
];
function sqH(i,j){
 if(i>j)return sqH(j,i);if(i===j)return Z;
 if(i===0&&j===6)return loss[0];if(i===1&&j===5)return loss[1];
 const h=page[i]===0||page[j]===0||page[i]===page[j]?sub(SY[i],SY[j]):sub(add(SY[i],SY[j]),mul(T,LL));
 return add(sq(sub(SX[i],SX[j])),sq(h));
}
const am=([a,b])=>a>0n?a:b<0n?-b:0n;
const det=([[a,b,c],[d,e,g],[h,i,j]])=>add(sub(mul(a,sub(mul(e,j),mul(g,i))),mul(b,sub(mul(d,j),mul(g,h)))),mul(c,sub(mul(d,i),mul(e,h))));
let count=0,zeros=[],gm=null;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const ix=[j,k,l], G=ix.map(u=>ix.map(v=>div(sub(add(sqH(i,u),sqH(i,v)),sqH(u,v)),T))), A=am(det(G));
 if(A){count++;if(gm===null||A<gm)gm=A;}else zeros.push([i,j,k,l].map(i=>i+1).join(''));
}
const area=(i,j,k)=>sub(mul(sub(SX[j],SX[i]),sub(SY[k],SY[i])),mul(sub(SX[k],SX[i]),sub(SY[j],SY[i])));
const ff=[0,1,3,5,6];let hm=null;
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){
 const v=am(area(ff[i],ff[j],ff[k]));if(hm===null||v<hm)hm=v;
}
const diff=[0,1].map((j)=>{
 const i=j,k=j===0?6:5,r=div(sub(loss[j],sq(sub(SX[i],SX[k]))),mul(I(4),sq(sub(SY[i],LL))));
 return sub(r,O);
});
if(count!==65||JSON.stringify(zeros)!=='["1358","2358","3458","3568","3578"]'||
 gm<=f('.00000000001715')||hm<=f('.00000001221')||
 diff[0][0]<=f('.0000000719')||diff[0][1]>=f('.0000000721')||
 diff[1][1]>=f('-.0000000719')||diff[1][0]<=f('-.0000000721'))
 throw Error('actual finite Gram/area/cross exception guards');
console.log(JSON.stringify({count,zeros,gramFloor:out(dI(gm)),areaFloor:out(dI(hm)),ratioDiff:diff.map(out)}));
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(85,'0');return(x<0n?'-':'')+s.slice(0,-84)+'.'+s.slice(-84)};
console.log(JSON.stringify({b:.001,rad:dc(rad),center:P.map(([p])=>dc(p)),norm:out(dI(normerr)),shift:out(dI(shift)),
 depths:K.depths.map(r=>out(r[0])),om:K.err.map(r=>out(r[0]))}));
