// R165 supplement: p^4 Gram guards and sharpness of the opposite-sign finite 25-wire germ.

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
 if(b>52n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=243;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(244));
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

const CE=C(1), C2=C(2), hub=2;
const pg=[0,1,2,3,2,1,0], Omit=[[0,6],[1,5],[3,6]];
const W=[[0,1],[0,3],[0,4],[0,5],[1,3],[1,4],[3,4],[3,5],[4,5],[1,6],[4,6],[5,6]];
const eta=[-1,-1,-1,-1,1,1,1,1,1,1,1,1];
const absDual=a=>{if(a[0][0]>0n)return a;if(a[0][1]<0n)return invsg(a);throw Error('signed domain');};
function sincH(a){
 const x=absDual(a), e=exponential(x);
 return over(minus(e,over(CE,e)),times(C2,x));
}
function model(B){
 const F=B.map(V), t=F[11], lam=over(CE,t);
 const P=[[C(-1),C(1)],...Array.from({length:5},(_,i)=>F.slice(2*i,2*i+2)),[C(-5),F[10]]];
 const d=P.map(a=>minus(lam,a[0]));
 const eD=d.map(a=>minus(CE,exponential(invsg(times(C2,a)))));
 function u(i,j){
  const x=P[i][0],y=P[j][0], g=pg[i]===pg[j]?minus:plus;
  const pr=sroot(over(times(times(exponential(plus(x,y)),times(d[i],d[j])),sincH(minus(x,y))),times(eD[i],eD[j])));
  return times(pr,g(over(P[i][1],d[i]),over(P[j][1],d[j])));
 }
 const S=P.map((_,i)=>i===hub?C(0):invsg(u(i,hub)));
 const links=W.map(([i,j])=>u(i,j));
 const rows=W.map(([i,j],k)=>minus(minus(S[i],S[j]),eta[k]>0?links[k]:invsg(links[k])));
 const missed=Omit.map(([i,j])=>minus(absDual(minus(S[i],S[j])),absDual(u(i,j))));
 return {C:rows.map(r=>[r[0]]),J:rows.map(r=>r[1]),P,S,links,missed,lam};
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
  const p=B[j][j];if(Math.abs(p)<1e-17)throw Error('numeric proposal pivot');
  B[j]=B[j].map(x=>x/p);
  for(let i=0;i<n;i++)if(i!==j){let v=B[i][j];B[i]=B[i].map((x,k)=>x-v*B[j][k]);}
 }
 return B.map(r=>r.slice(n).map(x=>I(x.toFixed(15))));
}

const seed=['-7.1996723782696055','.14525622258067744','-5.8799694799029725','.01535091397061413','-13.511230829663857','.7106230612654034','-16.207955765108895','.9389971115938736','-13.667674922407466','.7239680177081896','.46680449430652843','.14118089149495014'];
let P=seed.map(I),M=inverse(model(P).J);
for(let k=0;k<6;k++){
 const step=mat(M,model(P).C);
 P=P.map((x,i)=>mid(sub(x,step[i][0])));
}
const rad=f('.00000000000000000001'),B=P.map(([x])=>[x-rad,x+rad]),K=model(B);
const error=norm(mat(M,K.J).map((row,i)=>row.map((x,j)=>sub(I(i===j?1:0),x))));
const shift=norm(mat(M,model(P).C));
if(error>=f('.000000000370')||shift>=f('0.'+'0'.repeat(40)+'5798')||shift>=rad/4n)throw Error('contraction '+out([error,shift]));
for(const p of K.P)if(p[1][0][0]<=f('.0153'))throw Error('positive normalized depth');
for(let i=0;i<K.S.length;i++)if(i!==hub&&K.S[i][0][1]>=f('-.00025'))throw Error('strict common star sign');
for(const u of K.links)if(u[0][0]<=f('.00000084'))throw Error('unsigned nonstar row');
const A=K.missed.map(r=>r[0]);
if(A[0][0]<=f('.0388')||A[1][0]<=f('.000074')||A[2][0]<=f('.00000160'))throw Error('strict missing row at boundary');
const orderX=[4,5,3,1,2,6,0];
for(let i=1;i<orderX.length;i++)
 if(sub(K.P[orderX[i]][0][0],K.P[orderX[i-1]][0][0])[0]<=f('.156'))throw Error('strict longitudinal order');

const AW=K.P.map(r=>r.map(w=>w[0])), Av=K.S.map(w=>w[0]), LM=K.lam[0];
const dd=AW.map(p=>sub(LM,p[0])), ef=dd.map(u=>sub(O,exp(neg(mul(T,u)))));
const omkeys=new Set(Omit.map(([u,v])=>10*u+v)), SX=AW.map(p=>p[0]).concat([LM]);
function hypDepthCoeff(i,j){
  if(i>j)return hypDepthCoeff(j,i);
  if(i===j)return Z;
  if(j===7)return sq(AW[i][1]);
  const [[x,h],[y,k]]=[AW[i],AW[j]];
  if(!omkeys.has(10*i+j))return sq(pg[i]===pg[j]?sub(h,k):add(h,k));
  const r=atoi(sub(x,y)); 
  const sc=div(sh(r),r);
  const C=div(mul(exp(neg(add(x,y))),mul(ef[i],ef[j])),sc);
  return add(mul(sub(dd[i],dd[j]),sub(div(sq(h),dd[i]),div(sq(k),dd[j]))),mul(C,sq(sub(Av[i],Av[j]))));
}
function det(A){
 const [[a,b,c],[d,e,g],[h,i,j]]=A;
 return add(sub(mul(a,sub(mul(e,j),mul(g,i))),mul(b,sub(mul(d,j),mul(g,h)))),mul(c,sub(mul(d,i),mul(e,h))));
}
const am=([a,b])=>a>0n?a:b<0n?-b:0n;
function lead(i,j,k,l){
 const B=[j,k,l],X=B.map(q=>sub(SX[q],SX[i]));
 const G=B.map(q=>B.map(r=>div(sub(add(hypDepthCoeff(i,q),hypDepthCoeff(i,r)),hypDepthCoeff(q,r)),T)));
 const rank1=X.map(a=>X.map(b=>mul(a,b)));
 // det(G+xx^T)-det(G)=x^T adj(G)x.
 const Sum=G.map((r,j)=>r.map((a,k)=>add(a,rank1[j][k])));
 return sub(det(Sum),det(G));
}
let proofCount=0, zeros=[],marg=null;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const q=lead(i,j,k,l), m=am(q);
 if(m){
  proofCount++;
  if(marg===null||m<marg)marg=m;
 }else zeros.push([i,j,k,l].map(x=>x+1).join(''));
}
const det3=(a,b,c)=>sub(mul(sub(b[0],a[0]),sub(c[1],a[1])),mul(sub(c[0],a[0]),sub(b[1],a[1])));
const ext=[0,1,3,5,6], tri=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tri.push(am(det3(AW[ext[i]],AW[ext[j]],AW[ext[k]])));
const one=am(det3(AW[2],AW[4],[LM,Z]));
const ratios=Omit.map(([i,j])=>{
 const h=AW[i][1],k=AW[j][1];
 return div(sub(hypDepthCoeff(i,j),sq(sub(h,k))),mul(I(4),mul(h,k)));
});

const ro=[['.3173','.3174'],['1.0319','1.0320'],['1.0017','1.0018']];
if(proofCount!==65||JSON.stringify(zeros)!=='["1358","2358","3458","3568","3578"]'||
 marg<=f('.1245')|| one<=f('11.8')||tri.some(t=>t<=f('.0042'))||
 ratios.some(([a,b],i)=>a<=f(ro[i][0])||b>=f(ro[i][1])))throw Error('strict Gram/triangle/product germ gates');
console.log(JSON.stringify({proofCount,zeros,minGramLead:Number(marg)/1e54,anchorLead:Number(one)/1e54,minimumExteriorTriple:Number(tri.reduce((a,b)=>a<b?a:b))/1e54,ratios:ratios.map(out)}));
const dc=x=>{const s=(x<0n?-x:x).toString().padStart(55,'0');return(x<0n?'-':'')+s.slice(0,-54)+'.'+s.slice(-54)};
console.log(JSON.stringify({offset:-4,rad:dc(rad),center:P.map(([p])=>dc(p)),norm:out(dI(error)),shift:out(dI(shift)),lambda:out(K.lam[0]),omittedNormalizedChordExcess:A.map(out)}));
