// R147 four-page exact 21-wire metric, direct finite contraction.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];

const sinhc=x=>{
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}
const K=x=>[I(x),z], VV=(x,d)=>[x,d], aa=([x,dx],[y,dy])=>[add(x,y),add(dx,dy)],
 sa=([x,dx],[y,dy])=>[sub(x,y),sub(dx,dy)], na=([a,da])=>[neg(a),neg(da)],
 ma=([x,dx],[y,dy])=>[mul(x,y),add(mul(x,dy),mul(dx,y))],
 da=([x,dx],[y,dy])=>{if(y[1]<0n)return da([neg(x),neg(dx)],[neg(y),neg(dy)]);
   return [div(x,y),div(sub(mul(dx,y),mul(x,dy)),sq(y))]},
 sqD=a=>[sq(a[0]),mul(two,mul(a[0],a[1]))],
 sr=([x,d])=>{const a=sqrt(x);return[a,div(d,mul(two,a))]},
 ca=([x,d])=>x[1]<0n?[cosh(neg(x)),neg(mul(sinh(neg(x)),d))]:[cosh(x),mul(sinh(x),d)], sha=([x,d])=>x[1]<0n?[neg(sinh(neg(x))),mul(cosh(neg(x)),d)]:[sinh(x),mul(cosh(x),d)],
 aca=([x,d])=>[acosh(x),div(d,sqrt(sub(sq(x),one)))];
const Vadd=(a,b)=>a.map((t,i)=>aa(t,b[i])), Vsub=(a,b)=>a.map((t,i)=>sa(t,b[i])),
 Vmul=(a,b)=>a.map(t=>ma(t,b)), sum=a=>a.reduce(aa,K(0)), dot=(a,b)=>sum(a.map((t,i)=>ma(t,b[i]))),
 ln=(a,b)=>sa(dot(a,b),ma(K(2),ma(a[0],b[0]))), norm=a=>sr(sum(a.map(sqD)));


const cross2=(v,w)=>sa(ma(v[0],w[1]),ma(v[1],w[0]));
const J=v=>[na(v[1]),v[0]];
function trigHalf(t,invert=false){
 const t2=sqD(t),d=aa(K(1),t2),c=da(sa(K(1),t2),d),s=da(ma(K(2),t),d);
 return [invert?na(c):c,s];
}
const rot=(v,j,t)=>{const [c,s]=trigHalf(t);return Vadd(Vmul(v,c),Vmul(j,s));};
const exph=(p,v,t)=>Vadd(Vmul(p,ca(t)),Vmul(v,sha(t)));
const sqnorm=a=>sum(a.map(sqD));
const ccH=(p,q)=>na(ln(p,q));
const ddH=(p,q)=>aca(ccH(p,q));
function anchorMap(L,BB,P){
 const a2=sqD(aca(P[0])),b2=sqD(ddH(BB,P)),x=da(aa(sa(a2,b2),sqD(L)),ma(K(2),L));
 return [x,sr(sa(a2,sqD(x)))];
}
function basis(P){
 const s=sr(sa(sqD(P[0]),K(1))),ct=da(P[1],s),st=da(P[2],s);
 return [[s,ma(P[0],ct),ma(P[0],st)],[K(0),na(st),ct]];
}
const P0=['.9','1','.044'].map(I);
let Ppar=P0;
function model(P,k=-1,all=false){
 const X=P.map((a,i)=>[a,i===k?one:z]);
 const [L,r,lH,lE,tau,rho,sE,sH,eps,tP,tQ]=X;
 const C=VV(Ppar[0],z), epsQ=ma(eps,VV(Ppar[1],z)),Sn=sr(sa(K(1),sqD(C))),BB=[ca(L),sha(L),K(0)],BE=[L,K(0)];
 const PH=[ca(r),ma(sha(r),C),ma(sha(r),Sn)],Pr=[sha(r),ma(ca(r),C),ma(ca(r),Sn)],Pt=[K(0),na(Sn),C];
 const [pc,ps]=trigHalf(tP), vP=Vmul(Vadd(Vmul(Pr,pc),Vmul(Pt,ps)),K(-1)), jP=Vsub(Vmul(Pr,ps),Vmul(Pt,pc));
 const pH=[exph(PH,vP,na(eps)),exph(PH,vP,eps)], pE=pH.map(p=>anchorMap(L,BB,p));
 const difP=Vsub(pE[1],pE[0]), w=Vmul(difP,da(K(1),norm(difP))),mw=Vmul(Vadd(...pE),K('.5'));
 const QH=exph(PH,rot(vP,jP,sH),lH),[Qr,Qt]=basis(QH),[qc,qs]=trigHalf(tQ,true),vQ=Vadd(Vmul(Qr,qc),Vmul(Qt,qs));
 const qH=[exph(QH,vQ,na(epsQ)),exph(QH,vQ,epsQ)],qE=qH.map(q=>anchorMap(L,BB,q)),mq=Vmul(Vadd(...qE),K('.5'));
 const Qstar=Vadd(mw,Vmul(rot(w,J(w),sE),lE)),Nraw=Vsub(Qstar,mq),NL=norm(Nraw),N=Vmul(Nraw,da(K(1),NL));
 const h=ma(K('.5'),dot(N,Vadd(Qstar,mq)));
 function refl(x){return Vadd(x,Vmul(N,ma(K(2),sa(h,dot(N,x)))));}
 const e=rot(N,J(N),tau),eh=Vsub(Vmul(vP,dot(e,w)),Vmul(jP,dot(e,J(w))));
 const DH=exph(PH,eh,rho), [dm,dp]=pH.map(g=>ddH(g,DH));
 const xx=da(sa(sqD(dm),sqD(dp)),ma(K(4),eps)),
  yy2=sa(sa(ma(K('.5'),aa(sqD(dm),sqD(dp))),sqD(eps)),sqD(xx)),
  yy=sr(yy2),Dstar=Vadd(mw,Vadd(Vmul(w,xx),Vmul(J(w),yy))),D= refl(Dstar);
 const F=[sa(da(sqnorm(difP),ma(K(4),sqD(eps))),K(1)),sa(da(sqnorm(Vsub(qE[1],qE[0])),ma(K(4),sqD(epsQ))),K(1))];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)
   F.push(sa(ca(norm(Vsub(pE[i],refl(qE[j])))),ccH(pH[i],qH[j])));
 F.push(sa(ca(norm(D)),DH[0]),sa(ca(norm(Vsub(D,BE))),ccH(BB,DH)),
        sa(sa(dot(N,Dstar),h),VV(Ppar[2],z)),
        ...qE.map((x,i)=>sa(ca(norm(Vsub(Dstar,x))),ccH(qH[i],DH))));
 if(!all)return F;
 const physical=[na(h),sa(ma(L,N[0]),h),...pE.concat(qE,[D]).map(a=>sa(h,dot(N,a)))];
 const marksH=[[K(1),K(0),K(0)],BB,...pH,...qH,DH];
 return {F,physical,marksH,pE,qE,D,Dstar,N,NL,h,yy2,L,eps};
}
const I0=['1.2709414366095102','4.2583537013412744','3.585302497904616','3.598647734201171',
 '0.5572502436235994','2.9636332191324923','0.004451917169422592','-0.02574131562690497',
 '0.23163825495536','0.07458580994192737','0.0016726046978578271'];
let C=I0.map(I);
const Rs=n=>[n,n],ctr=([a,b])=>Rs((a+b)/2n),absN=a=>a<0n?-a:a;
const maxAbs=([a,b])=>absN(a)>absN(b)?absN(a):absN(b),
  sumN=a=>a.reduce(add,z),normM=A=>A.reduce((v,r)=>{const x=r.reduce((a,b)=>a+maxAbs(b),0n);return x>v?x:v},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sumN(r.map((a,i)=>mul(a,B[i][j])))));
const jac=X=>{
 const d=X.map((_,i)=>model(X,i).map(a=>a[1]));
 return d[0].map((_,i)=>d.map(col=>col[i]));
};
function toInverse(A){
 const D=A.map((r,i)=>[...r.map(x=>out(x).reduce((a,b)=>a+b,0)/2),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<D.length;j++){
   let k=j;for(let i=j+1;i<D.length;i++)if(Math.abs(D[i][j])>Math.abs(D[k][j]))k=i;
   [D[j],D[k]]=[D[k],D[j]];
   const v=D[j][j];if(Math.abs(v)<1e-12)throw Error('preconditioner numeric pivot');
   D[j]=D[j].map(x=>x/v);
   for(let i=0;i<D.length;i++)if(i!==j){const v=D[i][j];D[i]=D[i].map((x,k)=>x-v*D[j][k]);}
 }
 return D.map(r=>r.slice(D.length).map(x=>I(x.toFixed(15))));
}
const M=toInverse(jac(C));
for(let k=0;k<5;k++){
 const F=model(C).map(r=>[r[0]]),V=mm(M,F);
 C=C.map((a,i)=>ctr(sub(a,V[i][0])));
}
const rad=q('.00000000000000000001'),B=C.map(([a,b])=>[a-rad,b+rad]);
const pr=10n**18n;Ppar=P0.map(([a,b])=>[a-pr,b+pr]);
const
 S0=model(C).map(r=>[r[0]]),R0=normM(mm(M,S0)), JX=jac(B), E=normM(mm(M,JX).map((r,i)=>r.map((v,j)=>sub(I(i===j?1:0),v))));
if(E>=S/4n||R0>=rad/4n)throw Error('root contraction check '+[out(Rs(R0)),out(Rs(E))]);
if(E>=q('.028051')||R0>=q('.000000000000000000000115'))throw Error('sharpened contraction bounds');
const G=model(B,-1,true);
pos(sub(G.NL[0],I('1.21941')),'strict spine normal length');
pos(sub(G.yy2[0],I('.0658969')),'strict circle height bound');
pos(sub(G.D[1][0],I('.43')),'singleton raw comparison orientation');
const trans=G.physical.map((p,i)=>pos(sub(p[0],I(i===6?'.04399':'.244')),'strict physical page depth '+i));
pos(sub(G.yy2[0],I('.0658')),'D positive circle branch square');
pos(sub(G.eps[0],I('.23163')),'finite width lower');
pos(sub(I('.23165'),G.eps[0]),'finite width upper');
const determinant=(a,b,c)=>aa(sa(ma(a[0],sa(ma(b[1],c[2]),ma(b[2],c[1]))),ma(a[1],sa(ma(b[0],c[2]),ma(b[2],c[0])))),ma(a[2],sa(ma(b[0],c[1]),ma(b[1],c[0]))))[0];
let minDet=5n*S;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 const x=determinant(G.marksH[i],G.marksH[j],G.marksH[k]);
 const min=x[0]>0n?x[0]:x[1]<0n?-x[1]:0n;
 if(min<minDet)minDet=min;
}
pos(sub(Rs(minDet),I('.00664077')),'no three hyperbolic labels collinear');
const prof=G.marksH.map((a,i)=>G.marksH.flatMap((b,j)=>j===i?[]:[ddH(a,b)[0]]).sort((a,b)=>a[0]<b[0]?-1:1));
for(const p of prof) for(let k=1;k<p.length;k++) pos(sub([p[k][0],p[k][0]],[p[k-1][1],p[k-1][1]]),'strict incident-order witness');
let gap=0n,mingap=10n*S;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
 gap=0n; for(let k=0;k<6;k++){ const a=prof[i][k],b=prof[j][k],g=(a[0]>b[1])?a[0]-b[1]:b[0]-a[1];if(g>gap)gap=g; }
 if(gap<mingap)mingap=gap;
}
pos(sub(Rs(mingap),I('.001')),'distinct uniform sorted distance fingerprints');
function decimal(v){
 const sig=v<0n?'-':'',x=(v<0n?-v:v).toString().padStart(55,'0');
 return sig+x.slice(0,-54)+'.'+x.slice(-54);
}

const HS=G.marksH;
const DS=HS.map((a,i)=>HS.map((b,j)=>i===j?z:sq(ddH(a,b)[0])));
const valid=new Set(); let minN=100n*S;
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)for(let d=c+1;d<7;d++){
 const ids=[b,c,d]; const gram=ids.map(i=>ids.map(j=>div(sub(add(DS[a][i],DS[a][j]),DS[i][j]),two)));
 const gm=determinant(...gram.map(r=>r.map(k=>[k,z])));
 if(gm[0]<=0n&&gm[1]>=0n)valid.add([a,b,c,d].join(''));
 else {let m=gm[0]>0n?gm[0]:-gm[1]; if(m<minN)minN=m;}
}
const survivors=[];
function search(remaining,single,pairs=[]){if(!remaining.length){
 const found=pairs.every((v,i)=>pairs.every((w,j)=>i===j||valid.has(v.concat(w).sort().join(''))));
 if(found)survivors.push({single,pairs});return;}
 const a=remaining[0];
 for(let i=1;i<remaining.length;i++)search(remaining.filter((_,j)=>j!==0&&j!==i),single,pairs.concat([[a,remaining[i]]]));
}
for(let single=0;single<7;single++)search(Array.from({length:7},(_,i)=>i).filter(i=>i!==single),single);
console.log(JSON.stringify({valid:[...valid],survivors,minN:out(Rs(minN))}));

if(valid.size!==3||survivors.length!==1||survivors[0].single!==6||JSON.stringify(survivors[0].pairs)!=='[[0,1],[2,3],[4,5]]')
 throw Error('uniform matching-partition rigidity failed');
pos(sub(Rs(minN),I('.000031')),'all 32 nonplanar four-roster Gram minors');
const raw=G.pE.concat(G.qE,[G.D]).map(v=>v.map(a=>a[0])), sqDist=(p,q)=>sumN(p.map((v,i)=>sq(sub(v,q[i]))));
const sat=[];
for(const sQ of [1,-1])for(const sD of [1,-1]){
 const f=raw.map((p,i)=>[p[0],mul(I(i<2?1:i<4?sQ:sD),p[1])]);
 const delta=(i,j)=>sub(DS[i+2][j+2],sqDist(f[i],f[j]));
 const dPQ=delta(0,2), dPD=delta(0,4), dQD=delta(2,4);
 if([dPQ,dPD,dQD].some(d=>d[1]<=0n)){sat.push({sQ,sD,reason:'sign'});continue;}
 [dPQ,dPD,dQD].forEach(d=>pos(d,'nonzero book height product'));
 const H=sqrt(div(mul(dPD,dQD),mul(I(4),dPQ))),Hs=f.slice(0,4).map((_,i)=>div(delta(i,4),mul(I(4),H)));
 const d1=f[1].map((v,i)=>sub(v,f[0][i])),d2=f[3].map((v,i)=>sub(v,f[2][i])), b1=sub(Hs[0],Hs[1]),b2=sub(Hs[2],Hs[3]);
 const det=sub(mul(d1[0],d2[1]),mul(d1[1],d2[0]));
 const invdiv=(x,y)=>y[1]<0n?div(neg(x),neg(y)):div(x,y);
 const NN=[invdiv(sub(mul(b1,d2[1]),mul(d1[1],b2)),det),invdiv(sub(mul(d1[0],b2),mul(b1,d2[0])),det)];
 const n2=sumN(NN.map(sq)),keep=n2[0]<=S&&n2[1]>=S;
 if(keep!==(sQ===1&&sD===1))throw Error('ambiguous raw sign in layout rigidity');
 sat.push({sQ,sD,keep,n2:out(n2),det:out(det)});
}
console.log(JSON.stringify({signedLayouts:sat}));

const byInt = n=>I(n), divI=(a,b)=>b[1]<0n?div(neg(a),neg(b)):div(a,b);
const dd=(a,b)=>sumN(a.map((v,i)=>mul(v,b[i]))), ev=([a,b])=>b-a;
const vc=a=>a.map(t=>t[0]), seed=vc(G.D),lx=vc([G.L])[0],HH=G.marksH.map(vc);
const Pts=G.pE.concat(G.qE).map(p=>vc(Vadd(p,Vmul(G.N,ma(K(2),sa(G.h,dot(G.N,p)))))));
const shifts=[[z,z],[lx,z],seed,...Pts].map(p=>seed.map((x,i)=>sub(x,p[i]))), ss=shifts.map(a=>sumN(a.map(sq)));
const D0=HH[6][0],D1=HH[6][1],D2=HH[6][2],SL=sinh(lx),CL=cosh(lx);
pos(D2,'D2 positive');
function weights(p){
 const gamma=neg(div(p[2],D2)), off=add(p[1],mul(D1,gamma)),
  beta=neg(div(off,SL)), alpha=neg(add(add(p[0],mul(CL,beta)),mul(D0,gamma)));
 return [alpha,beta,gamma];
}
const weightsP=HH.slice(2,6).map(weights), rho=divI(weightsP[1][2],weightsP[0][2]);
const rhoQ=divI(weightsP[3][2],weightsP[2][2]);
const wDiff=weightsP[1].map((x,i)=>sub(x,mul(rho,weightsP[0][i]))), wDiffQ=weightsP[3].map((x,i)=>sub(x,mul(rhoQ,weightsP[2][i])));
function expp(x){
 if(x[0]<0n||x[1]>40n*S)throw Error('exp series outside used range '+out(x));
 const a=div(x,I(64));
 let v=one,p=one;
 for(let k=1;k<=22;k++){p=div(mul(p,a),I(k));v=add(v,p);}
 const tail=div(mul(p,a),I(23));v=[v[0],v[1]+2n*tail[1]];
 for(let j=0;j<6;j++)v=sq(v);
 return v;
}
function xp(t){return t>=0n?expp(Rs(t)):div(one,expp(Rs(-t)));}
function exp([a,b]){if(a>=0n)return expp([a,b]);if(b<=0n)return div(one,expp([-b,-a]));return [xp(a)[0],xp(b)[1]];}
function damp([a,b]){
 function val(t){
  if(t===0n)return z;
  let [x,y]=div(two,Rs(t));
  if(x>=40n*S){
   // exp(-x) < 2^(-floor x); all very-large exponents need only this weak upper.
   const e=x/S;
   return [0n,e>=180n?1n:hi(S,2n**e)];
  }
  if(y>40n*S)return [0n,hi(S,2n**39n)];
  return exp([-y,-x]);
 }
 return [val(a)[0],val(b)[1]];
}

function build(t,k,sg,der=false){
 const k2=sq(k),den=add(one,k2), sx=I(sg===0?-1:1), sy=I(sg===0?-1:sg), v=[mul(sx,div(sub(one,k2),den)),mul(sy,div(mul(two,k),den))],
  dv=der?[neg(mul(sx,div(mul(I(4),k),sq(den)))),mul(sy,div(mul(two,sub(one,k2)),sq(den)))]:[z,z];
 const ee=damp(t),eet=der?(t[0]>0n?div(mul(two,ee),sq(t)):t[1]>S?[0n,q('.3')]:[0n,div(mul(two,damp(Rs(t[1]))),sq(Rs(t[1])))[1]]):z;
 const C=[],Ct=[],Ck=[];
 for(let i=0;i<7;i++){
  if(i===2){C.push(add(one,ee));Ct.push(eet);Ck.push(z);continue;}
  const a=shifts[i], P=v.map((x,j)=>add(x,mul(t,a[j]))),
    L=sqrt(sumN(P.map(sq))), c=dd(v,a),D=div(add(mul(two,c),mul(t,ss[i])),add(one,L)),
    u=exp([D[0]>-6n*S?D[0]:-6n*S,D[1]<6n*S?D[1]:6n*S]),
    eeu=div(ee,u);
  C.push(add(u,eeu));
  if(der){
   if(L[0]<=0n)return;
   const Lt=div(dd(P,a),L), av=dd(a,dv),Lk=div(mul(t,av),L),
     Dt=div(sub(ss[i],mul(D,Lt)),add(one,L)),Dk=div(sub(mul(two,av),mul(D,Lk)),add(one,L));
   Ct.push(add(mul(sub(u,eeu),Dt),div(eet,u)));
   Ck.push(mul(sub(u,eeu),Dk));
  }
 }
 const Uvec=a=>{const v1=div(sub(mul(CL,a[0]),a[1]),SL);return [a[0],v1,div(sub(sub(mul(D0,a[0]),mul(D1,v1)),a[2]),D2)]};
 const rows=a=>[...weightsP.map((row,i)=>add(a[i+3],dd(row,a.slice(0,3)))),add(sub(a[4],mul(rho,a[3])),dd(wDiff,a.slice(0,3))),add(sub(a[6],mul(rhoQ,a[5])),dd(wDiffQ,a.slice(0,3)))];
 const U=Uvec(C), fN=sub(sub(sub(sq(U[0]),sq(U[1])),sq(U[2])),mul(I(4),ee)), f=[fN,...rows(C)];
 if(!der)return {f,v};
 function normDer(w,d){
  return sub(mul(two,sub(sub(mul(U[0],w[0]),mul(U[1],w[1])),mul(U[2],w[2]))),mul(I(4),d));
 }
 const Ft=[normDer(Uvec(Ct),eet),...rows(Ct)], Fk=[normDer(Uvec(Ck),z),...rows(Ck)];
 return {f,v,Ft,Fk};
}
function unitV(k,sg){const d=sq(k),den=add(one,d);return [div(sub(one,d),den),mul(I(sg),div(mul(two,k),den))];}
const dY=seed[1],dX=seed[0], minVal=div(dY,dX),maxVal=div(dY,sub(dX,lx));
const Normal=vc(G.N), hD=G.physical[6][0];
function inside(t,k,sg){
 if(sg===0){const w=unitV(k,1),v=w.map(neg);return add(v[1],mul(dY,t))[0]<=0n&&sub(dd(Normal,v),mul(hD,t))[0]<=0n;}
 const v=unitV(k,sg);
 if(sg<0)return add(v[1],mul(dY,t))[0]<=0n;
 return sub(v[1],mul(minVal,v[0]))[1]>=0n&&sub(v[1],mul(maxVal,v[0]))[0]<=0n;
}
const isZero=([a,b])=>a<=0n&&b>=0n;
function done(f,which){
 if(!isZero(f[0]))return 'norm';
 if(which===1)return f.slice(1,3).some(a=>!isZero(a))||!isZero(f[5])?'linear':false;
 const active=f.slice(1,5).map(isZero);
 if(active.filter(Boolean).length<=1)return 'linear';
 if(active[0]&&active[1]&&!active[2]&&!active[3]&&!isZero(f[5]))return 'contrastP';
 if(!active[0]&&!active[1]&&active[2]&&active[3]&&!isZero(f[6]))return 'contrastQ';
 return false;
}
function fullTest(t,k,sg,which){
 if(!inside(t,k,sg))return 'outside';
 // Use the direct interval first on small and broad boxes; centered enclosures
 // on all boxes that fail it strictly, once their two side lengths are moderate.
 const b=build(t,k,sg), x=done(b.f,which);if(x)return x;
 if(ev(t)>q('.08')||ev(k)>q('.08'))return b.f;
 const a=build(t,k,sg,true);if(!a)return b.f;
 const t0=ctr(t),k0=ctr(k), g=build(t0,k0,sg).f, dx=sub(t,t0),dy=sub(k,k0),
  h=g.map((v,i)=>add(v,add(mul(a.Ft[i],dx),mul(a.Fk[i],dy))));
 return done(h,which)||h;
}
const vec=(p,q)=>q.map((v,i)=>sub(v,p[i]));
const cr=(p,q)=>sub(mul(p[0],q[1]),mul(p[1],q[0])), actualP=Pts.slice(0,2),PV=vec(actualP[0],actualP[1]),Pside=cr(PV,vec(actualP[0],seed));
pos(sub(dY,I('.25')),'D strictly above AB line by .25');
pos(sub(dX,lx),'D right of both anchors');
pos(PV[0],'P direction x positive');
pos(neg(PV[1]),'P supporting slope negative');
pos(sub(neg(Pside),mul(I('.25'),sqrt(sumN(PV.map(sq))))),'D strictly below P line by .25');
for(const p of actualP) {
 pos(sub(dX,p[0]),'P labels strictly left of D');
 pos(sub(p[1],dY),'P labels strictly above D');
}
for(const w of ss)pos(sub(I(36),w),'compactification distance offsets < 6');
pos(sub(mul(dY,I('2.28')),one),'lower quadrant entirely at t<2.28');
function solveBranches(sg,which){
 const counts={}, todo=[[[0n,q(sg<=0?'2.28':4)],[0n,S]]];
 let n=0;
 while(todo.length){
  const [t,k]=todo.pop(), R=fullTest(t,k,sg,which);
  n++;
  if(n>200000)throw Error('too many boxes.');
  if(typeof R==='string'){counts[R]=(counts[R]||0)+1;continue;}
  const a=ev(t),b=ev(k);
  if(a<q('.0000005')&&b<q('.0000005'))throw Error('unresolved '+JSON.stringify([out(t),out(k),R.map(out)]));
  const w=a>b?t:k,m=(w[0]+w[1])/2n;
  if(a>b)todo.push([[t[0],m],k],[[m,t[1]],k]);
  else todo.push([t,[k[0],m]],[t,[m,k[1]]]);
 }
 console.log(JSON.stringify({sg,which,counts,n}));
}

pos(sub(I('1.5'),maxVal),'short AB aperture slopes < 1.5');
pos(sub(neg(Normal[0]),I('.999')),'normalized N_x below -.999');
pos(sub(I('.022'),Normal[1]),'normalized N_y below .022');
pos(sub(I('.055'),hD),'old D-depth below .055');
pos(sub(I(1),mul(add(one,sq(I('1.5'))),sq(I('.55')))),'unit direction with slope < 1.5 has horizontal magnitude > .55');
pos(sub(mul(I('.25'),sub(mul(I('.999'),I('.55')),I('.022'))),I('.055')),'left with AB hit cannot remain in page after radius .25');
const bases=shifts.map((a,i)=>i===2?z:sqrt(sumN(a.map(sq)))), ptsAbs=u=>sqrt(sq(u));
function shortTest(r,k,sg){
 const v=unitV(k,1);
 if(sub(v[1],mul(minVal,v[0]))[1]<0n||sub(v[1],mul(maxVal,v[0]))[0]>0n)return 'outside';
 const w=v.map(x=>mul(I(sg),x)),
  ddq=shifts.map((a,i)=>{
   if(i===2)return mul(div(r,two),sq(sinhc(div(r,two))));
   const u=sqrt(sumN(w.map((x,j)=>add(a[j],mul(r,x))).map(sq))),
      B=div(add(mul(two,dd(w,a)),r),add(u,bases[i])), rB=mul(r,B),
      even=mul(div(r,two),mul(sq(B),sq(sinhc(div(ptsAbs(rB),two))))),
      odd=mul(B,sinhc(ptsAbs(rB)));
   return add(mul(cosh(bases[i]),even),mul(sinh(bases[i]),odd));
 });
 const a=ddq.slice(0,3),r1=weightsP.map((row,i)=>add(ddq[i+3],dd(row,a)));
 return r1.every(u=>sg<0?u[1]<0n:u[0]>0n)?'all four sign-definite':r1;
}
function solveShort(sg){
 const counts={}, todo=[[[0n,q('.25')],[0n,S]]];
 let n=0;
 while(todo.length){
  const [t,k]=todo.pop(), R=shortTest(t,k,sg);n++;
  if(n>50000)throw Error('short branch too many boxes.');
  if(typeof R==='string'){counts[R]=(counts[R]||0)+1;continue;}
  const a=ev(t),b=ev(k);
  if(a<q('.0000005')&&b<q('.0000005'))throw Error('short unresolved '+JSON.stringify([out(t),out(k),R.map(out)]));
  const w=a>b?t:k,m=(w[0]+w[1])/2n;
  if(a>b)todo.push([[t[0],m],k],[[m,t[1]],k]);
  else todo.push([t,[k[0],m]],[t,[m,k[1]]]);
 }
 console.log(JSON.stringify({short:sg,counts,n}));
}
solveShort(-1);
solveShort(1);
solveBranches(0,0);
solveBranches(-1,0);
solveBranches(1,0);
